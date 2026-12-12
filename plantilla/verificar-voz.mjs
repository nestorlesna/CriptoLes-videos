// Control de voz con Whisper para Shorts y largos (la lógica está en largos/tomas-voz.py).
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PY = join(dirname(fileURLToPath(import.meta.url)), "largos", "tomas-voz.py");

// modo "auto" | "retomar" | "verificar". Los wav están en <dir>/assets/voice/<id>.wav. Devuelve el resultado por línea.
// voz = configMotor(motor) de plantilla/voz.mjs: con Chatterbox las tomas nuevas se generan con Chatterbox.
export function verificarVoz(dir, { lines, voz, speed = 1.0, modo = "auto", tomas = 6 }) {
  const { motor, voice, ...chatterbox } = voz;
  writeFileSync(join(dir, "tomas_request.json"), JSON.stringify({ motor, voice, speed, modo, tomas, lines, ...(motor === "chatterbox" ? { chatterbox } : {}) }));
  const r = spawnSync(`python "${PY}" tomas_request.json tomas_meta.json`, { cwd: dir, shell: true, stdio: "inherit" });
  if (r.status !== 0) throw new Error("falló el control de voz con Whisper (para saltearlo: --no-whisper)");
  return JSON.parse(readFileSync(join(dir, "tomas_meta.json"), "utf8"));
}

// Deja <dir>/voz-dudosas.txt con lo que sigue sin entenderse (para escuchar) y devuelve esas líneas.
export function informarDudas(dir, lines, res) {
  const esperado = Object.fromEntries(lines.map((l) => [l.id, l.esperado]));
  const dudas = res.filter((v) => v.faltan.length);
  const txt = dudas.map((v) => `assets/voice/${v.id}.wav · no se entiende: ${v.faltan.join(", ")}\n  texto: ${esperado[v.id]}\n  oído:  ${v.oido}`).join("\n\n");
  writeFileSync(join(dir, "voz-dudosas.txt"), dudas.length ? txt + "\n" : "Todas las palabras se entienden.\n");
  if (dudas.length) console.log(`⚠ VOZ: ${dudas.length} de ${res.length} con palabras que Whisper no entendió — ESCUCHAR antes de publicar:\n${txt}`);
  else console.log(`✓ voz verificada con Whisper: ${res.length} de ${res.length} se entienden`);
  return dudas;
}
