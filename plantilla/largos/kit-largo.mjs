// Kit de escenas de los videos largos horizontales (1920×1080).
// Cada kind devuelve { html, anims[] } con tiempos relativos a la escena. Los tiempos salen de `cue` (palabra de la voz, con
// tiempos reales por oración), de `at` (segundos) o se reparten solos a lo largo de la voz.
// Los hashes que se ven en pantalla (hash, minado, cadena, arbol) son SHA-256 reales calculados acá: nada inventado.
import { createHash } from "node:crypto";
import { ICONOS, icono } from "../iconos.mjs";

const S = 'stroke="var(--line)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
// Íconos propios del formato largo (se suman a los de plantilla/iconos.mjs sin tocarlos).
const EXTRA = {
  rayo: `<path d="M68 8 L26 68 H56 L46 112 L94 46 H62 Z" fill="var(--gold)" ${S}/>`,
  chip: `<rect x="28" y="28" width="64" height="64" rx="8" fill="var(--sky)" ${S}/><rect x="44" y="44" width="32" height="32" rx="4" fill="var(--plate)" ${S} stroke-width="4"/><path d="M42 28 V12 M60 28 V12 M78 28 V12 M42 92 V108 M60 92 V108 M78 92 V108 M28 42 H12 M28 60 H12 M28 78 H12 M92 42 H108 M92 60 H108 M92 78 H108" ${S}/>`,
  servidor: `${[14, 46, 78].map((y) => `<rect x="16" y="${y}" width="88" height="28" rx="6" fill="var(--plate)" ${S}/><circle cx="32" cy="${y + 14}" r="5" fill="var(--leaf)"/><path d="M62 ${y + 14} H92" ${S} stroke-width="4"/>`).join("")}`,
  pico: `<path d="M20 44 C44 16 82 16 106 40 C82 32 48 32 30 54 Z" fill="var(--sky)" ${S}/><path d="M66 32 L24 108" ${S} stroke-width="11"/>`,
  codigo: `<rect x="10" y="20" width="100" height="80" rx="10" fill="var(--line)" ${S}/><path d="M30 46 L46 60 L30 74" fill="none" stroke="var(--leaf)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 76 H84" stroke="var(--gold)" stroke-width="7" stroke-linecap="round"/>`,
  diario: `<rect x="14" y="18" width="92" height="84" rx="6" fill="var(--paper)" ${S}/><path d="M26 36 H94" ${S} stroke-width="8"/><path d="M26 54 H56 M26 68 H56 M26 82 H56" ${S} stroke-width="4"/><rect x="64" y="52" width="30" height="34" fill="var(--sky)" ${S} stroke-width="4"/>`,
  fabrica: `<path d="M12 104 V56 L42 72 V56 L72 72 V28 H100 V104 Z" fill="var(--sky)" ${S}/><rect x="26" y="82" width="14" height="12" fill="var(--gold)" ${S} stroke-width="3"/><rect x="56" y="82" width="14" height="12" fill="var(--gold)" ${S} stroke-width="3"/><rect x="82" y="82" width="10" height="12" fill="var(--gold)" ${S} stroke-width="3"/>`,
  horquilla: `<path d="M60 108 V62 M60 62 C60 40 30 44 30 14 M60 62 C60 40 90 44 90 14" fill="none" ${S} stroke-width="9"/><circle cx="60" cy="108" r="6" fill="var(--gold)" ${S} stroke-width="3"/><circle cx="30" cy="14" r="6" fill="var(--gold)" ${S} stroke-width="3"/><circle cx="90" cy="14" r="6" fill="var(--leaf)" ${S} stroke-width="3"/>`,
  atomo: `<circle cx="60" cy="60" r="11" fill="var(--gold)" ${S} stroke-width="3"/>${[0, 60, 120].map((r) => `<ellipse cx="60" cy="60" rx="48" ry="18" fill="none" ${S} stroke-width="4" transform="rotate(${r} 60 60)"/>`).join("")}`,
};
export const iconoL = (name, cls = "ico") => (EXTRA[name] ? `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true">${EXTRA[name]}</svg>` : icono(name, cls));
export const existeIcono = (n) => !!(EXTRA[n] || ICONOS[n]);

export const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
export const plain = (s) => String(s ?? "").replace(/\*\*/g, "");
export const norm = (s) => plain(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
export const sha256 = (s) => createHash("sha256").update(s).digest("hex");
const txt = (x) => (typeof x === "object" && x ? x.text ?? x.label ?? x.titulo ?? "" : x);
const ALERT = "#FF6B6B", GOLD = "#FFC83D", LEAF = "#4FE0B6", LINE = "#3A4387", MUTED = "#AEB4DD";
const TICK = `<svg class="tk" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0F1330" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const ficha = (ticker, color, size) => `<div class="ficha" style="width:${size}px;height:${size}px;background:${color || "var(--net)"};font-size:${Math.round(size / Math.max(2.1, String(ticker).length * 0.88))}px">${esc(ticker)}</div>`;

export function kit(f, ctx) {
  const anims = [];
  let n = 0;
  const id = (p) => `${p}-${f.id}-${n++}`;
  const push = (sel, t, fx, extra = {}) => anims.push({ sel, at: +Number(t).toFixed(3), fx, ...extra });
  const dur = ctx.voiceDur || 6;
  // Tiempo de un elemento: `at` > `cue` > default. Si no tiene ninguno se reparte a lo largo de la voz.
  const T = (item, def) => {
    if (item && typeof item === "object") {
      if (item.at != null) return item.at;
      if (item.cue) return ctx.cue(item.cue, def);
    }
    return def;
  };
  const spread = (i, count, from = 0.5, to = 0.82) => from + (i * (dur * to - from)) / Math.max(1, count);
  const ico = (name) => {
    if (name && !existeIcono(name)) ctx.warn(`escena ${f.id}: ícono desconocido "${name}"`);
    return iconoL(name);
  };
  const plate = (name, size) => `<div class="plate" style="width:${size}px;height:${size}px">${ico(name)}</div>`;
  let html = "";

  switch (f.kind) {
    case "portada": {
      const coin = id("coin"), ring = id("ring"), t1 = id("t"), sub = id("t");
      html = `<div class="portada"><div class="p-txt"><div class="p-kicker">${esc(f.kicker || "")}</div>
        <h1 id="${t1}" class="p-title a-in">${(f.titulo || []).map((l) => `<span>${rich(l)}</span>`).join("")}</h1>
        ${f.sub ? `<p id="${sub}" class="p-sub a-in">${rich(f.sub)}</p>` : ""}</div>
        <div class="p-coin"><svg id="${ring}" class="p-ring" viewBox="0 0 700 700"><circle cx="350" cy="350" r="335" fill="none" stroke="var(--net)" stroke-width="3" stroke-dasharray="4 18" stroke-linecap="round"/><circle cx="350" cy="350" r="290" fill="none" stroke="#3A4387" stroke-width="3"/></svg>
        <div id="${coin}" class="a-in">${f.icono ? plate(f.icono, 400) : ficha(f.ticker || "?", null, 400)}</div></div></div>`;
      push(`#${t1}`, 0.3, "up");
      if (f.sub) push(`#${sub}`, 0.9, "up");
      push(`#${coin}`, 0.5, "pop", { dur: 0.7 });
      anims.push({ sel: `#${ring}`, at: 0, fx: "tween", from: { rotation: 0 }, to: { rotation: 40 }, dur: Math.max(4, dur + 1), ease: "none" });
      break;
    }
    case "capitulo": {
      const num = id("n"), tt = id("t"), sb = id("t"), pl = id("i"), lin = id("l");
      html = `<div class="cap ${f.nerd ? "nerd" : ""}"><div id="${num}" class="cap-n a-in">${esc(f.numero)}</div>
        <div class="cap-b">${f.nerd ? `<div class="cap-pill">MODO TÉCNICO</div>` : ""}
        <h1 id="${tt}" class="cap-t a-in">${rich(f.titulo)}</h1><div id="${lin}" class="cap-l a-in"></div>${f.sub ? `<p id="${sb}" class="cap-s a-in">${rich(f.sub)}</p>` : ""}</div>
        ${f.icono ? `<div id="${pl}" class="a-in">${plate(f.icono, 300)}</div>` : ""}</div>`;
      push(`#${num}`, 0.1, "left", { dur: 0.6 });
      push(`#${tt}`, 0.3, "up");
      push(`#${lin}`, 0.55, "fade");
      if (f.sub) push(`#${sb}`, 0.75, "up");
      if (f.icono) push(`#${pl}`, 0.6, "pop");
      break;
    }
    case "ideas": {
      const items = f.items || [];
      if (items.length > 5) ctx.warn(`escena ${f.id}: ideas con ${items.length} ítems (máx. 5)`);
      html = `<div class="ideas">${f.icono ? `<div class="ideas-ico" id="${id("big")}">${plate(f.icono, 340)}</div>` : ""}<ul class="ideas-l">${items.map((it, i) => {
        const k = id("it");
        push(`#${k}`, T(it, spread(i, items.length)), "left");
        const mark = it.icono ? plate(it.icono, 78) : `<span class="tick">${TICK}</span>`;
        return `<li id="${k}" class="card a-in">${mark}<div><div class="i-t">${rich(txt(it))}</div>${it.detalle ? `<div class="i-d">${rich(it.detalle)}</div>` : ""}</div></li>`;
      }).join("")}</ul></div>`;
      if (f.icono) push(`.ideas-ico`, 0, "noop");
      break;
    }
    case "analogia": {
      const a = f.a || {}, b = f.b || {}, ca = id("a"), cb = id("b"), m = id("m");
      const ta = T(a, 0.4), tb = T(b, Math.max(ta + 1.4, dur * 0.4));
      html = `<div class="ana"><div id="${ca}" class="ana-c card a-in">${plate(a.icono, 210)}<div class="ana-l">${rich(a.label)}</div>${a.detalle ? `<div class="ana-d">${rich(a.detalle)}</div>` : ""}</div>
        <div id="${m}" class="ana-m a-in">${esc(f.simbolo ?? "=")}</div>
        <div id="${cb}" class="ana-c card a-in">${plate(b.icono, 210)}<div class="ana-l">${rich(b.label)}</div>${b.detalle ? `<div class="ana-d">${rich(b.detalle)}</div>` : ""}</div></div>`;
      push(`#${ca}`, ta, "left");
      push(`#${m}`, Math.max(ta + 0.5, tb - 0.5), "pop");
      push(`#${cb}`, tb, "right");
      if (f.nota) {
        const k = id("nota");
        push(`#${k}`, T(f.nota, Math.max(tb + 1, dur * 0.7)), "up");
        html += `<div id="${k}" class="nota card a-in">${iconoL("foco")}<span>${rich(txt(f.nota))}</span></div>`;
      }
      break;
    }
    case "flujo": {
      const nodos = f.nodos || [], N = nodos.length, W = 1700, G = 74, w = (W - (N - 1) * G) / N;
      const times = nodos.map((nd, i) => T(nd, spread(i, N)));
      let cards = "";
      nodos.forEach((nd, i) => {
        const k = id("nd"), x = i * (w + G);
        push(`#${k}`, times[i], "up");
        cards += `<div id="${k}" class="fl-n card a-in" style="left:${x}px;width:${w}px">${plate(nd.icono, Math.min(150, w * 0.5))}<div class="fl-l">${rich(nd.label)}</div>${nd.detalle ? `<div class="fl-d">${rich(nd.detalle)}</div>` : ""}</div>`;
        if (i) {
          const ar = id("ar"), hx = x - G + 8;
          push(`#${ar}`, Math.max(0.1, times[i] - 0.25), "fade", { dur: 0.25 });
          cards += `<svg id="${ar}" class="fl-a a-in" style="left:${hx}px" width="${G - 16}" height="40" viewBox="0 0 58 40"><path d="M2 20 H50 M36 6 L52 20 L36 34" fill="none" stroke="var(--primary)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        }
      });
      let token = "";
      if (f.token && N > 1) {
        const tk = f.token, tid = id("tk"), S0 = 84;
        const X = (i) => i * (w + G) + w / 2 - S0 / 2;
        token = `<div id="${tid}" class="fl-tok a-in" style="left:${X(0)}px">${tk.ticker ? ficha(tk.ticker, tk.color, S0) : `<div style="width:${S0}px;height:${S0}px">${ico(tk.icono || "moneda")}</div>`}</div>`;
        let t = T(tk, times[N - 1] + 0.6);
        push(`#${tid}`, t, "pop", { dur: 0.3 });
        t += 0.35;
        for (let i = 1; i < N; i++) {
          anims.push({ sel: `#${tid}`, at: +t.toFixed(3), fx: "tween", from: { x: X(i - 1) - X(0) }, to: { x: X(i) - X(0) }, dur: 0.8, ease: "power2.inOut" });
          t += 1.05;
        }
      }
      html = `<div class="fl" style="width:${W}px">${cards}${token}</div>`;
      if (f.nota) {
        const k = id("nota");
        push(`#${k}`, T(f.nota, dur * 0.8), "up");
        html += `<div id="${k}" class="nota card a-in">${iconoL("foco")}<span>${rich(txt(f.nota))}</span></div>`;
      }
      break;
    }
    case "comparacion": {
      const cols = f.cols || [];
      const total = cols.reduce((s, c) => s + (c.items || []).length, 0);
      let k = 0;
      html = `<div class="cmp">${cols.map((c, ci) => {
        const cid = id("col");
        push(`#${cid}`, T(c, 0.3 + ci * 0.35), ci % 2 ? "right" : "left");
        const m = c.marca;
        return `<div id="${cid}" class="cmp-c card a-in ${c.tono || ""}"><div class="cmp-h">${c.icono ? plate(c.icono, 90) : ""}<div>${rich(c.titulo)}</div></div><ul>${(c.items || []).map((it) => {
          const li = id("ci");
          push(`#${li}`, T(it, spread(k++, total, 1)), "up");
          const dot = m ? iconoL(m === "si" ? "check" : "cruz", "mk") : `<i class="dot"></i>`;
          return `<li id="${li}" class="a-in">${dot}<span>${rich(txt(it))}</span></li>`;
        }).join("")}</ul></div>`;
      }).join("")}</div>`;
      break;
    }
    case "tabla": {
      const filas = f.filas || [], cols = f.cols || [], rs = f.resaltar;
      html = `<table class="tb"><thead><tr>${cols.map((c, i) => `<th class="${i === rs ? "hi" : ""}">${rich(c)}</th>`).join("")}</tr></thead><tbody>${filas.map((fi, i) => {
        const k = id("tr");
        push(`#${k}`, T(fi, spread(i, filas.length)), "up");
        return `<tr id="${k}" class="a-in">${(fi.celdas || []).map((c, j) => `<td class="${j === rs ? "hi" : ""}">${rich(c)}</td>`).join("")}</tr>`;
      }).join("")}</tbody></table>`;
      break;
    }
    case "linea": {
      const ev = f.eventos || [], N = ev.length, W = 1700, step = W / N, cw = Math.min(step * 1.75, 480);
      const times = ev.map((e, i) => T(e, spread(i, N)));
      const lid = id("ln");
      push(`#${lid}`, 0.1, "tween", { from: { scaleX: 0 }, to: { scaleX: 1 }, dur: Math.max(1, times[N - 1] || 1), ease: "none" });
      const items = ev.map((e, i) => {
        const dt = id("dt"), cd = id("cd"), x = step * i + step / 2, up = i % 2 === 0;
        push(`#${dt}`, times[i], "pop", { dur: 0.35 });
        push(`#${cd}`, times[i] + 0.05, up ? "up" : "down");
        const L = Math.max(0, Math.min(W - cw, x - cw / 2));
        return `<div id="${dt}" class="ln-d a-in" style="left:${x - 16}px"></div><div id="${cd}" class="ln-c card a-in ${up ? "u" : "b"}" style="left:${L}px;width:${cw}px"><div class="ln-f">${esc(e.fecha)}</div><div class="ln-t">${rich(e.titulo)}</div>${e.detalle ? `<div class="ln-x">${rich(e.detalle)}</div>` : ""}</div>`;
      }).join("");
      html = `<div class="ln" style="width:${W}px"><div id="${lid}" class="ln-b"></div>${items}</div>`;
      break;
    }
    case "dato": {
      const datos = f.datos || [{ valor: f.valor, etiqueta: f.etiqueta, cue: f.cue, at: f.at }];
      html = `<div class="datos">${datos.map((d, i) => {
        const k = id("dv"), w = id("dw");
        const t = T(d, spread(i, datos.length, 0.4, 0.7));
        push(`#${w}`, t, "pop");
        if (typeof d.valor === "number") push(`#${k}`, t, "count", { to: d.valor, dur: d.dur || 1.6 });
        const shown = typeof d.valor === "number" ? "0" : d.valor;
        return `<div id="${w}" class="dato a-in"><div id="${k}" class="d-v ${datos.length > 1 ? "m" : ""} ${String(shown).length > 9 ? "largo" : ""}">${esc(shown)}</div>${d.etiqueta ? `<div class="d-e">${rich(d.etiqueta)}</div>` : ""}</div>`;
      }).join("")}</div>`;
      if (f.nota) {
        const k = id("nota");
        push(`#${k}`, T(f.nota, dur * 0.72), "up");
        html += `<div id="${k}" class="nota card a-in">${iconoL("foco")}<span>${rich(txt(f.nota))}</span></div>`;
      }
      break;
    }
    case "cita": {
      const k = id("q"), tr = id("q");
      push(`#${k}`, 0.4, "up");
      html = `<div id="${k}" class="cita a-in ${f.estilo || ""}">${f.fuente ? `<div class="c-f">${esc(f.fuente)}</div>` : ""}<div class="c-t">${rich(f.texto)}</div></div>`;
      if (f.traduccion) {
        push(`#${tr}`, T(f.traduccion, dur * 0.5), "up");
        html += `<div id="${tr}" class="c-tr a-in">${rich(txt(f.traduccion))}</div>`;
      }
      break;
    }
    case "cadena": {
      // Cadena con hashes reales. `bloques`: [{altura, datos}] · `rompe`: {i, cue, datos} recalcula desde el bloque i en rojo.
      const bl = f.bloques || [], N = bl.length;
      const chain = (over) => {
        let prev = "0".repeat(64);
        return bl.map((b, i) => {
          const data = over && over.i === i ? over.datos : b.datos, hash = sha256(prev + data), out = { prev, hash, data };
          prev = hash;
          return out;
        });
      };
      const ok = chain(), bad = f.rompe ? chain(f.rompe) : null;
      const times = bl.map((b, i) => T(b, spread(i, N, 0.4, 0.6)));
      const W = 1700, G = 56, w = (W - (N - 1) * G) / N;
      const sh = (h) => `${h.slice(0, 8)}…`;
      const cards = bl.map((b, i) => {
        const k = id("bk"), ln = id("lk");
        push(`#${k}`, times[i], "up");
        const broke = bad && i >= f.rompe.i;
        let dataHtml = `<span class="v">${esc(ok[i].data)}</span>`, hashHtml = `<span class="v">${sh(ok[i].hash)}</span>`, prevHtml = `<span class="v">${sh(ok[i].prev)}</span>`;
        if (broke) {
          const tb = T(f.rompe, dur * 0.7) + (i - f.rompe.i) * 0.7, c1 = id("sw"), c2 = id("sw"), c3 = id("sw"), c4 = id("sw"), c5 = id("sw"), c6 = id("sw");
          const same = i === f.rompe.i;
          dataHtml = same ? `<span class="swap"><span id="${c1}" class="v">${esc(ok[i].data)}</span><span id="${c2}" class="v bad a-in">${esc(bad[i].data)}</span></span>` : dataHtml;
          hashHtml = `<span class="swap"><span id="${c3}" class="v">${sh(ok[i].hash)}</span><span id="${c4}" class="v bad a-in">${sh(bad[i].hash)}</span></span>`;
          prevHtml = same ? prevHtml : `<span class="swap"><span id="${c5}" class="v">${sh(ok[i].prev)}</span><span id="${c6}" class="v bad a-in">${sh(bad[i].prev)}</span></span>`;
          push(`#${k}`, tb, "tween", { from: { borderColor: LINE }, to: { borderColor: ALERT }, dur: 0.3, ease: "none", set: true });
          if (same) { push(`#${c1}`, tb, "out"); push(`#${c2}`, tb, "fade"); }
          else { push(`#${c5}`, tb, "out"); push(`#${c6}`, tb, "fade"); }
          push(`#${c3}`, tb + 0.15, "out");
          push(`#${c4}`, tb + 0.15, "fade");
          if (i) push(`#${ln}`, tb, "tween", { from: { stroke: GOLD }, to: { stroke: ALERT }, dur: 0.3, ease: "none", set: true });
        }
        const x = i * (w + G);
        let link = "";
        if (i) {
          const la = id("la");
          push(`#${la}`, Math.max(0.1, times[i] - 0.15), "fade");
          link = `<svg id="${la}" class="bk-l a-in" style="left:${x - G}px" width="${G}" height="20" viewBox="0 0 ${G} 20"><path id="${ln}" d="M2 10 H${G - 2}" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/></svg>`;
        }
        return `${link}<div id="${k}" class="bk card a-in" style="left:${x}px;width:${w}px"><div class="bk-h">Bloque ${esc(b.altura)}</div>
          <div class="bk-f"><label>huella del anterior</label>${prevHtml}</div><div class="bk-f dat"><label>datos</label>${dataHtml}</div><div class="bk-f"><label>su huella</label>${hashHtml}</div></div>`;
      }).join("");
      html = `<div class="bks" style="width:${W}px">${cards}</div>`;
      if (f.nota) {
        const k = id("nota");
        push(`#${k}`, T(f.nota, dur * 0.8), "up");
        html += `<div id="${k}" class="nota card a-in">${iconoL("foco")}<span>${rich(txt(f.nota))}</span></div>`;
      }
      break;
    }
    case "fork": {
      // Una cadena que se parte en dos ramas. comun: n bloques · ramas: [{nombre, n, tono, cue, detalle, muere}]
      const comun = f.comun ?? 3, ramas = (f.ramas || []).slice(0, 2), H = 500;
      const M = comun + Math.max(...ramas.map((r) => r.n)), step = Math.min(136, 1020 / M), B = Math.round(step * 0.7), G = step - B;
      const Y0 = H / 2 - B / 2, Y = [50, H - B - 50];
      let parts = "", lines = "";
      for (let i = 0; i < comun; i++) {
        const k = id("fb");
        push(`#${k}`, 0.3 + i * 0.25, "pop", { dur: 0.3 });
        parts += `<div id="${k}" class="fk-b a-in" style="left:${i * step}px;top:${Y0}px;width:${B}px;height:${B}px"></div>`;
        if (i) lines += `<path d="M${(i - 1) * step + B} ${H / 2} H${i * step}" class="fk-l"/>`;
      }
      const fx = (comun - 1) * step + B;
      ramas.forEach((r, ri) => {
        const t0 = T(r, spread(ri, ramas.length, 1.2, 0.6)), tone = r.tono || (ri ? "sky" : "gold");
        const lg = id("fl");
        const first = `<path id="${lg}" class="fk-l ${tone} a-in" d="M${fx} ${H / 2} C ${fx + 30} ${H / 2}, ${comun * step - 30} ${Y[ri] + B / 2}, ${comun * step} ${Y[ri] + B / 2}" />`;
        lines += first;
        push(`#${lg}`, t0, "fade");
        for (let i = 0; i < r.n; i++) {
          const k = id("fb"), x = (comun + i) * step, cls = r.muere && i === r.n - 1 ? " dead" : "";
          push(`#${k}`, t0 + 0.15 + i * 0.3, "pop", { dur: 0.3 });
          parts += `<div id="${k}" class="fk-b ${tone}${cls} a-in" style="left:${x}px;top:${Y[ri]}px;width:${B}px;height:${B}px"></div>`;
          if (i) {
            const l = id("fl");
            lines += `<path id="${l}" class="fk-l ${tone} a-in" d="M${x - G} ${Y[ri] + B / 2} H${x}"/>`;
            push(`#${l}`, t0 + 0.05 + i * 0.3, "fade", { dur: 0.15 });
          }
        }
        const lb = id("fn"), lx = (comun + r.n) * step + 10;
        push(`#${lb}`, t0 + 0.3 + r.n * 0.3, "fade");
        parts += `<div id="${lb}" class="fk-n a-in ${tone}" style="left:${lx}px;top:${Y[ri] - 12}px;width:${1700 - lx}px"><div class="t">${rich(r.nombre)}</div>${r.detalle ? `<div class="d">${rich(r.detalle)}</div>` : ""}</div>`;
      });
      html = `<div class="fk" style="height:${H}px"><svg class="fk-s" width="1700" height="${H}" viewBox="0 0 1700 ${H}">${lines}</svg>${parts}</div>`;
      break;
    }
    case "hash": {
      const ej = f.ejemplos || [];
      html = `<div class="hs">${ej.map((e, i) => {
        const k = id("hr"), h = sha256(plain(e.texto));
        push(`#${k}`, T(e, spread(i, ej.length)), "up");
        return `<div id="${k}" class="hs-r card a-in"><div class="hs-i">${rich(e.texto)}</div><div class="hs-m">${iconoL("chip")}<span>SHA-256</span></div><div class="hs-o">${h.slice(0, 32)}<br>${h.slice(32)}</div></div>`;
      }).join("")}</div>`;
      break;
    }
    case "minado": {
      // Búsqueda real: sha256(texto + nonce) hasta que empiece con `ceros` ceros.
      const base = f.texto || "bloque", ceros = f.ceros || 4, pre = "0".repeat(ceros);
      let nonce = 0, h = sha256(base + nonce);
      const primeros = [];
      while (!h.startsWith(pre)) {
        if (primeros.length < 4) primeros.push({ nonce, h });
        h = sha256(base + ++nonce);
      }
      const objetivo = id("ob"), cnt = id("cn");
      push(`#${objetivo}`, T(f.objetivo, 0.3), "up");
      const t0 = T(f.intentos, Math.min(dur * 0.3, 2));
      const rows = primeros.map((p, i) => {
        const k = id("mr");
        push(`#${k}`, t0 + i * 0.55, "left", { dur: 0.25 });
        return `<div id="${k}" class="mn-r a-in"><span class="nn">${p.nonce}</span><span class="hh">${p.h.slice(0, 44)}…</span>${iconoL("cruz", "mk")}</div>`;
      }).join("");
      const tGan = T(f.ganador, Math.max(t0 + 3.2, dur * 0.72)), g = id("mg"), dd = id("md");
      push(`#${dd}`, t0 + primeros.length * 0.55, "fade");
      push(`#${cnt}`, t0 + primeros.length * 0.55, "count", { to: nonce, dur: Math.max(0.6, tGan - t0 - primeros.length * 0.55) });
      push(`#${g}`, tGan, "pop");
      html = `<div class="mn"><div id="${objetivo}" class="mn-o a-in"><span>Datos: <b>${esc(base)}</b></span><span>Regla: la huella tiene que empezar con <b>${pre}</b></span></div>
        <div class="mn-h"><span class="nn">nonce</span><span class="hh">huella resultante</span></div>${rows}
        <div id="${dd}" class="mn-r dots a-in"><span class="nn">…</span><span class="hh">intentos fallidos: <b id="${cnt}">0</b></span></div>
        <div id="${g}" class="mn-r win a-in"><span class="nn">${nonce}</span><span class="hh"><b>${pre}</b>${h.slice(ceros, 44)}…</span>${iconoL("check", "mk")}</div></div>`;
      break;
    }
    case "header": {
      // Anatomía de la cabecera: barra proporcional a los bytes + una tarjeta por campo.
      const cps = f.campos || [], tot = cps.reduce((s, c) => s + c.bytes, 0);
      const COL = ["#6FA8FF", "#FFC83D", "#4FE0B6", "#FF9A9A", "#C9A7FF", "#F7931A"];
      const segs = cps.map((c, i) => `<div id="${(c._s = id("sg"))}" class="hd-s a-in" style="width:${Math.max(4, (c.bytes / tot) * 100)}%;background:${COL[i % 6]}"></div>`).join("");
      const cards = cps.map((c, i) => {
        const k = id("hc"), t = T(c, spread(i, cps.length));
        push(`#${c._s}`, t, "fade");
        push(`#${k}`, t, "up");
        return `<div id="${k}" class="hd-c card a-in" style="border-top:8px solid ${COL[i % 6]}"><div class="hd-t">${rich(c.nombre)}<span>${c.bytes} bytes</span></div><div class="hd-d">${rich(c.detalle)}</div></div>`;
      }).join("");
      html = `<div class="hd"><div class="hd-b">${segs}</div><div class="hd-g">${cards}</div></div>`;
      break;
    }
    case "arbol": {
      // Árbol de Merkle real de 4 hojas. cues: hojas, n1, raiz, camino.
      const hojas = f.hojas || ["Tx A", "Tx B", "Tx C", "Tx D"];
      const H = (s) => sha256(s).slice(0, 6);
      const l0 = hojas.map(H), l1 = [H(l0[0] + l0[1]), H(l0[2] + l0[3])], raiz = H(l1[0] + l1[1]);
      const X = [190, 620, 1080, 1510], Xm = [405, 1295], Xr = 850, Yr = 20, Ym = 210, Yh = 400, W = 300, Hc = 110;
      const c = f.cues || {};
      const tH = T(c.hojas ? { cue: c.hojas } : null, 0.5), tM = T(c.pares ? { cue: c.pares } : null, dur * 0.35), tR = T(c.raiz ? { cue: c.raiz } : null, dur * 0.6);
      const box = (x, y, top, bot, t, cls = "") => {
        const k = id("mk");
        push(`#${k}`, t, "pop", { dur: 0.35 });
        return `<div id="${k}" class="ar-n card a-in ${cls}" style="left:${x - W / 2}px;top:${y}px;width:${W}px;height:${Hc}px"><div class="a">${esc(top)}</div><div class="b">${esc(bot)}</div></div>`;
      };
      const ln = (x1, y1, x2, y2, t, cls = "") => {
        const k = id("ml");
        push(`#${k}`, t, "fade", { dur: 0.3 });
        return `<path id="${k}" class="ar-l a-in ${cls}" d="M${x1} ${y1} L${x2} ${y2}"/>`;
      };
      const camino = f.camino;
      const nodes = hojas.map((h, i) => box(X[i], Yh, h, l0[i], tH + i * 0.2, camino && i === 2 ? "tgt" : "")).join("") +
        box(Xm[0], Ym, "par A+B", l1[0], tM) + box(Xm[1], Ym, "par C+D", l1[1], tM + 0.25) + box(Xr, Yr, "RAÍZ", raiz, tR, "root");
      const lines = [0, 1].map((i) => ln(X[i], Yh, Xm[0], Ym + Hc, tM)).join("") + [2, 3].map((i) => ln(X[i], Yh, Xm[1], Ym + Hc, tM + 0.25)).join("") + ln(Xm[0], Ym, Xr, Yr + Hc, tR) + ln(Xm[1], Ym, Xr, Yr + Hc, tR);
      let path = "";
      if (camino) {
        const tP = T(camino, dur * 0.8);
        const hl = (x, y, i) => { const k = id("mh"); push(`#${k}`, tP + i * 0.5, "pop", { dur: 0.3 }); return `<div id="${k}" class="ar-h a-in" style="left:${x - W / 2 - 8}px;top:${y - 8}px;width:${W + 16}px;height:${Hc + 16}px"></div>`; };
        path = hl(X[3], Yh, 0) + hl(Xm[0], Ym, 1) + hl(Xr, Yr, 2);
      }
      html = `<div class="ar"><svg class="ar-s" width="1700" height="520" viewBox="0 0 1700 520">${lines}</svg>${nodes}${path}</div>`;
      break;
    }
    case "barras": {
      const bs = f.barras || [], max = Math.max(...bs.map((b) => b.valor)), HB = 420;
      html = `<div class="br">${bs.map((b, i) => {
        const k = id("bb"), v = id("bv"), t = T(b, spread(i, bs.length));
        const h = Math.max(6, (b.valor / max) * HB);
        push(`#${k}`, t, "tween", { from: { scaleY: 0 }, to: { scaleY: 1 }, dur: 0.6, ease: "power3.out" });
        push(`#${v}`, t + 0.25, "up");
        return `<div class="br-c"><div id="${v}" class="br-v a-in">${esc(b.texto ?? b.valor)}</div><div id="${k}" class="br-b ${b.futuro ? "fut" : ""} ${b.actual ? "act" : ""}" style="height:${h}px"></div><div class="br-l">${rich(b.label)}</div></div>`;
      }).join("")}</div>`;
      if (f.nota) {
        const k = id("nota");
        push(`#${k}`, T(f.nota, dur * 0.8), "up");
        html += `<div id="${k}" class="nota card a-in">${iconoL("foco")}<span>${rich(txt(f.nota))}</span></div>`;
      }
      break;
    }
    case "utxo": {
      // Transacción: entradas → caja → salidas, con vuelto y comisión.
      const en = f.entradas || [], sa = f.salidas || [], Hc = 118, Gp = 26, HT = 500;
      const col = (arr, side) => {
        const tot = arr.length * Hc + (arr.length - 1) * Gp, y0 = (HT - tot) / 2;
        return arr.map((c, i) => {
          const k = id("ux"), y = y0 + i * (Hc + Gp), t = T(c, spread(i, arr.length, side === "e" ? 0.5 : dur * 0.4));
          push(`#${k}`, t, side === "e" ? "left" : "right");
          c._y = y + Hc / 2;
          c._t = t;
          return `<div id="${k}" class="ux-c card a-in ${c.tipo || ""} ${side}" style="top:${y}px;height:${Hc}px"><div class="m">${esc(c.monto)}</div><div class="l">${rich(c.label)}</div></div>`;
        }).join("");
      };
      const hE = col(en, "e"), hS = col(sa, "s"), bx = id("ux");
      push(`#${bx}`, T(f.caja, Math.max(0.6, dur * 0.3)), "pop");
      const L = (y1, y2, x1, x2, t) => { const k = id("ul"); push(`#${k}`, t, "fade"); return `<path id="${k}" class="ux-l a-in" d="M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}"/>`; };
      const lines = en.map((c) => L(c._y, HT / 2, 480, 720, c._t + 0.2)).join("") + sa.map((c) => L(HT / 2, c._y, 980, 1220, c._t)).join("");
      html = `<div class="ux" style="height:${HT}px"><svg class="ux-s" width="1700" height="${HT}" viewBox="0 0 1700 ${HT}">${lines}</svg>${hE}<div id="${bx}" class="ux-b a-in">${iconoL("codigo")}<span>${esc(f.cajaTexto || "Transacción")}</span></div>${hS}</div>`;
      break;
    }
    case "red": {
      // Red entre pares. Layout con semilla fija. origen: índice · caidos: [{i}] + cueCaida · onda: {cue}
      const N = f.nodos || 22, W = f.ancho || 1100, Ht = 520;
      let sd = f.semilla || 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      const pts = [];
      let guard = 0;
      while (pts.length < N && guard++ < 5000) {
        const p = [50 + rnd() * (W - 100), 40 + rnd() * (Ht - 80)];
        if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 90)) pts.push(p);
      }
      const edges = [];
      pts.forEach((p, i) => {
        pts.map((q, j) => [Math.hypot(q[0] - p[0], q[1] - p[1]), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([, j]) => {
          if (!edges.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) edges.push([i, j]);
        });
      });
      // distancia en saltos desde el origen (para la onda)
      const org = f.origen ?? 0, dist = pts.map(() => Infinity); dist[org] = 0;
      for (let q = [org]; q.length;) { const u = q.shift(); edges.forEach(([a, b]) => { const v = a === u ? b : b === u ? a : -1; if (v >= 0 && dist[v] === Infinity) { dist[v] = dist[u] + 1; q.push(v); } }); }
      const tAp = T(f.aparece, 0.3), tOn = f.onda ? T(f.onda, dur * 0.35) : null, tCa = f.caida ? T(f.caida, dur * 0.65) : null;
      const caidos = new Set(f.caida?.nodos || []);
      const lines = edges.map(([a, b]) => { const k = id("rl"); push(`#${k}`, tAp + 0.5, "fade"); if (caidos.has(a) || caidos.has(b)) push(`#${k}`, tCa, "out"); return `<line id="${k}" class="rd-l a-in" x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}"/>`; }).join("");
      const dots = pts.map((p, i) => {
        const k = id("rd"), o = id("ro");
        push(`#${k}`, tAp + i * 0.03, "pop", { dur: 0.3 });
        let halo = "";
        if (tOn != null) { push(`#${o}`, tOn + dist[i] * 0.45, "fade", { dur: 0.2 }); halo = `<div id="${o}" class="rd-on a-in"></div>`; }
        if (caidos.has(i)) { const x = id("rx"); push(`#${x}`, tCa, "fade", { dur: 0.2 }); halo += `<div id="${x}" class="rd-x a-in">✕</div>`; }
        return `<div id="${k}" class="rd-n a-in" style="left:${p[0] - 21}px;top:${p[1] - 21}px">${halo}</div>`;
      }).join("");
      const notas = (f.notas || []).map((nt, i) => { const k = id("rn"); push(`#${k}`, T(nt, spread(i, f.notas.length, 1, 0.85)), "left"); return `<li id="${k}" class="card a-in"><span class="tick">${TICK}</span><span>${rich(txt(nt))}</span></li>`; }).join("");
      html = `<div class="rd-w"><div class="rd" style="width:${W}px;height:${Ht}px"><svg width="${W}" height="${Ht}" viewBox="0 0 ${W} ${Ht}">${lines}</svg>${dots}</div>${notas ? `<ul class="rd-t">${notas}</ul>` : ""}</div>`;
      break;
    }
    case "codigo": {
      const ls = f.lineas || [];
      html = `<div class="cd"><div class="cd-h"><i></i><i></i><i></i><span>${esc(f.titulo || "")}</span></div><div class="cd-b">${ls.map((l, i) => {
        const k = id("cl");
        push(`#${k}`, T(l, spread(i, ls.length)), "fade", { dur: 0.25 });
        return `<div id="${k}" class="a-in ${l.tono || ""}">${rich(txt(l)) || "&nbsp;"}</div>`;
      }).join("")}</div></div>`;
      if (f.nota) {
        const k = id("nota");
        push(`#${k}`, T(f.nota, dur * 0.8), "up");
        html += `<div id="${k}" class="nota card a-in">${iconoL("foco")}<span>${rich(txt(f.nota))}</span></div>`;
      }
      break;
    }
    case "capas": {
      const cs = f.capas || [];
      html = `<div class="cp">${cs.map((c, i) => {
        const k = id("cp");
        push(`#${k}`, T(c, spread(i, cs.length)), "up");
        return `<div id="${k}" class="cp-c a-in" style="background:${c.color || "var(--surface)"}">${c.icono ? plate(c.icono, 84) : ""}<div><div class="t">${rich(c.titulo)}</div>${c.detalle ? `<div class="d">${rich(c.detalle)}</div>` : ""}</div></div>`;
      }).join("")}</div>`;
      break;
    }
    case "monedas": {
      const ms = f.monedas || [];
      html = `<div class="mo ${ms.length > 4 ? "tres" : ""}">${ms.map((m, i) => {
        const k = id("mo");
        push(`#${k}`, T(m, spread(i, ms.length)), "up");
        return `<div id="${k}" class="mo-c card a-in">${ficha(m.ticker, m.color, 120)}<div><div class="t">${rich(m.nombre)}</div><div class="d">${rich(m.rol)}</div></div></div>`;
      }).join("")}</div>`;
      break;
    }
    case "glosario": {
      const ts = f.terminos || [];
      html = `<div class="gl ${ts.length > 2 ? "dos" : ""}">${ts.map((g, i) => {
        const k = id("gl");
        push(`#${k}`, T(g, spread(i, ts.length)), "up");
        return `<div id="${k}" class="gl-c card a-in"><div class="t">${rich(g.termino)}</div><div class="d">${rich(g.definicion)}</div></div>`;
      }).join("")}</div>`;
      break;
    }
    case "alerta": {
      const items = f.items || [], tri = id("tr"), cd = id("ac");
      push(`#${tri}`, 0.3, "pop");
      push(`#${cd}`, 0.6, "up");
      html = `<div class="al"><svg id="${tri}" class="al-i a-in" viewBox="0 0 120 120">${ICONOS.alerta}</svg><div id="${cd}" class="al-c a-in">${f.titulo ? `<div class="t">${rich(f.titulo)}</div>` : ""}${items.map((it, i) => {
        const k = id("ai");
        push(`#${k}`, T(it, spread(i, items.length, 1)), "left");
        return `<div id="${k}" class="it a-in">${iconoL("cruz")}<span>${rich(txt(it))}</span></div>`;
      }).join("")}</div></div>`;
      if (f.consejo) {
        const k = id("tip");
        push(`#${k}`, T(f.consejo, dur * 0.8), "up");
        html += `<div id="${k}" class="nota card a-in">${iconoL("escudo")}<span>${rich(txt(f.consejo))}</span></div>`;
      }
      break;
    }
    case "cierre": {
      const list = f.resumen || [], px = f.proximo ?? ctx.proximo;
      html = `<div class="ci"><ul>${list.map((k0, i) => {
        const k = id("cr");
        push(`#${k}`, T(k0, spread(i, list.length, 0.5, 0.7)), "left");
        return `<li id="${k}" class="card a-in"><span class="tick">${TICK}</span><span>${rich(txt(k0))}</span></li>`;
      }).join("")}</ul>${px ? (() => {
        const k = id("nx");
        push(`#${k}`, T(f.proximoCue ? { cue: f.proximoCue } : null, dur * 0.78), "up");
        return `<div id="${k}" class="ci-n a-in">${iconoL("play")}<div><div class="k">EN EL PRÓXIMO VIDEO</div><div class="t">${esc(px)}</div></div></div>`;
      })() : ""}</div>`;
      break;
    }
    default:
      throw new Error(`escena ${f.id}: kind desconocido "${f.kind}"`);
  }
  return { html, anims: anims.filter((a) => a.fx !== "noop") };
}
