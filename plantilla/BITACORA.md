# Bitácora de producción

Problemas encontrados al generar videos, cómo se resolvieron y qué conviene hacer la próxima vez.
**Leer antes de arrancar un tema nuevo y sumar una entrada cada vez que algo falle o se mejore.**

## Flujo que funciona (2026-10-12, heredado de VidesoEjercicios + primer video)

1. `node plantilla/make-video.mjs <slug> --info` → fila del CSV, tema anterior y siguiente.
2. Escribir `temas/<slug>.json`: guion de voz por escenas (una idea por video, términos definidos la primera vez, voseo,
   ~110–130 caracteres por escena) → visuales con el kit → `youtube` (usar `{{DESLINDE}}` y `{{SIGUIENTE}}`, así no hay
   que pegar ni escapar el deslinde) → `miniatura`.
   Ojo: en Git Bash de Windows dos heredocs seguidos en un mismo comando pueden romperse → un heredoc por comando, o
   escribir el archivo con la herramienta de escritura / un script.
3. `make-video <slug>` → mirar `videos/<slug>/snapshots/contact-sheet.jpg` y los `⚠` del builder. Corregir lo que se pisa
   o queda chico.
4. `--render` **en segundo plano** (~2–3 min). Mientras renderiza, preparar la ficha del próximo tema.
5. Resumen corto al dueño del canal. Cuando aprueba: `"revisado": true` + `--checklist`. Los publicados los mueve él a `salida/subidos/`.

## Problemas y soluciones

| Fecha | Tema | Problema | Solución / regla |
|---|---|---|---|
| 10-11 | (heredado) | En Git Bash dos heredocs en un mismo comando se rompen | un heredoc por comando o escribir el script a un archivo |
| 10-11 | (heredado) | Cambiar la descripción de YouTube marcaba el video como desactualizado | `contentHash` ignora `youtube`, `miniatura`, `notas`, `revisado` |
| 10-11 | (heredado) | Piper/Kokoro no dan tiempos por palabra | elementos por `at`, `cue` (posición estimada en el texto) o cada ~1,3 s |
| 10-11 | (heredado) | Animaciones "hasta el final" alargaban la escena | `until: "end"` se expande **después** de medir la voz |
| 10-11 | (heredado) | Labels cerca del piso pisaban el subtítulo | zona visual hasta y = 1560; subtítulo desde 1600; nada en el medio |
| 10-12 | (heredado) | Voz de 4 líneas desborda el subtítulo | máx. 3 líneas por `vo` (ver entrada de plata-en-el-banco: ideal ≤ 120) |
| 10-12 | (heredado) | Kokoro robótico, Edge TTS 403 | Piper + Daniela es_AR (aprobada), crédito CC BY-SA automático |
| 10-12 | (heredado) | Render bloqueaba el trabajo | `--render` en segundo plano y preparar el próximo mientras tanto |
| 10-12 | (kit) | El registry de HyperFrames no tiene un set de íconos inline reutilizable (sí primitivas: trazo dibujado, check) | íconos propios en `iconos.mjs`; las primitivas se reprodujeron inline (draw, tick, pop) |
| 10-12 | (kit) | Con mucho lugar libre los visuales quedaban chicos para el celular | auto-ajuste `--fit`: achica si no entra, agranda hasta 1,3× si sobra (sin pasar 1040 px de ancho) |
| 10-12 | (kit) | Con textos largos el visual pisaría el subtítulo | la zona visual se calcula según el alto del título/bajada y el contenido se achica solo |
| 10-12 | que-es-el-dinero | Comparación: columnas de ~480 px con letra 36 se leían chico | ítems 42 px, títulos 52 px; máx. 3 ítems cortos por lado |
| 10-12 | (snapshot) | `hyperframes snapshot` agrega un cuadro "end-of-timeline" con un tiempo propio (menor al total) | ignorarlo: el total real es `data-duration`; el último snapshot por escena es el que vale |
| 10-12 | (identidad) | El dueño eligió la identidad B "Noche Dorada" | `activa.txt` = `b-noche-dorada`; el render guarda la identidad (`renderHash`) → cambiarla marca los videos como desactualizados |
| 10-12 | (voz) | Daniela lee mal palabras en inglés (Bitcoin, blockchain…) y no hay forma automática de verificarlo (Whisper en español = modelo de 3 GB) | `--pronunciacion` genera audios "tal cual / ajustada" en `videos/_pronunciacion/` para que el dueño escuche y elija |
| 10-12 | plata-en-el-banco, inflación | Con Inter 42 px, voces de 127–133 caracteres pasaron a 4 líneas y tocaron la barra de progreso | ideal ≤ ~120 caracteres; el builder avisa > 125 (revisar en el contact sheet) |
| 10-12 | que-es-una-criptomoneda | Comillas rectas en el título: Space Grotesk dibuja la de apertura como de cierre (”cripto”) | evitar comillas en `head`; en textos de cuerpo (Inter) se ven bien |
| 10-12 | (ícono bitcoin) | ₿ blanco sobre naranja = contraste 2,3:1 en el check | ₿ en color tinta (`--line`) |
| 10-12 | (5 videos) | Producir varios seguidos | escribir las fichas → un loop `make-video` sin render para revisar todos los contact sheets → corregir → loop con `--render` en segundo plano |
| 10-12 | (voz) | Pronunciación probada por el dueño: todas las del ajuste OK salvo Ethereum ("Ezérium") | Ethereum → "Etérium" (elegida entre 6 variantes) |
| 10-22 | temas 7–33 | Escribir todas las fichas juntas para que la producción siga aparte, sin voz ni render | `plantilla/validar-fichas.mjs` (buildIndex en carpeta temporal + reglas YouTube; ~19,5 caracteres de voz por segundo, calibrado con los videos 1–6). Plan en `PLAN-PRODUCCION.md` |
| 10-22 | (CSV) | La descripción de clave-publica-y-privada tenía ";" y se partía en dos columnas | campos con ";" van entre comillas (readCsv las soporta) |
| 10-22 | (voz) | Palabras nuevas: whitepaper, Satoshis, halving, altcoin, Stablecoin, ether, pendrive, shopping, CBU | agregadas a `pronunciacion.json`, **pendiente que el dueño las escuche**. En Windows `Halving.wav` pisa a `halving.wav` (mismo nombre sin mayúsculas): da igual, suenan igual |
| 10-18 | descripcion_inicial | Video de presentación del canal, más largo que los temas | 14 escenas → ~92 s sin problemas de layout; va primero en `temas.csv` (nivel "Bienvenida") y su cierre apunta a ¿Qué es el dinero? |
| 10-31 | 34-59 | Segunda tanda (26 videos de la charla, ver `PLAN-NUEVOS-VIDEOS.md`) | Voz: la "r" suave antes de consonante se perdía (servidor, participar…). Prueba A/B de oído: partir la palabra tras la r ("ser vidor") mejora; "ll"→"y" no hace falta. Regla automática en `vozText` (palabras de 5+ letras, excluye rr/rl/rh). Cierres con título entre ¿? no llevan punto extra. Lanzar `make-video` en paralelo pisa `hyperframes init`: correr de a uno |
| 11-01 | largos | Serie de videos largos 16:9 (`PLAN-REDES.md`) | Plantilla aparte en `plantilla/largos/` para no tocar los Shorts: voz por oración, un proyecto por capítulo, audio armado aparte. `phonemize` de Piper deja revisar cómo lee números sin escuchar: años, miles y decimales salen bien. 272 oraciones ≈ 9 min de voz |
| 11-01 | largos | Con `cue` en oraciones largas, 31 escenas quedaban con el escenario vacío entre 4 y 14 s: el contact sheet no lo muestra porque captura el final de cada escena | `MAX_VACIO`: el primer elemento entra como mucho a los 2 s, el resto sigue atado a su cue |
| 11-01 | largos | Un `cat` suelto en un comando en segundo plano quedó esperando stdin y frenó el render sin avisar | correr los procesos largos con `< /dev/null` y confirmar que arrancaron (que exista el log) |
| 11-30 | bitcoin-1-historia | El dueño escuchó «hay una ped» (era «red») y «dueño» con la ñ mal, con el texto bien escrito. `phonemize` daba los fonemas correctos: el error es de la síntesis, y **Piper es aleatorio** (la misma frase sale bien o mal según la toma; Whisper oyó «red» 1 de cada 3 veces, también «app», «perla», «peli») | 1) Palabra que falla siempre: reescribirla solo para la voz en `plantilla/largos/pronunciacion.json`, eligiendo entre variantes con Whisper (`dueño` → `duenio`: salió bien en todos los contextos; «dueñio», «duéño» y «due ño» no). 2) Oración puntual: `--retomar "fragmento"` genera hasta 6 tomas (`--tomas N`) y Whisper elige la que se entiende (`tomas-voz.py`, faster-whisper medium ya en caché). 3) `--verificar` transcribe todas las oraciones y lista las dudosas. Ninguna reescritura de «red» funcionó siempre (rred, réd, comas): ahí solo sirven las tomas. 4) «reglas» salía «velas» siempre: la s final se come la r siguiente. Regla automática en `vozText` de los largos: «s r» → «h r» (h muda), 10/12 bien contra 0/8 |
| 11-30 | bitcoin-2-tecnico | `--verificar` marcó 171 de 262 oraciones, casi todas falsos avisos (cifras, siglas, voseo → «tú»). Filtrando las que solo fallan en números o términos técnicos quedaron 105: `--retomar` dejó 31 perfectas y mejoró la mayoría (~70 min con 6 tomas) | `saldo` → «sal do» (siempre se oía «salo»; 3/4 bien). Sin arreglo por escritura: «agrega» (se oye «agreda/vereda») y «cinco ideas» (Whisper oye «cinco días», puede ser error suyo). Para filtrar falsos avisos: mirar `faltan` en `tomas_meta.json` |
| 12-01 | bitcoin-2-tecnico | El render se colgó 5,6 h en el capítulo 7: la PC se suspendió y al volver Chrome falló con `ERR_NETWORK_CHANGED` | volver a correr `--render`: retoma desde el capítulo que falló (los hechos quedan en `render.json`). Para renders largos, que la PC no se suspenda |
| 12-02 | ethereum-1-historia | `--verificar` marcó 143 de 225 oraciones; filtrando cifras, nombres y voseo quedaron 100 (`plantilla/largos/retomar-dudosas.mjs`: `faltan` de `tomas_meta.json` menos una lista de palabras a ignorar → un `--retomar` por oración). Con 6 tomas: 30 perfectas y casi todas mejores (~1 h 40 con la PC despierta). «red» sigue siendo la que más falla; «ether» Whisper lo oye «íter/éter» (falso aviso). La PC se suspendió de noche y frenó el proceso horas | Oraciones cortas que ninguna toma arregla: reescribirlas («Resumamos» → «En resumen», «homebanking» → «la cuenta de un banco», «llevó años» → «tardó años», «Son reglas» → «Son condiciones», «vinieron» → «llegaron»): 5/5 perfectas. Para procesos largos, mantener la PC despierta (`SetThreadExecutionState` desde PowerShell, sin tocar la configuración) |
| 12-03 | (todos) | La pronunciación es lo que más afecta a los videos y el control con Whisper era manual y solo de los largos | `plantilla/verificar-voz.mjs` + `largos/tomas-voz.py`: corre siempre en Shorts y largos, rehace lo que no se entiende y deja `voz-dudosas.txt`. HyperFrames actualizado de 0.8.150 a 0.10.10 (desde esta versión `snapshot` necesita `--output snapshots`: sin eso no hay hoja de capturas ni miniatura, y no da error) |
| 12-03 | red-eth, capas 2 | Con el control automático quedan muchas dudosas (Ethereum 25/43 escenas, largo de Capas 2 53/226, sus Shorts 16/35): repetir tomas no alcanza. «gas» falla casi siempre (se oye «dash», «vas», «edas») y cambiar `noise_scale`/`noise_w_scale`/velocidad no ayuda | Probado: «gás,» con coma sube de 1/8 a 6/8, **sin aplicar** hasta que el dueño la escuche. Para frases que fallan siempre, reescribirlas |
| 12-04 | polygon | Daniela lee «POL» en mayúsculas como cualquier cosa («prevelia») y a «Polygon» le comía la g | Probadas variantes con Whisper: `POL` → «pol»; `Polygon` → «Poli gon» (8/8; «Póligon», «Pólygon» y «Polígon» casi nunca) |
| 12-04 | polygon | Errores que cambian el sentido: «Nunca des tu frase semilla» → «Nunca es…», «Jamás compartas» → «¿Qué más compartas?»; «migrar» → «mirar»; «validan» → «valían/salían» | Reescribir la frase y volver a generar. Evitar en la voz «migrar», «validan» y empezar un aviso con «Nunca/Jamás» |
| 12-05 | Shorts de Bitcoin | 6 escenas dudosas en la primera pasada («dueño», «bloques grandes», «revisá», «firmaba», «red», «error más grave») y otras nuevas al regenerar | Reescribir la frase y volver a generar, hasta 3 pasadas: quedaron los 3 sin dudas. Funcionó: «no hay un jefe», «fijate», «usaba el nombre», «miles de computadoras», «una falla muy seria», «desaparecer» (por «irte»), «quizás» (por «puede ser») |
| 12-06 | redes (Solana a Hyperliquid) | Al revisar lo planificado aparecieron datos mal citados (87 % de memecoins, «más de la mitad» del USDT, 131 M que «recibieron» tokens), formas de tú («confías», «recuerda»), cifras en dígitos en la voz, `proximo` de los largos con solo el nombre de la red e ítems que aparecían en otro orden que la voz | Antes de producir: cotejar cada cifra con «Datos verificados» de PLAN-REDES.md, buscar formas de tú, escribir los números con letras y hacer que los cues de cada lista sigan el orden de la voz. Los scripts en Python escriben CRLF en Windows: el repo usa LF, así que hay que escribir en modo binario o convertir a LF después |

| 12-12 | (todos) | Piper suena robótico; se probaron Edge, Kokoro y Chatterbox (`videos/_prueba-voces/`) y de oído ganó **Chatterbox clonando a Daniela**. Su único problema fue leer mal las cifras (1989 → «1949»), y el control de Whisper no lo veía porque ignoraba los números | Chatterbox integrado como segundo motor (`plantilla/voz.json`, `voz.mjs`, `chatterbox-tts.py`, `--motor`), con los números pasados a palabras solo para la voz y Whisper comparando números. Prueba con `red-btc-antes-de-bitcoin` aprobada por el dueño («quedó perfecto»): **Chatterbox es el motor por defecto** (`"motor": "chatterbox"`); Piper queda con `--motor piper`. Los números ya no hace falta escribirlos con letras en las fichas |

## Pendientes / ideas

- Palabras nuevas en inglés: sumarlas a `pronunciacion.json` y pasarle el audio de `--pronunciacion <palabra>` al dueño antes de renderizar.
- Kind posible a futuro: "números" (un dato verificable grande, ej. 21.000.000) y "línea de tiempo" (2008 → 2009 → hoy).
