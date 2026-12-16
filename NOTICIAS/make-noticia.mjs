// Un comando por noticia: NOTICIAS/fichas/AAAA-MM-DD/hhmm-<slug>.json → NOTICIAS/trabajo/<id>/ → NOTICIAS/salida/<id>.*
// (<id> = AAAA-MM-DD-hhmm-<slug>). Todos los comandos desde la raíz del repo.
//
//   node NOTICIAS/make-noticia.mjs <ficha>                 valida → voz (Chatterbox) → Whisper → index.html → check → snapshots → miniatura → textos
//   node NOTICIAS/make-noticia.mjs <ficha> --render        lo anterior + render → salida/<id>.mp4 (en segundo plano: tarda)
//   node NOTICIAS/make-noticia.mjs <ficha> --validar       solo revisa la ficha
//   node NOTICIAS/make-noticia.mjs <ficha> --textos        solo regenera salida/<id>.youtube.txt y .tiktok.txt
//   node NOTICIAS/make-noticia.mjs <ficha> --subido youtube=<id> [tiktok=<url>] [instagram=<url>]
//                                                          anota en registro.csv y mueve los archivos a salida/subidos/
//   node NOTICIAS/make-noticia.mjs --relacionados <palabras…>   busca videos del canal para vincular (y si ya son públicos)
//   node NOTICIAS/make-noticia.mjs --registro              últimas noticias publicadas (para no repetir)
//
// Flags: --force-tts · --no-whisper (solo pruebas, nunca para publicar) · --no-check · --no-snapshot · --motor piper|chatterbox
// La voz, Whisper y el render son los del curso (plantilla/); el diseño y el kit de escenas, los de NOTICIAS/.
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildNoticia, frasesSubtitulo, plain } from "./build-noticia.mjs";
import { CATEGORIAS } from "./iconos.mjs";
import { informarDudas, verificarVoz } from "../plantilla/verificar-voz.mjs";
import { comandoTTS, configMotor, creditoVoz, mapaChatterbox, motorVoz, textoChatterbox } from "../plantilla/voz.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const PLANTILLA = join(ROOT, "plantilla");
const HF = "npx --yes hyperframes@0.10.10";
const SALIDA = join(HERE, "salida"), SUBIDOS = join(SALIDA, "subidos");
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const VALUED = ["--motor"];
const pos = args.filter((a, i) => !a.startsWith("--") && !VALUED.includes(args[i - 1]));
const MOTOR = motorVoz(args);
const rel = (f) => relative(ROOT, f).replace(/\\/g, "/");
const sh = (cmd, cwd, inherit = true) => {
  console.log(`$ ${cmd}`);
  return spawnSync(cmd, { cwd, shell: true, stdio: inherit ? "inherit" : "pipe", encoding: "utf8" });
};
// fecha y hora de Argentina (UTC−3), sin depender de la zona horaria de la PC
const ahoraAR = () => new Date(Date.now() - 3 * 3600e3).toISOString();
const hoy = () => ahoraAR().slice(0, 10);

// ── ficha ────────────────────────────────────────────────────────────────────────────────────────────────────────────
function cargarFicha(arg) {
  let file = resolve(ROOT, arg);
  if (!existsSync(file) && !file.endsWith(".json")) file += ".json";
  if (!existsSync(file)) {
    // también vale el id: AAAA-MM-DD-hhmm-slug
    const m = /^(\d{4}-\d{2}-\d{2})-(\d{4}-.+)$/.exec(arg);
    if (m) file = join(HERE, "fichas", m[1], `${m[2]}.json`);
  }
  if (!existsSync(file)) throw new Error(`no existe la ficha ${arg}`);
  const spec = JSON.parse(readFileSync(file, "utf8"));
  const dia = basename(dirname(file));
  const id = /^\d{4}-\d{2}-\d{2}$/.test(dia) ? `${dia}-${basename(file, ".json")}` : basename(file, ".json");
  return { file, spec, id };
}

// ── videos del canal para vincular ───────────────────────────────────────────────────────────────────────────────────
function leerCsv(file) {
  if (!existsSync(file)) return [];
  const [head, ...rows] = readFileSync(file, "utf8").replace(/^﻿/, "").split(/\r?\n/).filter(Boolean).map((l) => l.split(";"));
  return rows.map((r) => Object.fromEntries(head.map((k, i) => [k.trim(), (r[i] || "").trim().replace(/^"|"$/g, "")])));
}
const publicacion = () => Object.fromEntries(leerCsv(join(ROOT, "publicacion.csv")).map((r) => [r.slug, r]));

export function videoDelCanal(slug, pub = publicacion()) {
  const corto = join(ROOT, "temas", `${slug}.json`), largo = join(ROOT, "largos", `${slug}.json`);
  const esLargo = !existsSync(corto) && existsSync(largo);
  if (!existsSync(corto) && !esLargo) return null;
  const j = JSON.parse(readFileSync(esLargo ? largo : corto, "utf8"));
  const p = pub[slug] || {};
  const ahora = ahoraAR();
  const publico = p.publico === "si" || (!!p.fecha && `${p.fecha}T${p.hora || "00:00"}` <= ahora.slice(0, 16));
  const yt = p.youtube || "";
  return {
    slug,
    titulo: j.titulo,
    tipo: esLargo ? "Video largo" : `Short${j.nivel ? ` · ${j.nivel}` : ""}`,
    publico,
    fecha: p.fecha || "",
    youtube: yt,
    url: yt ? (esLargo ? `https://www.youtube.com/watch?v=${yt}` : `https://youtube.com/shorts/${yt}`) : "",
  };
}

function buscarRelacionados(palabras) {
  const q = palabras.map((w) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""));
  const n = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const pub = publicacion();
  const temas = leerCsv(join(ROOT, "temas", "temas.csv")).map((r) => ({ slug: r.clave, txt: `${r.clave} ${r.titulo} ${r.descripcion}` }));
  const largos = readdirSync(join(ROOT, "largos")).filter((f) => f.endsWith(".json")).map((f) => {
    const j = JSON.parse(readFileSync(join(ROOT, "largos", f), "utf8"));
    return { slug: j.slug || basename(f, ".json"), txt: `${j.slug} ${j.titulo} ${j.red || ""} ${j.youtube?.titulo || ""}` };
  });
  const hits = [...largos, ...temas]
    .map((c) => ({ ...c, score: q.filter((w) => n(c.txt).includes(w)).length }))
    .filter((c) => c.score > 0).sort((a, b) => b.score - a.score).slice(0, 15);
  if (!hits.length) return console.log("sin resultados");
  for (const h of hits) {
    const v = videoDelCanal(h.slug, pub);
    if (!v) continue;
    const estado = v.publico ? (v.url ? `público · ${v.url}` : "público · ⚠ sin id en publicacion.csv") : v.fecha ? `programado ${v.fecha}` : "sin publicar";
    console.log(`${String(h.score).padStart(2)} · ${v.slug} — ${v.titulo} (${v.tipo}) · ${estado}`);
  }
}

// ── validación ───────────────────────────────────────────────────────────────────────────────────────────────────────
const PROHIBIDO = [
  [/te dejo abajo|link en la descripci|en la descripci[oó]n|suscrib/i, "frase propia de una plataforma: decí «en el canal tenés un video que lo explica»"],
  [/compr[aá] ya|es (el )?momento de (comprar|vender)|no te lo pierdas|va a (subir|explotar)|to the moon/i, "suena a recomendación o predicción"],
];
function validar(spec, rels) {
  const err = [], warn = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(spec.fecha || "")) err.push("fecha: AAAA-MM-DD");
  if (!/^\d{2}:\d{2}$/.test(spec.horario || "")) err.push("horario: hh:mm");
  else if (!["09:00", "12:00", "18:00"].includes(spec.horario)) warn.push(`horario ${spec.horario} fuera de 09:00 / 12:00 / 18:00`);
  if (!CATEGORIAS[spec.categoria]) err.push(`categoria: ${Object.keys(CATEGORIAS).join(" | ")}`);
  if (!["confirmado", "rumor"].includes(spec.estado)) err.push("estado: confirmado | rumor");
  const fu = spec.fuentes || [];
  if (fu.some((f) => !f.nombre || !/^https?:\/\//.test(f.url || ""))) err.push("cada fuente necesita nombre y url");
  if (fu.length < 2 && !fu.some((f) => f.primaria)) err.push("mínimo 2 fuentes, o 1 marcada \"primaria\": true");
  if (!spec.resumen) err.push("falta resumen (va en la descripción)");
  const t = spec.youtube?.titulo || "";
  if (!t) err.push("falta youtube.titulo");
  else {
    if ([...t].length > 70) warn.push(`youtube.titulo de ${[...t].length} caracteres (máx. 70)`);
    if (!t.endsWith("| Noticias cripto")) warn.push("youtube.titulo tiene que terminar en «| Noticias cripto»");
  }
  const frames = spec.frames || [];
  if (frames[0]?.kind !== "portada") err.push("la primera escena es la portada");
  if (!frames.some((f) => f.kind === "significa")) warn.push("falta la escena «significa» (por qué importa + video relacionado)");
  frames.forEach((f, i) => {
    if (!f.vo) err.push(`escena ${i + 1}: falta vo`);
    if (!f.head?.length) err.push(`escena ${i + 1}: falta head`);
    for (const [re, msg] of PROHIBIDO) if (re.test(f.vo || "")) warn.push(`escena ${i + 1}: ${msg}`);
  });
  const voz = frames.map((f) => plain(f.vo)).join(" ");
  if (spec.estado === "rumor" && !/confirmad/i.test(voz)) err.push("es un rumor: la voz tiene que decir que no está confirmado");
  if (!/recomendaci/i.test(plain(frames.at(-1)?.vo))) warn.push("la última escena debería cerrar con «Esto es información, no una recomendación de inversión»");
  if (voz.length > 560) warn.push(`la voz tiene ${voz.length} caracteres en total (~${Math.round(voz.length / 13)} s): apuntar a ≤ 520`);
  if (!spec.mercado?.activos?.length) warn.push("sin mercado.activos (cinta de cotizaciones)");
  for (const r of rels) {
    if (!r.ok) err.push(`relacionado «${r.slug}»: no existe en temas/ ni largos/`);
    else if (!r.publico) warn.push(`relacionado «${r.slug}» todavía NO es público${r.fecha ? ` (sale el ${r.fecha})` : ""}: nadie lo puede ver; elegí otro`);
    else if (!r.url) warn.push(`relacionado «${r.slug}» es público pero no tiene id en publicacion.csv: no va el link`);
  }
  if (!rels.length) warn.push("sin relacionados: buscá con --relacionados <palabras>");
  return { err, warn };
}

// ── voz (igual que plantilla/make-video.mjs) ─────────────────────────────────────────────────────────────────────────
const VOZ = configMotor(MOTOR);
function vozText(s) {
  const map = JSON.parse(readFileSync(join(PLANTILLA, "pronunciacion.json"), "utf8"));
  if (MOTOR === "chatterbox") return textoChatterbox(plain(s), mapaChatterbox(map));
  let out = plain(s);
  for (const [k, v] of Object.entries(map)) if (!k.startsWith("_")) out = out.replace(new RegExp(`(?<![\\p{L}])${k}(?![\\p{L}])`, "gu"), v);
  return out.replace(/\p{L}{5,}/gu, (w) => w.replace(/(?<=[aeiouáéíóú]r)(?=[^aeiouáéíóúhlr\s])/giu, " "));
}
function tts(dir, spec, frames) {
  const request = { provider: MOTOR, speed: spec.voiceSpeed ?? 1.0, voice: VOZ.voice, lines: frames.map((f) => ({ id: f.id, text: vozText(f.vo) })) };
  const reqPath = join(dir, "audio_request.json"), next = JSON.stringify(request, null, 2);
  if (existsSync(reqPath) && readFileSync(reqPath, "utf8") === next && existsSync(join(dir, "audio_engine_meta.json")) && !has("--force-tts")) {
    console.log("· voz: sin cambios, se reutiliza");
    return true;
  }
  writeFileSync(reqPath, next);
  return sh(comandoTTS(MOTOR), dir).status === 0;
}
function controlarVoz(dir, spec, frames) {
  const lines = frames.map((f) => ({
    id: f.id, text: vozText(f.vo), esperado: plain(f.vo),
    partes: plain(f.vo).split(/(?<=[.!?…])\s+(?=[¿¡"«A-ZÁÉÍÓÚÑ0-9])/u).map((o) => ({ text: vozText(o), esperado: o })),
  }));
  const res = verificarVoz(dir, { lines, voz: VOZ, speed: spec.voiceSpeed ?? 1.0 });
  const metaPath = join(dir, "audio_engine_meta.json");
  const meta = JSON.parse(readFileSync(metaPath, "utf8"));
  const dur = Object.fromEntries(res.map((v) => [v.id, v.duration_s]));
  meta.voices.forEach((v) => (v.duration_s = dur[v.id] ?? v.duration_s));
  meta.total_duration_s = +meta.voices.reduce((s, v) => s + v.duration_s, 0).toFixed(3);
  writeFileSync(metaPath, JSON.stringify(meta, null, 2));
  return informarDudas(dir, lines, res);
}

// ── proyecto HyperFrames, snapshots, miniatura ───────────────────────────────────────────────────────────────────────
function proyecto(dir, name) {
  mkdirSync(dir, { recursive: true });
  const v = HF.split("@").pop();
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2));
  if (!existsSync(join(dir, "meta.json"))) writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: name, name, createdAt: new Date().toISOString() }, null, 2));
  writeFileSync(join(dir, "package.json"), JSON.stringify({ name, private: true, type: "module", scripts: { dev: `npx --yes hyperframes@${v} preview`, check: `npx --yes hyperframes@${v} check`, render: `npx --yes hyperframes@${v} render` } }, null, 2));
}
function snapshots(dir, b) {
  const at = b.frames.map((f) => Math.min(f.start + f.dur - 0.4, f.start + Math.max(f.dur * 0.6, f.ready + 0.25)).toFixed(2)).join(",");
  rmSync(join(dir, "snapshots"), { recursive: true, force: true });
  sh(`${HF} snapshot --at ${at} --output snapshots`, dir);
}
function miniatura(dir, out) {
  const t = buildNoticia(dir, { thumb: true });
  const shots = join(t.dir, "snapshots");
  rmSync(shots, { recursive: true, force: true });
  const r = sh(`${HF} snapshot . --output snapshots --at ${t.at} --no-end --describe false`, t.dir);
  const png = existsSync(shots) && readdirSync(shots).find((f) => f.endsWith(".png"));
  if (r.status !== 0 || !png) return false;
  copyFileSync(join(shots, png), out);
  console.log(`✓ ${rel(out)}`);
  return true;
}
const status = (dir, patch) => {
  const p = join(dir, ".pipeline.json"), cur = existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : {};
  writeFileSync(p, JSON.stringify({ ...cur, ...patch }, null, 2));
};

// ── textos por plataforma ────────────────────────────────────────────────────────────────────────────────────────────
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const fechaLarga = (f) => { const [y, m, d] = f.split("-").map(Number); return `${d} de ${MESES[m - 1]} de ${y}`; };
const salidaDe = (file) => (existsSync(join(SUBIDOS, file)) ? join(SUBIDOS, file) : join(SALIDA, file));

function textos(spec, id, rels, motor) {
  mkdirSync(SALIDA, { recursive: true });
  const deslinde = readFileSync(join(PLANTILLA, "youtube-deslinde.txt"), "utf8").trim();
  const yt = spec.youtube || {};
  const rumor = spec.estado === "rumor";
  const links = rels.filter((r) => r.publico && r.url);
  const tags = ["#NoticiasCripto", "#Criptomonedas", "#CriptoDesdeCero", ...(yt.hashtags || [])];
  const desc = [
    spec.resumen.trim(),
    ...(rumor ? ["", "⚠️ Es un rumor: todavía no está confirmado. Lo contamos porque ya circula en medios importantes."] : []),
    "",
    "📰 FUENTES",
    ...spec.fuentes.map((f) => `• ${f.nombre}: ${f.url}`),
    ...(links.length ? ["", "📚 PARA ENTENDERLO MEJOR (en el canal)", ...links.slice(0, 3).map((r) => `• ${r.titulo}: ${r.url}`)] : []),
    "",
    `🕒 Noticia del ${fechaLarga(spec.fecha)}, ${spec.horario} (hora de Argentina). Los datos de mercado son de ese momento.`,
    "",
    deslinde,
    "",
    creditoVoz(motor),
    "",
    tags.join(" "),
  ].join("\n");
  const ytTags = [...new Set([...(yt.tags || []), "noticias cripto", "criptomonedas", "noticias de criptomonedas", "cripto desde cero"])];
  const warns = [];
  if ([...desc].length > 5000) warns.push("descripción de YouTube de más de 5000 caracteres");
  if (/[<>]/.test(desc)) warns.push("la descripción tiene < o > (YouTube los rechaza)");
  if (ytTags.join(", ").length > 500) warns.push("tags de más de 500 caracteres");
  const rel0 = links[0];
  writeFileSync(salidaDe(`${id}.youtube.txt`), [
    "TÍTULO", yt.titulo, "", "DESCRIPCIÓN", desc, "", "TAGS", ytTags.join(", "), "",
    "VIDEO RELACIONADO (campo de Studio)", rel0 ? `${rel0.titulo} — ${rel0.url}` : "(ninguno público con id)", "",
    "LISTA DE REPRODUCCIÓN", "Noticias cripto (el más nuevo arriba)", "",
    "VISIBILIDAD", "Pública, en el momento (no se programa)", "",
  ].join("\n"));

  // TikTok: una sola descripción, sin links (no se pueden tocar), fuentes por nombre. Marcar contenido generado por IA.
  const tt = yt.titulo.replace(/\s*\|\s*Noticias cripto$/, "");
  const ttTags = ["#criptomonedas", "#noticiascripto", ...(spec.tiktok?.hashtags || (yt.hashtags || []).map((h) => h.toLowerCase()))].slice(0, 5);
  const ttDesc = [
    tt,
    "",
    spec.tiktok?.texto || spec.resumen.trim(),
    ...(rumor ? ["⚠️ Rumor: todavía no está confirmado."] : []),
    "",
    `Fuentes: ${spec.fuentes.map((f) => f.nombre).join(", ")}.`,
    ...(rel0 ? [`Para entenderlo mejor: «${rel0.titulo}», en Cripto desde cero.`] : []),
    "Información, no recomendación de inversión.",
    "",
    ttTags.join(" "),
  ].join("\n");
  writeFileSync(salidaDe(`${id}.tiktok.txt`), ["DESCRIPCIÓN", ttDesc, "", "AL SUBIR", "• Marcar «Contenido generado por IA» (la voz es sintética).", "• Portada: el primer cuadro (la portada).", ""].join("\n"));
  console.log(`✓ ${rel(salidaDe(`${id}.youtube.txt`))} · ${rel(salidaDe(`${id}.tiktok.txt`))}`);
  warns.forEach((w) => console.log(`  ⚠ ${w}`));
}

// ── registro ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const REGISTRO = join(HERE, "registro.csv");
const COLS = ["fecha", "horario", "slug", "categoria", "titular", "fuentes", "relacionado", "youtube", "tiktok", "instagram"];
function subido(spec, id) {
  const plat = Object.fromEntries(pos.slice(1).map((a) => a.split("=")).filter(([k, v]) => ["youtube", "tiktok", "instagram"].includes(k) && v));
  if (!Object.keys(plat).length) throw new Error("uso: --subido youtube=<id> [tiktok=<url>] [instagram=<url>]");
  const rows = leerCsv(REGISTRO);
  const slug = id.replace(/^\d{4}-\d{2}-\d{2}-\d{4}-/, "");
  let row = rows.find((r) => r.fecha === spec.fecha && r.horario === spec.horario && r.slug === slug);
  if (!row) rows.push((row = { fecha: spec.fecha, horario: spec.horario, slug, categoria: spec.categoria, titular: spec.youtube.titulo.replace(/;/g, ","), fuentes: spec.fuentes.map((f) => f.nombre).join(" + "), relacionado: (spec.relacionados || [])[0] || "" }));
  Object.assign(row, plat);
  writeFileSync(REGISTRO, [COLS.join(";"), ...rows.map((r) => COLS.map((c) => r[c] || "").join(";"))].join("\n") + "\n");
  console.log(`✓ registro.csv: ${id} → ${Object.entries(plat).map(([k, v]) => `${k} ${v}`).join(", ")}`);
  if (plat.youtube) {
    mkdirSync(SUBIDOS, { recursive: true });
    for (const ext of [".mp4", ".miniatura.png", ".youtube.txt", ".tiktok.txt"]) {
      const f = join(SALIDA, `${id}${ext}`);
      if (existsSync(f)) { renameSync(f, join(SUBIDOS, `${id}${ext}`)); console.log(`  → salida/subidos/${id}${ext}`); }
    }
  }
}

// ── main ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
function main() {
  if (has("--relacionados")) return buscarRelacionados(pos);
  if (has("--registro")) {
    const rows = leerCsv(REGISTRO).slice(-30);
    return console.log(rows.length ? rows.map((r) => `${r.fecha} ${r.horario} · ${r.categoria} · ${r.titular}${r.youtube ? ` · yt ${r.youtube}` : ""}`).join("\n") : "registro vacío");
  }
  if (!pos[0]) {
    console.error("uso: node NOTICIAS/make-noticia.mjs <ficha> [--render | --validar | --textos | --subido youtube=<id>] | --relacionados <palabras> | --registro");
    process.exit(1);
  }
  const { file, spec, id } = cargarFicha(pos[0]);
  const pub = publicacion();
  const rels = (spec.relacionados || []).map((s) => {
    const v = videoDelCanal(s, pub);
    return v ? { ...v, ok: true } : { slug: s, ok: false };
  });
  if (has("--subido")) return subido(spec, id);

  const { err, warn } = validar(spec, rels);
  warn.forEach((w) => console.log(`  ⚠ ${w}`));
  if (err.length) {
    err.forEach((e) => console.log(`  ✗ ${e}`));
    throw new Error(`la ficha ${rel(file)} tiene ${err.length} error(es)`);
  }
  console.log(`✓ ficha ${rel(file)} (${id}): ${err.length} errores, ${warn.length} avisos`);
  if (has("--validar")) return;

  const dir = join(HERE, "trabajo", id);
  const motorPrevio = existsSync(join(dir, "audio_engine_meta.json")) ? JSON.parse(readFileSync(join(dir, "audio_engine_meta.json"), "utf8")).tts_provider : null;
  if (has("--textos")) return textos(spec, id, rels, motorPrevio || MOTOR);

  proyecto(dir, `noticia-${id}`);
  // a la composición le pasamos la ficha con los relacionados ya resueltos (título y tipo para la pantalla)
  writeFileSync(join(dir, "noticia.json"), JSON.stringify({ ...spec, _relacionados: rels.filter((r) => r.ok) }, null, 2));
  const frames = spec.frames.map((f, i) => ({ ...f, id: f.id || String(i + 1).padStart(2, "0") }));
  console.log(`· subtítulos: ${frames.map((f) => frasesSubtitulo(f.vo).length).join(" + ")} frases`);

  const vozOk = tts(dir, spec, frames);
  status(dir, { voz: vozOk });
  if (!vozOk) throw new Error("la generación de voz falló");
  const dudas = has("--no-whisper") ? null : controlarVoz(dir, spec, frames);
  status(dir, { vozDudas: dudas ? dudas.length : null, whisper: !has("--no-whisper") });

  const b = buildNoticia(dir);
  console.log(`✓ index.html — ${b.frames.length} escenas, ${b.total}s, voces ${b.voices}, música ${b.music ? "sí" : "no"}, identidad ${b.identidad}`);
  b.warnings.forEach((w) => console.log(`  ⚠ ${w}`));
  status(dir, { composicion: true, duracion: b.total });
  if (!has("--no-check")) status(dir, { check: sh(`${HF} check`, dir).status === 0 });
  if (!has("--no-snapshot")) {
    snapshots(dir, b);
    console.log(`· contact sheet: ${rel(join(dir, "snapshots", "contact-sheet.jpg"))}`);
  }
  mkdirSync(SALIDA, { recursive: true });
  status(dir, { miniatura: miniatura(dir, salidaDe(`${id}.miniatura.png`)) });
  textos(spec, id, rels, MOTOR);
  if (has("--render")) {
    if (has("--no-whisper")) console.log("⚠ render SIN control de Whisper: solo para pruebas, no publicar");
    const r = sh(`${HF} render --quality high --output renders/video.mp4`, dir);
    if (r.status !== 0) throw new Error("render falló");
    copyFileSync(join(dir, "renders", "video.mp4"), salidaDe(`${id}.mp4`));
    status(dir, { renderizado: ahoraAR() });
    console.log(`✓ ${rel(salidaDe(`${id}.mp4`))}`);
  }
  if (dudas?.length) console.log(`⚠ VOZ: escuchar ${dudas.length} escena(s) dudosa(s): ${rel(join(dir, "voz-dudosas.txt"))}`);
}

main();
