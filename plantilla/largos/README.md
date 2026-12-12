# Plantilla de videos largos (1920×1080)

Convive con los Shorts sin tocarlos: los Shorts siguen en `temas/`, `plantilla/make-video.mjs` y `salida/`. Temario y reglas: `PLAN-REDES.md`.

```
largos/<slug>.json          ← ficha (lo único que se escribe a mano)
plantilla/largos/           ← make-largo.mjs, kit-largo.mjs, runtime-largo.js, styles-largo.css, pronunciacion.json
videos/_largos/<slug>/      ← voz, un proyecto HyperFrames por capítulo y audio final (no va a git)
salida/largos/<slug>.mp4    ← video final, + .youtube.txt con los capítulos + .miniatura.png de 1280×720
CHECKLIST-LARGOS.md         ← estado (autogenerado)
```

## Comandos

| Comando | Qué hace |
|---|---|
| `node plantilla/largos/make-largo.mjs <slug> --info` | duración estimada por capítulo, sin voz ni render |
| `node plantilla/largos/make-largo.mjs <slug>` | voz de las oraciones nuevas → capítulos → check → snapshots → miniatura |
| `… <slug> --cap 3` | lo mismo, check y snapshots solo del capítulo 3 |
| `… <slug> --render` | además renderiza los capítulos que cambiaron y arma el mp4 (**en segundo plano**) |
| `… --checklist` | regenera `CHECKLIST-LARGOS.md` |
| `… <slug> --verificar` | transcribe **todas** las oraciones con Whisper y lista las que no se entienden (no cambia nada; ~20 min) |
| `node plantilla/largos/retomar-dudosas.mjs <slug>` | después de `--verificar`: retoma todas las oraciones con palabras comunes mal oídas (ignora nombres y voseo; los números sí cuentan) |
| `… <slug> --retomar "fragmento"` | rehace las oraciones que contienen el fragmento: varias tomas, Whisper elige la buena (se puede repetir; `--tomas N`, por defecto 6) |

Flags: `--no-check`, `--no-snapshot`, `--draft`, `--no-whisper`.

**El control de voz con Whisper corre siempre** al generar el video: escucha las oraciones nuevas o cambiadas, rehace las
que no se entienden y deja lo dudoso en `videos/_largos/<slug>/voz-dudosas.txt`. `--verificar` y `--retomar` quedan para
revisar o insistir a mano. La primera vez sobre un video ya hecho escucha todas sus oraciones (puede tardar más de una hora).

## Por qué es distinto a los Shorts

- **Motor de voz:** el de `plantilla/voz.json` (Piper o Chatterbox clonando a Daniela), o `--motor piper|chatterbox`. Ver `plantilla/README.md` → Voz.
- **Voz por oración:** cambiar una frase regenera solo esa frase. Los `cue` y los subtítulos usan tiempos reales de cada oración.
- **Un proyecto por capítulo:** si falla un render o cambiás un capítulo, se rehace solo ese. Cada capítulo dura segundos enteros, así los cuadros son exactos.
- **Audio aparte:** voz colocada por muestra + música en loop con crossfade, y se une al final con el video. No se puede desincronizar.
- **Sin límite de largo:** una escena de más de 60 s da aviso, porque una imagen no aguanta tanto. Conviene 15–40 s.

## Ficha

```jsonc
{
  "slug": "bitcoin-1-historia", "titulo": "…", "red": "Bitcoin", "parte": "Parte 1 de 2",
  "color": "#F7931A",           // color de la red: número de capítulo, ficha, barras
  "proximo": "…", "revisado": false, "musicVolume": 0.09,
  "miniatura": { "ticker": "₿", "titulo": ["Bitcoin", "**de punta**"], "sello": "Historia" },
  "youtube": { "titulo": "…", "descripcion": "… {{CAPITULOS}} … {{SIGUIENTE}} … {{DESLINDE}} …\n\n#hashtags", "tags": [] },
  "capitulos": [
    { "titulo": "…", "sub": "…", "icono": "…", "nerd": false, "vo": "Voz de la portada del capítulo.",
      "escenas": [ { "kind": "…", "head": "Título de la escena", "small": "bajada opcional", "vo": "Voz…", "…": "…" } ] }
  ]
}
```

El primer capítulo lleva `"portada": { "kicker", "titulo": [], "sub", "ticker", "vo" }`. `"nerd": true` agrega la marca MODO TÉCNICO.
`{{CAPITULOS}}` se reemplaza por los tiempos reales para YouTube.

Tiempos: cada elemento acepta `"cue": "palabras de la voz"` (lo más usado) o `"at": segundos`; sin nada se reparte a lo largo de la voz. El texto acepta `**acento**`. Evitá comillas dobles dentro de la voz.

## Kit de escenas

| Kind | Para qué | Campos |
|---|---|---|
| `ideas` | Lista corta con ícono (usar poco) | `icono`, `items[{text, detalle, icono}]` |
| `analogia` | A y B, con símbolo | `a`, `simbolo`, `b` (`icono`, `label`, `detalle`), `nota` |
| `flujo` | Pasos en horizontal, con token | `nodos[{icono, label, detalle}]`, `token{icono o ticker}`, `nota` |
| `comparacion` | 2–3 columnas, o veredicto | `cols[{titulo, icono, marca: si/no, tono: si/no, items}]` |
| `tabla` | Filas que aparecen | `cols[]`, `filas[{celdas[]}]`, `resaltar` |
| `linea` | Línea de tiempo (hasta 6) | `eventos[{fecha, titulo, detalle}]` |
| `dato` | Número grande, se anima si es entero | `datos[{valor, etiqueta}]`, `nota` |
| `cita` | Texto citado; `estilo: oscura` o papel | `fuente`, `texto`, `traduccion` |
| `cadena` | Bloques con hashes reales y rotura | `bloques[{altura, datos}]`, `rompe{i, datos, cue}`, `nota` |
| `fork` | Cadena que se parte | `comun`, `ramas[{nombre, detalle, n, tono, muere}]` |
| `hash` | SHA-256 real de cada texto | `ejemplos[{texto}]` |
| `minado` | Búsqueda real del nonce | `texto`, `ceros`, `objetivo`, `intentos`, `ganador` |
| `header` | Campos con ancho por bytes | `campos[{nombre, bytes, detalle}]` |
| `arbol` | Árbol de Merkle real de 4 hojas | `cues{hojas, pares, raiz}`, `camino{cue}` |
| `barras` | Barras verticales | `barras[{label, valor, texto, actual, futuro}]`, `nota` |
| `utxo` | Entradas → transacción → salidas | `entradas`, `salidas[{monto, label, tipo: vuelto/comision}]`, `caja`, `cajaTexto` |
| `red` | Red de nodos: onda o caídas | `nodos`, `semilla`, `onda{cue}`, `caida{cue, nodos[]}`, `notas[]` |
| `codigo` | Terminal | `titulo`, `lineas[{text, tono: dim/ok/warn}]`, `nota` |
| `capas` | Capas en el orden escrito | `capas[{titulo, detalle, icono, color}]` |
| `monedas` | Fichas de la red | `monedas[{ticker, color, nombre, rol}]` |
| `glosario` | Términos | `terminos[{termino, definicion}]` |
| `alerta` | Riesgo | `titulo`, `items[]`, `consejo` |
| `cierre` | Resumen y próximo video | `resumen[]`, `proximoCue` |

## Pasos para una red nueva

1. Verificar los datos con búsqueda y anotarlos en `PLAN-REDES.md`.
2. Escribir la ficha y correr `--info`. Regla: 17,7 caracteres de voz ≈ 1 segundo, pausas incluidas (medido en Bitcoin).
3. Sumar los términos nuevos a `plantilla/largos/pronunciacion.json`.
4. Correr `make-largo` y mirar `videos/_largos/<slug>/cap-NN/snapshots/contact-sheet*.jpg`, y los `⚠` por cada `cue` que no aparece en la voz.
5. Correr `--render` en segundo plano.
6. Sumar a la BITÁCORA lo que haya salido mal.

Para revisar cómo lee Daniela sin escuchar: `PiperVoice.load(modelo).phonemize(texto)` devuelve los fonemas. Sirve para números y siglas; igual hace falta que el dueño lo escuche.

## Cuando una palabra suena mal (texto bien, audio mal)

Ejemplo real: en `bitcoin-1-historia` Daniela decía «hay una **ped**» en vez de «red», y «dueño» sin la ñ. Los fonemas estaban bien:
el problema es que **Piper sintetiza con azar**, así que la misma oración puede salir bien en una toma y mal en otra. Por eso:

1. **Confirmar:** `node plantilla/largos/make-largo.mjs <slug> --verificar` transcribe cada oración con Whisper (local, `tomas-voz.py`)
   y marca con ✗ las que no coinciden con la ficha. Hay muchos falsos avisos (Whisper escribe números con cifras, pasa el voseo
   a «tú» y destroza los nombres en inglés): buscar palabras comunes mal oídas que se repiten. En Bitcoin 1 fueron «red» → «app»,
   «grada», «perca» y «reglas» → «velas»: la «r» suave de Daniela.
2. **Si la palabra falla siempre** (en varias oraciones o tomas): sumar una forma escrita solo para la voz en `pronunciacion.json`
   (el subtítulo sigue mostrando el texto original). Elegir entre variantes con Whisper, no a ciegas: `dueño` → `duenio` funcionó
   en todos los contextos; `dueñio`, `duéño` y `due ño` no.
3. **Si falla una oración puntual** (como «red», que ninguna reescritura arregla siempre):
   `node plantilla/largos/make-largo.mjs <slug> --retomar "Hay una red que funciona"` genera hasta 6 tomas y se queda con la que
   Whisper entiende igual a la ficha. La toma actual compite con las nuevas, así que nunca se cambia por una peor.
   Se puede repetir `--retomar` (ej. `--retomar " red" --retomar "reglas"`) y subir `--tomas 10`.
4. **Reglas automáticas en `vozText`** (solo afectan la voz): la «r» suave antes de consonante parte la palabra («ser vidor»,
   igual que en los Shorts) y la «s» final antes de una palabra con «r» se escribe «h» («lah reglas», «se leh rechaza»): sin eso,
   Daniela se come la r y se oye «las velas».
5. `--render` rehace solo los capítulos cuya voz cambió (cambian las duraciones y, con ellas, el hash del capítulo).

La toma elegida queda guardada con el mismo nombre (`assets/voice/<hash>.wav`), así que no se pierde al volver a correr `make-largo`.
Si se borra `videos/_largos/<slug>/` o cambia el texto de la oración, hay que volver a `--retomar`.
