# Subir videos a YouTube — machete

Resumen práctico del skill `youtube-upload`. La guía completa (configuración de Google Cloud, auditoría y errores) está en
`C:\Users\nesto\.claude\skills\youtube-upload\README.md`.

> También podés pedírselo a Claude: *"subí que-es-bitcoin a YouTube"*. Claude corre el `--dry-run`, te muestra los datos y sube cuando confirmes.

---

## ⭐ Subir desde el navegador, sin el script (usado el 5/12/2026)

En la PC de `nestor` no está instalado el skill `youtube-upload`. Se subieron y programaron **14 Shorts** solo con Claude in
Chrome, en una tanda. Pedido a Claude: *"subí y programá los Shorts de <red> desde Studio"*.

**Límite:** la carga directa (`file_upload`) acepta **hasta 10 MB**: alcanza para Shorts (6–8 MB). Para los largos
(~120 MB) se usa el servidor local de abajo.

### Publicar al momento, sin programar (usado el 5/12/2026 con los Shorts de Bitcoin)

Solo cuando el dueño lo pide. Igual que arriba (`await up(slug)` y la coma), pero en Visibilidad: **esperar «Comprobaciones
completadas. No se han encontrado problemas»** (5 a 10 min), elegir `[name=PUBLIC]` y Publicar. Si se publica antes, Studio
advierte que el video puede quedar limitado o retirado. Después confirmar «Público» en la pestaña Shorts y anotar en
`publicacion.csv` con `publico=si`. Si la captura de pantalla de Chrome no responde, `javascript_tool` sigue funcionando.

### Largos (más de 10 MB): servidor local

Método tomado de VidesoEjercicios; usado el 5/12/2026 con Capas 2 y Polygon.

1. `python plantilla/studio-server.py <slug> [<slug>…]` en segundo plano. Sirve solo esos mp4, miniaturas y textos, en
   `127.0.0.1:8765`, y solo a `studio.youtube.com`.
2. En Studio, con `plantilla/studio-helpers.js` pegado: Crear → Subir vídeos → `await up(slug)` → escribir una coma →
   `vis()` → fecha y hora (`12:00`) → Programar. `up` toma video, miniatura y textos del servidor.
3. Con el primero subiendo se puede cargar el siguiente desde la misma pestaña.
4. La subida tarda (unos 45 min los dos juntos el 5/12). **No cerrar ni recargar la pestaña** hasta que termine.
5. Cortar el servidor.

Si Chrome bloquea el `fetch` a localhost (en VidesoEjercicios pasó algunas veces), el dueño arrastra el archivo a Studio.

**Pasos** (las funciones están en `plantilla/studio-helpers.js`; ahí está el orden de uso):
1. Cargar en la página los `.youtube.txt` de toda la tanda de una sola vez: título, descripción y etiquetas se copian exactos.
2. Por video: mp4 → `fill(slug)` → escribir una coma (cierra las etiquetas) → miniatura → `vis()` → fecha y hora → Programar.
3. `fill` marca «no es para niños». La categoría Educación ya viene por defecto.
4. Al terminar, revisar **Contenido → Shorts**: todos «Programado», con su fecha, sin huecos ni días repetidos.
5. Mover mp4 + txt + miniatura a `salida/subidos/`, sumar las filas a `publicacion.csv` (con el id) y correr
   `node plantilla/make-video.mjs --checklist` y `node plantilla/make-informacion.mjs`.
6. Sumar cada video a su **lista de reproducción** en su lugar (ver «Listas de reproducción» más abajo).

**Trampas vistas:**
- **No recargar** la pestaña a mitad de tanda (se pierden las funciones y los textos). Abrir cada subida con Crear → Subir vídeos.
- **Hora:** clic en el campo, Ctrl+A, `18:00` y clic fuera. Sin eso queda 0:00. Controlarla antes de Programar.
- **Zona horaria:** si no se toca, queda la local (GMT-0300).
- Al programar aparece una de tres ventanas: «Se ha programado», «Se está procesando» o «Se está subiendo». Las tres valen,
  pero con la última **no cerrar la pestaña** hasta que termine.
- El aviso «Aún estamos comprobando tu contenido» se cierra con «Entendido»; revisar la columna Avisos antes de la fecha.

**Tanda grande del 13/12/2026 (43 videos: 40 Shorts + 3 largos, todo por el servidor local).** Lo que se aprendió:
- Con el servidor local también se suben los Shorts: un solo método para todo. Dos videos por cada pedido a Claude
  (con cuatro se cortó por tiempo).
- Por video: `abrir()` (cierra la confirmación anterior y abre Crear → Subir vídeos) → `up(slug)` → coma → `vis()` →
  enfocar la fecha por JS y escribirla con el teclado (`27 dic 2026` + Enter) → enfocar la hora por JS y escribirla
  (`18:00`) → clic en el título «Visibilidad» → `fin(slug, fecha, hora)`. Poner fecha u hora **solo por JS no funciona**.
- `fin` controla fecha y hora, toca Programar, cierra «Aún estamos comprobando» con «Entendido» y **espera la confirmación
  que diga esa fecha** («26 de diciembre de 2026 a las 18:00»). Ojo: las ventanas de confirmación de videos anteriores
  quedan en la página aunque no se vean; si se busca «Se ha programado» sin mirar la fecha, se toma una vieja y el video
  queda como **borrador**. Pasó con `red-btc-primera-transaccion`: se arregló con «Editar borrador» → Visibilidad → Programar.
- Al terminar, **revisar Contenido → Shorts y Contenido → Vídeos** buscando «Borrador» y huecos en las fechas, y sacar de
  ahí los ids que falten.

**Tanda del 16/12/2026 (22 videos: Tron, XRP Ledger y TON con sus Shorts, y el largo de Cardano).** Las funciones `abrir`,
`fin`, `focoFecha`, `focoHora`, `cerrarConf`, `esperarSubida` y `elegir` ya están en `plantilla/studio-helpers.js`.
- Con `browser_batch` entran de 2 a 4 Shorts por pedido (cada uno: `abrir`+`up` → coma → `vis`+`focoFecha` → fecha + Enter →
  `focoHora` → hora → clic en «Visibilidad» → `fin`).
- **Trampa nueva:** la ventana «Se está subiendo» del video anterior **vuelve a aparecer** sobre la subida siguiente y se lleva
  lo que se escribe (la hora queda en 0:00; `fin` lo detecta y no programa). Si se toca su «Cerrar» con otra subida abierta,
  **se cierra también esa subida y se cancela** (pasó dos veces: hubo que subir de nuevo). Por eso `fin` espera a que termine
  la subida antes de cerrar la confirmación, y recién después se abre el siguiente.
- **Largos:** `fin(slug, fecha, '12:00', false)` y después `esperarSubida()` varias veces hasta «terminó» (cada llamada a JS
  tiene que durar menos de 45 s). Unos 5–8 min por largo de ~90 MB.
- **Listas nuevas** (Crear → Nueva lista de reproducción): título y descripción, Visibilidad Pública, orden **«Ordenados
  manualmente en YouTube»**, «Añadir vídeos» → `elegir([...slugs en orden])` → Hecho → Crear. El orden en que se tildan es el
  orden de la lista: no hace falta reordenar.

## Listas de reproducción (desde el 13/12/2026)

Todo video que se sube **va también a su lista**, en su lugar. Las listas son públicas y están en **orden manual**: el
orden automático de YouTube («fecha de publicación») no ordena bien los videos programados, así que no sirve.

| Lista | Id | Qué lleva, en este orden |
|---|---|---|
| Cripto desde cero: el curso básico, en orden | `PLNzGdDPvo1GU` | los 59 Shorts del curso básico, en el orden de `temas/temas.csv` (de `descripcion_inicial` a `cinco-ideas-para-llevarte`) |
| Bitcoin a fondo: los videos largos y todos los Shorts | `PLejAeNTL3rQs` | `bitcoin-1-historia`, `bitcoin-2-tecnico` y después los Shorts `red-btc-*` |
| Ethereum a fondo: los videos largos y todos los Shorts | `PLFsNL80irDi8` | `ethereum-1-historia`, `ethereum-2-tecnico` y los `red-eth-*` |
| Capas 2 de Ethereum a fondo: el video largo y todos los Shorts | `PLbzQnXNuvixU` | `capas2-ethereum` y los `red-l2-*` |
| Polygon a fondo: el video largo y todos los Shorts | `PLAcUUj_DP77I` | `polygon` y los `red-pol-*` |
| Solana a fondo: los videos largos y todos los Shorts | `PLGeeAYXTzoU8` | `solana-1-historia`, `solana-2-tecnico` y los `red-sol-*` |
| BNB Chain a fondo: el video largo y todos los Shorts | `PLQdx4pZg-3zI` | `bnb-chain` y los `red-bnb-*` |
| Tron a fondo: el video largo y todos los Shorts | `PLc32H99QnWCI` | `tron` y los `red-trx-*` |
| XRP Ledger a fondo: el video largo y todos los Shorts | `PLW9umAuPJcYE` | `xrp-ledger` y los `red-xrp-*` |
| TON a fondo: el video largo y todos los Shorts | `PLX3K0U1MD5Fk` | `ton` y los `red-ton-*` |
| Cardano a fondo: el video largo y todos los Shorts | `PLIiaZZnLmCVU` | `cardano` y los `red-ada-*` |
| Polkadot a fondo: el video largo y todos los Shorts | `PLMY3kMM33If0` | `polkadot` y los `red-dot-*` |
| Avalanche a fondo: el video largo y todos los Shorts | `PLFB4Yn1AAtgg` | `avalanche` y los `red-avax-*` |
| Sui a fondo: el video largo y todos los Shorts | `PLbEiaWdpr42s` | `sui` y los `red-sui-*` |
| Hyperliquid a fondo: el video largo y todos los Shorts | `PLU60U-NDTVB8` | `hyperliquid` y los `red-hype-*` |
| Base a fondo: el video largo y todos los Shorts | `PLJHY3WvjCV1w` | `base` y los `red-bas-*` |
| Arbitrum a fondo: el video largo y todos los Shorts | `PLQn6ygkvr6d0` | `arbitrum` y los `red-arb-*` |
| Optimism a fondo: el video largo y todos los Shorts | `PLWec4JKJjXzY` | `optimism` y los `red-op-*` |
| Robinhood Chain a fondo: el video largo y todos los Shorts | `PLQtL_5VY1YqM` | `robinhood-chain` y los `red-hood-*` |
| zkSync a fondo: el video largo y todos los Shorts | `PLAcNaeQTQgzI` | `zksync` y los `red-zks-*` |
| Starknet a fondo: el video largo y todos los Shorts | `PLMsMLa_gNwiU` | `starknet` (por ahora solo el largo; los `red-strk-*` se suman al generarlos) |

Link de cada una: `https://www.youtube.com/playlist?list=<Id>`.

Los 4 Shorts cruzados `red-x-*` (§15 de `PLAN-REDES.md`) no van a ninguna lista de red: no pertenecen a una red en
particular y su cierre apunta a la serie completa. Quedaron subidos (5 al 8/4/2027) sin lista.

**Regla de orden:** primero los largos de la red (parte 1, parte 2), después sus Shorts en el orden de `temas/temas.csv`
(el mismo de `CHECKLIST.md`). Cuando se suma una red nueva se crea su lista con el mismo nombre («<Red> a fondo: …»).

**Cómo se hizo (y cómo sumar videos):**
- **Crear** (Studio → Contenido → Listas de reproducción → Nueva): título, descripción, Pública, «Añadir vídeos». El buscador
  de ese selector muestra 30 resultados y no encuentra todo (no encontró «El primer envío»): buscar por una palabra larga del
  título y, si no aparece, agregarlo después. En «Orden predeterminado de vídeos» elegir **«Ordenados manualmente en YouTube»**
  (así la lista nace en orden manual, como las anteriores). Descripción de las listas de red: «Serie «Las grandes redes»:
  <Red>. Primero el video largo y después los Shorts, en orden. Contenido educativo, no es consejo financiero.». También se
  puede crear desde el diálogo «Añadir a la lista de reproducción» → «Nueva lista de reproducción» (crea la lista con el video
  seleccionado ya adentro).
- **Agregar un video ya subido:** Contenido → Shorts (o Vídeos) → tildar el video → «Añadir a la lista de reproducción» →
  tildar la lista → Guardar. Queda **al final** de la lista.
- **Ordenar:** en youtube.com, la página de la lista (`/playlist?list=<Id>`), con «Ordenar: Manual». Menú ⋮ de cada video →
  «Mover al principio» / «Mover al final». Para dejar un video en el medio: «Mover al final» a los que tienen que ir
  después, en orden. Al final, revisar la lista entera.
- Un Short nuevo de una red que se sube al final de su tanda ya queda en su lugar; un largo nuevo hay que subirlo «al principio».

## Calendario de la serie de redes

Un video por día: **Shorts 18:00, largos 12:00** (Uruguay), como dice `PLAN-REDES.md`. Los ids están en `publicacion.csv`.

| Fecha (2026) | Video | Estado |
|---|---|---|
| 6 al 11/12 | 6 Shorts de Ethereum | programados |
| 12/12 | largo `capas2-ethereum` | programado |
| 13 al 17/12 | 5 Shorts de Capas 2 | programados |
| 18/12 | largo `polygon` | programado |
| 19 al 21/12 | 3 Shorts de Polygon | programados |
| 22 al 24/12 | 3 Shorts de Polygon (checkpoints, falla de 2021, red apagada) | programados el 13/12 |
| 25/12 al 7/1/2027 | 14 Shorts de Bitcoin (de antes-de-bitcoin a computacion-cuantica) | programados el 13/12 |
| 8 al 11/1/2027 | 4 Shorts de Ethereum (cryptokitties, tarifa base, ser validador, MEV) | programados el 13/12 |
| 12 al 14/1/2027 | 3 Shorts de Capas 2 (etapas, blobs, plasma) | programados el 13/12 |
| 15 y 16/1/2027 | largos `solana-1-historia` y `solana-2-tecnico` (12:00) | programados el 13/12 |
| 17 al 25/1/2027 | 9 Shorts de Solana | programados el 13/12 |
| 26/1/2027 | largo `bnb-chain` (12:00) | programado el 13/12 |
| 27/1 al 2/2/2027 | 7 Shorts de BNB Chain | programados el 13/12 |
| 3/2/2027 | largo `tron` (12:00) | programado el 16/12 |
| 4 al 9/2/2027 | 6 Shorts de Tron | programados el 16/12 |
| 10/2/2027 | largo `xrp-ledger` (12:00) | programado el 16/12 |
| 11 al 16/2/2027 | 6 Shorts de XRP Ledger | programados el 16/12 |
| 17/2/2027 | largo `ton` (12:00) | programado el 16/12 |
| 18 al 23/2/2027 | 6 Shorts de TON | programados el 16/12 |
| 24/2/2027 | largo `cardano` (12:00) | programado el 16/12 |
| 25/2 al 3/3/2027 | 7 Shorts de Cardano (`red-ada-*`) | programados el 19/12 |
| 4/3/2027 | largo `polkadot` (12:00) | programado el 19/12 |
| 5 al 11/3/2027 | 7 Shorts de Polkadot (`red-dot-*`) | programados el 19/12 |
| 12/3/2027 | largo `avalanche` (12:00) | programado el 19/12 |
| 13 al 19/3/2027 | 7 Shorts de Avalanche (`red-avax-*`) | programados el 19/12 |
| 20/3/2027 | largo `sui` (12:00) | programado el 19/12 |
| 21 al 27/3/2027 | 7 Shorts de Sui (`red-sui-*`) | programados el 19/12 |
| 28/3/2027 | largo `hyperliquid` (12:00) | programado el 19/12 |
| 29/3 al 4/4/2027 | 7 Shorts de Hyperliquid (`red-hype-*`) | programados el 19/12 |
| 5 al 8/4/2027 | 4 Shorts cruzados (`red-x-*`) | programados el 19/12 |
| 9/4/2027 | largo `base` (12:00) | programado el 19/12 |
| 10 al 15/4/2027 | 6 Shorts de Base (`red-bas-*`) | programados el 19/12 |
| 16/4/2027 | largo `arbitrum` (12:00) | programado el 19/12 |
| 17 al 22/4/2027 | 6 Shorts de Arbitrum (`red-arb-*`) | programados el 19/12 |
| 23/4/2027 | largo `optimism` (12:00) | programado el 22/12 |
| 24 al 29/4/2027 | 6 Shorts de Optimism (`red-op-*`) | programados el 22/12 |
| 30/4/2027 | largo `robinhood-chain` (12:00) | programado el 22/12 |
| 1 al 6/5/2027 | 6 Shorts de Robinhood Chain (`red-hood-*`) | programados el 22/12 |
| 7/5/2027 | largo `zksync` (12:00) | programado el 22/12 |
| 8 al 13/5/2027 | 6 Shorts de zkSync (`red-zks-*`) | programados el 22/12 |
| 14/5/2027 | largo `starknet` (12:00) | programado el 22/12 |

El próximo video libre es el **15/5/2027**. Los 40 Shorts de la tanda del 13/12 tienen voz Chatterbox y los 3 largos, Piper.
Los 22 videos del 16/12 tienen todos voz Chatterbox. Los 23 videos del 19/12 (7 Shorts de Cardano, largo y 7 Shorts de
Polkadot, largo y 7 Shorts de Avalanche) también tienen voz Chatterbox. Los 34 videos de la tanda del 19/12/2026 (Sui,
Hyperliquid, 4 Shorts cruzados, Base y Arbitrum: 4 largos + 30 Shorts) tienen todos voz Chatterbox; las listas nuevas de
Sui, Hyperliquid, Base y Arbitrum se crearon ese día, en orden manual y verificadas en youtube.com.
Los 22 videos de la tanda del 22/12/2026 (Optimism, Robinhood Chain y zkSync: 3 largos + 18 Shorts, y el largo de Starknet)
tienen todos voz Chatterbox; las listas nuevas de Optimism, Robinhood Chain, zkSync y Starknet se crearon ese día, en
orden manual y verificadas en youtube.com. La de Starknet tiene por ahora solo el largo: se le suman los Shorts cuando se
generen.

---

## Flujo con el script `youtube-upload` (videos #7 a #59)

La miniatura **no se pone bien por la API** (en las subidas anteriores no quedó). Por eso se hace así:

1. **Subir en privado y sin miniatura** con el script (primero el `--dry-run`):
   ```powershell
   & $PY $SK --channel cripto "$OUT\<clave>.mp4" --privacy private --no-thumbnail --dry-run
   & $PY $SK --channel cripto "$OUT\<clave>.mp4" --privacy private --no-thumbnail
   ```
   Igual mueve mp4 + txt + miniatura a `salida\subidos\`.
2. **Miniatura desde el navegador** (Claude lo hace con Claude in Chrome): abrir
   `https://studio.youtube.com/video/<ID>/edit`, cargar `salida\subidos\<clave>.miniatura.png` en el campo
   **Miniatura** y tocar **Guardar** (aparece "Se han guardado los cambios").
3. **Programarlo (o pasarlo a público) desde el navegador**: en la misma página, **Visibilidad** →
   - **Programar** (lo que se usa desde el 23/10/2026): un video por día a las **12:00 de Uruguay**. Ver abajo.
   - O, si va ya: **Público**.

   Después **Hecho → Guardar**.

Los videos van en el orden de `temas/temas.csv`. El `uploads_log.csv` los deja anotados como `private` porque los registra
antes del paso 3. Es normal.

### Programar la publicación (1 por día a las 12:00)

Se programa en YouTube Studio y no por la API, porque el proyecto todavía no pasó la auditoría.

1. Revisá que Studio esté en el canal **Criptoles**. Si abre FitLesUY, el link del video da "Vaya, se ha producido un error".
   Para cambiar: avatar → Cambiar de cuenta → Criptoles.
2. **Visibilidad → Programar**:
   - **Zona horaria**: elegí la primera opción, **Hora local (GMT-0300)**, que es Uruguay. Revisá que no haya quedado otra,
     como Chicago.
   - **Fecha**: el día siguiente al último video programado. Studio propone mañana a las 0:00.
   - **Hora**: escribí `12:00` y tocá afuera de la lista. **No apretes Enter**, porque elige 0:00.
3. **Hecho → Guardar**. Esperá a que aparezca "Se han guardado los cambios". Si al salir pregunta "¿Salir del sitio?",
   el guardado no se hizo: tocá Guardar de nuevo.
4. Revisalo en **Contenido → Shorts**: tiene que decir *Programado* y la fecha correcta.

Calendario actual: del 23/10 al 1/11 de 2026 hay un video por día a las **12:00**, desde que-es-blockchain hasta
enviar-y-recibir-cripto. Del **2/11 al 17/11** hay uno por día a las **18:00** (hora de Uruguay), desde estafas-mas-comunes
hasta como-investigar-un-proyecto. Del **18/11 al 30/11** hay **dos por día, a las 14:00 y a las 16:00** (hora de Uruguay),
desde doble-gasto hasta cinco-ideas-para-llevarte (temas 34 a 59, en el orden de `temas.csv`). Los temas nuevos siguen desde el 1/12.

> **Horario:** el 31/10/2026 se pasó de las 12:00 a las 18:00. Studio no tenía datos de horas de actividad (3 suscriptores).
> El 89 % mira desde el celular y México es la región con más visualizaciones. Cuando haya más audiencia, mirá
> Estadísticas → Audiencia → «Horas de actividad de tus usuarios en YouTube» y ajustá.

> **Confirmado:** los videos programados se publican solos aunque el proyecto no tenga la auditoría. Pasó el 31/10 con
> que-pasa-al-comprar-cripto. Si alguno queda privado pasada su hora, pasalo a Público a mano.

> **Escribir la fecha:** en el calendario de Programar se puede escribir la fecha en el campo de arriba (`9 nov 2026` y
> Enter), en vez de buscar el día. La hora se escribe aparte y **sin Enter**.

---

## 0. Preparar la terminal (PowerShell)

Pegá esto una vez por sesión de terminal para no escribir las rutas largas cada vez:

```powershell
$PY  = "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe"
$SK  = "C:\Users\nesto\.claude\skills\youtube-upload\upload.py"
$OUT = "C:\DATOS\DESARROLLOS\Hyperframes\VideosCripto\salida"
```

Todos los ejemplos de abajo usan `& $PY $SK ...`.

---

## 1. Qué tiene que haber en la carpeta

Por cada video, con el **mismo nombre base**:

| Archivo | ¿Obligatorio? | Para qué |
|---|---|---|
| `que-es-bitcoin.mp4` | Sí | El video. |
| `que-es-bitcoin.youtube.txt` (o `.txt`) | Sí | Título, descripción y tags. Sin este archivo el video **no se sube**. |
| `que-es-bitcoin.miniatura.png` (o `.png`, `.jpg`, `.miniatura.jpg`) | No | Miniatura. Pesa 2 MB como máximo, y el canal tiene que estar verificado por teléfono. |

El `.youtube.txt` que arma el pipeline ya trae las secciones `TÍTULO` / `DESCRIPCIÓN` / `TAGS`. Si el txt es texto plano, todo se usa como descripción y el título sale del nombre del archivo.

---

## 2. Subir UN video

```powershell
# 1) Probar (no sube nada, muestra título, canal y avisos)
& $PY $SK --channel cripto "$OUT\que-es-bitcoin.mp4" --dry-run

# 2) Subir de verdad
& $PY $SK --channel cripto "$OUT\que-es-bitcoin.mp4"
```

## 3. Subir una CARPETA entera

Toma todos los `.mp4` de la carpeta. Las subcarpetas no entran, así que `subidos/` queda afuera.

```powershell
& $PY $SK --channel cripto $OUT --dry-run
& $PY $SK --channel cripto $OUT
```

> **Cuota:** la cuenta vieja daba unos 6 videos por día (10.000 unidades y unas 1600 por subida). El 23/10/2026 se subieron
> **10 en un día sin problema**, así que hoy el límite es más alto, aunque no sabemos cuánto. Si se acaba, el script frena y
> lista los pendientes. Al otro día corrés el mismo comando y saltea los que ya subió.

---

## 4. Parámetros

| Parámetro | Qué hace | Por defecto |
|---|---|---|
| `<ruta>` | Un `.mp4` o una carpeta. | — |
| `--channel <alias>` | Canal destino: `cripto`, `fitlesuy` o `kia`. | — (obligatorio para subir) |
| `--dry-run` | Muestra lo que subiría, **sin subir**. Usalo siempre primero. | apagado |
| `--privacy private\|unlisted\|public` | Visibilidad del video. | `public` |
| `--thumbnail <imagen>` | Fuerza una miniatura puntual. Solo sirve si subís **un** video. | busca `<video>.miniatura.png` |
| `--category <id>` | Categoría de YouTube (27 = Educación, 17 = Deportes, 15 = Mascotas, 22 = Personas y blogs). | la del canal (cripto = 27) |
| `--no-thumbnail` | No manda la miniatura por la API (se pone a mano en Studio). Igual la mueve a `subidos/`. | apagado |
| `--force` | Sube aunque el video ya figure en `uploads_log.csv`. Sirve para resubir. | apagado |
| `--no-move` | No mueve los archivos a `subidos/` después de subir. | los mueve |
| `--channels` | Lista los canales configurados. | — |
| `--auth <alias>` | Autoriza o re-autoriza un canal. Abre el navegador. | — |

---

## 5. Ejemplos útiles

```powershell
# Ver qué canales hay y cuál está autorizado
& $PY $SK --channels

# Subir como "no listado" para revisarlo antes de hacerlo público
& $PY $SK --channel cripto "$OUT\que-es-la-inflacion.mp4" --privacy unlisted

# Subir privado
& $PY $SK --channel cripto "$OUT\que-es-la-inflacion.mp4" --privacy private

# Usar otra miniatura
& $PY $SK --channel cripto "$OUT\que-es-bitcoin.mp4" --thumbnail "C:\ruta\otra-miniatura.png"

# Resubir un video que ya está en el log (por ejemplo, después de corregirlo)
& $PY $SK --channel cripto "$OUT\subidos\que-es-bitcoin.mp4" --force

# Subir y dejar los archivos donde están
& $PY $SK --channel cripto "$OUT\que-es-bitcoin.mp4" --no-move

# Probar toda la carpeta como no listados
& $PY $SK --channel cripto $OUT --privacy unlisted --dry-run
```

### Los mismos ejemplos, con las rutas completas (sin variables)

Sirven para copiar y pegar directo en PowerShell, sin preparar nada antes:

```powershell
# Ver qué canales hay y cuál está autorizado
& "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe" "C:\Users\nesto\.claude\skills\youtube-upload\upload.py" --channels

# Subir como "no listado" para revisarlo antes de hacerlo público
& "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe" "C:\Users\nesto\.claude\skills\youtube-upload\upload.py" --channel cripto "C:\DATOS\DESARROLLOS\Hyperframes\VideosCripto\salida\que-es-la-inflacion.mp4" --privacy unlisted

# Subir privado
& "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe" "C:\Users\nesto\.claude\skills\youtube-upload\upload.py" --channel cripto "C:\DATOS\DESARROLLOS\Hyperframes\VideosCripto\salida\que-es-la-inflacion.mp4" --privacy private

# Usar otra miniatura
& "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe" "C:\Users\nesto\.claude\skills\youtube-upload\upload.py" --channel cripto "C:\DATOS\DESARROLLOS\Hyperframes\VideosCripto\salida\que-es-bitcoin.mp4" --thumbnail "C:\ruta\otra-miniatura.png"

# Resubir un video que ya está en el log (por ejemplo, después de corregirlo)
& "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe" "C:\Users\nesto\.claude\skills\youtube-upload\upload.py" --channel cripto "C:\DATOS\DESARROLLOS\Hyperframes\VideosCripto\salida\subidos\que-es-bitcoin.mp4" --force

# Subir y dejar los archivos donde están
& "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe" "C:\Users\nesto\.claude\skills\youtube-upload\upload.py" --channel cripto "C:\DATOS\DESARROLLOS\Hyperframes\VideosCripto\salida\que-es-bitcoin.mp4" --no-move

# Probar toda la carpeta como no listados
& "C:\Users\nesto\.claude\skills\youtube-upload\.venv\Scripts\python.exe" "C:\Users\nesto\.claude\skills\youtube-upload\upload.py" --channel cripto "C:\DATOS\DESARROLLOS\Hyperframes\VideosCripto\salida" --privacy unlisted --dry-run
```

---

## 6. Qué pasa después de subir

- Imprime el link `https://youtu.be/<ID>`.
- Lo anota en `C:\Users\nesto\.claude\skills\youtube-upload\uploads_log.csv`.
- Mueve el `.mp4`, el `.txt` y la miniatura a `salida\subidos\`, salvo que uses `--no-move`.
- Siempre marca el video como "no es para niños".

---

## 7. Problemas comunes

| Mensaje | Qué hacer |
|---|---|
| `El token … venció o fue revocado` | `& $PY $SK --auth cripto`. Mientras la app esté en modo prueba, pasa cada 7 días. |
| El video quedó **privado** aunque pediste público | El proyecto de Google todavía no tiene la auditoría. Cambialo a mano con el link de YouTube Studio que imprime el script. |
| No se pudo poner la miniatura (403) | Verificá el canal por teléfono en <https://www.youtube.com/verify>. |
| `quotaExceeded` / `uploadLimitExceeded` | Esperá al otro día. La cuota se renueva alrededor de las 4 o 5 de la mañana (hora de Uruguay/Argentina). |
| `{{marcador}}` sin reemplazar | Hay que corregir el `.youtube.txt`. Ese video no se sube. |
| "Ya figura en el log" | Ya lo subiste. Si querés resubirlo, usá `--force`. |
