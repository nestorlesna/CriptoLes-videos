// Funciones para subir Shorts por YouTube Studio con Claude in Chrome (ver SUBIR-A-YOUTUBE.md).
// Se pegan con javascript_tool en studio.youtube.com (canal Criptoles) y duran mientras no se recargue la página.
//
// Orden de uso:
//   1. addMetaInput()  → subir al input «metafiles helper» todos los .youtube.txt de la tanda → await loadMeta()
//   2. Crear → Subir vídeos → mp4 al input de la ventana → await fill(slug) → escribir "," → miniatura a input#file-loader
//   3. await vis()  → escribir fecha ("9 dic 2026" + Enter) y hora (clic, Ctrl+A, "18:00", clic fuera)
//   4. await programar('9 dic', '18:00')  → cerrar la ventana de confirmación
window.S = (ms) => new Promise((r) => setTimeout(r, ms));
const dlg = () => document.querySelector("ytcp-uploads-dialog");

window.addMetaInput = () => {
  const i = Object.assign(document.createElement("input"), { type: "file", multiple: true, id: "metafiles" });
  i.setAttribute("aria-label", "metafiles helper");
  i.style.cssText = "position:fixed;left:0;top:0;z-index:99999;width:200px;height:20px";
  document.body.append(i);
};

window.loadMeta = async () => {
  window.META = {};
  for (const f of document.getElementById("metafiles").files) {
    const m = (await f.text()).replace(/\r/g, "").match(/^\uFEFF?TÍTULO\n([\s\S]*?)\n\nDESCRIPCIÓN\n([\s\S]*?)\n\nTAGS\n([\s\S]*)$/);
    META[f.name.replace(".youtube.txt", "")] = { t: m[1].trim(), d: m[2].trim(), g: m[3].trim() };
  }
  document.getElementById("metafiles").remove();
  return Object.keys(META);
};

window.fill = async (slug) => {
  const m = META[slug];
  const set = (el, txt) => { el.focus(); document.execCommand("selectAll"); document.execCommand("insertText", false, txt); };
  const boxes = dlg().querySelectorAll("ytcp-social-suggestions-textbox #textbox");
  set(boxes[0], m.t); await S(500);
  set(boxes[1], m.d); await S(800);
  dlg().querySelector("[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]").click();
  dlg().querySelector("#toggle-button").click(); await S(1200); // «Mostrar más»
  const tag = dlg().querySelector("ytcp-free-text-chip-bar input");
  tag.focus(); document.execCommand("insertText", false, m.g + ",");
  return { titulo: boxes[0].innerText === m.t, etiquetas: m.g.split(",").length };
};

// Avanza hasta Visibilidad, abre «Programar» y el calendario. Devuelve cuántas etiquetas quedaron.
window.vis = async () => {
  const etiquetas = dlg().querySelectorAll("ytcp-free-text-chip-bar ytcp-chip").length;
  for (let i = 0; i < 3; i++) { dlg().querySelector("#next-button").click(); await S(1500); }
  dlg().querySelector("#second-container-expand-button")?.click(); await S(1500);
  dlg().querySelector("#datepicker-trigger").click(); await S(1200);
  return { etiquetas };
};

// Solo programa si la fecha y la hora en pantalla son las esperadas.
window.programar = async (fecha, hora) => {
  const f = dlg().querySelector("#datepicker-trigger").textContent.trim();
  const h = dlg().querySelector("#time-of-day-container input, ytcp-datetime-picker input")?.value;
  if (!f.startsWith(fecha) || h !== hora) throw new Error(`no coincide: ${f} ${h}`);
  for (let i = 0; i < 40 && /Subiéndose/.test(dlg().querySelector("ytcp-video-upload-progress")?.textContent || ""); i++) await S(1000);
  dlg().querySelector("#done-button").click();
};

// --- Largos (más de 10 MB): con plantilla/studio-server.py corriendo ---
window.getFile = async (name, type) => {
  const r = await fetch("http://127.0.0.1:8765/" + name);
  if (!r.ok) throw new Error(`${name} ${r.status}`);
  return new File([await r.blob()], name, { type });
};
window.put = (input, file) => {
  const dt = new DataTransfer();
  dt.items.add(file);
  input.files = dt.files;
  input.dispatchEvent(new Event("change", { bubbles: true }));
};
// Con la ventana «Subir vídeos» abierta: video, textos y miniatura. Después escribir "," y seguir con vis().
window.up = async (slug) => {
  put(dlg().querySelector("input[type=file]"), await getFile(slug + ".mp4", "video/mp4"));
  await S(7000);
  const txt = (await (await getFile(slug + ".youtube.txt", "text/plain")).text()).replace(/\r/g, "");
  const m = txt.match(/^\uFEFF?TÍTULO\n([\s\S]*?)\n\nDESCRIPCIÓN\n([\s\S]*?)\n\nTAGS\n([\s\S]*)$/);
  window.META = { ...window.META, [slug]: { t: m[1].trim(), d: m[2].trim(), g: m[3].trim() } };
  put(dlg().querySelector("input#file-loader"), await getFile(slug + ".miniatura.png", "image/png"));
  await S(2500);
  return fill(slug);
};

// --- Tanda completa con el servidor local (usado el 16/12/2026, 22 videos) ---
// Por video: await abrir() → await up(slug) → escribir "," → await vis() → focoFecha() y escribir "3 feb 2027" + Enter →
// focoHora() y escribir "18:00" → clic en el título «Visibilidad» → await fin(slug, "3 feb 2027", "18:00").
// Fecha y hora se escriben con el teclado: ponerlas solo por JS no funciona.
window.focoFecha = () => { const i = document.querySelector("ytcp-date-picker input"); i?.focus(); i?.select(); return i?.value; };
window.focoHora = () => { const i = dlg().querySelector("#time-of-day-container input, ytcp-datetime-picker input"); i.focus(); i.select(); return i.value; };

// Cierra SOLO las ventanas de confirmación («Se está subiendo», «Se está procesando», «Aún estamos comprobando»).
// Ojo: si hay otra subida abierta, su «Cerrar» cierra también esa subida y la CANCELA. Por eso fin() espera.
window.cerrarConf = async () => {
  let n = 0;
  for (const d of document.querySelectorAll("ytcp-uploads-still-processing-dialog ytcp-dialog, ytcp-video-share-dialog ytcp-dialog, ytcp-prechecks-warning-dialog ytcp-dialog")) {
    if (!d.offsetParent) continue;
    const b = [...d.querySelectorAll("ytcp-button, button")].find((b) => b.offsetParent && /^(Cerrar|Entendido)$/.test(b.textContent.trim()));
    if (b) { b.click(); n++; await S(800); }
  }
  return n;
};

// Cierra la confirmación anterior y abre Crear → Subir vídeos.
window.abrir = async () => {
  await cerrarConf();
  if (dlg()?.querySelector("#done-button")?.offsetParent) throw new Error("hay una subida abierta");
  [...document.querySelectorAll("button, ytcp-button")].find((b) => b.getAttribute("aria-label") === "Crear" || b.textContent.trim() === "Crear").click();
  await S(1000);
  [...document.querySelectorAll("tp-yt-paper-item")].find((i) => /Subir vídeos/.test(i.textContent) && i.offsetParent).click();
  await S(2500);
  return !!dlg()?.querySelector("input[type=file]");
};

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
// Controla fecha y hora, programa y espera la confirmación que diga ESA fecha (las viejas quedan en la página).
// Con esperar=true (Shorts) espera a que termine la subida y cierra la confirmación; con false (largos) usar esperarSubida().
window.fin = async (slug, fecha, hora, esperar = true) => {
  const f = dlg().querySelector("#datepicker-trigger").textContent.trim();
  const h = dlg().querySelector("#time-of-day-container input, ytcp-datetime-picker input")?.value;
  if (f !== fecha || h !== hora) throw new Error(`no coincide: ${f} ${h}`);
  const link = dlg().querySelector("ytcp-video-info a")?.href;
  const [d, m, y] = fecha.split(" ");
  const largo = `${d} de ${MESES.find((x) => x.startsWith(m))} de ${y} a las ${hora}`;
  dlg().querySelector("#done-button").click();
  let conf;
  for (let i = 0; i < 60 && !conf; i++) {
    await S(1000);
    for (const b of document.querySelectorAll("ytcp-prechecks-warning-dialog ytcp-button")) if (b.offsetParent && /^Entendido$/.test(b.textContent.trim())) b.click();
    conf = [...document.querySelectorAll("ytcp-dialog, tp-yt-paper-dialog")].find((x) => x.offsetParent && x.innerText.includes(largo));
  }
  if (!conf) return { slug, ok: false, link, largo };
  const t0 = Date.now();
  while (esperar && /Subiéndose/.test(conf.innerText) && Date.now() - t0 < 240000) await S(2000);
  if (esperar && !/Subiéndose/.test(conf.innerText)) await cerrarConf();
  return { slug, ok: true, link };
};

// Largos: llamar varias veces (cada llamada a JS tiene que durar menos de 45 s) hasta que diga "terminó".
window.esperarSubida = async (max = 38000) => {
  const t0 = Date.now();
  const sub = () => [...document.querySelectorAll("ytcp-uploads-still-processing-dialog ytcp-dialog, ytcp-video-share-dialog ytcp-dialog")].find((x) => x.offsetParent && /Subiéndose/.test(x.innerText));
  while (sub() && Date.now() - t0 < max) await S(3000);
  const c = sub();
  return c ? c.innerText.match(/Subiéndose[^\n]*/)[0] : "terminó";
};

// Listas: en «Añadir vídeos» de una lista nueva, tilda en este orden (META tiene que tener los títulos: se cargan con up()).
window.elegir = async (slugs) => {
  const out = [];
  for (const s of slugs) {
    const t = META[s].t;
    const c = [...document.querySelectorAll("ytcp-checkbox-lit")].filter((c) => c.offsetParent).find((c) => {
      let r = c;
      for (let i = 0; i < 6 && r && !(r.innerText || "").includes("Cripto desde cero"); i++) r = r.parentElement;
      return r && r.innerText.trim().startsWith(t.slice(0, 40));
    });
    if (!c) { out.push(s + ": NO"); continue; }
    c.scrollIntoView({ block: "center" }); c.click(); await S(500); out.push(s + ": ok");
  }
  return out;
};
