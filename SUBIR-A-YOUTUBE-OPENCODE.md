# Subir videos a YouTube con OpenCode + Playwright MCP

Guía del proceso que funcionó el **19/12/2026** y el **22/12/2026** para programar videos pendientes (Cardano, Polkadot, Avalanche; después Sui, Hyperliquid, cruzados, Base y Arbitrum; y el 22/12 Optimism, Robinhood Chain, zkSync y el largo de Starknet). Complementa a `SUBIR-A-YOUTUBE.md` (que sigue siendo la referencia de calendario, listas y reglas) y a `plantilla/studio-helpers.js` (las funciones que se usan tal cual).

Objetivo: repetir la tanda para las redes que faltan (Sui, Hyperliquid, cruzados, etc.) sin volver a descubrir cómo
inyectar los helpers ni qué pasos de YouTube Studio funcionan.

---

## 1. Qué se hizo el 19/12/2026

Un video por día: **Shorts a las 18:00** y **largos a las 12:00**, hora de Uruguay (GMT-0300). Se empezó en la próxima
fecha libre que dejó `publicacion.csv` (25/2/2027), siguiendo el orden de `PLAN-REDES.md` (después de `cardano` van
Polkadot y Avalanche) y de `temas/temas.csv` dentro de cada red.

| Fecha (2027) | Hora | Slug | Link / ID |
|---|---|---|---|
| 25/2 | 18:00 | `red-ada-revisado-por-pares` | https://youtube.com/shorts/7mLilq4RINw |
| 26/2 | 18:00 | `red-ada-delegar-sin-entregar` | https://youtube.com/shorts/vnuWErvgGcQ |
| 27/2 | 18:00 | `red-ada-eutxo` | https://youtube.com/shorts/IWnxLb-KgXw |
| 28/2 | 18:00 | `red-ada-vota-su-presupuesto` | https://youtube.com/shorts/uwe1-uEyqy4 |
| 1/3 | 18:00 | `red-ada-eras` | https://youtube.com/shorts/RyOlCQn0TZQ |
| 2/3 | 18:00 | `red-ada-venta-en-japon` | https://youtube.com/shorts/wcwDiBbfOAU |
| 3/3 | 18:00 | `red-ada-midnight` | https://youtube.com/shorts/zgjI3yTjmFM |
| 4/3 | 12:00 | **`polkadot`** (largo) | https://youtu.be/cGAC1Rgj2Wc |
| 5/3 | 18:00 | `red-dot-cadenas-conectadas` | https://youtube.com/shorts/KocZsUEh_Gw |
| 6/3 | 18:00 | `red-dot-el-error-de-2017` | https://youtube.com/shorts/-GDCqlWxckQ |
| 7/3 | 18:00 | `red-dot-subastas` | https://youtube.com/shorts/zd36-v6NPe0 |
| 8/3 | 18:00 | `red-dot-la-hermana-caotica` | https://youtube.com/shorts/2jdfqXYuQqc |
| 9/3 | 18:00 | `red-dot-tope` | https://youtube.com/shorts/vz-ID8znWeM |
| 10/3 | 18:00 | `red-dot-gobierno` | https://youtube.com/shorts/5QGas1gAC-o |
| 11/3 | 18:00 | `red-dot-por-cien` | https://youtube.com/shorts/VtPYJ9XbPEQ |
| 12/3 | 12:00 | **`avalanche`** (largo) | https://youtu.be/L6wQTnksUSA |
| 13/3 | 18:00 | `red-avax-preguntar-a-pocos` | https://youtube.com/shorts/3rSgq0r3E1g |
| 14/3 | 18:00 | `red-avax-tres-cadenas` | https://youtube.com/shorts/JIJ9lK8zQDU |
| 15/3 | 18:00 | `red-avax-una-red-propia` | https://youtube.com/shorts/Iv_hA6MCKpM |
| 16/3 | 18:00 | `red-avax-fondos-en-blockchain` | https://youtube.com/shorts/O7b20XT1nu0 |
| 17/3 | 18:00 | `red-avax-team-rocket` | https://youtube.com/shorts/kSTsk-jPn4s |
| 18/3 | 18:00 | `red-avax-finalidad` | https://youtube.com/shorts/oHsq0LbqDrg |
| 19/3 | 18:00 | `red-avax-quema-y-emision` | https://youtube.com/shorts/fZV7_cIv8Zs |

Listas de reproducción (todas en orden manual, verificadas en youtube.com):

| Lista | Id | Contenido |
|---|---|---|
| Cardano a fondo: el video largo y todos los Shorts | `PLIiaZZnLmCVU` | `cardano` + los 7 `red-ada-*` (8 videos) |
| Polkadot a fondo: el video largo y todos los Shorts | `PLMY3kMM33If0` | `polkadot` + los 7 `red-dot-*` (8 videos) — **creada esta tanda** |
| Avalanche a fondo: el video largo y todos los Shorts | `PLFB4Yn1AAtgg` | `avalanche` + los 7 `red-avax-*` (8 videos) — **creada esta tanda** |

Ese mismo 19/12/2026 se subió después la tanda siguiente (34 videos: 4 largos + 30 Shorts), un video por día desde el
20/3/2027: largo 12:00 y Shorts 18:00, en el orden de `temas/temas.csv`.

| Fecha (2027) | Hora | Slug | Link / ID |
|---|---|---|---|
| 20/3 | 12:00 | **`sui`** (largo) | https://youtu.be/QhSUtWPFvX8 |
| 21/3 | 18:00 | `red-sui-todo-es-un-objeto` | https://youtube.com/shorts/piJVh-tR4_E |
| 22/3 | 18:00 | `red-sui-sin-consenso` | https://youtube.com/shorts/cQJggdhhVHI |
| 23/3 | 18:00 | `red-sui-el-lenguaje-move` | https://youtube.com/shorts/blpOZSZLKUg |
| 24/3 | 18:00 | `red-sui-congelar-un-robo` | https://youtube.com/shorts/NTfcC5TD-eo |
| 25/3 | 18:00 | `red-sui-entrar-con-google` | https://youtube.com/shorts/EbLsftfUVd8 |
| 26/3 | 18:00 | `red-sui-te-pagan-la-comision` | https://youtube.com/shorts/OSOEBohqgl0 |
| 27/3 | 18:00 | `red-sui-hermana-aptos` | https://youtube.com/shorts/C1AdHFWQaaM |
| 28/3 | 12:00 | **`hyperliquid`** (largo) | https://youtu.be/gsn3nSYdb-Q |
| 29/3 | 18:00 | `red-hype-que-es-un-perpetuo` | https://youtube.com/shorts/YaJ9BEyByyY |
| 30/3 | 18:00 | `red-hype-apalancamiento` | https://youtube.com/shorts/phRY2xNZJOA |
| 31/3 | 18:00 | `red-hype-sin-inversores` | https://youtube.com/shorts/cOWkMEomlhY |
| 1/4 | 18:00 | `red-hype-libro-en-la-cadena` | https://youtube.com/shorts/gferPkH2pWc |
| 2/4 | 18:00 | `red-hype-tasa-de-financiamiento` | https://youtube.com/shorts/qNzM2IA3vU8 |
| 3/4 | 18:00 | `red-hype-hlp` | https://youtube.com/shorts/5476C71yt8g |
| 4/4 | 18:00 | `red-hype-jelly` | https://youtube.com/shorts/rzCtixVCIRw |
| 5/4 | 18:00 | `red-x-por-que-tantas-redes` | https://youtube.com/shorts/48Vz311Xs4k |
| 6/4 | 18:00 | `red-x-puentes` | https://youtube.com/shorts/mc0NqlkR8sk |
| 7/4 | 18:00 | `red-x-compatible-con-ethereum` | https://youtube.com/shorts/rWzefyVH5zQ |
| 8/4 | 18:00 | `red-x-memo-o-etiqueta` | https://youtube.com/shorts/zl9S2XTz4yI |
| 9/4 | 12:00 | **`base`** (largo) | https://youtu.be/z1Z4GZNZb8s |
| 10/4 | 18:00 | `red-bas-red-sin-moneda` | https://youtube.com/shorts/kfoecxwq14A |
| 11/4 | 18:00 | `red-bas-negocio-de-la-red` | https://youtube.com/shorts/bi8-27Hksa0 |
| 12/4 | 18:00 | `red-bas-dejo-optimism` | https://youtube.com/shorts/N4D70ytQ4fY |
| 13/4 | 18:00 | `red-bas-sin-frase-semilla` | https://youtube.com/shorts/hN1yv_oH3vM |
| 14/4 | 18:00 | `red-bas-confirmada-no-final` | https://youtube.com/shorts/lCx0bT3OSew |
| 15/4 | 18:00 | `red-bas-empresa-y-red` | https://youtube.com/shorts/DklN7Ck0ZsQ |
| 16/4 | 12:00 | **`arbitrum`** (largo) | https://youtu.be/7xxFogwqe7Q |
| 17/4 | 18:00 | `red-arb-el-arbitro` | https://youtube.com/shorts/0peDoxDApF8 |
| 18/4 | 18:00 | `red-arb-bold` | https://youtube.com/shorts/6e2rUSOgBkE |
| 19/4 | 18:00 | `red-arb-primera-votacion` | https://youtube.com/shorts/1MZwzng7x-s |
| 20/4 | 18:00 | `red-arb-timeboost` | https://youtube.com/shorts/QjM0REalQlM |
| 21/4 | 18:00 | `red-arb-red-de-redes` | https://youtube.com/shorts/NW34ouYwl2M |
| 22/4 | 18:00 | `red-arb-stylus` | https://youtube.com/shorts/-_JRhVcRoxI |

Listas nuevas de esta tanda (públicas, orden manual, verificadas en youtube.com):

| Lista | Id | Contenido |
|---|---|---|
| Sui a fondo: el video largo y todos los Shorts | `PLbEiaWdpr42s` | `sui` + los 7 `red-sui-*` (8 videos) — **creada esta tanda** |
| Hyperliquid a fondo: el video largo y todos los Shorts | `PLU60U-NDTVB8` | `hyperliquid` + los 7 `red-hype-*` (8 videos) — **creada esta tanda** |
| Base a fondo: el video largo y todos los Shorts | `PLJHY3WvjCV1w` | `base` + los 6 `red-bas-*` (7 videos) — **creada esta tanda** |
| Arbitrum a fondo: el video largo y todos los Shorts | `PLQn6ygkvr6d0` | `arbitrum` + los 6 `red-arb-*` (7 videos) — **creada esta tanda** |

Los 4 `red-x-*` no van a ninguna lista (Shorts cruzados: no son de una red y su cierre apunta a la serie completa).

### Tanda del 22/12/2026 (22 videos: Optimism, Robinhood Chain, zkSync y el largo de Starknet)

Un video por día desde el **23/4/2027** hasta el **14/5/2027**, largo 12:00 y Shorts 18:00, en orden de `temas/temas.csv`:

| Fecha (2027) | Hora | Slug | Link / ID |
|---|---|---|---|
| 23/4 | 12:00 | **`optimism`** (largo) | https://youtu.be/LDeQMjvUeKk |
| 24/4 | 18:00 | `red-op-bienes-publicos` | https://youtube.com/shorts/7uhGOs23o5A |
| 25/4 | 18:00 | `red-op-superchain` | https://youtube.com/shorts/urFikUTntf0 |
| 26/4 | 18:00 | `red-op-dos-camaras` | https://youtube.com/shorts/DRYGnpU6w58 |
| 27/4 | 18:00 | `red-op-direccion-vacia` | https://youtube.com/shorts/Clz3RT9yGus |
| 28/4 | 18:00 | `red-op-recompra` | https://youtube.com/shorts/vYc35oYF3lU |
| 29/4 | 18:00 | `red-op-numero-raro` | https://youtube.com/shorts/MY_8AtXH0AA |
| 30/4 | 12:00 | **`robinhood-chain`** (largo) | https://youtu.be/RE8H4SZlxmU |
| 1/5 | 18:00 | `red-hood-accion-tokenizada` | https://youtube.com/shorts/bjkLBueuvzo |
| 2/5 | 18:00 | `red-hood-no-es-la-accion` | https://youtube.com/shorts/3gSsdt5HWeA |
| 3/5 | 18:00 | `red-hood-bolsa-que-no-cierra` | https://youtube.com/shorts/5X19yoazPp0 |
| 4/5 | 18:00 | `red-hood-cadena-propia` | https://youtube.com/shorts/Cvq8OSRQHRE |
| 5/5 | 18:00 | `red-hood-intermediario` | https://youtube.com/shorts/JOwUyQzhvsM |
| 6/5 | 18:00 | `red-hood-quien-guarda` | https://youtube.com/shorts/o84I0FRKaX8 |
| 7/5 | 12:00 | **`zksync`** (largo) | https://youtu.be/7Ws0chtkzLU |
| 8/5 | 18:00 | `red-zks-el-sudoku` | https://youtube.com/shorts/lkrTcyn8ts8 |
| 9/5 | 18:00 | `red-zks-cuenta-inteligente` | https://youtube.com/shorts/qyoK926QbTw |
| 10/5 | 18:00 | `red-zks-reparto-polemico` | https://youtube.com/shorts/JotEUma_YU8 |
| 11/5 | 18:00 | `red-zks-llave-robada` | https://youtube.com/shorts/YxTUz6u-7dM |
| 12/5 | 18:00 | `red-zks-etapa-cero` | https://youtube.com/shorts/e-DaaPLL1n8 |
| 13/5 | 18:00 | `red-zks-bancos` | https://youtube.com/shorts/sozIPRVAFbI |
| 14/5 | 12:00 | **`starknet`** (largo) | https://youtu.be/NvzWaPgeQJA |

Listas nuevas de esta tanda (públicas, orden manual, verificadas en youtube.com):

| Lista | Id | Contenido |
|---|---|---|
| Optimism a fondo: el video largo y todos los Shorts | `PLWec4JKJjXzY` | `optimism` + los 6 `red-op-*` (7 videos) — **creada esta tanda** |
| Robinhood Chain a fondo: el video largo y todos los Shorts | `PLQtL_5VY1YqM` | `robinhood-chain` + los 6 `red-hood-*` (7 videos) — **creada esta tanda** |
| zkSync a fondo: el video largo y todos los Shorts | `PLAcNaeQTQgzI` | `zksync` + los 6 `red-zks-*` (7 videos) — **creada esta tanda** |
| Starknet a fondo: el video largo y todos los Shorts | `PLMsMLa_gNwiU` | `starknet` (1 video) — **creada esta tanda**; los `red-strk-*` se suman al generarlos |

Archivos que cambiaron: `publicacion.csv` (22 filas nuevas), `salida/subidos/` y `salida/largos/subidos/` (mp4 +
`.youtube.txt` + `.miniatura.png` de cada video), `CHECKLIST.md`, `CHECKLIST-LARGOS.md`, `informacion.html`,
`SUBIR-A-YOUTUBE.md` (listas y calendario) y este documento. Los 22 videos tienen voz Chatterbox.

Los 4 `red-x-*` no van a ninguna lista (Shorts cruzados: no son de una red y su cierre apunta a la serie completa).

Archivos que cambiaron: `publicacion.csv` (57 filas: 23 + 34), `salida/subidos/` y `salida/largos/subidos/` (mp4 +
`.youtube.txt` + `.miniatura.png` de cada video), `CHECKLIST.md`, `CHECKLIST-LARGOS.md`, `informacion.html`,
`SUBIR-A-YOUTUBE.md` (listas y calendario) y este documento.

Tiempo total: ~1 hora para las 23 subidas (un Short tarda ~40–60 s; un largo ~3–5 min). La primera vez se perdió tiempo
descubriendo la inyección de los helpers y los detalles de la UI de Studio; con esta guía se va directo.

---

## 2. Preparación (una sola vez por PC)

1. **Playwright MCP en OpenCode.** En `C:\Users\nestor\.config\opencode\opencode.jsonc` (config global de OpenCode):

   ```jsonc
   {
     "$schema": "https://opencode.ai/config.json",
     "mcp": {
       "servers": {
         "playwright": {
           "type": "local",
           "command": ["npx", "@playwright/mcp@latest", "--browser", "chrome"]
         }
       }
     }
   }
   ```

   Comprobar con `opencode mcp list`: tiene que decir `✓ playwright connected`. Al abrir OpenCode, el namespace
   `playwright` queda disponible; las llamadas se hacen con `execute` → `tools.playwright.*`
   (`browser_navigate`, `browser_evaluate`, `browser_run_code_unsafe`, `browser_tabs`, etc.).

2. **Sesión de YouTube.** La primera vez, abrir Chrome de Playwright (el perfil queda en
   `%LOCALAPPDATA%\ms-playwright-mcp\...`) y que el dueño inicie sesión a mano en YouTube Studio con la cuenta
   **Criptoles**. Las veces siguientes ya queda logueado. Verificar siempre que el canal sea Criptoles:
   - URL `https://studio.youtube.com/channel/UCHDAuyps2nfyagCTZ7X6-ig/...`
   - panel con «Tu canal Criptoles». Si abre otro canal, no subir nada.

3. **Archivos listos.** Cada video a subir tiene que tener en `salida/` (Shorts) o `salida/largos/` (largos):
   - `<slug>.mp4`
   - `<slug>.youtube.txt` (generado por `--checklist`: TÍTULO, DESCRIPCIÓN, TAGS)
   - `<slug>.miniatura.png`

   Y en `temas/temas.csv` está el orden de los Shorts de cada red.

---

## 3. Levantar los dos servidores locales

Los helpers `up()` y `getFile()` bajan los archivos desde `http://127.0.0.1:8765/<slug>.<ext>` con `fetch` desde la
página de Studio, y el propio código de `studio-helpers.js` se inyecta bajándolo de `http://127.0.0.1:8766/studio-helpers.js`.

1. **Servidor de archivos del repo** (puerto 8765), en segundo plano desde la raíz del repo, con todos los slugs de la
   tanda (Shorts y largos juntos). Ejemplo de la tanda del 19/12:

   ```powershell
   python plantilla/studio-server.py `
     red-ada-delegar-sin-entregar red-ada-eutxo red-ada-vota-su-presupuesto red-ada-eras `
     red-ada-venta-en-japon red-ada-midnight polkadot `
     red-dot-cadenas-conectadas red-dot-el-error-de-2017 red-dot-subastas red-dot-la-hermana-caotica `
     red-dot-tope red-dot-gobierno red-dot-por-cien avalanche `
     red-avax-preguntar-a-pocos red-avax-tres-cadenas red-avax-una-red-propia red-avax-fondos-en-blockchain `
     red-avax-team-rocket red-avax-finalidad red-avax-quema-y-emision
   ```

   Sirve `/slug.mp4`, `/slug.youtube.txt` y `/slug.miniatura.png` (busca primero en `salida/` y, si no, en
   `salida/largos/`). Debe imprimir `sirviendo: ...` con todos. **No se puede subir un slug que no esté en la lista**;
   si la tanda es larga, mejor pasarlos todos al inicio (o reiniciar el servidor agregando los que falten).

2. **Servidor de los helpers** (puerto 8766). Es un archivo temporal, `C:\Users\nestor\AppData\Local\Temp\opencode\serve-helper.py`
   (se puede recrear en cualquier carpeta de trabajo):

   ```python
   import http.server, sys

   F = sys.argv[1]

   class H(http.server.BaseHTTPRequestHandler):
       def do_GET(self):
           if self.path != "/studio-helpers.js":
               self.send_error(404)
               return
           data = open(F, "rb").read()
           self.send_response(200)
           self.send_header("Content-Type", "text/javascript; charset=utf-8")
           self.send_header("Access-Control-Allow-Origin", "https://studio.youtube.com")
           self.send_header("Access-Control-Allow-Private-Network", "true")
           self.send_header("Content-Length", str(len(data)))
           self.end_headers()
           self.wfile.write(data)

       def log_message(self, *a):
           pass

   http.server.ThreadingHTTPServer(("127.0.0.1", 8766), H).serve_forever()
   ```

   ```powershell
   python "C:\Users\nestor\AppData\Local\Temp\opencode\serve-helper.py" "C:\DATOS\DESARROLLO\Hyperframes\VideosCripto\plantilla\studio-helpers.js"
   ```

   Hace falta CORS con `Access-Control-Allow-Origin: https://studio.youtube.com` y `Access-Control-Allow-Private-Network: true`
   porque Studio es HTTPS y llama a `http://127.0.0.1`.

Al terminar la tanda, detener los dos procesos (`Stop-Process -Id <pid> -Force` o cerrar las tareas en segundo plano).

---

## 4. Abrir Studio e inyectar los helpers

1. Navegar la pestaña de Playwright a `https://studio.youtube.com/channel/UCHDAuyps2nfyagCTZ7X6-ig/videos/short`
   (o `browser_navigate` a la URL del canal) y esperar a que cargue la lista.
2. **Inyectar `studio-helpers.js`.** Studio tiene **Trusted Types + CSP**: `page.addScriptTag`, `eval` de un texto largo y
   `<script src>` desde `page.evaluate` fallan. Lo único que funcionó es bajar el código con `page.request.get` y
   evaluarlo dentro de `browser_run_code_unsafe`:

   ```js
   const r = await tools.playwright.browser_run_code_unsafe({ code: `async (page) => {
     const src = await (await page.request.get('http://127.0.0.1:8766/studio-helpers.js')).text();
     const fns = await page.evaluate('(() => { ' + src + '; return ["abrir","up","vis","fin","focoFecha","focoHora","cerrarConf","esperarSubida","getFile","put","fill","programar","elegir","addMetaInput","loadMeta"].filter(n => typeof window[n] === "function"); })()');
     return { fns };
   }` });
   return r;
   ```

   Tiene que devolver las funciones (eran 14: `S, getFile, put, up, abrir, fill, vis, focoFecha, focoHora, cerrarConf,
   fin, esperarSubida, programar, elegir`). Los helpers viven en `window` **mientras no se recargue ni se navegue de
   verdad la pestaña** (el cambio entre pestañas internas de Contenido —Vídeos/Shorts— es SPA y no los pierde). Si se
   recarga, repetir la inyección.

   Detalle: los helpers están escritos para «Claude in Chrome» pero funcionan tal cual acá; la única diferencia es cómo se
   inyectan (en vez de pegar el texto con `javascript_tool`).

---

## 5. Subir un video (flujo que funcionó)

Variables de la corrida: `slug`, fecha en formato Studio (`25 feb 2027`, sin cero inicial, mes en minúsculas) y hora
(`18:00` Shorts / `12:00` largos). Fecha y hora **se escriben con el teclado** (escribirlas solo por JS no funciona).
Cada paso del script es el mismo que el flujo manual de `SUBIR-A-YOUTUBE.md`:

1. `abrir()`: cierra confirmaciones que hayan quedado y abre **Crear → Subir vídeos**.
2. `up(slug)`: inyecta el mp4, espera 7 s, carga el `.youtube.txt` (título, descripción, «no es para niños», «Mostrar
   más», etiquetas), sube la miniatura y llama a `fill(slug)`. Devuelve `{ titulo: true, etiquetas: N }`.
3. Tecla **`,`** (coma) con `page.keyboard.press(',')`: confirma las etiquetas. Comprobar que los chips de etiquetas
   quedaron en N (`ytcp-uploads-dialog ytcp-free-text-chip-bar ytcp-chip`).
4. `vis()`: avanza los 3 pasos, abre «Programar» y el calendario. Devuelve `{ etiquetas: N }`.
5. `focoFecha()` y `page.keyboard.type('25 feb 2027', { delay: 50 })` + Enter; esperar ~800 ms y comprobar que
   `#datepicker-trigger` diga `25 feb 2027`.
6. `focoHora()` y `page.keyboard.type('18:00', { delay: 50 })`; esperar ~600 ms.
7. Clic en `#step-title-3` (título «Visibilidad») para cerrar el selector de hora con foco fuera.
8. Comprobar `#datepicker-trigger` y el input de hora una última vez.
9. `fin(slug, fecha, hora, true)` (Shorts) / `fin(slug, fecha, hora, false)` (largos): valida fecha y hora en pantalla,
   toca **Programar** (`#done-button`), cierra el aviso de comprobaciones si aparece, espera la confirmación con el texto
   «25 de febrero de 2027 a las 18:00», espera a que termine la subida (Shorts) y cierra la confirmación.

**UI de Studio (versión dic-2026):** ya no hay radios de visibilidad; se ven las dos tarjetas («Guardar o publicar» y
«Programar») y los campos de fecha/hora aparecen bajo «Programar». El botón `#done-button` dice «Programar» cuando hay
fecha elegida. No hace falta seleccionar nada más.

### Script completo por video (Shorts, con reintento de confirmación)

Llamar una vez por slug con `tools.playwright.browser_run_code_unsafe`. Tarda ~40–60 s por Short (el MCP tiene 12 h de
timeout). El `for` final reintenta si `fin()` devolvió `ok:false` porque la ventana de confirmación tardó más de 60 s
(ver §7).

```js
const slug = 'red-avax-preguntar-a-pocos', fecha = '13 mar 2027', hora = '18:00';
const ev = (expr) => JSON.stringify(expr);
const r = await tools.playwright.browser_run_code_unsafe({ code: `async (page) => {
  const log = {};
  try {
    log.abrir = await page.evaluate('abrir()');
    if (!log.abrir) return { log, error: 'dialogo no abierto' };
    log.up = await page.evaluate(${ev(`up(${JSON.stringify(slug)})`)});
    if (log.up && log.up.error) return { log };
    await page.keyboard.press(',');
    await page.waitForTimeout(500);
    log.chips = await page.evaluate("document.querySelectorAll('ytcp-uploads-dialog ytcp-free-text-chip-bar ytcp-chip').length");
    log.vis = await page.evaluate('vis()');
    await page.evaluate('focoFecha()');
    await page.keyboard.type(${ev(fecha)}, { delay: 50 });
    await page.waitForTimeout(300);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(800);
    log.fecha = await page.evaluate("document.querySelector('ytcp-uploads-dialog #datepicker-trigger')?.textContent.trim()");
    await page.evaluate('focoHora()');
    await page.keyboard.type(${ev(hora)}, { delay: 50 });
    await page.waitForTimeout(600);
    await page.click('#step-title-3').catch(() => {});
    await page.waitForTimeout(600);
    log.fechaFinal = await page.evaluate("document.querySelector('ytcp-uploads-dialog #datepicker-trigger')?.textContent.trim()");
    log.horaFinal = await page.evaluate("document.querySelector('ytcp-uploads-dialog #time-of-day-container input, ytcp-uploads-dialog ytcp-datetime-picker input')?.value");
    if (log.fechaFinal !== ${ev(fecha)} || log.horaFinal !== ${ev(hora)}) return { log, error: 'fecha/hora no coinciden' };
    const F = ${ev(`fin(${JSON.stringify(slug)}, ${JSON.stringify(fecha)}, ${JSON.stringify(hora)}, true)`)};
    log.fin = await page.evaluate(F);
    if (log.fin && log.fin.ok === false) {
      for (let k = 0; k < 12; k++) {
        await page.waitForTimeout(5000);
        const found = await page.evaluate((L) => [...document.querySelectorAll('ytcp-dialog, tp-yt-paper-dialog')].some(x => x.offsetParent && (x.innerText || '').includes(L)), log.fin.largo || '');
        if (found) { await page.waitForTimeout(1500); log.extra = await page.evaluate('cerrarConf()'); log.fin.ok = true; break; }
      }
    }
    return log;
  } catch (e) { return { log, error: String(e).slice(0, 800) }; }
}` });
return r;
```

Resultado esperado: `fin: { slug, ok: true, link: "https://youtube.com/shorts/..." }`. Anotar el ID del link (la parte
final) para `publicacion.csv`.

### Largos (más de 10 MB / > 1 min)

Igual, con dos diferencias:

- `fin(slug, fecha, hora, false)` (no espera la subida) → devuelve `{ ok: true, link: "https://youtu.be/..." }` apenas
  aparece la confirmación.
- Después, llamar a `esperarSubida(38000)` en bucle con `browser_run_code_unsafe` hasta que devuelva `"terminó"`
  (cada llamada tiene que durar menos de 45 s):

  ```js
  const r = await tools.playwright.browser_run_code_unsafe({ code: `async (page) => {
    const log = [];
    try {
      for (let i = 0; i < 20; i++) {
        const s = await page.evaluate('esperarSubida(38000)');
        log.push(String(s).slice(0, 120));
        if (/termin/.test(String(s))) break;
      }
      const dialogs = await page.evaluate(() => [...document.querySelectorAll('ytcp-uploads-still-processing-dialog, ytcp-video-share-dialog, ytcp-prechecks-warning-dialog, ytcp-uploads-dialog')].filter(x => x.offsetParent).map(x => x.tagName + ' :: ' + (x.innerText || '').replace(/\\s+/g, ' ').slice(0, 180)));
      return { log, dialogs };
    } catch (e) { return { log, error: String(e).slice(0, 800) }; }
  }` });
  return r;
  ```

  Cuando termina aparece «Se está procesando el vídeo. Tu vídeo se configurará como "público" el 12 de marzo de 2027 a
  las 12:00…». Luego `cerrarConf()` (una llamada a `browser_evaluate` con `{function:"async () => await cerrarConf()"}`)
  deja todo cerrado y listo para el siguiente video.

En la tanda del 19/12 cada largo tardó ~2–3 tandas de `esperarSubida` (40→98 %→terminó).

---

## 6. Verificar que quedó programado

- `fin()` con `ok:true` ya valida que la confirmación diga la fecha y hora largas («25 de febrero de 2027 a las 18:00»).
- Para revisar en la lista: pestaña **Shorts** (o **Vídeos**) de Contenido → buscar la fila por una palabra del título
  → tiene que decir `Programado <fecha>` y no «Borrador»/«Privado». Se puede consultar en una pestaña nueva
  (`browser_tabs new` con la URL de Shorts) sin perder los helpers de la original, y cerrarla después.
- El link del video queda en `fin().link` (Shorts: `youtube.com/shorts/<id>`, largos: `youtu.be/<id>`).

---

## 7. Problemas que aparecieron y cómo se resolvieron

| Síntoma | Causa / qué hacer |
|---|---|
| `addScriptTag`/`eval`/`<script src>` fallan al inyectar helpers | Trusted Types + CSP de Studio. Usar siempre `page.request.get('http://127.0.0.1:8766/studio-helpers.js')` + `page.evaluate('(() => { ' + src + '; ... })()')` dentro de `browser_run_code_unsafe`. |
| `ReferenceError: setTimeout is not defined` en `execute` | El programa de `execute` no tiene timers; las esperas van dentro de `browser_run_code_unsafe` con `page.waitForTimeout`. |
| `ReferenceError: n is not defined` al leer una variable del lado Node dentro de `page.evaluate` | Lo que se evalúa en la página no ve variables de Playwright; pasar argumentos o devolver el valor desde `page.evaluate`. |
| Error al abrir `/channel/<id>/playlists` directo | Da «Vaya, se ha producido un error». Ir a `/videos/short` y hacer clic en la pestaña **Listas de reproducción** (ruta SPA `/content/playlists`). |
| `fin()` devuelve `ok:false` con link (pasó con `red-dot-gobierno`) | La ventana de confirmación tardó más de los 60 s que espera `fin`. **No tocar nada**: verificar en la lista de Contenido → Shorts si quedó «Programado» con la fecha correcta (así estaba). Recién entonces `cerrarConf()` en la pestaña original. El script de §5 ya reintenta la búsqueda de la confirmación 12×5 s extra. |
| La ventana dice «Se ha publicado el vídeo … Fecha de subida: 19 dic 2026» aunque el diálogo de subida siga mostrando la fecha futura | Es la ventana de compartir de Studio; engaña. La lista de Shorts confirma «Programado 10 mar 2027». Fiar de `fin().link` + lista, no de ese texto. |
| El botón de «Añadir a la lista de reproducción» no aparece en la pestaña Vídeos | El checkbox de la fila se marca con `ytcp-checkbox-lit` (en Vídeos usa atributo `checked`, en Shorts `aria-checked`); verificar con `hasAttribute('checked')`, no con `aria-checked`. Una vez seleccionada la fila aparece la barra «1 seleccionado · Editar · Añadir a la lista de reproducción». |
| El diálogo de lista no está dentro de `ytcp-bulk-add-playlists` | El `ytcp-playlist-dialog` visible se agrega directo al `body`; buscar `[...document.querySelectorAll('ytcp-playlist-dialog')].find(x => x.offsetParent)` y dentro su `#checkbox-group label`. |
| El botón «Nueva lista de reproducción» no crea directo | Abre un menú (`tp-yt-paper-item` «Nueva lista de reproducción»); hay que hacer clic en ese ítem y luego en «Crear» en el diálogo «Crear una lista de reproducción». |
| La lista nueva quedaría ordenada por fecha y no manual | En «Crear una lista de reproducción» → «Orden predeterminado de vídeos» elegir **«Ordenados manualmente en YouTube»** antes de crear. Con eso los videos quedan en el orden en que se agregan (el largo primero, después los Shorts en orden de `temas/temas.csv`). |
| La página pública de listas del canal tarda en mostrar las nuevas | Verificar las listas directamente en `https://www.youtube.com/playlist?list=<Id>` (los IDs nuevos se obtienen en Studio → Listas de reproducción → link «Ver en YouTube», o el `href` con `list=`). |

---

## 8. Registro y cierre de cada tanda

Por cada video, apenas `fin()` da `ok:true`:

1. **`publicacion.csv`** (delimitado por `;`, sin BOM, finales LF, columnas `slug;fecha;hora;youtube;publico`):

   ```powershell
   $slug="red-ada-eutxo"; $fecha="2027-02-27"; $hora="18:00"; $id="IWnxLb-KgXw"
   [IO.File]::AppendAllText((Resolve-Path publicacion.csv), "$slug;$fecha;$hora;$id;`n", [Text.UTF8Encoding]::new($false))
   ```

2. **Mover los archivos** de `salida\` (o `salida\largos\`) a `salida\subidos\` (o `salida\largos\subidos\`):

   ```powershell
   foreach($ext in ".mp4",".youtube.txt",".miniatura.png"){ Move-Item "salida\$slug$ext" "salida\subidos\$slug$ext" -Force }
   ```

3. Al terminar la tanda, desde la raíz del repo:

   ```powershell
   node plantilla/make-video.mjs --checklist        # regenera CHECKLIST.md y salida/*.youtube.txt
   node plantilla/make-informacion.mjs              # regenera informacion.html
   node plantilla/largos/make-largo.mjs --checklist # regenera CHECKLIST-LARGOS.md
   ```

4. Actualizar `SUBIR-A-YOUTUBE.md`: filas del calendario y tabla de listas (IDs nuevos).

---

## 9. Listas de reproducción

Regla (`SUBIR-A-YOUTUBE.md`): cada video va a su lista «<Red> a fondo: el video largo y todos los Shorts», en orden:
primero el largo, después los Shorts en el orden de `temas/temas.csv`. Todas públicas y en **orden manual**.

### Lista existente (p. ej. Cardano `PLIiaZZnLmCVU`)

En Studio → Contenido → **Shorts** (o Vídeos): uno por uno, en el orden deseado:
1. Clic en `ytcp-checkbox-lit` de la fila (buscar la fila por una palabra única del título).
2. Clic en **«Añadir a la lista de reproducción»** (es un `ytcp-dropdown-trigger`).
3. En el diálogo (`ytcp-playlist-dialog` visible), clic en `ytcp-checkbox-lit` de la etiqueta que contiene el nombre de la
   lista → **Guardar**. Aparece «Se ha editado la lista de reproducción.». Queda al final de la lista.
4. Esperar que el diálogo se cierre y que la fila se destilde antes de seguir.

Hacerlo de a uno garantiza el orden (agregar al final en el orden correcto). La lista de Cardano se completó así con los
7 Shorts en orden, después de `cardano` que ya estaba.

### Crear la lista nueva y poblarla de una vez (usado el 22/12/2026)

Funciona incluso si los IDs/orden de los videos no se ven bien desde la lista de Contenido:

1. Studio → **Contenido → Listas de reproducción** → botón **«Crear»** (`button[aria-label="Crear"]`) →
   `tp-yt-paper-item[test-id="new-playlist"]`.
2. En el formulario: `div[role="textbox"][aria-label="Añade el título"]` y `[aria-label="Añade la descripción"]`; abrir
   el desplegable «Orden predeterminado de vídeos» (`ytcp-dropdown-trigger`) y elegir **«Ordenados manualmente en YouTube»**.
   La visibilidad ya viene **Pública**.
3. **«Añadir vídeos»** (`button[aria-label="Añadir vídeos"]`) → menú **«Elegir vídeos subidos»**
   (`test-id="choose_existing_videos"`) → se abre `ytcp-multi-entity-picker`.
4. Por cada video en el orden final: escribir una palabra única del título en `#owned-entity-search-query`, esperar ~1,4 s
   y tildar el `ytcp-checkbox-lit` cuya `aria-label` incluye el término (`Seleccionar <título>`). El orden de clic es el orden
   en la columna derecha «Vídeos que añadir»; si ya estaba tildado no se vuelve a clicar.
5. **«Añadir»** (`#add-button`) → vuelve al formulario con todos listados → **«Crear»** (`#create-button`) → toast
   «Lista de reproducción creada» y redirección a `/playlist/<Id>/videos`.
6. Comprobar las filas (`ytcp-video-row`) y después `https://www.youtube.com/playlist?list=<Id>` (público + orden).

### Corregir una lista con videos faltantes o fuera de orden

En Studio, `/playlist/<Id>/videos` (editor de la lista): tildar todas las filas (`ytcp-video-row`), **«Más acciones»** →
`tp-yt-paper-item[test-id="REMOVE_FROM_PLAYLIST"]` → confirmar **«Quitar»** en el diálogo que dice «Se van a quitar … videos».
Después, con la lista vacía, **«Añadir vídeos»** → **«Elegir vídeos subidos»** y sumar todos en orden con el selector
`ytcp-multi-entity-picker` (pasos 3–5 de arriba; el botón de confirmar ahora es `#add-button`, no hay que crear la lista).
Así se arregló Optimism, que había quedado solo con 5 de los 7 videos.

### Lista nueva (p. ej. Polkadot `PLMY3kMM33If0`, Avalanche `PLFB4Yn1AAtgg`)

1. Pestaña **Vídeos** → tildar el largo de la red (p. ej. «Polkadot explicado…»).
2. «Añadir a la lista de reproducción» → **Nueva lista de reproducción** → clic en el ítem **Nueva lista de
   reproducción** del menú.
3. En «Crear una lista de reproducción»:
   - Título: `<Red> a fondo: el video largo y todos los Shorts` (p. ej. `Polkadot a fondo: el video largo y todos los Shorts`).
   - Descripción: `Serie «Las grandes redes»: <Red>. Primero el video largo y después los Shorts, en orden. Contenido educativo, no es consejo financiero.`
   - Visibilidad: Pública; **Orden predeterminado de vídeos: «Ordenados manualmente en YouTube»**.
   - Los campos de texto son `div[role="textbox"][aria-label="Añade el título"]` y `[aria-label="Añade la descripción"]`;
     se pueden llenar con `page.locator(...).click()` + `page.keyboard.insertText(...)` dentro de `browser_run_code_unsafe`.
   - Clic en **Crear** → aparece «Lista de reproducción creada» y el diálogo de lista queda con la nueva lista ya tildada
     → clic en **Guardar** → «Se ha editado la lista de reproducción.».
4. Pestaña **Shorts** → sumar los 7 Shorts de esa red en orden con el procedimiento de lista existente.

### Verificación

Abrir `https://www.youtube.com/playlist?list=<Id>` y leer
`[...document.querySelectorAll('ytd-playlist-video-renderer')]` → tiene que haber 8 videos en el orden correcto (largo
primero, Shorts después en orden de `temas/temas.csv`). El orden de los Shorts de cada red se puede confirmar con:

```powershell
Select-String -Path temas\temas.csv -Pattern "red-dot|red-ada|red-avax" | % { ($_.Line -split ';')[0] }
```

---

## 10. Repetir con la próxima tanda

1. Ver en `PLAN-REDES.md` qué red sigue (la generación está pausada hasta que el dueño la reanude; lo próximo es generar
   los 6 Shorts de Starknet, sumarlos a `PLMsMLa_gNwiU`, y después la red que siga).
2. Tomar la primera fecha libre (después del 14/5/2027 → **15/5/2027**) y asignar un video por día: largo 12:00, después
   sus Shorts 18:00 en orden de `temas/temas.csv`.
3. Levantar `studio-server.py` con todos los slugs y `serve-helper.py` (puertos 8765 y 8766).
4. Abrir Studio (verificar canal Criptoles) e inyectar `studio-helpers.js` (§4).
5. Recorrer la lista con el script de §5 (largos: `esperarSubida` + `cerrarConf`), registrando en `publicacion.csv` y
   moviendo archivos en cada uno.
6. Crear/sumar a las listas de reproducción (§9) y verificar en youtube.com.
7. Correr los `--checklist` / `make-informacion.mjs` y actualizar `SUBIR-A-YOUTUBE.md`.
8. Detener los dos servidores y cerrar pestañas extra.
9. Recién con todo terminado, commit y push (cuando el dueño lo pida).
