# Noticias cripto — Shorts diarios

Nueva sección del canal **Cripto desde cero**: videos verticales con las noticias de las últimas 24 horas. Se publican
**primero en YouTube (Shorts)**, a mediano plazo también en **TikTok**, y más adelante en **Instagram (Reels)** y quizás otras
redes. El mismo mp4 tiene que servir para todas (sección 7). Todo lo que
necesita esta sección vive en `NOTICIAS/`. Reusa la voz (Chatterbox clonando a Daniela + control con Whisper) y la
generación de video (HyperFrames) de `plantilla/`, sin tocar los Shorts ni los largos del curso.

> Estado (13/12/2026): **etapa de armado**. Están la carpeta, este documento, las 3 propuestas de diseño (`disenos/`) y el
> diseño elegido, **C · Esmeralda** (`identidad/esmeralda.css`), y el generador (`make-noticia.mjs`, probado con la
> ficha de ejemplo). Falta el primer video real.

---

## 1. Qué es cada video

- **Un Short = una noticia.** Si en un horario hay varias, se hacen varios Shorts. **Máximo 3 por horario.** Si hay más,
  van las más importantes y las otras quedan para el horario siguiente, si todavía valen.
- Duración **30–55 s** (el límite duro de 60 s del canal sigue). Son 3 o 4 pantallas:
  1. **Portada**: categoría (HACK, ETF, REGULACIÓN, RUMOR…), titular y fuentes.
  2. **Los datos**: la cifra principal y 2 o 3 hechos confirmados.
  3. **Qué significa**: por qué le importa a alguien que está aprendiendo. Se explica, no se opina.
  4. **Para entenderlo mejor**: el video del canal relacionado (sección 6). Puede ir dentro de la pantalla 3.
- **Nada en la voz ni en la pantalla que dependa de una plataforma**: ni «el video que te dejo abajo», ni «suscribite», ni
  «link en la descripción». Se dice «en el canal tenés un video que lo explica» y en pantalla va el título del video. El
  link concreto lo pone cada plataforma (sección 8).
- Mismo tono que el canal: español rioplatense con voseo, cada término nuevo se define en una frase y sin
  sensacionalismo.

## 2. Horarios

Se revisa a las **9:00, 12:00 y 18:00 (hora de Argentina, UTC−3)**.

| Horario | Ventana de búsqueda |
|---|---|
| 9:00 | desde las 18:00 del día anterior (cubre la noche y Asia/Europa) |
| 12:00 | desde las 9:00 |
| 18:00 | desde las 12:00 (apertura y cierre de Wall Street) |

Las noticias viejas de esa ventana siempre son de las **últimas 24 h**. Antes de producir se mira `registro.csv` para no
repetir una noticia ya publicada. Si avanzó (por ejemplo, devuelven los fondos robados), va como **actualización**.

**Si no hay nada que pase el filtro de la sección 3, ese horario no se publica.** Es mejor no subir nada que subir relleno.

## 3. Qué noticias entran

**Prioridad 1 (cripto):** hacks y robos importantes (más de USD 10 M o en plataformas conocidas), quiebras, pausas de
retiros, regulación y fallos judiciales (SEC, CFTC, Unión Europea con MiCA, Argentina CNV/BCRA, etc.), ETF de cripto
(aprobaciones, solicitudes, flujos grandes), movimientos fuertes del mercado (más del 5 % en BTC/ETH en 24 h, con la causa),
cambios técnicos en las redes del canal (actualizaciones, caídas de red), adopción por empresas o países y stablecoins.

**Prioridad 2 (mercados, secundario):** bolsa, acciones y ETF tradicionales **solo cuando tocan a cripto**: empresas con
bitcoin en tesorería, acciones de exchanges, tasas de la Fed, dólar e inflación que mueven el mercado.

**Rumores:** solo si ya los levantaron medios grandes o mueven el mercado. Van con la categoría **RUMOR**, y la voz dice
«todavía no está confirmado» y quién lo dice. Nunca se presentan como hecho.

**No entran:** el precio de una moneda chica, «X sube 300 %», preventas, airdrops, influencers, predicciones de precio,
nada pagado ni promocionado, y noticias que no se puedan confirmar.

## 4. Fuentes y verificación

- **Mínimo 2 fuentes independientes** para todo, o 1 fuente primaria: el comunicado de la empresa, el documento de la SEC,
  el post oficial del proyecto o los datos on-chain.
- Fuentes sugeridas:
  - **cripto:** CoinDesk, The Block, Decrypt, Cointelegraph, DL News, Blockworks;
  - **en español:** CriptoNoticias, Cointelegraph en español;
  - **generales:** Reuters, Bloomberg, AP, CNBC;
  - **hacks:** comunicado de la víctima, PeckShield, CertiK, ZachXBT, rekt.news;
  - **ETF:** sitios de los emisores, Farside (flujos), SEC EDGAR;
  - **oficiales:** sec.gov, federalreserve.gov, cnv.gov.ar, bcra.gob.ar.
- **Cifras y precios:** a diferencia del curso, acá **sí** se dan cifras de mercado, como hecho y siempre con la hora y la
  fuente («a las 11:30, bitcoin caía 2,1 % en 24 horas»). No se dice si conviene comprar ni hacia dónde va a ir.
  Los porcentajes se redondean a un decimal.
- La cinta de cotizaciones (BTC, ETH, SOL y S&P 500, variación en 24 h) se completa en el momento de producir, de una
  fuente pública, y lleva la hora.
- Las fuentes se nombran en pantalla («Fuentes: …») y con su link en la descripción de YouTube.

## 5. Flujo de cada horario

1. **Buscar.** El agente busca en la web las noticias de la ventana (sección 2) y arma una lista corta: titular, por qué
   importa, fuentes con link, si es hecho o rumor, y el video del canal relacionado. **El dueño elige cuáles van.**
2. **Ficha.** Una por noticia: `NOTICIAS/fichas/AAAA-MM-DD/<hhmm>-<slug>.json`. El formato está en la sección 12 y hay
   un modelo en `fichas/_ejemplo.json`. Para elegir el relacionado: `node NOTICIAS/make-noticia.mjs --relacionados <palabras>`.
   Para no repetir: `--registro`.
3. **Video.** `node NOTICIAS/make-noticia.mjs <ficha> --render`, en segundo plano. Reusa la voz (`plantilla/voz.mjs`,
   Chatterbox), Whisper (`plantilla/verificar-voz.mjs`) y el render de HyperFrames, con el diseño de noticias. Revisar:
   - los avisos de la ficha;
   - `NOTICIAS/trabajo/<id>/snapshots/contact-sheet.jpg`;
   - `voz-dudosas.txt`.

   Las mismas reglas de voz del `AGENTS.md`: no se publica con dudosas sin escuchar.
4. **Revisión.** El dueño mira el video antes de subirlo, como siempre.
5. **Subir.** Se sube **público en el momento, sin programar**, porque una noticia vieja no sirve. Hoy solo a YouTube, con
   el mismo método que `SUBIR-A-YOUTUBE.md` (Studio con Claude in Chrome). Cuando se sume TikTok, el mismo mp4 con su
   propio texto (sección 8).
6. **Lista de reproducción.** Se suma a **«Noticias cripto»**, que se crea con el primer video, con el **más nuevo arriba**
   (al revés que las listas del curso: «Mover al principio»).
7. **Video relacionado.** En el Short, el campo **«Video relacionado»** de Studio apunta al video del canal de la sección 6.
   Es el link que se ve tocando en el Short.
8. **Registro.** `node NOTICIAS/make-noticia.mjs <ficha> --subido youtube=<id>` agrega la fila en `NOTICIAS/registro.csv`
   (una columna por plataforma) y mueve los archivos a `NOTICIAS/salida/subidos/`. Para TikTok se usa más adelante
   `--subido tiktok=<url>` sobre la misma ficha.

## 6. Vínculo con los videos del curso y de las redes

- Por cada noticia se buscan los Shorts o largos del canal que expliquen lo que hace falta para entenderla: un hack lleva a
  «Billetera caliente y fría», un ETF a su video, una noticia de Solana a «Solana a fondo».
- Fuentes del cruce: `temas/temas.csv` (títulos y descripciones), `largos/*.json` y `publicacion.csv` (id de YouTube).
- **Solo se vincula un video que ya está público.** En `publicacion.csv`, la fecha tiene que ser hoy o antes. Los
  programados todavía son privados y el link no le funciona a nadie. Si el ideal está programado, se usa el siguiente
  mejor, o la lista de la red («<Red> a fondo»), que es pública.
- Se pone **1 relacionado en pantalla y en el campo de Studio**, y **hasta 3 en la descripción**.

## 7. Diseño: «Esmeralda» y zonas seguras multiplataforma

**Elegido: C · Esmeralda** (13/12/2026). Grafito verdoso con un brillo esmeralda (`#2EE6A6`), tarjetas de vidrio con borde
fino y radio 28, Sora en los títulos e Inter en el cuerpo, y JetBrains Mono para datos y cotizaciones. Variables en
`identidad/esmeralda.css`. Se eligió distinta al azul noche y dorado del curso, para que se note que es otra sección.

**Zonas seguras (1080×1920): las de `hyperframes check`**, que revisa TikTok, Reels y Shorts a la vez y avisa con
`outside_safe_zone`. Convertidas a 1080×1920:

| Plataforma | Zona libre |
|---|---|
| TikTok | x 120–960 hasta y 840; de y 840 a 1260, x 120–780 (abajo a la derecha están los botones) |
| Instagram Reels | x 65–1015, y 269–1248 |
| YouTube Shorts | x 48–888, y 288–1248 |

El layout de noticias (`NOTICIAS/styles.css`) queda adentro de las tres:

| Elemento | Dónde |
|---|---|
| contenido (categoría, titular, datos, tarjetas) | x 120–860, y 300–1010 |
| subtítulo (frases de 1–2 líneas que cambian con la voz) | x 120–780, y 1030–1240 |
| barra de progreso | y 1252 |
| marca y fecha (y 62), cinta de cotizaciones (y 222), marca de agua (y 1330+) | **fuera de la zona a propósito**: decoración o datos secundarios. Llevan `data-layout-ignore` para que el chequeo no los marque |

Es distinto de los Shorts del curso, que tienen el subtítulo en y 1600–1820: en TikTok y Reels quedaría tapado. La mitad
de abajo del video queda casi vacía a propósito, porque ahí cada app pone su texto. Además, **la portada está completa
desde el cuadro 0** (sin animación de entrada), porque en los feeds ese cuadro es la portada.

**Arriba:** «● CRIPTO DESDE CERO · NOTICIAS», la fecha y hora del horario, y la cinta con BTC, ETH, SOL y S&P 500 en 24 h.

**Colores de mercado:** acá sí se usan ▲ verde y ▼ rojo, solo en la cinta y en cifras de mercado. No hay velas ni
gráficos de trading.

Las otras dos propuestas (A · Terminal y B · Editorial) quedan en `disenos/` como referencia. Esas maquetas son
anteriores al ajuste de zonas: el diseño vigente es el que genera `make-noticia.mjs`.

## 8. Plataformas: un mp4, un texto por red

Por cada video, el generador deja en `NOTICIAS/salida/` el `<id>.mp4`, la miniatura y **un archivo de texto por
plataforma**. Hoy solo YouTube; cuando se sume una red, se agrega su archivo sin tocar el video.

### YouTube (hoy)
- **Título:** `<titular corto> <emoji> | Noticias cripto`, con un máximo de 70 caracteres.
  Ejemplo: «Roban USD 40 millones de un exchange 🚨 | Noticias cripto».
- **Descripción:**
  - qué pasó, en 2 o 3 líneas;
  - 📰 FUENTES, con links;
  - 📚 PARA ENTENDERLO MEJOR, con los videos del canal y sus links;
  - la fecha y hora de la noticia;
  - el deslinde (`plantilla/youtube-deslinde.txt`);
  - el crédito de la voz;
  - los hashtags `#NoticiasCripto #Criptomonedas #CriptoDesdeCero` y uno del tema.
- **Campo «Video relacionado»** del Short: el video del canal de la sección 6.
- **Lista:** «Noticias cripto», pública, con el más nuevo arriba.
- **Miniatura:** la portada (pantalla 1).
- **Contenido alterado o sintético:** la voz es sintética (Daniela clonada), pero narra información, no imita a una persona
  real diciendo algo. Revisar en el primer video qué pide YouTube en ese momento y dejarlo anotado acá.

### TikTok (a mediano plazo)
- Archivo `<id>.tiktok.txt`, con **una sola descripción** (título y texto juntos): titular, 1 o 2 líneas de contexto, las
  fuentes **por nombre** (en la descripción de TikTok los links no se pueden tocar), «Más en Cripto desde cero» y 3 a 5
  hashtags (`#criptomonedas #noticiascripto #bitcoin`…). Deslinde corto: «Información, no recomendación de inversión».
- Marcar **«contenido generado por IA»** al subir, por la voz sintética.
- El vínculo a los videos del curso se hace con el link del perfil o fijando un comentario: se decide cuando arranque.
- Mismo mp4 que YouTube; las zonas seguras de la sección 7 ya lo contemplan.

### Instagram Reels y otras (más adelante)
- Mismo mp4. Archivo `<id>.instagram.txt` con el mismo criterio que TikTok. Se documenta cuando se sume.

## 9. Reglas que no cambian

- Informar no es aconsejar. Nunca «comprá», «vendé», «es momento de…» ni predicciones. La voz cierra con
  «Esto es información, no una recomendación de inversión».
- Si una cifra no está confirmada, se dice «según…» o no se dice.
- Los hacks se cuentan sin enseñar cómo se hicieron más allá de lo general («robaron las claves de una billetera caliente»).
- Si después de publicar aparece un error, se corrige en la descripción y, si es grave, se hace un Short de corrección.

## 10. Estructura de la carpeta

```
NOTICIAS/
  NOTICIAS.md          este documento
  registro.csv         una fila por noticia publicada (fecha;horario;slug;categoria;titular;fuentes;relacionado;youtube;tiktok;instagram)
  disenos/             las 3 propuestas (generar.mjs, base.css, <id>.css, <id>.html, <id>.png, c-esmeralda.zonas.png)
  identidad/           el diseño elegido: esmeralda.css (activa.txt)
  fichas/AAAA-MM-DD/   fichas de cada horario (hhmm-<slug>.json); fichas/_ejemplo.json = modelo, NUNCA se publica
  make-noticia.mjs     generador: ficha → voz → Whisper → index.html → snapshots → miniatura → textos → render
  build-noticia.mjs    arma la composición (kit de escenas portada · datos · significa · cita)
  iconos.mjs           íconos de línea por categoría
  styles.css           layout con las zonas seguras (colores y fuentes: identidad/)
  trabajo/<id>/        proyecto HyperFrames de cada noticia (no se versiona)
  salida/              <id>.mp4, .miniatura.png, .youtube.txt, .tiktok.txt (+ subidos/); los mp4 no se versionan
```

## 11. Pendiente (en orden)

1. ~~Elegir el diseño~~ → C · Esmeralda, con zonas seguras multiplataforma.
2. ~~Formato de la ficha y `make-noticia.mjs`~~ → hecho, probado con `fichas/_ejemplo.json`.
   - Ids de YouTube: el 13/12/2026 se completaron los 125 videos del canal en `publicacion.csv` (leídos de YouTube Studio).
     Cada video que se suba después tiene que entrar ahí con su id, o no se lo puede vincular.
3. Crear la lista «Noticias cripto» en YouTube.
4. Primer video: buscar las noticias de un horario, elegir, producir, revisar y subir.
5. A mediano plazo: TikTok (texto `.tiktok.txt`, cuenta, forma de subir). Después Instagram Reels.
6. Más adelante: automatizar la búsqueda en los tres horarios (tarea programada), dejando siempre la elección y la
   revisión al dueño.

## 12. Formato de la ficha

```jsonc
{
  "fecha": "2026-12-13",            // día del horario (hora de Argentina)
  "horario": "12:00",               // 09:00 | 12:00 | 18:00
  "categoria": "hack",              // hack · regulacion · justicia · etf · mercado · caida · adopcion · empresa · red ·
                                    // stablecoin · macro · actualizacion  (define el chip y el ícono de la portada)
  "estado": "confirmado",           // o "rumor": chip «RUMOR · SIN CONFIRMAR», y la voz tiene que decir que no está confirmado
  "actualizacion": false,           // true: chip «ACTUALIZACIÓN» (una noticia ya publicada que avanzó)
  "resumen": "2–3 líneas",          // primer párrafo de la descripción (y de TikTok, salvo "tiktok.texto")
  "fuentes": [{ "nombre": "CoinDesk", "url": "https://…" }],   // mínimo 2, o 1 con "primaria": true
  "mercado": { "hora": "11:30", "fuente": "CoinGecko", "activos": [["BTC", -2.1], ["ETH", -3.4], ["SOL", 0.8], ["S&P 500", 0.3]] },
  "relacionados": ["billetera-caliente-y-fria"],               // slugs de temas/ o largos/; el 1.º va en pantalla y en Studio
  "music": true, "musicVolume": 0.12,
  "youtube": { "titulo": "… 🚨 | Noticias cripto", "tags": ["…"], "hashtags": ["#Hackeo"] },
  "tiktok": { "texto": "opcional", "hashtags": ["#hackeo"] },
  "frames": [
    { "kind": "portada", "head": ["Roban **USD 40**", "**millones** de", "un exchange"], "vo": "…" },
    { "kind": "datos", "head": ["Lo que se sabe"],
      "cifra": { "k": "MONTO ROBADO", "v": "USD 40 M", "s": "bajada con **acento**", "cue": "palabra de la voz" },
      "hechos": [{ "text": "Los retiros están **pausados**.", "cue": "pausados" }], "vo": "…" },
    { "kind": "cita", "head": ["Lo que dijo la SEC"], "cita": "texto", "autor": "quién, cargo", "vo": "…" },
    { "kind": "significa", "head": ["Por qué importa"], "texto": "…", "relacionado": "slug (opcional)", "vo": "…" }
  ]
}
```

- **Escenas:** la portada siempre primero, y casi siempre `significa` al final, con el video relacionado y el aviso
  «Información, no recomendación de inversión». `datos` y `cita` son opcionales y se pueden repetir. Lo normal son 3
  escenas, 4 como mucho.
- **Títulos (`head`):** una línea por elemento. Portada hasta ~16 caracteres por línea y el resto ~19. `**texto**` va en
  verde.
- **Voz (`vo`):** ~110–140 caracteres por escena y ≤ 520 en total, para no pasar los ~45 s. Números con cifras: la voz
  los dice en palabras. La última escena cierra con «Esto es información, no una recomendación de inversión».
- **`cue`:** la palabra de la voz en la que aparece cada elemento.
- **Subtítulo:** se arma solo, en frases de 1 o 2 líneas que cambian con la voz.
- **Validación:** el generador avisa de títulos largos, frases propias de una plataforma («te dejo abajo»), frases que
  suenan a recomendación, relacionados que todavía no son públicos o no tienen id, y voz demasiado larga.
