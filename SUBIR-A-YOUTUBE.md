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

**Trampas vistas:**
- **No recargar** la pestaña a mitad de tanda (se pierden las funciones y los textos). Abrir cada subida con Crear → Subir vídeos.
- **Hora:** clic en el campo, Ctrl+A, `18:00` y clic fuera. Sin eso queda 0:00. Controlarla antes de Programar.
- **Zona horaria:** si no se toca, queda la local (GMT-0300).
- Al programar aparece una de tres ventanas: «Se ha programado», «Se está procesando» o «Se está subiendo». Las tres valen,
  pero con la última **no cerrar la pestaña** hasta que termine.
- El aviso «Aún estamos comprobando tu contenido» se cierra con «Entendido»; revisar la columna Avisos antes de la fecha.

## Calendario de la serie de redes

Un video por día: **Shorts 18:00, largos 12:00** (Uruguay), como dice `PLAN-REDES.md`. Los ids están en `publicacion.csv`.

| Fecha (2026) | Video | Estado al 5/12 |
|---|---|---|
| 6 al 11/12 | 6 Shorts de Ethereum | programados |
| 12/12 | largo `capas2-ethereum` | programado |
| 13 al 17/12 | 5 Shorts de Capas 2 | programados |
| 18/12 | largo `polygon` | programado |
| 19 al 21/12 | 3 Shorts de Polygon | programados |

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
