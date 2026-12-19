# Guía para agentes (OpenCode, Claude Code u otra herramienta) — Cripto desde cero

Este archivo es el punto de entrada para cualquier herramienta que genere videos en este repo. Resume **qué correr, en qué
orden y qué controlar**. El detalle está en los documentos enlazados; ante una duda, ellos mandan.

| Documento | Para qué |
|---|---|
| `plantilla/README.md` | Shorts: formato de la ficha, kit de escenas, **Voz**, **Control de voz con Whisper**, YouTube, miniatura |
| `plantilla/largos/README.md` | videos largos horizontales (1920×1080) |
| `plantilla/BITACORA.md` | problemas ya resueltos y reglas aprendidas: **leerla antes de producir** |
| `PLAN-REDES.md` | serie «Las grandes redes»: temario, datos verificados y reglas de contenido de largos y Shorts de redes |
| `PLAN-PRODUCCION.md`, `PLAN-NUEVOS-VIDEOS.md` | planes de los Shorts de la serie básica |
| `SUBIR-A-YOUTUBE.md` | cómo se suben y programan los videos |
| `SUBIR-A-YOUTUBE-OPENCODE.md` | subir tandas con OpenCode + Playwright MCP: pasos, scripts e inyección de helpers que funcionaron |
| `NOTICIAS/NOTICIAS.md` | sección de noticias diarias (Shorts 9/12/18 h): criterios, fuentes, flujo, diseño y `make-noticia.mjs` |
| `CHECKLIST.md`, `CHECKLIST-LARGOS.md` | estado de cada video (autogenerados, no editar a mano) |

Los `videos/<slug>/AGENTS.md` y `CLAUDE.md` son genéricos de HyperFrames: **no hace falta escribir composiciones a mano**,
todo sale de los scripts de `plantilla/`.

---

## 1. Idea general

- Un video = **una ficha JSON** escrita a mano: `temas/<slug>.json` (Shorts 1080×1920) o `largos/<slug>.json` (largos).
- Todo lo demás lo generan los scripts: voz, composición HyperFrames, control con Whisper, render, miniatura,
  descripción de YouTube y checklist.
- Nunca editar a mano `videos/<slug>/index.html`, `CHECKLIST*.md` ni `salida/*.youtube.txt`: se pisan en la próxima corrida.
- Todos los comandos se corren **desde la raíz del repo**. Windows, Node + Python 3.11. HyperFrames fijo en 0.10.10.

## 2. Comandos

### Shorts
```
node plantilla/validar-fichas.mjs <slug>                 # revisa la ficha sin generar nada (hacerlo siempre primero)
node plantilla/make-video.mjs <slug> --info              # fila del CSV, tema anterior y siguiente
node plantilla/make-video.mjs <slug>                     # voz → Whisper → index.html → check → snapshots → miniatura
node plantilla/make-video.mjs <slug> --render            # lo anterior + render → salida/<slug>.mp4 (en segundo plano)
node plantilla/make-video.mjs --checklist                # regenera CHECKLIST.md y salida/*.youtube.txt
```
### Largos
```
node plantilla/largos/make-largo.mjs <slug> --info       # duración estimada por capítulo
node plantilla/largos/make-largo.mjs <slug>              # voz de oraciones nuevas → Whisper → capítulos → snapshots
node plantilla/largos/make-largo.mjs <slug> --render     # + render por capítulo y mp4 final (en segundo plano, largo)
node plantilla/largos/make-largo.mjs <slug> --verificar  # Whisper sobre TODAS las oraciones, sin cambiar nada
node plantilla/largos/make-largo.mjs <slug> --retomar "fragmento"   # rehace esas oraciones (varias tomas)
node plantilla/largos/retomar-dudosas.mjs <slug>         # después de --verificar: retoma las dudosas
```
Flags útiles: `--motor piper|chatterbox`, `--force-tts` (Shorts), `--no-whisper` (solo para pruebas: **nunca para publicar**),
`--no-check`, `--no-snapshot`, `--tomas N`.

Los renders y la voz con Chatterbox tardan: correrlos en segundo plano y no lanzar dos a la vez sobre el mismo video.

## 3. Voz: Chatterbox clonando a Daniela (motor por defecto)

- El motor se elige en `plantilla/voz.json` → `"motor": "chatterbox"` (por defecto desde 2026-12-12). Piper queda de respaldo
  con `--motor piper`. Código común: `plantilla/voz.mjs`. Sintetizador: `plantilla/chatterbox-tts.py`.
- Chatterbox corre con **su propio Python**: `plantilla/voces-chatterbox/.venv/Scripts/python.exe` (torch 2.6 + CUDA 12.4,
  GPU Quadro P3000). Referencia de la voz: `plantilla/voces-chatterbox/ref-daniela.wav`. No usar el python del sistema
  para Chatterbox ni instalarle cosas a ese venv sin necesidad. Instalación en una PC nueva: `plantilla/README.md` → Voz.
- Tiempo: ~10–15 s por línea. Un Short, 2–3 min de voz; un largo nuevo, ~1 h (después solo las oraciones que cambian).
- **Reproducible:** cada línea usa la semilla de `voz.json`; la misma frase da el mismo audio. Solo se regenera lo que cambió.

### Números: se escriben con cifras en la ficha, la voz los dice en palabras
Chatterbox lee mal las cifras (dijo «1949» por 1989). Por eso `numerosEnLetras()` de `plantilla/voz.mjs` las pasa a palabras
**solo en el texto que va a la voz**; el subtítulo y la pantalla siguen mostrando la cifra.
- «1989» → «mil novecientos ochenta y nueve» · «21 millones» → «veintiún millones» · «210.000» → «doscientos diez mil»
- «0,3 %» → «cero coma tres por ciento» · «3,125» → «tres coma ciento veinticinco» · «en 2021 Coinbase» → «dos mil veintiuno»
- Las cifras pegadas a letras (`ERC-20`, `L1`, `secp256k1`, `BIP-360`) **no** se convierten: necesitan una entrada en los
  mapas de pronunciación.
- En las fichas usar cifras normales (miles con punto, decimales con coma). Ya no hace falta escribir los números con letras.

### Pronunciación
- `plantilla/pronunciacion.json` (y `plantilla/largos/pronunciacion.json` en los largos): cómo escribir, **solo para la voz**,
  palabras en inglés y siglas («blockchain» → «blocchéin»). Con Chatterbox se usan **sin los trucos propios de Piper**
  (palabras partidas como «pú blica», ñ escrita «ni»): eso lo filtra `mapaChatterbox()` solo.
- Lo que necesite solo Chatterbox va en `plantilla/pronunciacion-chatterbox.json`, que gana sobre los otros.
- Para probar una palabra: `node plantilla/make-video.mjs --pronunciacion <palabra>` → `videos/_pronunciacion/`.
  **El dueño del canal tiene que escuchar** cada entrada nueva antes de publicar.

## 4. Control de voz con Whisper (siempre, en Shorts y largos)

Cada corrida de `make-video.mjs` o `make-largo.mjs` controla la voz con Whisper (faster-whisper `medium`, local, CPU).
Lógica: `plantilla/largos/tomas-voz.py`, llamado desde `plantilla/verificar-voz.mjs`.

1. **Escucha** cada línea (Shorts) u oración (largos) nueva o cambiada y la compara con el texto de la ficha.
2. **Compara palabra por palabra.** Antes de comparar, los números de los dos lados (ficha y lo que oyó Whisper) se pasan a
   palabras con la misma función, así que **un número mal dicho cuenta como error**. No cuentan como error: el voseo que
   Whisper pasa a «tú», palabras cortas de enlace (y, de, el…) y los nombres en inglés de `plantilla/largos/verificacion.json`.
3. **Si falta alguna palabra**, rehace esa línea oración por oración: hasta 6 tomas (`--tomas N`) con Chatterbox, cada
   una con otra semilla, y se queda con la mejor. **Nunca reemplaza una toma por otra peor.** Con Chatterbox carga el modelo
   una sola vez para todas las tomas.
4. Con Chatterbox, si Whisper oye bastante más de lo que dice el texto, marca «(audio de más)» (a veces balbucea al final)
   y también lo rehace.
5. **Recuerda lo ya verificado** en `videos/<slug>/verificacion-voz.json` (mismo wav y mismo texto = no lo vuelve a escuchar).
6. **Lo que sigue dudoso** queda en `videos/<slug>/voz-dudosas.txt` (largos: `videos/_largos/<slug>/voz-dudosas.txt`), con el
   texto y lo que se oyó, y en la columna Notas del CHECKLIST (🎧). La consola termina con `⚠ VOZ: …`.

**Qué hacer con las dudosas:**
- Escuchar el wav indicado. Si en realidad suena bien (Whisper escribió mal un nombre propio), dejarlo y, si es un nombre en
  inglés que va a repetirse, sumarlo a `plantilla/largos/verificacion.json` (nunca palabras en español).
- Si suena mal: en largos, `--retomar "fragmento"`; si después de 2–3 intentos sigue fallando, **reescribir la frase** en la
  ficha con otras palabras (ver casos en la BITACORA) y volver a generar.
- Un video **no se publica** con dudosas sin escuchar. Whisper no controla la entonación: al menos el dueño mira el render.

## 5. Flujo para producir un video

1. Leer `plantilla/BITACORA.md` y la sección del plan que corresponda (`PLAN-REDES.md`, etc.).
2. Escribir o revisar la ficha. Reglas: español rioplatense con voseo, cada término nuevo se define, ninguna recomendación de
   compra ni precios, cifras solo verificables (cotejar con «Datos verificados» de `PLAN-REDES.md`), ~110–130 caracteres
   de voz por escena en los Shorts, los `cue` en el mismo orden en que los dice la voz.
3. `node plantilla/validar-fichas.mjs <slug>` → corregir errores y avisos.
4. `make-video.mjs <slug>` (o `make-largo.mjs`) → revisar:
   - la salida de Whisper y `voz-dudosas.txt` (sección 4);
   - `videos/<slug>/snapshots/contact-sheet.jpg`: textos que se pisan, visuales chicos, avisos `⚠` del builder;
   - que el Short no pase de 60 s (Chatterbox habla un poco más lento que Piper).
5. `--render` en segundo plano → `salida/<slug>.mp4`, `.youtube.txt` y `.miniatura.png`.
6. El dueño lo mira. Cuando lo aprueba: `"revisado": true` en la ficha y `--checklist`.
7. Al subirlo (`SUBIR-A-YOUTUBE.md`): fila en `publicacion.csv` con fecha, hora e id; mp4 + txt + miniatura a
   `salida/subidos/` (largos: `salida/largos/subidos/`); `--checklist` de los dos scripts. Y **sumarlo a su lista de
   reproducción de YouTube en su lugar**: curso básico → «Cripto desde cero: el curso básico, en orden»; cada red →
   «<Red> a fondo», primero los largos y después los Shorts en el orden de `temas/temas.csv`. Las listas están en orden
   manual; ids y cómo reordenar en `SUBIR-A-YOUTUBE.md` → «Listas de reproducción».
8. La descripción de YouTube agrega sola el crédito de la voz según el motor con el que se generó ese video. No sacarlo:
   la voz de Daniela es CC BY-SA 4.0.

## 6. Git

- Se versionan las fichas, `plantilla/`, `salida/*.youtube.txt` y las miniaturas. No se versionan los mp4, `videos/*/assets/`,
  renders, snapshots, `videos/_*/` ni los modelos (`plantilla/voces-piper/`, `plantilla/voces-chatterbox/.venv/`).
- Los scripts de Python escriben CRLF en Windows y el repo usa LF: escribir en modo binario o convertir a LF.
- Commit y push solo cuando el dueño lo pide.
