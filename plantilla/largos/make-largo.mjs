// Videos largos horizontales (1920×1080): largos/<slug>.json → videos/_largos/<slug>/ → salida/largos/<slug>.mp4 + .youtube.txt + .miniatura.png
//
//   node plantilla/largos/make-largo.mjs <slug>                    voz (solo oraciones nuevas) → capítulos → check → snapshots → miniatura
//   node plantilla/largos/make-largo.mjs <slug> --cap 3            lo mismo, snapshots solo del capítulo 3
//   node plantilla/largos/make-largo.mjs <slug> --render           lo anterior + render capítulo por capítulo (retoma los ya hechos) → mp4 final
//   node plantilla/largos/make-largo.mjs <slug> --info             duración estimada por capítulo, sin voz ni render
//   node plantilla/largos/make-largo.mjs --checklist               regenera CHECKLIST-LARGOS.md
//   … <slug> --retomar "fragmento"   rehace con Whisper las oraciones que contienen el fragmento (se puede repetir; --tomas N, def. 6)
//   … <slug> --verificar             transcribe TODAS las oraciones con Whisper y lista las que no se entienden (no cambia nada)
// Siempre que se genera el video, Whisper controla las oraciones nuevas y rehace las que no se entienden (--no-whisper lo saltea).
//
// Flags: --no-check · --no-snapshot · --draft (render borrador) · --motor piper|chatterbox (por defecto el de plantilla/voz.json)
// A diferencia de los Shorts: la voz se genera por ORACIÓN (los cue y los subtítulos usan tiempos reales), cada capítulo es un
// proyecto HyperFrames sin audio, y el audio completo (voz + música) se arma aparte con precisión de muestra.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { identidadActiva } from "../build-index.mjs";
import { informarDudas, verificarVoz } from "../verificar-voz.mjs";
import { comandoTTS, configMotor, creditoVoz, mapaChatterbox, motorVoz, textoChatterbox } from "../voz.mjs";
import { esc, iconoL, kit, norm, plain, rich } from "./kit-largo.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const PLANTILLA = resolve(HERE, "..");
const ROOT = resolve(PLANTILLA, "..");
const HF = "npx --yes hyperframes@0.10.10";
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (f) => (args.includes(f) ? args[args.indexOf(f) + 1] : null);
const CON_VALOR = ["--cap", "--retomar", "--tomas", "--motor"];
const slug = args.find((a, i) => !a.startsWith("--") && !CON_VALOR.includes(args[i - 1]));
const optAll = (f) => args.flatMap((a, i) => (a === f && args[i + 1] ? [args[i + 1]] : []));
const MOTOR = motorVoz(args);
const VOZ = configMotor(MOTOR);
const VO_LEAD = 0.35, GAP = 0.3, TAIL = 0.65, CPS = 17.7; // CPS: caracteres por segundo incluyendo pausas (solo para --info)
const SUB_MAX = 112; // caracteres por subtítulo (2 líneas)
const MAX_VACIO = 2; // segundos máximos de escenario vacío al abrir una escena
const OUT = join(ROOT, "salida", "largos");

const sh = (cmd, cwd, inherit = true) => {
  console.log(`$ ${cmd}`);
  return spawnSync(cmd, { cwd, shell: true, stdio: inherit ? "inherit" : "pipe", encoding: "utf8" });
};
const hash = (s) => createHash("sha1").update(s).digest("hex").slice(0, 14);
const clock = (t) => {
  const s = Math.floor(t), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${String(m).padStart(2, "0")}:${ss}`;
};

// ── Voz ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const pron = () => ({ ...JSON.parse(readFileSync(join(PLANTILLA, "pronunciacion.json"), "utf8")), ...JSON.parse(readFileSync(join(HERE, "pronunciacion.json"), "utf8")) });
function vozText(s, map) {
  // Chatterbox: sin los trucos de Piper de abajo y con los números en palabras (plantilla/voz.mjs)
  if (MOTOR === "chatterbox") return textoChatterbox(plain(s), mapaChatterbox(map));
  let out = plain(s);
  // Claves más largas primero: "Bitcoin Core" antes que "Bitcoin".
  for (const k of Object.keys(map).filter((x) => !x.startsWith("_")).sort((a, b) => b.length - a.length)) {
    const safe = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${safe}(?![\\p{L}\\p{N}])`, "gu"), map[k]);
  }
  // Misma regla que los Shorts: la "r" suave antes de consonante se pierde si no se parte la palabra.
  out = out.replace(/\p{L}{5,}/gu, (w) => w.replace(/(?<=[aeiouáéíóú]r)(?=[^aeiouáéíóúhlr\s])/giu, " "));
  // La "s" final pegada a una palabra con "r" inicial se come la r ("las reglas" → "las velas", "les rechaza" → "les echa").
  // Escribirla "h" (muda para Piper, como la s aspirada rioplatense) lo arregla: medido con Whisper, 10/12 contra 0/8.
  return out.replace(/(?<=\p{L})s (?=[rR])/gu, "h ");
}
function oraciones(vo) {
  const parts = String(vo).trim().split(/(?<=[.!?…])\s+(?=[¿¡"«A-ZÁÉÍÓÚÑ0-9])/u);
  const out = [];
  for (const p of parts) {
    if (out.length && /\b(Mt|Sr|Dr|etc|vs)\.$/.test(out[out.length - 1])) out[out.length - 1] += " " + p;
    else out.push(p);
  }
  return out;
}
function trozos(s) {
  // Parte una oración en subtítulos de hasta SUB_MAX caracteres, primero por signos, después por palabras.
  const clean = plain(s);
  if (clean.length <= SUB_MAX) return [clean];
  const out = [];
  let cur = "";
  const pieces = clean.split(/(?<=[,;:])\s+/);
  for (const p of pieces) {
    if ((cur + " " + p).trim().length <= SUB_MAX) { cur = (cur + " " + p).trim(); continue; }
    if (cur) out.push(cur);
    cur = "";
    if (p.length <= SUB_MAX) { cur = p; continue; }
    const w = p.split(" ");
    let line = "";
    for (const x of w) {
      if ((line + " " + x).trim().length > SUB_MAX * 0.8) { out.push(line); line = x; } else line = (line + " " + x).trim();
    }
    cur = line;
  }
  if (cur) out.push(cur);
  // Último trozo muy corto: se pega al anterior si entra.
  if (out.length > 1 && out[out.length - 1].length < 22 && (out[out.length - 2] + out[out.length - 1]).length < SUB_MAX + 10) out.splice(-2, 2, out[out.length - 2] + " " + out[out.length - 1]);
  return out;
}

function escenasDe(spec) {
  const caps = spec.capitulos.map((c, ci) => {
    const num = String(ci + 1).padStart(2, "0");
    const escenas = [];
    if (c.portada) escenas.push({ kind: "portada", ...c.portada });
    else escenas.push({ kind: "capitulo", numero: num, titulo: c.titulo, sub: c.sub, icono: c.icono, nerd: c.nerd, vo: c.vo || c.titulo });
    (c.escenas || []).forEach((e) => escenas.push(e));
    return { ...c, num, escenas: escenas.map((e, i) => ({ ...e, id: `${num}${String(i + 1).padStart(2, "0")}` })) };
  });
  return caps;
}

function generarVoz(dir, caps) {
  const map = pron();
  const manifestPath = join(dir, "voz.json");
  const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
  const faltan = new Map();
  for (const c of caps) for (const e of c.escenas) {
    e.oraciones = oraciones(e.vo || "").map((t) => {
      // con Chatterbox la clave lleva el motor: la misma oración con Piper es otro wav
      const say = vozText(t, map), key = hash(MOTOR === "piper" ? say : `${MOTOR}|${say}`);
      if (!manifest[key] || !existsSync(join(dir, "assets", "voice", `${key}.wav`))) faltan.set(key, say);
      return { t, key };
    });
  }
  if (faltan.size) {
    console.log(`· voz: ${faltan.size} oraciones nuevas`);
    writeFileSync(join(dir, "audio_request.json"), JSON.stringify({ provider: MOTOR, speed: 1.0, voice: VOZ.voice, lines: [...faltan].map(([id, text]) => ({ id, text })) }));
    const r = spawnSync(comandoTTS(MOTOR), { cwd: dir, shell: true, stdio: ["ignore", "inherit", "pipe"], encoding: "utf8" });
    if (r.status !== 0) { console.error(r.stderr); throw new Error(`${MOTOR} falló`); }
    const meta = JSON.parse(readFileSync(join(dir, "audio_engine_meta.json"), "utf8"));
    meta.voices.forEach((v) => (manifest[v.id] = v.duration_s));
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 0));
  } else console.log("· voz: sin cambios");
  writeFileSync(join(dir, "voz-motor.txt"), MOTOR); // para el crédito de la descripción de YouTube
  // Control con Whisper: Piper es aleatorio, así que lo que no se entiende se vuelve a generar (ver tomas-voz.py).
  const todas = new Map();
  for (const c of caps) for (const e of c.escenas) for (const o of e.oraciones)
    todas.set(o.key, { id: o.key, text: vozText(o.t, map), esperado: plain(o.t) });
  const lines = [...todas.values()];
  const actualizar = (res) => {
    res.forEach((v) => (manifest[v.id] = v.duration_s));
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 0));
  };
  if (has("--verificar")) {
    informarDudas(dir, lines, verificarVoz(dir, { lines, voz: VOZ, modo: "verificar" }));
    process.exit(0);
  }
  const frags = optAll("--retomar").map((f) => f.toLowerCase());
  if (frags.length) {
    const pedidas = lines.filter((l) => frags.some((f) => l.esperado.toLowerCase().includes(f)));
    if (!pedidas.length) throw new Error(`ninguna oración contiene: ${frags.join(" / ")}`);
    console.log(`· whisper: retomando ${pedidas.length} oraciones`);
    actualizar(verificarVoz(dir, { lines: pedidas, voz: VOZ, modo: "retomar", tomas: Number(opt("--tomas") || 6) }));
  }
  let dudas = [];
  if (!has("--no-whisper")) {
    console.log(`· whisper: controlando ${lines.length} oraciones (solo escucha las nuevas o cambiadas)`);
    const res = verificarVoz(dir, { lines, voz: VOZ, tomas: Number(opt("--tomas") || 6) });
    actualizar(res);
    dudas = informarDudas(dir, lines, res);
  }
  caps.dudas = dudas.length;
  return manifest;
}

// ── Composición ───────────────────────────────────────────────────────────────────────────────────────────────────────
function armar(spec, caps, manifest) {
  const warnings = [];
  let offset = 0;
  for (const c of caps) {
    let t = 0;
    c.subs = [];
    c.voces = [];
    for (const e of c.escenas) {
      const warn = (w) => warnings.push(w);
      let vt = VO_LEAD;
      e.tiempos = e.oraciones.map((o) => {
        const d = manifest[o.key], st = { ...o, start: vt, dur: d };
        vt += d + GAP;
        return st;
      });
      const voiceDur = e.tiempos.length ? vt - GAP : 0;
      const ctx = {
        voiceDur, warn, proximo: spec.proximo,
        cue: (word, def) => {
          const w = norm(word);
          for (const s of e.tiempos) {
            const i = norm(s.t).indexOf(w);
            if (i >= 0) return +Math.max(0.15, s.start + (s.dur * i) / norm(s.t).length - 0.1).toFixed(2);
          }
          warn(`escena ${e.id}: cue "${word}" no aparece en la voz`);
          return def;
        },
      };
      const k = kit(e, ctx);
      e.html = k.html;
      // Nunca un escenario vacío: si el primer elemento recién aparece cuando la voz lo nombra (a veces 10 s después),
      // se adelanta junto con lo que entra con él. El resto sigue atado a su cue.
      const entradas = k.anims.filter((a) => (a.dur ?? 0.5) < 3);
      const primero = entradas.length ? Math.min(...entradas.map((a) => a.at)) : 0;
      if (primero > MAX_VACIO) k.anims.forEach((a) => { if ((a.dur ?? 0.5) < 3 && a.at <= primero + 0.5) a.at = +(a.at - primero + MAX_VACIO).toFixed(3); });
      e.anims = k.anims;
      const last = Math.max(0, ...k.anims.filter((a) => (a.dur ?? 0.5) < 3).map((a) => a.at + (a.dur ?? 0.5)));
      e.ready = last;
      e.start = +t.toFixed(3);
      e.dur = +Math.max(e.min || 2.5, voiceDur + TAIL, last + 0.4).toFixed(3);
      if (e.dur > 60) warnings.push(`escena ${e.id} dura ${e.dur.toFixed(0)} s: partila, una imagen no aguanta tanto`);
      // Subtítulos y audio con tiempos reales
      for (const s of e.tiempos) {
        c.voces.push({ key: s.key, t: e.start + s.start });
        const ts = trozos(s.t), tot = ts.reduce((a, x) => a + x.length, 0);
        let a = e.start + s.start;
        ts.forEach((x) => {
          const d = (s.dur * x.length) / tot;
          c.subs.push({ text: x, start: +a.toFixed(3), dur: +d.toFixed(3) });
          a += d;
        });
      }
      t += e.dur;
    }
    // Cada capítulo dura segundos enteros: así el total de cuadros es exacto y el audio no se corre.
    c.dur = Math.ceil(t);
    const lastE = c.escenas[c.escenas.length - 1];
    lastE.dur = +(lastE.dur + (c.dur - t)).toFixed(3);
    c.offset = offset;
    offset += c.dur;
  }
  return { total: offset, warnings };
}

function escribirCapitulo(dir, spec, c, caps, total, ident, css, runtime) {
  const P = join(dir, `cap-${c.num}`);
  mkdirSync(P, { recursive: true });
  writeFileSync(join(P, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true }, authoringSkill: "general-video" }, null, 2));
  writeFileSync(join(P, "meta.json"), JSON.stringify({ id: `${spec.slug}-cap-${c.num}`, name: `${spec.titulo} · ${c.titulo}` }, null, 2));
  const sceneHtml = c.escenas.map((e) => {
    const noHead = ["portada", "capitulo"].includes(e.kind);
    const top = noHead ? 80 : e.small ? 232 : 176;
    const head = noHead || !e.head ? "" : `<h2 class="head">${rich(e.head)}${e.small ? `<small>${rich(e.small)}</small>` : ""}</h2>`;
    return `<div id="s-${e.id}" class="clip scene" data-start="${e.start}" data-duration="${e.dur}" data-track-index="2"><div class="scene-in">${head}<div class="vis" style="top:${top}px"><div class="vw"><div class="drift">${e.html}</div></div></div></div></div>`;
  }).join("\n");
  const subs = c.subs.map((s, i) => ({ ...s, id: `sb-${c.num}-${i}` }));
  const subsHtml = subs.map((s) => `<div id="${s.id}" class="clip sub" data-start="${s.start}" data-duration="${s.dur}" data-track-index="5"><p>${esc(s.text)}</p></div>`).join("\n");
  const ticks = caps.slice(1).map((x) => `<div class="tickm" style="left:${(x.offset / total) * 100}%"></div>`).join("");
  const first = c.escenas[0];
  const barStart = first.kind === "portada" ? first.dur : 0;
  const anims = [];
  c.escenas.forEach((e) => e.anims.forEach((a) => anims.push({ ...a, t: +(e.start + a.at).toFixed(3), at: undefined })));
  anims.sort((a, b) => a.t - b.t);
  const cfg = {
    total: c.dur,
    escenas: c.escenas.map((e, i) => ({ id: e.id, start: e.start, dur: e.dur, last: c === caps[caps.length - 1] && i === c.escenas.length - 1 })),
    anims, subs: subs.map(({ id, start, dur }) => ({ id, start, dur })),
    prog: { from: c.offset / total, to: (c.offset + c.dur) / total },
  };
  const html = `<!doctype html>
<html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1920, height=1080" />
<link href="${ident.fonts}" rel="stylesheet" /><link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;700&display=swap" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<style>${ident.css}
:root { --net: ${spec.color || "#FFC83D"}; --net-soft: ${(spec.color || "#FFC83D") + "22"}; }
${css}</style></head><body>
<!-- GENERADO por plantilla/largos/make-largo.mjs desde largos/${spec.slug}.json — no editar a mano -->
<div id="root" data-composition-id="main" data-start="0" data-duration="${c.dur}" data-width="1920" data-height="1080" data-fps="30">
<div id="bg" class="clip" data-start="0" data-duration="${c.dur}" data-track-index="0"><div id="glow"></div></div>
<div id="topbar" class="clip" data-start="${barStart}" data-duration="${+(c.dur - barStart).toFixed(3)}" data-track-index="1"><div class="in"><span class="brand">${iconoL("moneda")}CRIPTO DESDE CERO · ${esc((spec.red || "").toUpperCase())}${spec.parte ? ` · ${esc(spec.parte.toUpperCase())}` : ""}</span><span class="chap">${c.nerd ? `<span class="pill">MODO TÉCNICO</span>` : ""}${esc(c.num)} · ${esc(plain(c.titulo).toUpperCase())}</span></div></div>
${sceneHtml}
${subsHtml}
<div id="prog" class="clip" data-start="0" data-duration="${c.dur}" data-track-index="6"><div id="prog-fill"></div>${ticks}</div>
</div>
<script>window.__CL = ${JSON.stringify(cfg)};
${runtime}</script></body></html>`;
  writeFileSync(join(P, "index.html"), html);
  return { P, hash: hash(html) };
}

// ── Audio: voz colocada al sample + música en loop con crossfade ─────────────────────────────────────────────────────────
function pcm(file) {
  const b = readFileSync(file);
  let i = 12;
  while (i < b.length) {
    const id = b.toString("ascii", i, i + 4), sz = b.readUInt32LE(i + 4);
    if (id === "data") return b.subarray(i + 8, i + 8 + sz);
    i += 8 + sz + (sz % 2);
  }
  throw new Error(`wav sin datos: ${file}`);
}
function armarAudio(dir, spec, caps, total) {
  const RATE = 22050, buf = Buffer.alloc(total * RATE * 2);
  for (const c of caps) for (const v of c.voces) {
    const d = pcm(join(dir, "assets", "voice", `${v.key}.wav`));
    d.copy(buf, Math.round((c.offset + v.t) * RATE) * 2);
  }
  const header = Buffer.alloc(44);
  header.write("RIFF", 0); header.writeUInt32LE(36 + buf.length, 4); header.write("WAVEfmt ", 8); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22);
  header.writeUInt32LE(RATE, 24); header.writeUInt32LE(RATE * 2, 28); header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34); header.write("data", 36); header.writeUInt32LE(buf.length, 40);
  writeFileSync(join(dir, "voz-completa.wav"), Buffer.concat([header, buf]));
  const bed = join(PLANTILLA, "musica", "bgm-base.wav"), XF = 5, LEN = 177;
  const N = Math.ceil((total + XF) / (LEN - XF));
  const inputs = Array(N).fill(`-i "${bed}"`).join(" ");
  let chain = "", prev = "[0]";
  for (let i = 1; i < N; i++) { chain += `${prev}[${i}]acrossfade=d=${XF}:c1=tri:c2=tri[x${i}];`; prev = `[x${i}]`; }
  const vol = spec.musicVolume ?? 0.09;
  const filter = `${chain}${prev}atrim=0:${total},volume=${vol},afade=t=in:d=2,afade=t=out:st=${total - 4}:d=4[m];[${N}]aresample=44100[v];[m]aresample=44100[mm];[v][mm]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]`;
  const r = sh(`ffmpeg -y -loglevel error ${inputs} -i voz-completa.wav -filter_complex "${filter}" -map "[a]" -ar 44100 -c:a aac -b:a 192k audio.m4a`, dir);
  if (r.status !== 0) throw new Error("falló la mezcla de audio");
}

function renderizar(dir, spec, caps, total, hashes) {
  const stPath = join(dir, "render.json");
  const st = existsSync(stPath) ? JSON.parse(readFileSync(stPath, "utf8")) : {};
  const q = has("--draft") ? "draft" : "high";
  for (const c of caps) {
    const P = join(dir, `cap-${c.num}`), mp4 = join(P, "renders", "cap.mp4"), key = `${hashes[c.num]}:${q}`;
    if (st[c.num] === key && existsSync(mp4)) { console.log(`· cap ${c.num}: ya renderizado`); continue; }
    const r = sh(`${HF} render --skill=general-video --quality ${q} --fps 30 --output renders/cap.mp4`, P);
    if (r.status !== 0 || !existsSync(mp4)) throw new Error(`render del capítulo ${c.num} falló`);
    st[c.num] = key;
    writeFileSync(stPath, JSON.stringify(st, null, 2));
    console.log(`✓ cap ${c.num} (${clock(c.offset + c.dur)} de ${clock(total)})`);
  }
  armarAudio(dir, spec, caps, total);
  writeFileSync(join(dir, "lista.txt"), caps.map((c) => `file 'cap-${c.num}/renders/cap.mp4'`).join("\n"));
  mkdirSync(OUT, { recursive: true });
  const out = join(OUT, `${spec.slug}.mp4`);
  const r = sh(`ffmpeg -y -loglevel error -f concat -safe 0 -i lista.txt -i audio.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart "${out}"`, dir);
  if (r.status !== 0) throw new Error("falló la unión final");
  const pv = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], { encoding: "utf8" });
  const real = Number(pv.stdout.trim());
  console.log(`✓ ${out} (${clock(real)}; esperado ${clock(total)})`);
  if (Math.abs(real - total) > 0.5) throw new Error(`duración final ${real}s vs esperada ${total}s: revisar sincronía`);
}

function exportarYoutube(spec, caps) {
  const yt = spec.youtube;
  if (!yt) return ["sin bloque youtube"];
  const warns = [];
  const capsTxt = caps.map((c) => `${clock(c.offset)} ${plain(c.titulo)}`).join("\n");
  const deslinde = readFileSync(join(PLANTILLA, "youtube-deslinde.txt"), "utf8").trim();
  let desc = yt.descripcion.replace("{{CAPITULOS}}", capsTxt).replace("{{DESLINDE}}", deslinde).replace("{{SIGUIENTE}}", spec.proximo || "se viene pronto");
  if (!desc.includes("Voz: Daniela")) {
    const lines = desc.split("\n"), tags = lines.pop();
    const f = join(ROOT, "videos", "_largos", spec.slug, "voz-motor.txt");
    desc = [...lines, creditoVoz(existsSync(f) ? readFileSync(f, "utf8").trim() : MOTOR), "", tags].join("\n");
  }
  const tags = yt.tags || [];
  if ([...yt.titulo].length > 100) warns.push(`título de ${[...yt.titulo].length} caracteres`);
  if (tags.join(", ").length > 500) warns.push("tags > 500 caracteres");
  if ([...desc].length > 5000) warns.push(`descripción de ${[...desc].length} caracteres`);
  if (/[<>]/.test(desc)) warns.push("la descripción tiene < o >");
  if (caps.some((c) => c.dur < 10)) warns.push("hay capítulos de menos de 10 s: YouTube no mostraría los capítulos");
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, `${spec.slug}.youtube.txt`), ["TÍTULO", yt.titulo, "", "DESCRIPCIÓN", desc, "", "TAGS", tags.join(", "), ""].join("\n"));
  return warns;
}

function miniatura(dir, spec, ident, css) {
  const m = spec.miniatura || {}, T = join(dir, "miniatura");
  mkdirSync(T, { recursive: true });
  const coin = m.icono
    ? `<div class="plate" style="width:440px;height:440px">${iconoL(m.icono)}</div>`
    : `<div class="ficha" style="width:440px;height:440px;background:var(--net);font-size:${String(m.ticker || "").length < 2 ? 260 : 150}px">${esc(m.ticker || "")}</div>`;
  const html = `<!doctype html><html lang="es"><head><meta charset="UTF-8"><link href="${ident.fonts}" rel="stylesheet"><style>${ident.css}
:root { --net: ${spec.color}; --net-soft: ${spec.color}44; }
${css}
html, body { width: 1280px; height: 720px; }</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="1" data-width="1280" data-height="720"><div class="clip th" data-start="0" data-duration="1" data-track-index="0"><div class="th-g"></div><div class="th-t">${(m.titulo || [spec.titulo]).map((l) => `<span>${rich(l)}</span>`).join("")}${m.sello ? `<span class="s">${esc(m.sello)}</span>` : ""}</div><div class="th-c">${coin}</div></div></div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><script>window.__timelines=window.__timelines||{};window.__timelines.main=gsap.timeline({paused:true});</script></body></html>`;
  writeFileSync(join(T, "index.html"), html);
  writeFileSync(join(T, "hyperframes.json"), readFileSync(join(dir, "cap-01", "hyperframes.json")));
  writeFileSync(join(T, "meta.json"), JSON.stringify({ id: "miniatura", name: "miniatura" }));
  rmSync(join(T, "snapshots"), { recursive: true, force: true });
  const r = sh(`${HF} snapshot . --output snapshots --at 0.5 --no-end --describe false`, T, false);
  const png = existsSync(join(T, "snapshots")) && readdirSync(join(T, "snapshots")).find((f) => f.endsWith(".png"));
  if (r.status !== 0 || !png) { console.log("  ⚠ falló la miniatura"); return false; }
  mkdirSync(OUT, { recursive: true });
  copyFileSync(join(T, "snapshots", png), join(OUT, `${spec.slug}.miniatura.png`));
  console.log(`✓ salida/largos/${spec.slug}.miniatura.png`);
  return true;
}

// publicacion.csv (slug;fecha;hora;youtube;publico): fecha de publicación e id de YouTube de cada video subido.
function publicacion() {
  const f = join(ROOT, "publicacion.csv");
  if (!existsSync(f)) return {};
  return Object.fromEntries(readFileSync(f, "utf8").trim().split(/\r?\n/).slice(1).map((l) => l.split(";")).map((c) => [c[0], { fecha: c[1], hora: c[2], youtube: c[3] }]));
}

function checklist() {
  const specDir = join(ROOT, "largos");
  const pub = publicacion();
  const files = readdirSync(specDir).filter((f) => f.endsWith(".json")).sort();
  const rows = files.map((f) => {
    const s = JSON.parse(readFileSync(join(specDir, f), "utf8"));
    const mp4 = join(OUT, `${s.slug}.mp4`), sub = join(OUT, "subidos", `${s.slug}.mp4`), found = existsSync(sub) ? sub : mp4;
    let dur = "—";
    if (existsSync(found)) {
      const p = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", found], { encoding: "utf8" });
      dur = clock(Number(p.stdout.trim()));
    }
    const p = pub[s.slug];
    const yt = p?.youtube ? `${p.fecha}${p.hora ? ` ${p.hora}` : ""} · [${p.youtube}](https://www.youtube.com/watch?v=${p.youtube})` : "—";
    return `| ${s.red} | ${s.titulo} | ${s.parte || ""} | ${dur} | ${existsSync(found) ? "✅" : "⬜"} | ${s.revisado ? "✅" : "⬜"} | ${existsSync(sub) ? "✅" : "⬜"} | ${yt} |`;
  });
  writeFileSync(join(ROOT, "CHECKLIST-LARGOS.md"), `# Checklist — videos largos por red\n\nGenerado por \`node plantilla/largos/make-largo.mjs --checklist\`. Plan de la serie: \`PLAN-REDES.md\`.\n\n**Listas de reproducción de YouTube:** cada red tiene su lista «<Red> a fondo», en orden fijo (manual): primero los largos (parte 1, parte 2) y después sus Shorts en el orden de \`temas/temas.csv\`. Al subir un video nuevo hay que sumarlo a la lista de su red en ese lugar. Ids y reglas: \`SUBIR-A-YOUTUBE.md\` → «Listas de reproducción».\n\n**Publicación en YouTube** (fecha y id): sale de \`publicacion.csv\`. Al subir un video se agrega ahí su fila con el id.\n\n| Red | Video | Parte | Duración | Render | Revisado | Subido | Publicación en YouTube |\n|---|---|---|---|---|---|---|---|\n${rows.join("\n")}\n`);
  console.log("✓ CHECKLIST-LARGOS.md");
}

function main() {
  if (has("--checklist") && !slug) return checklist();
  if (!slug) { console.error("uso: node plantilla/largos/make-largo.mjs <slug> [--info | --cap n | --render] | --checklist"); process.exit(1); }
  const specPath = join(ROOT, "largos", `${slug}.json`);
  if (!existsSync(specPath)) throw new Error(`no existe ${specPath}`);
  const spec = JSON.parse(readFileSync(specPath, "utf8"));
  const caps = escenasDe(spec);
  if (has("--info")) {
    let tot = 0;
    for (const c of caps) {
      const chars = c.escenas.reduce((s, e) => s + plain(e.vo || "").length, 0), d = chars / CPS;
      tot += d;
      console.log(`${c.num} ${c.nerd ? "[T]" : "   "} ${plain(c.titulo).padEnd(44)} ${String(c.escenas.length).padStart(3)} escenas  ${clock(d)}`);
    }
    return console.log(`Total estimado: ${clock(tot)} (${caps.reduce((s, c) => s + c.escenas.length, 0)} escenas)`);
  }
  const dir = join(ROOT, "videos", "_largos", slug);
  mkdirSync(dir, { recursive: true });
  const manifest = generarVoz(dir, caps);
  const { total, warnings } = armar(spec, caps, manifest);
  const ident = identidadActiva();
  const css = readFileSync(join(HERE, "styles-largo.css"), "utf8"), runtime = readFileSync(join(HERE, "runtime-largo.js"), "utf8");
  const hashes = {};
  const dirs = caps.map((c) => {
    const { P, hash: h } = escribirCapitulo(dir, spec, c, caps, total, ident, css, runtime);
    hashes[c.num] = h;
    return { c, P };
  });
  console.log(`✓ ${caps.length} capítulos, ${caps.reduce((s, c) => s + c.escenas.length, 0)} escenas, ${clock(total)}`);
  caps.forEach((c) => console.log(`   ${clock(c.offset)}  ${plain(c.titulo)}`));
  warnings.forEach((w) => console.log(`  ⚠ ${w}`));
  exportarYoutube(spec, caps).forEach((w) => console.log(`  ⚠ YouTube: ${w}`));
  const soloCap = opt("--cap");
  const sel = dirs.filter(({ c }) => !soloCap || Number(c.num) === Number(soloCap));
  if (!has("--no-check")) sel.forEach(({ P }) => sh(`${HF} check`, P));
  if (!has("--no-snapshot")) sel.forEach(({ c, P }) => {
    const at = c.escenas.map((e) => Math.min(e.start + e.dur - 0.45, e.start + Math.max(e.ready + 0.3, e.dur * 0.75)).toFixed(2)).join(",");
    rmSync(join(P, "snapshots"), { recursive: true, force: true });
    sh(`${HF} snapshot --at ${at} --output snapshots --describe false`, P);
  });
  miniatura(dir, spec, ident, css);
  if (has("--render")) renderizar(dir, spec, caps, total, hashes);
  checklist();
  if (caps.dudas) console.log(`⚠ VOZ: escuchar ${caps.dudas} oración(es) dudosa(s): videos/_largos/${slug}/voz-dudosas.txt`);
}

main();
