#!/usr/bin/env node
// Genera informacion.html (tablero autocontenido del avance: redes, largos, Shorts y curso base).
// Uso (desde la raíz del proyecto):  node plantilla/make-informacion.mjs
// Lee el estado directamente de los archivos (no de los CHECKLIST): PLAN-REDES.md, temas/, largos/, videos/, salida/
// publicacion.csv (slug;fecha;hora;youtube;publico) y, para los pasos y notas de cada video, CHECKLIST.md. El diseño está en plantilla/informacion.template.html.
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const rd = (f) => (existsSync(join(ROOT, f)) ? readFileSync(join(ROOT, f), "utf8").replace(/^﻿/, "").replace(/\r/g, "") : "");
const json = (f) => (rd(f) ? JSON.parse(rd(f)) : null);
const jsons = (d) => readdirSync(join(ROOT, d)).filter((f) => f.endsWith(".json")).map((f) => ({ file: `${d}/${f}`, spec: json(`${d}/${f}`) }));

// CSV con ";" y campos opcionalmente entre comillas (pueden tener saltos de línea).
function csv(f) {
  const rows = []; let row = [], v = "", q = false;
  const text = rd(f);
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { v += '"'; i++; } else q = false; } else v += c; }
    else if (c === '"' && !v) q = true;
    else if (c === ";") { row.push(v); v = ""; }
    else if (c === "\n") { row.push(v); rows.push(row); row = []; v = ""; }
    else v += c;
  }
  if (v || row.length) { row.push(v); rows.push(row); }
  const [head, ...data] = rows;
  return head ? data.filter((r) => r[0]).map((r) => Object.fromEntries(head.map((k, i) => [k.trim(), (r[i] || "").trim()]))) : [];
}

const pub = new Map(csv("publicacion.csv").map((r) => [r.slug, r]));
// CHECKLIST.md: pasos del pipeline y notas de cada Short (| # | Tema | Nivel | Ficha | Voz | Composición | Check | … | Notas |).
const check = new Map();
for (const ln of rd("CHECKLIST.md").split("\n")) {
  const c = ln.split("|").slice(1, -1).map((x) => x.trim());
  const slug = c.length === 15 && (c[8].match(/\/([\w-]+)\.youtube\.txt/) || [])[1];
  if (!slug) continue;
  check.set(slug, {
    num: c[0],
    pasos: { Ficha: c[3], Voz: c[4], "Composición": c[5], Check: c[6] },
    notas: c[14].split(" · ").filter((n) => n && !n.startsWith("🎧") && n !== "propuesto").join(" · "),
  });
}
const first = (...paths) => paths.find((p) => existsSync(join(ROOT, p))) || "";
const duracion = (f) => {
  const p = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", join(ROOT, f)], { encoding: "utf8" });
  const s = Math.round(Number((p.stdout || "").trim()));
  return s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "";
};
// Misma huella que usa make-video.mjs para saber si el render quedó viejo.
const huella = (spec) => {
  const { youtube, miniatura, notas, revisado, ...rest } = spec;
  return createHash("sha1").update(JSON.stringify(rest)).digest("hex").slice(0, 12);
};
// "TÍTULO / DESCRIPCIÓN / TAGS" del .youtube.txt
function youtube(f) {
  const m = rd(f).match(/^TÍTULO\n([\s\S]*?)\n\nDESCRIPCIÓN\n([\s\S]*?)\n\nTAGS\n([\s\S]*)$/);
  return m ? { t: m[1].trim(), d: m[2].trim(), g: m[3].trim() } : null;
}

// --- videos ---
function video(slug, tipo, found, extra) {
  const largo = tipo === "largo";
  const base = largo ? "salida/largos" : "salida";
  const dirs = largo ? [`${base}/subidos`, base] : [`${base}/subidos`, `${base}/subidos/Viejos`, base];
  const find = (name) => first(...dirs.map((d) => `${d}/${name}`));
  const mp4 = find(`${slug}.mp4`), mini = find(`${slug}.miniatura.png`), txt = find(`${slug}.youtube.txt`);
  const spec = found?.spec;
  const work = largo ? `videos/_largos/${slug}` : `videos/${slug}`;
  const st = json(`${work}/.pipeline.json`) || {};
  const subido = mp4.includes("/subidos/") || !!pub.get(slug)?.youtube;
  let viejo = false;
  if (mp4 && spec && !largo && !subido)
    viejo = st.renderHash ? st.renderHash.split(":")[0] !== huella(spec) : statSync(join(ROOT, found.file)).mtimeMs > statSync(join(ROOT, mp4)).mtimeMs;
  const p = pub.get(slug) || {};
  const estado = subido ? "subido" : mp4 ? (viejo ? "rehacer" : "subir") : spec ? "generar" : "ficha";
  return {
    slug, tipo, estado,
    titulo: spec?.titulo || extra.titulo || slug,
    idea: spec?.descripcion || extra.idea || "",
    revisado: !!spec?.revisado,
    dudas: subido ? 0 : st.vozDudas || 0,
    dudasLargo: largo && !subido && existsSync(join(ROOT, work, "voz-dudosas.txt")) && rd(`${work}/voz-dudosas.txt`).trim() ? `${work}/voz-dudosas.txt` : "",
    dur: mp4 ? duracion(mp4) : "",
    num: check.get(slug)?.num || "",
    pasos: check.has(slug) ? Object.entries(check.get(slug).pasos).map(([k, x]) => [k, x === "✅"]) : [],
    notas: check.get(slug)?.notas ?? spec?.notas ?? "",
    publico: p.publico === "si",
    mp4, mini, txt: spec ? txt : "",
    yt: spec && txt ? youtube(txt) : null,
    fecha: p.fecha || "", hora: p.hora || "", url: p.youtube || "",
    cmd: !spec ? "" : largo ? `node plantilla/largos/make-largo.mjs ${slug} --render` : `node plantilla/make-video.mjs ${slug} --render`,
  };
}

// --- redes: orden y composición salen de PLAN-REDES.md ---
const plan = rd("PLAN-REDES.md");
const nombres = new Map([...plan.matchAll(/^\| (\d+) \| \*\*(.+?)\*\* \|/gm)].map((m) => [m[1], m[2]]));
const temas = new Map(jsons("temas").map((x) => [x.spec.slug, x]));
const largos = new Map(jsons("largos").map((x) => [x.spec.slug, x]));
const usados = new Set();
const redes = [];

for (const sec of plan.split(/^(?=## )/m)) {
  const h = sec.match(/^## (\d+)\. (.+)$/m);
  if (!h) continue;
  const num = h[1];
  const nombre = nombres.get(num) || h[2].split(" — ")[0].replace(/\s*\(.*\)/, "");
  const plannedShorts = [...sec.matchAll(/^\| `(red-[\w-]+)` \| (.+?) \| (.+?) \|/gm)].map((m) => ({ slug: m[1], titulo: m[2], idea: m[3] }));
  const slugsLargos = new Set([...sec.matchAll(/^### Largo[^\n]*?`([\w-]+)`/gm)].map((m) => m[1]));
  const prefijo = plannedShorts[0]?.slug.split("-")[1] || "";
  const esCruzado = prefijo === "x";
  for (const [slug, x] of largos) if (x.spec.red === nombre) slugsLargos.add(slug);
  const shorts = new Map(plannedShorts.map((s) => [s.slug, s]));
  for (const slug of temas.keys()) if (prefijo && slug.startsWith(`red-${prefijo}-`) && !shorts.has(slug)) shorts.set(slug, { slug });

  const vl = [...slugsLargos].sort().map((s) => video(s, "largo", largos.get(s), {}));
  // un largo planificado sin ficha todavía
  if (!vl.length && !esCruzado) vl.push(video(`(largo de ${nombre})`, "largo", null, { titulo: `Largo de ${nombre}`, idea: "Planificado en PLAN-REDES.md, sin ficha todavía." }));
  const vs = [...shorts.values()].map((s) => video(s.slug, "short", temas.get(s.slug), s));
  [...vl, ...vs].forEach((v) => usados.add(v.slug));
  redes.push({ id: prefijo || num, nombre: esCruzado ? "Shorts cruzados" : nombre, color: vl.map((v) => largos.get(v.slug)?.spec.color).find(Boolean) || "", videos: [...vl, ...vs] });
}
// largos con ficha que el plan no menciona
for (const [slug, x] of largos) if (!usados.has(slug)) redes.push({ id: slug, nombre: x.spec.red || slug, color: x.spec.color || "", videos: [video(slug, "largo", x, {})] });

// --- curso base: los temas del CSV que no son de redes ---
const filas = csv("temas/temas.csv");
const base = filas.filter((r) => !usados.has(r.clave) && r.nivel !== "Redes").map((r) => ({ ...video(r.clave, "short", temas.get(r.clave), { titulo: r.titulo, idea: r.descripcion }), nivel: r.nivel }));
redes.push({ id: "base", nombre: "Curso base (Cripto desde cero)", color: "", videos: base });

const gen = new Date().toLocaleString("sv-SE").slice(0, 16);
const data = JSON.stringify({ gen, root: ROOT.replace(/\\/g, "/"), redes }).replace(/</g, "\\u003c");
const tpl = readFileSync(join(HERE, "informacion.template.html"), "utf8");
writeFileSync(join(ROOT, "informacion.html"), tpl.replace("/*__DATA__*/null", () => data));

const todos = redes.flatMap((r) => r.videos);
const cuenta = (e) => todos.filter((v) => v.estado === e).length;
console.log(`✓ informacion.html · ${todos.length} videos · subidos ${cuenta("subido")} · listos para subir ${cuenta("subir")} · rehacer ${cuenta("rehacer")} · por generar ${cuenta("generar")} · sin ficha ${cuenta("ficha")}`);
