// Maquetas de las 3 propuestas de diseño para los Shorts de noticias.
// Uso (desde la raíz del repo): node NOTICIAS/disenos/generar.mjs
// Arma NOTICIAS/disenos/<id>.html (3 pantallas de 1080×1920 lado a lado) y la captura <id>.png con Chrome headless.
// Mismo contenido de EJEMPLO en las tres para poder compararlas; solo cambia el CSS de cada propuesta.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DISENOS = ["a-terminal", "b-editorial", "c-esmeralda"];
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(existsSync);

const ICO = {
  hack: `<svg viewBox="0 0 120 120"><path d="M60 10 L100 24 V56 C100 82 82 100 60 110 C38 100 20 82 20 56 V24 Z" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/><path d="M64 30 L50 58 H68 L54 88" fill="none" stroke="var(--alert)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  play: `<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>`,
};

// --zonas: marca en rojo lo que tapan las apps (arriba pestañas, abajo descripción, a la derecha botones)
const ZONAS = process.argv.includes("--zonas") ? `<div class="zonas"><div style="left:0;top:0;width:1080px;height:220px"></div><div style="left:0;top:1480px;width:1080px;height:440px"></div><div style="left:940px;top:220px;width:140px;height:1260px"></div><span style="left:20px;top:20px">PESTAÑAS</span><span style="left:20px;top:1500px">DESCRIPCIÓN / MÚSICA</span><span style="left:830px;top:240px">BOTONES</span></div>` : "";
const top = (n) => `
  <div class="topbar"><div class="brand"><span class="dot"></span>CRIPTO DESDE CERO <i>·</i> <b>NOTICIAS</b></div><div class="when">13 DIC 2026 · 12:00 ART</div></div>
  <div class="tape"><span>BTC <em class="dn">▼&nbsp;2,1&nbsp;%</em></span><span>ETH <em class="dn">▼&nbsp;3,4&nbsp;%</em></span><span>SOL <em class="up">▲&nbsp;0,8&nbsp;%</em></span><span>S&amp;P 500 <em class="up">▲&nbsp;0,3&nbsp;%</em></span><span class="tape-lbl">24&nbsp;H</span></div>
  <div class="sample">MAQUETA · NOTICIA DE EJEMPLO</div>
  <div class="progress"><div style="width:${n}%"></div></div>
  <div class="wm">NOTICIAS<br>CRIPTO</div>${ZONAS}`;

const sub = (t) => `<div class="subtitle"><p>${t}</p></div>`;

const pantallas = [
  // 1 · portada
  `${top(18)}
  <div class="txt">
    <div class="chips"><span class="chip alert">HACK</span><span class="chip ghost">ÚLTIMAS 24 H</span></div>
    <h1>Roban <span class="acc">USD 40 millones</span> de un exchange</h1>
    <div class="meta">Fuentes: CoinDesk · The Block · confirmado por la empresa</div>
  </div>
  <div class="hero"><div class="hero-ring"></div><div class="hero-ico">${ICO.hack}</div></div>
  ${sub("Un exchange confirmó un robo de unos cuarenta millones de dólares en criptomonedas.")}`,
  // 2 · los datos
  `${top(55)}
  <div class="txt">
    <div class="chips"><span class="chip">LOS DATOS</span></div>
    <h2>Lo que se sabe</h2>
  </div>
  <div class="stat card"><div class="stat-k">MONTO ROBADO</div><div class="stat-v">USD 40 M</div><div class="stat-s">en ETH y USDT, desde una billetera caliente</div></div>
  <ul class="facts">
    <li class="card"><b>01</b><span>Los retiros están <strong>pausados</strong> mientras investigan.</span></li>
    <li class="card"><b>02</b><span>La empresa dice que va a <strong>cubrir</strong> a los usuarios.</span></li>
    <li class="card"><b>03</b><span>Los fondos en billeteras frías <strong>no se tocaron</strong>.</span></li>
  </ul>
  ${sub("Los retiros están pausados y la empresa dice que va a cubrir a los usuarios.")}`,
  // 3 · qué significa + video relacionado
  `${top(92)}
  <div class="txt">
    <div class="chips"><span class="chip">QUÉ SIGNIFICA</span></div>
    <h2>Por qué importa</h2>
  </div>
  <div class="why card"><p>Lo que dejás en un exchange <strong>no está en tu billetera</strong>: dependés de cómo lo cuide la empresa.</p></div>
  <div class="rel card">
    <div class="rel-k">${ICO.play}PARA ENTENDERLO MEJOR</div>
    <div class="rel-t">Billetera caliente y fría</div>
    <div class="rel-s">Short · Cripto desde cero · Básico 4</div>
  </div>
  <div class="disc">Información, no recomendación de inversión.</div>
  ${sub("Para entender la diferencia entre billetera caliente y fría, en el canal tenés un video que lo explica.")}`,
];

const base = readFileSync(join(HERE, "base.css"), "utf8");
for (const id of DISENOS) {
  const css = readFileSync(join(HERE, `${id}.css`), "utf8");
  const fonts = (css.match(/fonts:\s*(\S+)/) || [])[1];
  const html = `<!doctype html><html lang="es"><head><meta charset="UTF-8"><link href="${fonts}" rel="stylesheet"><style>${css}\n${base}</style></head>
<body>${pantallas.map((p, i) => `<section class="frame f${i + 1}"><div class="bg"></div>${p}</section>`).join("\n")}</body></html>`;
  const file = join(HERE, `${id}.html`);
  writeFileSync(file, html);
  if (!CHROME) { console.log(`${id}.html (sin Chrome: no hay captura)`); continue; }
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=4000",
    "--window-size=3300,1920", `--screenshot=${join(HERE, `${id}${ZONAS ? ".zonas" : ""}.png`)}`, pathToFileURL(file).href], { encoding: "utf8" });
  console.log(`${id}: ${r.status === 0 ? "ok" : r.stderr}`);
}
