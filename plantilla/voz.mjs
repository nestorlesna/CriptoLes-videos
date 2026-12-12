// Motor de voz compartido por Shorts (make-video.mjs) y largos (largos/make-largo.mjs).
// El motor sale de plantilla/voz.json ("motor") y se puede forzar con --motor piper|chatterbox.
// Los dos motores usan el mismo pedido { voice, speed, lines: [{id, text}] } → assets/voice/<id>.wav (22050 Hz, mono, 16 bits)
// y el mismo meta (audio_engine_meta.json), así que build-index, el armado de audio y Whisper no cambian.
import { readFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const CFG = JSON.parse(readFileSync(join(HERE, "voz.json"), "utf8"));
const abs = (p) => (isAbsolute(p) ? p : join(HERE, p));

export function motorVoz(argv = process.argv.slice(2)) {
  const i = argv.indexOf("--motor");
  const motor = i >= 0 ? argv[i + 1] : CFG.motor;
  if (!["piper", "chatterbox"].includes(motor)) throw new Error(`motor de voz desconocido: ${motor} (piper | chatterbox)`);
  return motor;
}

// Datos que necesitan tomas-voz.py (reintentos) y el sintetizador.
export function configMotor(motor) {
  if (motor === "piper") return { motor, voice: CFG.piper.voz };
  const c = CFG.chatterbox;
  return { motor, voice: "chatterbox-daniela", python: abs(c.python), referencia: abs(c.referencia), semilla: c.semilla ?? 1, opciones: c.opciones || {} };
}

// Comando que sintetiza audio_request.json → assets/voice/*.wav + audio_engine_meta.json (correr desde la carpeta del video).
export function comandoTTS(motor, req = "audio_request.json", meta = "audio_engine_meta.json") {
  if (motor === "piper") return `python "${join(HERE, "piper-tts.py")}" ${req} ${meta}`;
  const c = configMotor(motor);
  return `"${c.python}" "${join(HERE, "chatterbox-tts.py")}" ${req} ${meta}`;
}

export const creditoVoz = (motor) => CFG[motor].credito;

// ── Números → palabras (solo para la voz; el subtítulo sigue mostrando la cifra) ─────────────────────────────────────
// Chatterbox lee mal las cifras (1989 → "1949"). Misma lógica que numero_a_letras() de largos/tomas-voz.py.
const U = ("cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete " +
  "dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve").split(" ");
const D = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const C = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

function menorMil(n, apocope) {
  if (n === 100) return "cien";
  const c = Math.floor(n / 100), r = n % 100;
  let s = c ? C[c] : "";
  if (r) {
    let t = r < 30 ? U[r] : D[Math.floor(r / 10)] + (r % 10 ? " y " + U[r % 10] : "");
    if (apocope) t = t.replace(/veintiuno$/, "veintiún").replace(/(^| )uno$/, "$1un");
    s = (s ? s + " " : "") + t;
  }
  return s;
}
// apocope: "un" / "veintiún" delante de un sustantivo ("21 millones", "1 bitcoin"); "uno" al final de la frase.
// Solo para cifras menores a mil: "en 2021 Coinbase" es un año y se lee "dos mil veintiuno".
export function numeroALetras(n, apocope = false) {
  if (n === 0) return "cero";
  const partes = [];
  const millones = Math.floor(n / 1e6), miles = Math.floor((n % 1e6) / 1000), resto = n % 1000;
  if (millones) partes.push(millones === 1 ? "un millón" : `${numeroALetras(millones, true)} millones`);
  if (miles) partes.push(miles === 1 ? "mil" : `${menorMil(miles, true)} mil`);
  if (resto) partes.push(menorMil(resto, apocope));
  return partes.join(" ");
}
const digitos = (s) => [...s].map((d) => U[+d]).join(" ");

// Cifras sueltas (no pegadas a letras: "L1", "ERC-20", "secp256k1" quedan para pronunciacion.json).
// "1.000" y "21.000.000" = miles; "0,5" / "2.0" = decimales; "%" = por ciento.
export function numerosEnLetras(texto) {
  return String(texto).replace(
    /(?<![\p{L}\p{N}\-_.,])(\d{1,3}(?:\.\d{3})+|\d+)(?:([.,])(\d+))?(\s?%)?(?![\p{L}\p{N}])/gu,
    (m, ent, sep, dec, pct, off, full) => {
      if (sep === "." && dec && dec.length === 3) return m; // raro: "12.345" ya lo tomó el grupo de miles
      const n = Number(ent.replace(/\./g, ""));
      if (!Number.isSafeInteger(n) || n >= 1e12) return m;
      const sigue = full.slice(off + m.length);
      const apocope = n < 1000 && !dec && !pct && /^\s+\p{L}/u.test(sigue) && !/^\s+(y|o|e|u|a|en|de|del|al|que|por|para|con|se|es)(?!\p{L})/iu.test(sigue);
      let s = numeroALetras(n, apocope);
      if (dec) s += (sep === "," ? " coma " : " punto ") + (dec.length <= 3 && dec[0] !== "0" ? numeroALetras(Number(dec)) : digitos(dec));
      if (pct) s += " por ciento";
      return s;
    },
  );
}

// ── Texto que lee Chatterbox ─────────────────────────────────────────────────────────────────────────────────────────
// De los mapas de pronunciación de Piper se usan las grafías fonéticas de palabras en inglés ("blocchéin") y se saltean
// los trucos propios de Piper (partir palabras: "pú blica", "cer rada", "sal do"; ñ → "ni"): a Chatterbox le meten pausas.
// Tampoco se aplican la "r" partida ni la "s h" de Piper. Se agrega plantilla/pronunciacion-chatterbox.json (gana sobre los otros).
const base = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "ni").replace(/rr/g, "r").replace(/y/g, "i").replace(/[\s-]/g, "");
export function mapaChatterbox(mapa) {
  const out = {};
  for (const [k, v] of Object.entries(mapa)) if (!k.startsWith("_") && base(k.normalize("NFC")) !== base(v)) out[k] = v;
  const propio = JSON.parse(readFileSync(join(HERE, "pronunciacion-chatterbox.json"), "utf8"));
  for (const [k, v] of Object.entries(propio)) if (!k.startsWith("_")) out[k] = v;
  return out;
}
export function textoChatterbox(texto, mapa) {
  let out = String(texto);
  for (const k of Object.keys(mapa).sort((a, b) => b.length - a.length)) {
    const safe = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`(?<![\\p{L}\\p{N}])${safe}(?![\\p{L}\\p{N}])`, "gu"), mapa[k]);
  }
  return numerosEnLetras(out);
}
