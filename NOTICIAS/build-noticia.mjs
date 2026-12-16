// Arma <trabajo>/index.html de un Short de noticias desde <trabajo>/noticia.json + audio_engine_meta.json.
// Reusa el runtime de animaciones del curso (plantilla/runtime.js: un timeline GSAP pausado, entradas/salidas por escena)
// con el kit, el CSS y la identidad propios de NOTICIAS/.
//
// Kinds de escena: portada · datos · significa · cita (ver NOTICIAS.md §12 «Formato de la ficha»).
// buildNoticia(dir, { thumb: true }) arma <trabajo>/miniatura/index.html: la portada quieta, sin subtítulo, barra ni audio.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIAS, PLAY, iconoNoticia } from "./iconos.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const PLANTILLA = join(ROOT, "plantilla");
export const VO_LEAD = 0.25, TAIL = 0.75, STEP = 1.2, THUMB_MIN = 2.6;
export const W = 1080, H = 1920;
export const SAFE_TOP = 300, VIS_BOTTOM = 1010; // debajo de 1010 va el subtítulo (1030–1240) y la barra (1252)
export const KINDS = ["portada", "datos", "significa", "cita"];
const BADGE = { datos: "LOS DATOS", significa: "QUÉ SIGNIFICA", cita: "LO QUE DIJERON" };
const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

export function identidadNoticias() {
  const id = process.env.IDENTIDAD_NOTICIAS || readFileSync(join(HERE, "identidad", "activa.txt"), "utf8").trim();
  const file = join(HERE, "identidad", `${id}.css`);
  if (!existsSync(file)) throw new Error(`identidad de noticias desconocida "${id}" (ver NOTICIAS/identidad/)`);
  const css = readFileSync(file, "utf8");
  return { id, css, fonts: (css.match(/fonts:\s*(\S+)/) || [])[1] };
}

export const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
export const plain = (s) => String(s ?? "").replace(/\*\*/g, "");
const norm = (s) => plain(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const ENLACE = new Set("y e o u ni a al de del en con por para sin la el los las lo un una unos unas que se su sus tu tus mi me te le les no es".split(" "));
// Frases del subtítulo: cortes en fin de oración y, si quedan largas, en comas o cada ~62 caracteres (1–2 líneas).
export function frasesSubtitulo(vo, max = 56) {
  const out = [];
  for (const o of plain(vo).split(/(?<=[.!?…:])\s+/u)) {
    if (o.length <= max) { out.push(o); continue; }
    let cur = "";
    for (const w of o.split(/\s+/)) {
      const next = cur ? `${cur} ${w}` : w;
      if (next.length > max && cur) { out.push(cur); cur = w; }
      else if (cur.length >= max * 0.55 && /[,;]$/.test(cur)) { out.push(cur); cur = w; }
      else cur = next;
    }
    if (cur) out.push(cur);
  }
  // ninguna frase termina en una palabra de enlace («…y la», «…de»): se pasa a la frase siguiente
  for (let i = 0; i < out.length - 1; i++) {
    for (let k = 0; k < 3; k++) {
      const m = / (\S+)$/.exec(out[i]);
      if (!m || !ENLACE.has(m[1].toLowerCase())) break;
      out[i] = out[i].slice(0, m.index);
      out[i + 1] = `${m[1]} ${out[i + 1]}`;
    }
  }
  // una frase de 1–2 palabras se junta con la anterior
  for (let i = out.length - 1; i > 0; i--) if (out[i].split(" ").length <= 2) out.splice(i - 1, 2, `${out[i - 1]} ${out[i]}`);
  return out;
}

// Alto aproximado del bloque de texto → la zona visual arranca debajo.
function textBottom(f, metaTxt) {
  const portada = f.kind === "portada";
  const lineH = portada ? 89 : 71;
  let h = SAFE_TOP + 52 + 22 + f.head.length * lineH;
  if (metaTxt) h += 22 + 16 + Math.ceil(metaTxt.length / 44) * 35;
  return h;
}

// Fecha del topbar: "13 DIC 2026 · 12:00 ART"
function cuando(spec) {
  const [y, m, d] = String(spec.fecha || "").split("-").map(Number);
  return y ? `${d} ${MESES[m - 1]} ${y} · ${spec.horario || ""} ART` : "";
}

// Datos del video relacionado (los resuelve make-noticia.mjs y los deja en noticia.json → _relacionados).
const relDe = (spec, slug) => (spec._relacionados || []).find((r) => r.slug === slug) || (spec._relacionados || [])[0];

function kit(f, ctx) {
  const { spec, warn, voice: v } = ctx;
  const anims = [];
  let n = 0;
  const id = (p) => `${p}-${f.id}-${n++}`;
  const push = (sel, at, fx = "up", extra = {}) => anims.push({ sel, at: +at.toFixed(2), fx, ...extra });
  const at = (item, def) => {
    if (item && typeof item === "object") {
      if (item.at != null) return item.at;
      if (item.cue) {
        const i = norm(f.vo).indexOf(norm(item.cue));
        if (i < 0) warn(`escena ${f.id}: cue "${item.cue}" no aparece en la voz`);
        else if (v) return +(VO_LEAD + (v.duration_s * i) / norm(f.vo).length - 0.15).toFixed(2);
      }
    }
    return def;
  };
  let html = "";
  switch (f.kind) {
    case "portada": {
      const cat = CATEGORIAS[spec.categoria] || CATEGORIAS.mercado;
      // la portada está completa desde el cuadro 0: en TikTok/Reels ese cuadro es la portada del feed
      html = `<div class="hero"><div class="ring"></div>${iconoNoticia(f.icono || cat.icono)}</div>`;
      break;
    }
    case "datos": {
      if (f.cifra) {
        const cid = id("stat");
        const neg = /^[-−▼]/.test(String(f.cifra.v).trim());
        html += `<div id="${cid}" class="stat card a-in"><div class="stat-k">${esc(f.cifra.k || "")}</div><div class="stat-v${neg ? " dn" : ""}">${esc(f.cifra.v)}</div>${f.cifra.s ? `<div class="stat-s">${rich(f.cifra.s)}</div>` : ""}</div>`;
        push(`#${cid}`, at(f.cifra, 0.5), "pop", { dur: 0.55 });
      }
      const hechos = f.hechos || [];
      if (hechos.length > 3) warn(`escena ${f.id}: ${hechos.length} hechos (máx. 3)`);
      const base = f.cifra ? 1.6 : 0.5;
      html += `<ul class="facts">${hechos.map((h, i) => {
        const hid = id("h");
        push(`#${hid}`, at(h, base + i * STEP), "left");
        return `<li id="${hid}" class="card a-in"><span class="n">${String(i + 1).padStart(2, "0")}</span><span>${rich(typeof h === "object" ? h.text : h)}</span></li>`;
      }).join("")}</ul>`;
      break;
    }
    case "significa": {
      if (f.texto) {
        const wid = id("why");
        html += `<div id="${wid}" class="why card a-in">${rich(f.texto)}</div>`;
        push(`#${wid}`, at(f.textoCue ? { cue: f.textoCue } : null, 0.5), "up");
      }
      const slug = f.relacionado === false ? null : f.relacionado || spec.relacionados?.[0];
      const r = slug && relDe(spec, typeof slug === "object" ? slug.slug : slug);
      if (slug && !r) warn(`escena ${f.id}: no encontré el video relacionado "${slug}"`);
      if (r) {
        const rid = id("rel");
        html += `<div id="${rid}" class="rel card a-in"><div class="rel-k">${PLAY}PARA ENTENDERLO MEJOR</div><div class="rel-t">${esc(r.titulo)}</div><div class="rel-s">${esc(r.tipo)} · en el canal</div></div>`;
        push(`#${rid}`, at(f.relacionadoCue ? { cue: f.relacionadoCue } : null, f.texto ? 1.8 : 0.5), "up");
      }
      if (f.aviso !== false) {
        const did = id("disc");
        html += `<div id="${did}" class="disc a-in">Información, no recomendación de inversión.</div>`;
        push(`#${did}`, f.texto ? 2.6 : 1.2, "fade");
      }
      break;
    }
    case "cita": {
      const qid = id("q");
      html = `<div id="${qid}" class="quote card a-in"><div class="q">“</div><p>${rich(f.cita)}</p>${f.autor ? `<div class="who">— ${esc(f.autor)}</div>` : ""}</div>`;
      push(`#${qid}`, 0.5, "up");
      break;
    }
    default:
      throw new Error(`escena ${f.id}: kind desconocido "${f.kind}" (${KINDS.join(", ")})`);
  }
  return { html, anims };
}

export function buildNoticia(projectDir, { thumb = false } = {}) {
  const P = resolve(projectDir);
  const spec = JSON.parse(readFileSync(join(P, "noticia.json"), "utf8"));
  const metaPath = join(P, "audio_engine_meta.json");
  const meta = existsSync(metaPath) ? JSON.parse(readFileSync(metaPath, "utf8")) : { voices: [] };
  const voice = Object.fromEntries((meta.voices || []).map((v) => [v.id, v]));
  const warnings = [];
  const warn = (w) => warnings.push(w);
  const ident = identidadNoticias();
  const cat = CATEGORIAS[spec.categoria];
  if (!cat) warn(`categoría desconocida "${spec.categoria}" (${Object.keys(CATEGORIAS).join(", ")})`);

  let frames = spec.frames.map((f, i) => ({ ...f, id: f.id || String(i + 1).padStart(2, "0"), head: f.head || [] }));
  if (frames[0]?.kind !== "portada") warn("la primera escena tiene que ser la portada");
  if (thumb) frames = [frames.find((f) => f.kind === "portada") || frames[0]];

  const fuentesTxt = (spec.fuentes || []).length ? `Fuentes: ${spec.fuentes.map((x) => x.nombre).join(" · ")}` : "";
  let t = 0;
  for (const f of frames) {
    const v = thumb ? undefined : voice[f.id];
    if (!v && !thumb) warn(`escena ${f.id}: sin voz generada`);
    if (!thumb && plain(f.vo).length > 150) warn(`escena ${f.id}: la voz tiene ${plain(f.vo).length} caracteres (ideal ≤ 140)`);
    const maxL = f.kind === "portada" ? 15 : 19;
    f.head.forEach((h) => plain(h).length > maxL && warn(`escena ${f.id}: línea de título larga "${plain(h)}" (máx. ~${maxL})`));
    const k = kit(f, { spec, warn, voice: v });
    f.html = k.html;
    f.anims = k.anims;
    const lastAct = f.anims.length ? Math.max(...f.anims.map((a) => a.at + (a.dur ?? 0.5))) : 0;
    const need = thumb ? Math.max(THUMB_MIN, lastAct + 0.6) + 0.4 : Math.max(f.min || 3, v ? VO_LEAD + v.duration_s + TAIL : 0, lastAct + 0.45);
    f.start = +t.toFixed(3);
    f.dur = +need.toFixed(3);
    f.ready = +lastAct.toFixed(3);
    f.meta = f.kind === "portada" ? fuentesTxt : "";
    f.vTop = Math.round(textBottom(f, f.meta) + 40);
    if (VIS_BOTTOM - f.vTop < 230) warn(`escena ${f.id}: poco lugar para el visual (${VIS_BOTTOM - f.vTop}px): acortá el título`);
    t += f.dur;
  }
  const total = +t.toFixed(3);
  if (!thumb && total > 58) warn(`el video dura ${total.toFixed(1)} s (máx. 58): acortá la voz`);
  const last = frames.at(-1);

  // Subtítulo: frases que se reemplazan siguiendo la voz (tiempo proporcional a los caracteres).
  const subs = [];
  if (!thumb) for (const f of frames) {
    const v = voice[f.id], fr = frasesSubtitulo(f.vo), totalC = plain(f.vo).length;
    let off = 0;
    const ps = fr.map((s, i) => {
      const st = VO_LEAD + (v ? (v.duration_s * off) / totalC : (f.dur - 1) * (off / totalC));
      off += s.length + 1;
      return { s, st, sid: `sc-${f.id}-${i}` };
    });
    ps.forEach((p, i) => {
      if (i > 0) f.anims.push({ sel: `#${p.sid}`, at: +p.st.toFixed(2), fx: "fade", dur: 0.15 });
      if (i < ps.length - 1) f.anims.push({ sel: `#${p.sid}`, at: +(ps[i + 1].st - 0.02).toFixed(2), fx: "out", dur: 0.1 });
    });
    subs.push(`<div id="sub-${f.id}" class="clip subtitle" data-start="${f.start}" data-duration="${f.dur}" data-track-index="5"><div class="inner">${ps.map((p, i) => `<p id="${p.sid}" class="sc${i ? " a-in" : ""}">${esc(p.s)}</p>`).join("")}</div></div>`);
  }

  const anims = [];
  frames.forEach((f) => f.anims.forEach((a) => anims.push({ ...a, t: +(f.start + a.at).toFixed(3), at: undefined })));
  anims.sort((a, b) => a.t - b.t);

  const clip = (cid, f, cls, inner, track, style = "") =>
    `<div id="${cid}" class="clip ${cls}" data-start="${f.start}" data-duration="${f.dur}" data-track-index="${track}"${style ? ` style="${style}"` : ""}><div class="inner">${inner}</div></div>`;
  const textBlocks = frames.map((f) => {
    const portada = f.kind === "portada";
    let chips;
    if (portada) {
      const rumor = spec.estado === "rumor";
      chips = `<span class="chip${cat?.alert ? " alert" : ""}">${esc(f.badge || cat?.label || "NOTICIA")}</span>` +
        (rumor ? `<span class="chip warn">RUMOR · SIN CONFIRMAR</span>` : spec.actualizacion ? `<span class="chip ghost">ACTUALIZACIÓN</span>` : `<span class="chip ghost">ÚLTIMAS 24 H</span>`);
    } else chips = `<span class="chip">${esc(f.badge || BADGE[f.kind])}</span>`;
    const head = f.head.map((h) => `<span class="hl">${rich(h)}</span>`).join("");
    const inner = `<div class="chips">${chips}</div><h1 class="head ${portada ? "portada" : "normal"}">${head}</h1>${f.meta ? `<div class="meta">${esc(f.meta)}</div>` : ""}`;
    return clip(`txt-${f.id}`, f, "scene-text", inner, 3);
  });
  const visuals = frames.map((f) =>
    `<div id="vis-${f.id}" class="clip visual" data-start="${f.start}" data-duration="${f.dur}" data-track-index="2" style="top:${f.vTop}px;height:${VIS_BOTTOM - f.vTop}px"><div class="vwrap">${f.html}</div></div>`);
  const audio = thumb ? [] : frames.filter((f) => voice[f.id]).map((f) =>
    `<audio id="vo-${f.id}" src="${voice[f.id].path}" data-start="${+(f.start + VO_LEAD).toFixed(3)}" data-duration="${voice[f.id].duration_s}" data-track-index="10" data-volume="1"></audio>`);

  // Cinta de cotizaciones: spec.mercado.activos = [["BTC", -2.1], …] (variación % en 24 h)
  const m = spec.mercado;
  const fmt = (x) => `${Math.abs(x).toFixed(1).replace(".", ",")}%`;
  const tape = m?.activos?.length
    ? `<div id="tape" class="clip" data-layout-ignore data-start="0" data-duration="${total}" data-track-index="1">${m.activos.map(([s, x]) =>
        `<span>${esc(s)} <em class="${x > 0 ? "up" : x < 0 ? "dn" : "eq"}">${x > 0 ? "▲" : x < 0 ? "▼" : "="}&nbsp;${fmt(x)}</em></span>`).join("")}</div>`
    : "";
  if (!m?.activos?.length && !thumb) warn("sin datos de mercado (mercado.activos): la cinta no se muestra");

  // Cama musical compartida con el curso, más baja.
  let bgm = "";
  const bed = join(PLANTILLA, "musica", "bgm-base.wav");
  if (!thumb && spec.music !== false && existsSync(bed)) {
    mkdirSync(join(P, "assets", "bgm"), { recursive: true });
    const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", bed, "-t", String(total + 1), join(P, "assets", "bgm", "track.wav")]);
    if (r.status === 0) {
      const vol = spec.musicVolume ?? 0.12;
      bgm = `<audio id="bgm" src="assets/bgm/track.wav" data-start="0" data-duration="${total}" data-track-index="11" data-volume="${vol}" data-automation='{"version":1,"lanes":[{"target":"volume","points":[{"t":0,"v":0},{"t":1.0,"v":${vol}},{"t":${+(total - 1.5).toFixed(2)},"v":${vol}},{"t":${total},"v":0}]}]}'></audio>`;
    } else warn("ffmpeg falló al preparar la música");
  }

  const config = { total, thumb, frames: frames.map((f) => ({ id: f.id, start: f.start, dur: f.dur, last: f === last })), anims };
  const runtime = readFileSync(join(PLANTILLA, "runtime.js"), "utf8");
  const css = readFileSync(join(HERE, "styles.css"), "utf8");
  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="${ident.fonts}" rel="stylesheet" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>
${ident.css}
${css}
    </style>
  </head>
  <body>
    <!-- GENERADO por NOTICIAS/build-noticia.mjs desde noticia.json (identidad ${ident.id}) — no editar a mano -->
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="${W}" data-height="${H}">
      <div id="bg" class="clip" data-start="0" data-duration="${total}" data-track-index="0"><div class="deco"></div><div id="blob"></div></div>
      <div id="nbar" class="clip" data-layout-ignore data-start="0" data-duration="${total}" data-track-index="4"><div class="brand"><span class="dot"></span>CRIPTO DESDE CERO <i>·</i> <b>NOTICIAS</b></div><div class="when">${esc(cuando(spec))}</div></div>
      ${tape}
      <div id="wm" class="clip" data-layout-ignore aria-hidden="true" data-start="0" data-duration="${total}" data-track-index="7">NOTICIAS<br>CRIPTO</div>
      ${textBlocks.join("\n      ")}
      ${visuals.join("\n      ")}
      ${subs.join("\n      ")}
      ${thumb ? "" : `<div id="progress" class="clip" data-start="0" data-duration="${total}" data-track-index="6"><div id="progress-fill"></div></div>`}
      ${audio.join("\n      ")}
      ${bgm}
    </div>
    <script>
      window.__CR_CONFIG = ${JSON.stringify(config)};
${runtime}
      // Noticias: la zona visual nunca crece (no puede salirse de la zona segura), solo se achica si no entra.
      (function () {
        function fitN() {
          document.querySelectorAll(".visual").forEach((v) => {
            const w = v.querySelector(".vwrap"), prev = v.style.display;
            v.style.display = "block";
            w.style.setProperty("--fit", 1);
            const kids = Array.from(w.children).filter((c) => c.tagName !== "STYLE");
            const need = kids.reduce((s, c) => s + c.offsetHeight, 0) + Math.max(0, kids.length - 1) * 26;
            w.style.setProperty("--fit", need > 0 ? Math.min(1, (v.clientHeight - 10) / need).toFixed(3) : 1);
            v.style.display = prev;
          });
        }
        fitN();
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitN);
        // primera escena: título y subtítulo ya visibles en el cuadro 0 (sin la entrada del runtime)
        const tl = window.__timelines.main, f0 = window.__CR_CONFIG.frames[0];
        ["#txt-" + f0.id + " .inner", "#sub-" + f0.id + " .inner"].forEach((sel) => {
          tl.getTweensOf(sel).forEach((t) => { if (t.startTime() < 0.3) t.kill(); });
          gsap.set(sel, { opacity: 1, y: 0 });
        });
        tl.seek(0);
      })();
    </script>
  </body>
</html>
`;
  if (thumb) {
    const T = join(P, "miniatura");
    mkdirSync(T, { recursive: true });
    for (const f of ["hyperframes.json", "meta.json", "package.json"]) if (existsSync(join(P, f))) writeFileSync(join(T, f), readFileSync(join(P, f)));
    writeFileSync(join(T, "index.html"), html);
    return { dir: T, at: +(total - 0.4).toFixed(2), warnings };
  }
  writeFileSync(join(P, "index.html"), html);
  return { total, frames: frames.map((f) => ({ id: f.id, kind: f.kind, start: f.start, dur: f.dur, ready: f.ready })), warnings, voices: Object.keys(voice).length, music: !!bgm, identidad: ident.id };
}
