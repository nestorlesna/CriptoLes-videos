# Serie «Las grandes redes»: plan completo (largos + Shorts)

Este archivo es la **guía de producción** de la serie: con lo que está acá se tienen que poder escribir las fichas y producir los
videos sin volver a planificar. Cada red tiene un video largo horizontal (o dos) y un paquete de Shorts verticales que lo acompañan.

- Largos: 1920×1080, se producen con `plantilla/largos/` (ver `plantilla/largos/README.md`). Fichas en `largos/<slug>.json`.
- Shorts: 1080×1920, se producen con el pipeline de siempre (`plantilla/make-video.mjs`, ver `plantilla/README.md`). Fichas en
  `temas/<clave>.json` y una fila en `temas/temas.csv`.
- Estado de los largos: `CHECKLIST-LARGOS.md`. Estado de los Shorts: `CHECKLIST.md`.

## Estado (2026-12-06)

| Red | Largo | Estado |
|---|---|---|
| Bitcoin | `bitcoin-1-historia`, `bitcoin-2-tecnico` | ✅ Aprobados por el dueño, **subidos a mano y programados: 1/12 y 2/12 a las 12:00** (en `salida/largos/subidos/`). 3 Shorts **publicados el 5/12** |
| Ethereum | `ethereum-1-historia`, `ethereum-2-tecnico` | ✅ En `salida/largos/subidos/`. 6 Shorts renderizados, **voz por revisar** |
| Capas 2 | `capas2-ethereum` | Largo y 5 Shorts renderizados, **voz y contenido por revisar** |
| Polygon | `polygon` | Largo y 3 Shorts renderizados, **voz y contenido por revisar** |
| Solana | `solana-1-historia`, `solana-2-tecnico` | Largos renderizados (14:57 y 14:18), **voz y contenido por revisar** (17 y 31 oraciones dudosas). 5 Shorts escritos y validados, sin renderizar |
| BNB Chain | `bnb-chain` | Largo renderizado (14:32), **voz y contenido por revisar** (18 oraciones dudosas). 4 Shorts escritos y validados, sin renderizar |
| Tron | `tron` | Ficha escrita y validada (cues OK, 13:52, 37 escenas). 4 Shorts escritos y validados. **Sin renderizar** |
| XRP Ledger | `xrp-ledger` | Ficha escrita y validada (cues OK, 12:29, 27 escenas). 4 Shorts escritos y validados. **Sin renderizar** |
| TON | `ton` | Ficha escrita y validada (cues OK, 11:58, 26 escenas). 4 Shorts escritos y validados. **Sin renderizar** |
| Cardano | `cardano` | Ficha escrita y validada (cues OK, 12:02, 27 escenas). 4 Shorts escritos y validados. **Sin renderizar** |
| Polkadot | `polkadot` | Ficha escrita y validada (cues OK, 11:56, 30 escenas). 4 Shorts escritos y validados. **Sin renderizar** |
| Avalanche | `avalanche` | Ficha escrita y validada (CUES OK, ICONOS OK, 11:58, 30 escenas). 4 Shorts escritos y validados. **Sin renderizar** |
| Sui | `sui` | Ficha escrita y validada (CUES OK, ICONOS OK, 12:15, 30 escenas). 4 Shorts escritos y validados. **Sin renderizar** |
| Hyperliquid | `hyperliquid` | Ficha escrita y validada (CUES OK, ICONOS OK, 11:48, 30 escenas). 4 Shorts escritos y validados. **Sin renderizar** |

Shorts de redes escritos: **114**. Bitcoin (17: 3 publicados, 14 sin producir), Ethereum (10), Capas 2 (8), Polygon (6), Solana (9),
BNB Chain (7), Tron (6), XRP Ledger (6), TON (6), Cardano (7), Polkadot (7), Avalanche (7), Sui (7), Hyperliquid (7) y 4 cruzados.
Publicados o programados: los 3 de Bitcoin y los 14 de Ethereum, Capas 2 y Polygon. Todo lo demás está escrito y sin producir.

**Actualización 2026-12-16 (guiones de las redes 16 a 50):**
- **Redes 16–34 (Base → Berachain):** 19 largos y 114 Shorts escritos y revisados. `validar-fichas` da 0 errores y 9 avisos de subtítulo largo
  (más de 125 caracteres: `red-bas-red-sin-moneda` f3/f4/f6, `red-arb-primera-votacion` f7, `red-op-direccion-vacia` f7,
  `red-uni-pozo-de-monedas` f3/f5, `red-xlm-anclas` f7, `red-tempo-maquinas-pagan` f6). Los cues de los largos y la cadena de «próximo» están bien.
- **Redes 35–50 (Cosmos → Pi Network):** 16 largos (7:56 a 9:47 estimados, 33 a 35 escenas) y 96 Shorts escritos el 2026-12-15/16. Cues,
  íconos y largo de las voces están validados, y la pronunciación está cargada en los dos `pronunciacion.json`. **Sin voz ni render.** Los datos recientes que no se pudieron
  confirmar en una fuente primaria están marcados «confirmar al producir» en «Datos verificados».
- Pi Network cierra la serie: su «próximo» es «Repasá la serie completa en el canal».

## Revisión del 2026-12-06 y entrega a producción

Se revisó todo lo planificado de Solana a Hyperliquid (11 largos y 41 Shorts) antes de producirlo. Quedó **validado y listo para
generar**: `validar-fichas` da 0 errores y 0 avisos en todos los Shorts nuevos, y `make-largo --info` carga los 11 largos.

**Correcciones hechas:**
- **Largos:** el `proximo` de XRP, TON, Cardano, Polkadot, Avalanche y Sui decía solo el nombre de la red: ahora usa el título del
  largo siguiente. Hyperliquid decía «vamos a cerrar la serie», y ahora dice «seguimos con otra red», porque la serie continúa. En Solana 2
  se cambió «recuerda» por «conviene recordar» y «mebibytes» por «megas».
- **Datos:** el 87 % de memecoins era de exchanges descentralizados y estaba mal citado (se sacó). Tron tiene «cerca de» la mitad del USDT, no
  «más de» (en el Q3 de 2026 eran 92,35 B en Tron y 86,69 B en Ethereum). Hamster Kombat: 131 M eran *habilitados*, no los que
  cobraron. El reloj de Solana ya no es parte del consenso desde Alpenglow. Las ventas institucionales de XRP eran *contratos de
  inversión*. La quema de BNB se fechó en octubre de 2026. El error de Polkadot de 2017 se explica antes de la alerta.
- **Voz:** «confías» pasó a «confiás». Se sacaron «spot», «almuerzo gratis» y «una exchange», y se pasaron a palabras las cifras escritas con dígitos.
  Se cambiaron las analogías que no funcionaban: la garrafa de Tron, porque la energía se recarga; la autopista de TON, que decía «más tráfico»;
  y «parte de la empresa» en Hyperliquid, porque un token no es una acción.
- **Pantalla:** los ítems de cada escena aparecen en el orden en que los nombra la voz. `red-sol-en-paralelo` apunta a
  «Solana por dentro». En Avalanche se dejó de llamar «puente» al registro de una L1.
- **Pronunciación:** se sumaron 30 términos a `plantilla/pronunciacion.json` (BNB, Binance, Solana, FTX, ETH, L1, UTXO, EVM, MEV,
  Agave, Firedancer, Alpenglow, Cornell, Wormhole, etc.) y 16 a `plantilla/largos/pronunciacion.json` (SOL, SUI, FTX, BFT, SPL,
  IOHK, HotStuff, USDT-TRC20, etc.). Whisper confirma la escritura al generar.

**Orden de producción sugerido** (una red por vez, la del largo de esa semana):
1. Largo(s) de la red: `node plantilla/largos/make-largo.mjs <slug>` → contact sheets y `voz-dudosas.txt` → `--retomar` lo dudoso →
   `--render` en segundo plano.
2. Shorts de la red, primero la tabla original y después la «Tanda 2», de a 3 o 4: `node plantilla/make-video.mjs <clave>` → capturas
   y `voz-dudosas.txt` → reescribir las frases mal oídas → `--render`.
3. `node plantilla/make-video.mjs --checklist` y `node plantilla/make-informacion.mjs`.
4. Antes de producir, revisar la columna «Datos a verificar» de cada Short: los que dicen «confirmar al producir» (etapas de
   capas 2, billetera de TON, Gram, memo y etiqueta, computación cuántica) dependen de datos que cambian.

**Voz a vigilar en la tanda 2:** CryptoKitties, MEV, blobs, checkpoint, zkEVM, Agave, Firedancer, Alpenglow, Binance, USDD, Toncoin,
Gram, Byron, Shelley, Plomin, van Rossem, Team Rocket, Emin Gün Sirer, zkLogin, Libra, Diem, Aptos, HLP, JELLY, Ronin y Wormhole.

## Orden de producción y por qué

| # | Red | Largos | Shorts | Por qué en este lugar |
|---|---|---|---|---|
| 1 | **Bitcoin** | 2 ✅ | 17 | La red original (hecha) |
| 2 | **Ethereum** | 2 | 10 | El video 2 de Bitcoin ya termina anunciándola |
| 3 | **Capas 2 de Ethereum** | 1 | 8 | Sigue directo de Ethereum: cómo escala |
| 4 | **Polygon** | 1 | 6 | La «capa 2» más conocida, que en su origen no lo era: cierra el bloque Ethereum |
| 5 | **Solana** | 2 | 9 | La apuesta contraria: escalar en una sola capa |
| 6 | **BNB Chain** | 1 | 7 | Compatible con Ethereum y ligada a una empresa |
| 7 | **Tron** | 1 | 6 | Otra red de empresa, famosa por mover dólares digitales |
| 8 | **XRP Ledger** | 1 | 6 | De las más antiguas, sin minería ni participación |
| 9 | **TON** | 1 | 6 | Una red nacida dentro de una app de mensajería |
| 10 | **Cardano** | 1 | 7 | El enfoque académico |
| 11 | **Polkadot** | 1 | 7 | Muchas cadenas conectadas, del cofundador de Ethereum |
| 12 | **Avalanche** | 1 | 7 | Otro consenso y redes propias para empresas |
| 13 | **Sui** | 1 | 7 | Nueva generación: modelo de objetos |
| 14 | **Hyperliquid** | 1 | 7 | Una red entera hecha para operar derivados (la más riesgosa de explicar, va al final) |
| — | **Shorts cruzados** | — | 4 | Temas que atraviesan varias redes (puentes, EVM, misma moneda en varias redes) |

**Total: 15 largos nuevos + 2 hechos, y 114 Shorts de redes** (17 de Bitcoin, 93 de las otras redes y 4 cruzados). Tanda 2 del
2026-12-06: 42 Shorts nuevos, ver la tabla «Tanda 2» de cada red.

Las redes que siguen después de Hyperliquid están en «Redes nuevas (solo nombres)», más abajo: por ahora solo el nombre.

### Redes nuevas (solo nombres, 2026-12-06)

Agregadas para seguir la serie después de Hyperliquid. **Todavía no se pensaron los videos**: ni largos, ni Shorts, ni datos.
El orden es una propuesta por grupos; cuando se elija la primera, cambiar el `proximo` y el cierre de `largos/hyperliquid.json`.
«Plasma» es la red de dólares digitales actual, que no tiene que ver con el Plasma de 2017 (Short `red-l2-plasma`). Antes de planificar cada una, confirmar
su estado: algunas, como Robinhood Chain, Tempo, Arc o MegaETH, son muy nuevas.

| # | Red | Grupo |
|---|---|---|
| 16 | **Base** | Capas 2 y redes de empresas sobre Ethereum |
| 17 | **Arbitrum** | Capas 2 y redes de empresas sobre Ethereum |
| 18 | **Optimism** | Capas 2 y redes de empresas sobre Ethereum |
| 19 | **Robinhood Chain** | Capas 2 y redes de empresas sobre Ethereum |
| 20 | **zkSync** | Capas 2 y redes de empresas sobre Ethereum |
| 21 | **Starknet** | Capas 2 y redes de empresas sobre Ethereum |
| 22 | **Linea** | Capas 2 y redes de empresas sobre Ethereum |
| 23 | **Unichain** | Capas 2 y redes de empresas sobre Ethereum |
| 24 | **MegaETH** | Capas 2 y redes de empresas sobre Ethereum |
| 25 | **Stellar** | Pagos y dólares digitales |
| 26 | **Tempo** | Pagos y dólares digitales |
| 27 | **Arc** | Pagos y dólares digitales |
| 28 | **Plasma** | Pagos y dólares digitales |
| 29 | **Aptos** | Nueva generación |
| 30 | **Monad** | Nueva generación |
| 31 | **Sei** | Nueva generación |
| 32 | **Near** | Nueva generación |
| 33 | **Sonic** | Nueva generación |
| 34 | **Berachain** | Nueva generación |
| 35 | **Cosmos** | Conexión e infraestructura |
| 36 | **Celestia** | Conexión e infraestructura |
| 37 | **Chainlink** | Conexión e infraestructura |
| 38 | **Litecoin** | Las clásicas |
| 39 | **Dogecoin** | Las clásicas |
| 40 | **Bitcoin Cash** | Las clásicas |
| 41 | **Ethereum Classic** | Las clásicas |
| 42 | **Monero** | Privacidad |
| 43 | **Zcash** | Privacidad |
| 44 | **Hedera** | Otras muy consultadas |
| 45 | **Algorand** | Otras muy consultadas |
| 46 | **Kaspa** | Otras muy consultadas |
| 47 | **Internet Computer** | Otras muy consultadas |
| 48 | **Bittensor** | Otras muy consultadas |
| 49 | **World Chain** | Otras muy consultadas |
| 50 | **Pi Network** | Otras muy consultadas |

## Calendario propuesto (lo decide el dueño)

- **Largos:** uno por semana a las 12:00 hora Uruguay (GMT-3). Las redes de dos partes publican la parte 2 al día siguiente,
  igual que Bitcoin.
- **Shorts:** uno por día a las 18:00, de la red del largo de esa semana. Así los Shorts llevan público al largo y viceversa.
- **Mientras se produce Ethereum:** los 3 Shorts de Bitcoin cubren los días vacíos desde el 3/12.
- Ritmo de producción: un largo lleva ~1 día de guion + ~1 h de voz y verificación + ~1 h de render. Los Shorts de cada red se
  escriben juntos, después del largo, reutilizando los datos ya verificados.

## Flujo de producción de cada red

1. **Verificar datos con búsqueda** (la lista de cada red está abajo, en «Datos a verificar») y anotar los confirmados en la
   sección «Datos verificados» del final, como se hizo con Bitcoin. Lo que no se pueda confirmar no entra, o va sin cifra.
2. **Escribir la ficha del largo** siguiendo los capítulos de esta guía. Correr `--info` (17,7 caracteres de voz ≈ 1 s).
3. **Pronunciación:** sumar a `plantilla/largos/pronunciacion.json` los términos de la lista de cada red.
4. `node plantilla/largos/make-largo.mjs <slug>` → mirar contact sheets y los `⚠` de `cue`.
5. **Voz** (Chatterbox desde 2026-12-12, ver `AGENTS.md`): `--verificar` (Whisper) → `--retomar "fragmento"` en las frases mal oídas de verdad (ahora las cifras sí cuentan; ignorar siglas y el
   voseo que Whisper pasa a «tú»). Palabras que fallan siempre → `pronunciacion.json`, eligiendo la escritura con Whisper.
   Ver «Cuando una palabra suena mal» en `plantilla/largos/README.md`.
6. `--render` en segundo plano, **con la PC sin suspenderse** (si se corta, volver a correr: retoma).
7. Revisión del dueño → `"revisado": true` → subir (el dueño o el skill `youtube-upload`) → mover a `salida/largos/subidos/`.
8. **Shorts de la red:** escribir las fichas (`temas/`), sumarlas a `temas/temas.csv`, `node plantilla/validar-fichas.mjs`,
   `make-video` de a uno, revisar contact sheets, render. Una red por vez, con revisión del dueño.
9. **Lista de reproducción de la red** en YouTube: «<Red> a fondo: …», pública y en orden manual: primero el largo (o las
   partes 1 y 2) y después los Shorts en el orden de `temas/temas.csv`. Cada video que se sube se suma a su lista en su
   lugar. Ids y pasos: `SUBIR-A-YOUTUBE.md` → «Listas de reproducción».
9. Sumar a `plantilla/BITACORA.md` lo que haya salido mal.

## Esqueleto de cada video largo

1. **Gancho:** una pregunta o una historia concreta, nunca una definición.
2. **El problema:** qué quería resolver esta red que las anteriores no resolvían.
3. **Historia:** personas, fechas, crisis y decisiones.
4. **Cómo funciona, sin tecnicismos:** con un ejemplo que atraviesa todo el capítulo.
5. **Modo técnico** (`"nerd": true`): consenso, modelo de datos, comisiones, lenguaje, cifras verificables.
6. **Monedas importantes de la red:** nativa, estables y las principales aplicaciones (`kind: monedas`).
7. **En qué se especializa, ventajas y desventajas.**
8. **Cuándo elegirla y cuándo no:** comparación de herramientas, no consejo de inversión.
9. **Cierre:** cinco ideas y el enlace con la próxima red (`kind: cierre`, `proximo` de la ficha).

Si la red da para dos videos: la parte 1 llega hasta el punto 4 y su propio balance (7 y 8), y la parte 2 es técnica (5 y 6).
Las redes de un solo video llevan todo, con el modo técnico más corto (2–3 capítulos). Duración: 15–20 min las de un video,
~20 min cada parte las de dos. Modelo a copiar: `largos/bitcoin-1-historia.json` y `largos/bitcoin-2-tecnico.json`.

## Reglas de los Shorts de redes

- **Formato:** el de siempre (`plantilla/README.md`): una sola idea, ~50–60 s, voseo, Daniela, Noche Dorada.
- **Clave:** `red-<red>-<tema>` (ej. `red-eth-el-gas`), así quedan agrupados y no chocan con los 59 existentes.
- **Nivel en `temas.csv`:** `Redes` (nuevo; revisar que el validador y la descripción lo acepten). Estado inicial: `propuesto`.
- **Cierre:** en vez de enlazar al próximo tema del CSV, invita al largo de la red («el video completo de Ethereum está en el
  canal») y `youtube.descripcion` lo nombra en `{{SIGUIENTE}}`.
- **No repetir lo que ya existe.** Ya hay Shorts de: qué es Bitcoin, quién lo creó, qué es Ethereum, contratos inteligentes,
  prueba de participación, quemar cripto, tipos de stablecoin, capas 2 con Lightning, trilema, ataque del 51 %, minería,
  21 millones y halving, comisiones, tokens y altcoins, DeFi, NFT. Los de redes **los citan y van un paso más allá**.
- **Marcas (decisión pendiente del dueño):** la regla de los Shorts es «nada de marcas». Propuesta: en los Shorts de redes se
  nombra la red, su moneda y sus fundadores (ya se hacía con Bitcoin y Ethereum) y, de forma descriptiva y solo cuando la red no
  se entiende sin ella, la empresa ligada (Binance en BNB Chain, Ripple en XRP, Telegram en TON, la casa de cambio que quebró en
  Solana). Nunca logos, precios, capitalización ni recomendaciones.
- **Riesgo:** los Shorts de memecoins, derivados, apalancamiento y «tocar para ganar» llevan escena de alerta obligatoria.

## Reglas de contenido (largos y Shorts de redes)

| Regla | Shorts de siempre | Videos largos | Shorts de redes |
|---|---|---|---|
| Formato | 1080×1920, ~60 s | 1920×1080, sin máximo | 1080×1920, ~60 s |
| Ideas por video | Una | Una historia completa, por capítulos | Una |
| Marcas | Ninguna | **Se nombran cuando son parte de la historia**, de forma descriptiva | Red, moneda y fundadores; empresa ligada solo si hace falta (pendiente) |
| Logos | Ninguno | Ninguno: fichas con el símbolo de la moneda | Ninguno |
| Precios | Ninguno | Ninguno, tampoco capitalización ni rankings por valor | Ninguno |
| Recomendaciones | Ninguna | Ninguna. «Cuándo elegirla» compara herramientas | Ninguna |
| Voseo, voz, identidad | Daniela, Noche Dorada | Igual | Igual |
| Música | 0,18 | 0,09 | 0,18 |
| Datos | Verificables | Verificados con búsqueda antes de escribir; lo que cambia, sin cifra o como orden de magnitud | Igual que los largos |

---

# Plan por red

Convenciones de cada sección:
- **Ficha:** `slug`, `color` (número de capítulo, barras y miniatura; revisar contraste en el `check`), `miniatura.ticker`,
  `sello`, `proximo`.
- **Capítulos:** título y contenido, con los `kind` sugeridos entre corchetes (ver el kit en `plantilla/largos/README.md`).
- **Datos a verificar:** escritos de memoria (corte a mediados de 2026). **Ninguno entra al guion sin confirmarlo.**
- **Pronunciación:** términos para `plantilla/largos/pronunciacion.json` (y el de los Shorts si se usan ahí); la escritura
  propuesta se confirma con Whisper.

## 1. Bitcoin (hecho) — Shorts complementarios

Los largos están subidos. Ya hay muchos Shorts de Bitcoin; estos tres salen de lo que contó el largo y ningún Short cubre:

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-btc-guerra-de-los-bloques` | La guerra de los bloques | ¿Bloques más grandes o más chicos? Dos visiones, años de pelea y en 2017 la red se partió en dos. Nadie pudo imponerse: así se decide en una red sin dueño. | SegWit 24/8/2017 y la separación del 1/8/2017 (ya verificados) |
| `red-btc-satoshi-desaparecio` | El creador que desapareció | En 2011 Satoshi deja un último mensaje y nunca más se supo de él. Por qué eso, raro como suena, le hizo bien a Bitcoin. | Últimos mensajes (dic 2010 / abr 2011) |
| `red-btc-el-error-de-2010` | El día que aparecieron 184 mil millones de bitcoins | Una falla en el código creó monedas de la nada; en horas la comunidad corrigió el programa y la cadena volvió atrás. Las reglas las hace cumplir la gente que corre nodos. | Fecha 15/8/2010 y cifra |

**Estado (2026-12-05):** publicados el 5/12 (en `salida/subidos/`). Datos verificados: falla del 15/8/2010
(más de 184 mil millones, corregida en horas), último mensaje de Satoshi en el foro en diciembre de 2010 y correo de abril de
2011, separación de Bitcoin Cash en agosto de 2017.

### Segunda tanda de Shorts de Bitcoin (planificada el 2026-12-05, sin producir)

Fichas completas en `temas/` (guion de voz, escenas, texto de YouTube y miniatura) y filas en `temas/temas.csv`. Datos tomados del
guion de los dos largos aprobados. Orden sugerido de publicación: el de la tabla (historia, después mitos, después técnica).

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-btc-antes-de-bitcoin` | Veinte años intentando dinero digital | DigiCash, Hashcash, b-money y Bit Gold: las piezas que existían antes y lo que faltaba para unirlas. | DigiCash 1989, Hashcash 1997, b-money y Bit Gold 1998 |
| `red-btc-primera-transaccion` | El primer envío de Bitcoin | El 12 de enero de 2009 Satoshi le manda 10 bitcoins a Hal Finney. La red eran unas pocas computadoras. | 9/1/2009 programa publicado y 12/1/2009 envío de 10 BTC |
| `red-btc-mt-gox` | La quiebra de la casa de cambio más grande | En 2014 Mt. Gox perdió unos 850.000 bitcoins de sus clientes. No falló Bitcoin: falló quien los guardaba. | Mt. Gox 2014, unos 850.000 BTC |
| `red-btc-un-pedacito` | No hace falta un bitcoin entero | Un bitcoin se divide en cien millones de partes. La más chica se llama satoshi. | 1 BTC = 100.000.000 satoshis |
| `red-btc-cuando-no-queden` | ¿Y cuando no queden bitcoins por crear? | Hoy el minero cobra monedas nuevas y comisiones. Qué pasa cuando queden solo las comisiones: debate abierto. | Premio que se reduce a la mitad cada cuatro años, sin cifras de futuro |
| `red-btc-energia` | ¿Bitcoin gasta demasiada energía? | Las dos miradas sobre el consumo de energía, sin cifras dudosas: críticos y defensores. | No dar cifras: solo la comparación con un país mediano, como en el largo |
| `red-btc-lo-pueden-apagar` | ¿Un gobierno puede apagar Bitcoin? | En 2021 China prohibió la minería y la red siguió. Qué puede hacer un gobierno y qué no. | China 2021, la potencia cayó cerca de la mitad en semanas |
| `red-btc-hackearon-bitcoin` | ¿Hackearon Bitcoin? | Cuando un titular dice que hackearon Bitcoin, casi siempre fue otra cosa: una empresa, una billetera o una persona. | Sin cifras. Mencionar que hubo errores como el de 2010 |
| `red-btc-no-hay-saldo` | En Bitcoin no existe tu saldo | La cadena guarda pedazos sin gastar, como billetes. Tu billetera los suma y te muestra un saldo. | Modelo UTXO, ejemplo 0,5 y 0,3 del largo técnico |
| `red-btc-sala-de-espera` | La sala de espera de Bitcoin | Antes de entrar en un bloque, cada envío espera en el mempool. Quien paga más comisión suele pasar antes. | Cada nodo tiene su propio mempool |
| `red-btc-seis-confirmaciones` | ¿Por qué se esperan seis confirmaciones? | Cada bloque encima hace más difícil deshacer un pago. De ahí la costumbre de esperar cerca de una hora. | Cálculo del documento de Satoshi con atacante al 10 %: 1 conf ≈ 20 %, 6 < 0,03 % |
| `red-btc-tipos-de-direccion` | Las direcciones de Bitcoin | Empiezan con 1, 3, bc1q o bc1p. Qué indica cada comienzo y por qué hay que mirar bien antes de enviar. | Formatos 1, 3, bc1q (SegWit) y bc1p (Taproot) |
| `red-btc-lightning` | Lightning: pagos al instante | Dos personas abren un canal, se pagan muchas veces fuera de la cadena y al final anotan el resultado. | Canal con fondos bloqueados, versiones custodiadas |
| `red-btc-computacion-cuantica` | ¿Una computadora cuántica rompe Bitcoin? | Hoy no existe una capaz. Qué parte sería vulnerable y por qué cambiarlo llevaría años de acuerdo. | Al producirlo, verificar el estado de BIP-360 y de las máquinas cuánticas |

**Para producirlos:** `node plantilla/make-video.mjs <clave>` → mirar las capturas y `voz-dudosas.txt` → `--render`. Conviene
de a tres o cuatro (cada uno lleva unos 5 a 10 minutos). **Voz a vigilar:** DigiCash, Hashcash, Hal Finney, Mt. Gox, UTXO,
mempool, Lightning y «b, c, uno, q». Suelen necesitar reescritura de frases (ver `plantilla/BITACORA.md`).

## 2. Ethereum — 2 largos + 10 Shorts

**Ángulo:** «¿Y si la cadena, en vez de anotar pagos, pudiera correr cualquier programa?». Una computadora mundial, sus crisis
y su decisión de escalar por capas.

### Largo 1 — `ethereum-1-historia`
**Ficha:** color `#627EEA` · ticker `Ξ` · miniatura «Ethereum / **la computadora** / **mundial**» · sello «Historia y cómo
funciona» · próximo: «Ethereum por dentro: el modo técnico».

1. **Introducción** — portada; gancho con la pregunta del ángulo; qué vas a ver en los dos videos [ideas, capas].
2. **Lo que Bitcoin no podía hacer** — Script es a propósito limitado (lo vimos en Bitcoin 2): sirve para candados, no para
   programas. La idea de un lenguaje completo dentro de la cadena [analogia: calculadora vs computadora, comparacion].
3. **Un programador de 19 años** — Vitalik Buterin, la revista donde escribía sobre Bitcoin, el documento de fines de 2013,
   el anuncio de enero de 2014, la preventa de 2014 y el lanzamiento del 30/7/2015; cofundadores [linea, cita].
4. **La DAO y la gran división** — un fondo de inversión manejado por un contrato, el ataque de junio de 2016, el dilema
   («el código es la ley» contra devolver el dinero), la bifurcación del 20/7/2016: Ethereum y Ethereum Classic [linea, fork,
   comparacion].
5. **El auge: tokens, gatitos y finanzas** — la ola de ofertas de tokens de 2017 (y sus estafas), el juego de gatitos que
   congestionó la red en diciembre de 2017, el verano de las finanzas descentralizadas de 2020, los NFT de 2021 [linea, ideas,
   alerta].
6. **Cómo funciona, sin tecnicismos** — una sola computadora que copian miles; cuentas en vez de billetes; un contrato es una
   máquina expendedora; el gas es la nafta que pagás para que la computadora trabaje. Ejemplo que atraviesa el capítulo: Ana
   cambia dólares digitales por ETH en una aplicación [analogia, flujo, red, comparacion].
7. **La Fusión: de mineros a validadores** — la cadena de participación que corrió en paralelo desde diciembre de 2020 y el
   cambio del 15/9/2022; el consumo de energía cae más del 99 %; qué es un validador [linea, dato, comparacion].
8. **Comisiones caras y el camino de las capas 2** — por qué las comisiones se dispararon, la quema de agosto de 2021, la
   decisión de escalar con capas 2 y la actualización de marzo de 2024 que las abarató [flujo, capas, dato].
9. **Mitos y verdades** — «Ethereum es una empresa» (la fundación no controla la red), «ETH no tiene límite y se emite sin
   control» (emisión y quema), «Las capas 2 son redes distintas» (sí y no) [comparacion ×3].
10. **Ventajas, desventajas y para quién es** — la red con más aplicaciones y desarrolladores, muy probada; contra: comisiones
    variables en la capa base, complejidad, experiencia fragmentada entre capas 2. Cuándo tiene sentido y cuándo otra red
    [comparacion ×2, alerta].
11. **Lo que aprendiste** [cierre].

### Largo 2 — `ethereum-2-tecnico`
**Ficha:** color `#627EEA` · ticker `Ξ` · miniatura «Ethereum / **por dentro**» · sello «Modo técnico» · próximo: «Las capas 2:
cómo escala Ethereum».

1. **Introducción** — mapa del video [capas].
2. **La máquina virtual** — EVM: código de bytes, pila, instrucciones, por qué todos los nodos tienen que llegar al mismo
   resultado (determinismo) [codigo, flujo].
3. **Cuentas en lugar de billetes** — cuentas de personas y cuentas de contrato, nonce, estado global; comparación directa con
   los UTXO de Bitcoin 2 [comparacion, tabla].
4. **Gas: cuánto cuesta pensar** — unidades de gas por instrucción, límite por bloque, tarifa base que se quema + propina al
   validador (EIP-1559), por qué una transacción fallida igual cobra [flujo, dato, barras].
5. **Un contrato de verdad** — Solidity con un ejemplo mínimo (una alcancía o un contador); un token ERC-20 por dentro:
   `transfer`, `balanceOf`, `approve` y por qué `approve` es peligroso si firmás cualquier cosa [codigo, alerta].
6. **Prueba de participación por dentro** — ranuras de 12 s, épocas de 32 ranuras, comités, finalidad en dos épocas, 32 ETH
   por validador, castigos (slashing), retiros desde abril de 2023 [flujo, dato, alerta].
7. **El mercado de los bloques (MEV)** — quién ordena las transacciones y cuánto vale ese orden; constructores y
   proponentes; adelantarse a una operación ajena [flujo, comparacion].
8. **Capas 2 y datos** — los rollups publican sus datos en Ethereum; los «blobs» de marzo de 2024 y el muestreo de datos de
   diciembre de 2025 [capas, flujo].
9. **Cómo se actualiza** — propuestas de mejora (EIP), clientes múltiples, la lista de actualizaciones con nombre
   (Fusión, Shanghai, Dencun, Pectra, Fusaka y la próxima) [linea].
10. **Monedas importantes de la red** — ETH, USDT, USDC, la estable descentralizada (DAI/USDS), ETH envuelto, bitcoin envuelto,
    staking líquido, UNI, AAVE, LINK [monedas].
11. **Los desafíos abiertos** — concentración del staking líquido, MEV, complejidad, fragmentación entre capas 2 [comparacion,
    ideas].
12. **Lo que te llevás** [cierre].

**Datos a verificar:** edad de Vitalik al publicar el documento; fecha del documento (nov/dic 2013) y del anuncio (enero 2014);
preventa (jul–ago 2014, cuánto se recaudó en BTC); lanzamiento 30/7/2015; ataque a la DAO (junio 2016, ~3,6 M ETH) y
bifurcación 20/7/2016; congestión de diciembre de 2017; Beacon Chain 1/12/2020; London/EIP-1559 5/8/2021; Fusión 15/9/2022
(−99,95 % de energía); Shanghai abril 2023; Dencun 13/3/2024; Pectra 7/5/2025 (saldo efectivo máximo de 2048 ETH); Fusaka
diciembre de 2025 (PeerDAS); próxima actualización (Glamsterdam) y su fecha; finalidad ~13 min; cantidad de validadores como
orden de magnitud.

**Pronunciación:** Vitalik Buterin, Gavin Wood, Solidity, EVM, ERC-20, EIP-1559, gas, slashing, MEV, Dencun, Pectra, Fusaka,
Shanghai, blobs, rollup, DAI, USDS, USDC, USDT, AAVE, Uniswap/UNI, Chainlink/LINK, Ethereum Classic.

### Shorts de Ethereum
| Clave | Título | Idea |
|---|---|---|
| `red-eth-diecinueve-anios` | Un programador de 19 años | Vitalik ve que Bitcoin no puede correr programas y propone una red que sí. De una idea en un documento a una red en 2015. |
| `red-eth-la-dao` | El robo que partió Ethereum en dos | Un contrato con millones adentro, una falla, y la decisión de dar vuelta la historia. Por eso existen Ethereum y Ethereum Classic. |
| `red-eth-la-fusion` | El día que Ethereum apagó a sus mineros | Septiembre de 2022: cambia el motor con el avión en vuelo. Mineros afuera, validadores adentro, casi toda la energía ahorrada. |
| `red-eth-el-gas` | ¿Qué es el gas? | Cada instrucción cuesta unidades de gas; vos elegís cuánto pagar por unidad. Por qué una operación fallida igual cobra. |
| `red-eth-cuentas-vs-billetes` | Cuentas contra billetes | Bitcoin guarda billetes con candado; Ethereum guarda saldos en cuentas. Dos formas de llevar la planilla. |
| `red-eth-firmar-con-cuidado` | El permiso que te puede vaciar la billetera | «Aprobar» a un contrato es darle permiso para mover tus tokens. Cómo funciona y por qué no hay que firmar a ciegas (alerta). |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-eth-cryptokitties` | Los gatitos que trabaron Ethereum | En diciembre de 2017 un juego de gatos digitales llenó la red: operaciones lentas y caras. La primera señal de que había que escalar. | CryptoKitties, diciembre de 2017: 11–12 % de las operaciones y pendientes ×6 (verificado) |
| `red-eth-tarifa-base` | La comisión que se quema | Desde 2021, cada operación en Ethereum paga una tarifa base que se destruye y una propina para el validador. | London / EIP-1559, 5/8/2021 (verificado). Sin cifras de quema |
| `red-eth-ser-validador` | Ser validador de Ethereum | Depositás 32 ether, corrés un programa y votás bloques. Si hacés trampa, perdés parte. Y la opción de delegar en otros. | 32 ETH; castigo de slashing desde Pectra; ~860–900 mil validadores; Lido ~21 % (verificado) |
| `red-eth-mev` | Quién ordena tus operaciones | El orden de las operaciones dentro de un bloque vale dinero. Qué es el MEV y por qué puede afectarte al hacer un cambio. | ~90 % de los bloques vía MEV-Boost y pocos constructores con la mayoría (verificado) |

## 3. Las capas 2 de Ethereum — 1 largo + 8 Shorts

**Ángulo:** «Ethereum decidió no hacerse más rápida: decidió que otros hagan el trabajo y ella solo controle».

### Largo — `capas2-ethereum`
**Ficha:** color `#28A0F0` · ticker `L2` · miniatura «Las capas 2 / **de Ethereum**» · sello «Cómo escala» · próximo: «Polygon:
de MATIC a POL».

1. **Introducción** — portada; el problema en una imagen: una autopista de un carril [ideas].
2. **El problema: lugar caro** — espacio de bloque limitado, subasta de comisiones, trilema (citar el Short) [analogia, barras].
3. **Lo que se intentó antes** — canales (el Lightning de Ethereum), Plasma (2017) y cadenas laterales: qué resolvía cada una y
   por qué no alcanzó [linea, comparacion].
4. **La idea del rollup** — ejecutar afuera, publicar los datos adentro; Ethereum como juez. Analogía: un alumno resuelve el
   examen afuera y entrega la hoja con todas las cuentas [analogia, flujo, capas].
5. **Rollups optimistas** — se supone que todo está bien y cualquiera puede impugnar durante ~7 días; las pruebas de fraude.
   Ejemplos: Arbitrum, OP Mainnet, Base (de una casa de cambio, sin token propio) y la «superred» de cadenas con el mismo
   código [flujo, comparacion].
6. **Rollups de conocimiento cero** — una prueba matemática garantiza que las cuentas están bien, sin rehacerlas; qué es
   demostrar sin mostrar (sin fórmulas). Ejemplos: zkSync, Starknet, Linea, Scroll [analogia, comparacion].
7. **El secuenciador: quién ordena** — casi todos tienen un solo secuenciador; qué puede y qué no puede hacer; las «etapas» de
   descentralización (0, 1 y 2) y las «rueditas de entrenamiento» [flujo, barras, alerta].
8. **Puentes y retiros** — depositar y retirar, por qué un retiro optimista tarda una semana, los puentes rápidos de terceros
   y los grandes robos a puentes [flujo, alerta].
9. **El cambio que las abarató** — los blobs de marzo de 2024: lugar barato y temporal para datos de rollups [dato, barras].
10. **Monedas importantes** — ETH como nafta en casi todas, ARB, OP, ZK, STRK; muchas capas 2 sin token propio [monedas].
11. **Ventajas, desventajas y cuándo usarlas** — comisiones bajas y seguridad heredada; contra: secuenciador centralizado,
    liquidez repartida, enviar a la red equivocada [comparacion, alerta].
12. **Lo que aprendiste** [cierre].

**Datos a verificar:** Plasma (Poon y Buterin, agosto 2017); lanzamientos de Arbitrum One (2021), OP Mainnet (2021), Base
(agosto 2023), zkSync Era (marzo 2023), Starknet (2021/2022), Linea (2023), Scroll (2023); tokens ARB (marzo 2023), OP (2022),
ZK (junio 2024), STRK (febrero 2024), Linea (2025); ventana de impugnación de 7 días; definición actual de etapas (sitio de
seguimiento de capas 2) y qué rollups están en etapa 1 o 2; Dencun 13/3/2024; robos a puentes (Ronin 2022, que era cadena
lateral; Nomad 2022; Wormhole 2022).

**Pronunciación:** rollup(s), Arbitrum, Optimism, OP Stack, Base, zkSync, Starknet, Linea, Scroll, Plasma, sequencer →
«secuenciador» (decirlo en español), blobs, ZK («zeta ka»), STARK/SNARK.

### Shorts de capas 2
| Clave | Título | Idea |
|---|---|---|
| `red-l2-que-es-un-rollup` | ¿Qué es un rollup? | Muchas operaciones se hacen afuera y se entregan juntas a Ethereum, que guarda los datos y hace de juez. |
| `red-l2-optimista-o-zk` | Optimistas contra conocimiento cero | Uno confía y deja impugnar; el otro prueba con matemática. Por eso uno tarda una semana en retirar y el otro no. |
| `red-l2-siete-dias` | ¿Por qué tarda 7 días retirar? | La ventana de impugnación explicada: el tiempo que tiene cualquiera para demostrar un fraude. |
| `red-l2-secuenciador` | ¿Quién ordena las operaciones en una capa 2? | Hoy casi siempre una sola empresa. Qué puede hacer (demorar, ordenar) y qué no (robar). |
| `red-l2-demostrar-sin-mostrar` | Demostrar sin mostrar | La prueba de conocimiento cero con un ejemplo cotidiano: probar que sabés la clave sin decirla. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-l2-etapas` | Las etapas de una capa 2 | Una escala pública mide cuánto depende cada capa 2 de su equipo. A fines de 2026 ninguna de las grandes había llegado a la etapa más alta. | ethbeat.org (ex L2BEAT) al 3/12/2026: Arbitrum One, OP Mainnet, Base y Starknet en 1; ZKsync Era, Linea y Scroll en 0. Revisar al producir |
| `red-l2-blobs` | Blobs: el lugar barato de Ethereum | En marzo de 2024 Ethereum creó un espacio aparte y temporal para los datos de las capas 2. Las comisiones bajaron mucho. | Dencun 13/3/2024 (verificado). Cuánto duran los blobs (~18 días) sin confirmar: el guion dice «unas semanas» |
| `red-l2-plasma` | Antes de los rollups: Plasma | En 2017 se propuso Plasma para escalar Ethereum. Dejaba los datos afuera, y de esa lección salieron los rollups. | Plasma: Poon y Buterin, 11/8/2017 (verificado) |

## 4. Polygon — 1 largo + 6 Shorts

**Ángulo:** «La red que todos llamaban capa 2… y que al principio no lo era».

### Largo — `polygon`
**Ficha:** color `#8247E5` · ticker `POL` · miniatura «Polygon / **de MATIC** / **a POL**» · sello «Historia y cómo funciona» ·
próximo: «Solana: la apuesta por la velocidad».

1. **Introducción** — portada con el gancho [ideas].
2. **Matic Network** — 2017, fundadores en India, la idea de abaratar Ethereum; lanzamiento en 2019 [linea].
3. **¿Cadena lateral o capa 2?** — la red PoS tiene sus propios validadores y manda «fotos» (checkpoints) a Ethereum; dónde
   está la seguridad en cada modelo [comparacion, flujo, capas].
4. **2021: el gran salto** — cambio de nombre a Polygon, comisiones bajas en plena congestión de Ethereum, llegada de
   aplicaciones y empresas (sin cifras de precio) [linea, ideas].
5. **La apuesta por el conocimiento cero** — compras de equipos ZK en 2021, la zkEVM de 2023 y qué pasó con ella, la idea de
   «Polygon 2.0» y la AggLayer: muchas cadenas que se ven como una [linea, capas].
6. **De MATIC a POL** — la migración de septiembre de 2024: qué cambió para el que tenía MATIC y qué hace POL [flujo, dato].
7. **Por dentro (modo técnico corto)** — productores de bloques y validadores (Bor y Heimdall), checkpoints, el puente PoS y
   cuánto tarda un retiro [flujo, codigo o tabla].
8. **Hoy: pagos y activos tokenizados** — el foco actual de la red, las mejoras de velocidad y los incidentes recientes [ideas,
   alerta].
9. **Monedas importantes** — POL, USDC, USDT, ETH envuelto, las principales de sus aplicaciones [monedas].
10. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
11. **Lo que aprendiste** [cierre].

**Datos a verificar:** fundadores (Jaynti Kanani, Sandeep Nailwal, Anurag Arjun; Mihailo Bjelić); fundación 2017 y lanzamiento
2019; cambio de nombre (febrero 2021); compra de Hermez (2021) y Mir; zkEVM (marzo 2023) y su retiro anunciado (2025);
migración MATIC→POL (4/9/2024) y emisión anual de POL; AggLayer; cantidad de validadores (~100); mejoras de 2025 (Heimdall v2,
bloques más rápidos) e incidentes de finalidad de 2025; estrategia actual centrada en pagos.

**Pronunciación:** Polygon («Pólígon»), MATIC («Mátic»), POL, AggLayer, Heimdall, Bor, Hermez, checkpoint.

### Shorts de Polygon
| Clave | Título | Idea |
|---|---|---|
| `red-pol-cadena-lateral` | ¿Cadena lateral o capa 2? | Una tiene validadores propios; la otra hereda la seguridad de Ethereum. Polygon nació como la primera. |
| `red-pol-de-matic-a-pol` | De MATIC a POL | Por qué una red cambia el nombre y la moneda, y qué pasa con lo que ya tenías (sin precios). |
| `red-pol-muchas-cadenas-una` | Muchas cadenas que se ven como una | La idea de unir redes distintas para que pasar de una a otra no se note. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-pol-checkpoints` | La foto que Polygon deja en Ethereum | Cada tanto, Polygon publica en Ethereum un resumen firmado de lo que pasó. Qué protege esa foto y qué no. | Checkpoints «cada ~30 min» (fuente secundaria: el guion dice «cada tanto»); hasta 105 validadores (verificado) |
| `red-pol-la-falla-de-2021` | La falla que se arregló casi a tiempo | En diciembre de 2021 apareció una falla grave en un contrato central de Polygon. Se arregló, pero antes se robaron unos 800 mil MATIC. | Falla de diciembre de 2021, 801.601 MATIC robados (verificado). No dar el monto total en riesgo sin verificarlo |
| `red-pol-red-apagada` | Una red que se apagó a propósito | Polygon lanzó su zkEVM en 2023, anunció el retiro en 2025 y la apagó en 2026. Qué pasa con tus fondos cuando una red cierra. | zkEVM: beta en marzo de 2023, retiro anunciado el 11/6/2025, apagada en julio de 2026 (verificado) |

## 5. Solana — 2 largos + 9 Shorts

**Ángulo:** «Rápida a costa de exigirle más a cada computadora»: todo en una sola capa.

### Largo 1 — `solana-1-historia`
**Ficha:** color `#9945FF` (o `#14F195` si el contraste falla) · ticker `◎` · miniatura «Solana / **la apuesta** / **por la
velocidad**» · sello «Historia y cómo funciona» · próximo: «Solana por dentro: el modo técnico».

1. **Introducción** — gancho: «¿Y si la blockchain tuviera un reloj?» [ideas, capas].
2. **El problema: ponerse de acuerdo sobre el tiempo** — en Bitcoin y Ethereum los nodos discuten qué pasó primero; la idea
   de un reloj verificable [analogia, comparacion].
3. **Anatoly y el reloj** — un ingeniero de telecomunicaciones, el documento de noviembre de 2017, el lanzamiento de marzo de
   2020 [linea, cita].
4. **El golpe de 2022** — la quiebra de una gran casa de cambio muy ligada a Solana (noviembre de 2022) y el derrumbe de
   confianza; los cortes de servicio de 2021 y 2022 [linea, alerta, red: caídas].
5. **El regreso** — memecoins, pagos, redes de dispositivos (DePIN), el teléfono propio; con alerta sobre memecoins [linea,
   ideas, alerta].
6. **Cómo funciona, sin tecnicismos** — un reloj compartido, líderes que se turnan, operaciones en paralelo como cajas de un
   supermercado; ejemplo: un pago chico de punta a punta [analogia, flujo, comparacion].
7. **Mitos y verdades** — «se cae todo el tiempo», «está controlada por pocos», «es solo memecoins» [comparacion ×3].
8. **Ventajas, desventajas y para quién es** [comparacion ×2, alerta].
9. **Lo que aprendiste** [cierre].

### Largo 2 — `solana-2-tecnico`
**Ficha:** igual color y ticker · miniatura «Solana / **por dentro**» · sello «Modo técnico» · próximo: «BNB Chain».

1. **Introducción** [capas].
2. **Prueba de historia** — una cadena de hashes como reloj (enlazar con el `hash` de Bitcoin 2) [hash, flujo].
3. **Consenso** — votos de validadores, cronograma de líderes, Tower BFT y lo que lo reemplaza (Alpenglow) [flujo, linea].
4. **Sin sala de espera** — las transacciones van directo al próximo líder (Gulf Stream); cómo se difunden los bloques
   (Turbine) [red, flujo].
5. **Ejecución en paralelo** — cada transacción declara qué cuentas toca (Sealevel); programas sin estado y cuentas que guardan
   datos; alquiler de espacio [comparacion, codigo].
6. **Comisiones** — comisión base + prioridad, unidades de cómputo, mercados de comisiones por cuenta [flujo, dato].
7. **El costo de ser validador** — requisitos de hardware y de ancho de banda, votar cuesta, cantidad de validadores (orden de
   magnitud) [dato, comparacion].
8. **Clientes** — por qué importa tener más de un programa (Agave, Firedancer y su versión intermedia) [comparacion].
9. **Tokens en Solana** — el estándar de tokens y su versión extendida [codigo, ideas].
10. **Monedas importantes** — SOL, USDC, USDT, staking líquido, JUP, JTO, PYTH, las memecoins como fenómeno (sin nombrar como
    inversión) [monedas].
11. **Desafíos** — concentración, requisitos crecientes, MEV [comparacion].
12. **Lo que te llevás** [cierre].

**Datos a verificar:** Anatoly Yakovenko (ex Qualcomm) y cofundadores; documento noviembre 2017; mainnet beta 16/3/2020; corte
de septiembre 2021 (~17 h) y otros cortes (2022, febrero 2024); quiebra de FTX (noviembre 2022) y su vínculo con Solana; auge de
memecoins 2024; Firedancer/Frankendancer (fechas); Alpenglow (aprobación 2025, estado en 2026, finalidad); ranura de 200 ms (antes 400);
cantidad de validadores; requisitos de hardware vigentes.

**Pronunciación:** Solana («Solána»), Anatoly Yakovenko, Proof of History, Tower BFT, Alpenglow, Turbine, Gulf Stream, Sealevel,
Agave, Firedancer, Jupiter/JUP, Jito/JTO, Pyth, DePIN, memecoin(s).

### Shorts de Solana
| Clave | Título | Idea |
|---|---|---|
| `red-sol-un-reloj` | Un reloj para la blockchain | La prueba de historia: una cadena de huellas que demuestra que pasó tiempo. |
| `red-sol-en-paralelo` | Transacciones en paralelo | Como las cajas del súper: si dos compras no tocan lo mismo, se cobran a la vez. |
| `red-sol-cuando-se-detuvo` | Cuando la red se detuvo | Qué pasó en los cortes, cómo se reinició y qué enseña sobre el costo de la velocidad. |
| `red-sol-el-golpe-de-2022` | El golpe de 2022 | Una casa de cambio enorme quiebra y arrastra a la red que más apoyaba. Por qué la red siguió funcionando. |
| `red-sol-memecoins` | La fiebre de las memecoins | Qué son, por qué explotaron en Solana y por qué la mayoría termina en cero (alerta). |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-sol-dos-programas` | ¿Por qué importa tener dos programas? | Si todos los validadores usan el mismo programa, un error los frena a todos. Por eso Solana sumó un segundo cliente, Firedancer. | Firedancer completo el 12/12/2025; ~18,8 % del stake en diciembre de 2026 (verificado) |
| `red-sol-alpenglow` | Alpenglow: el nuevo consenso de Solana | En octubre de 2026 Solana cambió su consenso. La finalidad pasó de unos 12 segundos a un objetivo de 150 milisegundos. | Alpenglow activado el 21/10/2026; objetivo ~150 ms frente a 12,8 s; retira PoH del consenso (verificado) |
| `red-sol-ser-validador` | Lo que cuesta ser validador en Solana | Mucha memoria, discos rápidos y mucha conexión: por qué Solana le exige tanto a cada validador y qué se pierde a cambio. | Requisitos de Agave al 29/11/2026: 12 núcleos, 256 GB, NVMe, 2 Gbps; 645 validadores; 18 juntan más de un tercio (verificado) |
| `red-sol-sin-sol` | Sin SOL no movés nada | Para mover cualquier token en Solana necesitás un poco de SOL: para la comisión y para el depósito de cada cuenta. | Comisión base de 5.000 lamports; depósito de cuenta de token 0,00148844 SOL (verificado; el guion no da cifras) |

## 6. BNB Chain — 1 largo + 7 Shorts

**Ángulo:** «Comodidad contra descentralización»: una red rápida y barata, muy ligada a la casa de cambio más grande.

### Largo — `bnb-chain`
**Ficha:** color `#F3BA2F` · ticker `BNB` · miniatura «BNB Chain / **comodidad** / **o control**» · sello «Historia y cómo
funciona» · próximo: «Tron».

1. **Introducción** [ideas].
2. **De ficha de descuento a red** — BNB nace en 2017 como token en Ethereum para pagar menos comisiones en la casa de cambio;
   la cadena propia de 2019 y la compatible con Ethereum de 2020 [linea].
3. **Copiar Ethereum, cambiar el consenso** — compatible con la EVM, pocos validadores elegidos por participación y
   autoridad; qué se gana (velocidad, comisiones) y qué se pierde [comparacion, red].
4. **El día que frenaron la red** — el robo al puente de octubre de 2022 y la decisión de detener la cadena: prueba de que
   unos pocos pueden pararla [linea, alerta, red: caídas].
5. **La quema** — quema trimestral automática y quema de parte de cada comisión; la meta de oferta [dato, barras].
6. **La empresa y sus problemas legales** — el acuerdo de 2023 en Estados Unidos, la condena de su fundador y el indulto de
   2025; por qué importa para la red (sin opinar) [linea, comparacion].
7. **Por dentro (técnico corto)** — bloques rápidos, finalidad, la capa 2 propia y el almacenamiento [flujo, capas].
8. **Monedas importantes** — BNB, USDT, USDC, CAKE, las principales de sus aplicaciones [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2, alerta].
10. **Lo que aprendiste** [cierre].

**Datos a verificar:** oferta inicial de BNB (julio 2017); Binance Chain (abril 2019); Binance Smart Chain (septiembre 2020);
cambio de nombre a BNB Chain (febrero 2022); cantidad de validadores activos hoy; robo al puente (6/10/2022, ~2 M BNB) y parada
de la red; mecanismo y meta de quema (100 M); acuerdo de noviembre de 2023; condena de CZ (2024) e indulto (octubre 2025);
opBNB y Greenfield; tiempos de bloque y finalidad tras las mejoras de 2025.

**Pronunciación:** BNB («be ene be»), Binance («Báinans»), Changpeng Zhao / CZ («ce zeta»), PancakeSwap/CAKE («Péncueic» / «Queic»),
opBNB, Greenfield.

### Shorts de BNB Chain
| Clave | Título | Idea |
|---|---|---|
| `red-bnb-de-ficha-a-red` | De ficha de descuento a red | Cómo un token para pagar menos comisiones terminó siendo la moneda de una blockchain. |
| `red-bnb-pocos-validadores` | ¿Pocos validadores es malo? | Menos computadoras deciden más rápido… y también pueden frenar todo. El intercambio en un minuto. |
| `red-bnb-la-quema` | La quema de BNB | Cada tanto se destruyen monedas a propósito: cómo se hace y qué se busca (sin hablar de precio). |
| `red-bnb-el-dia-que-frenaron` | El día que frenaron la red | Un robo al puente en 2022 y la red detenida en horas. ¿Es bueno o malo que se pueda? |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-bnb-medio-segundo` | Un bloque cada menos de un segundo | En 2025 BNB Chain bajó sus bloques de 3 segundos a 0,75. Qué se gana y qué se exige a cambio. | Lorentz 29/4/2025 (1,5 s) y Maxwell 30/6/2025 (0,75 s); finalidad ~1,875 s (verificado) |
| `red-bnb-empresa-y-red` | Cuando la empresa tiene problemas legales | En 2023 Binance firmó un acuerdo millonario en Estados Unidos y su fundador fue condenado. Qué le pasa a una red ligada a una empresa. | Acuerdo del 21/11/2023 por 4.300 M USD; condena del 30/4/2024 (4 meses); indulto del 21/10/2025 (verificado) |
| `red-bnb-bitcoin-envuelto` | Bitcoin en otra red: el bitcoin envuelto | En BNB Chain y otras redes hay bitcoins que en realidad son fichas respaldadas por alguien. Qué es un token envuelto y cuál es su riesgo. | BTCB depende del emisor (verificado como concepto). No nombrar emisores |

## 7. Tron — 1 largo + 6 Shorts

**Ángulo:** «Una red famosa por una sola cosa»: mover dólares digitales barato.

### Largo — `tron`
**Ficha:** color `#FF060A` · ticker `TRX` · miniatura «Tron / **la ruta** / **del dólar digital**» · sello «Historia y cómo
funciona» · próximo: «XRP Ledger».

1. **Introducción** — gancho: «¿Por qué tanta gente en Latinoamérica manda dólares digitales por una red que casi nadie sabe
   explicar?» [ideas].
2. **Justin Sun y el origen** — oferta de tokens de 2017, red propia en 2018, la compra de un famoso programa de descarga,
   las acusaciones sobre el documento [linea].
3. **Cómo funciona, sin tecnicismos** — 27 superrepresentantes votados; energía y ancho de banda en lugar de gas: congelar
   TRX para usar la red [analogia, flujo, comparacion].
4. **La autopista de los dólares digitales** — por qué el dólar digital más usado terminó viviendo sobre todo en Tron; uso en
   Latinoamérica, África y Asia (enlazar con el Short de cobrar en dólares digitales) [dato, flujo].
5. **Las sombras** — centralización, uso ilícito y congelamiento de fondos por el emisor de la estable, los problemas
   legales del fundador [alerta, comparacion].
6. **Por dentro (técnico corto)** — participación delegada, máquina virtual compatible con Ethereum, alquiler de energía [flujo,
   tabla].
7. **Monedas importantes** — TRX, USDT, USDD, las principales de sus aplicaciones [monedas].
8. **Ventajas, desventajas y cuándo elegirla** — incluir el error clásico: mandar a una dirección de otra red [comparacion,
   alerta].
9. **Lo que aprendiste** [cierre].

**Datos a verificar:** oferta de 2017 y red propia (mayo/junio 2018); compra de BitTorrent (2018); acusaciones de plagio del
documento (2018); 27 superrepresentantes y ciclo de votación; mecánica actual de energía y ancho de banda; participación de Tron
en la oferta de USDT (orden de magnitud, sin cifras que caduquen); USDD (algorítmica → sobrecolateralizada); demanda de la SEC
(marzo 2023) y su estado; unidad conjunta para congelar fondos ilícitos (2024).

**Pronunciación:** Tron («Tron»), TRX («te erre equis»), Justin Sun («Yástin San»), USDD, TVM, superrepresentantes, BitTorrent
(«Bit Tórrent»).

### Shorts de Tron
| Clave | Título | Idea |
|---|---|---|
| `red-trx-dolares-digitales` | ¿Por qué tantos dólares digitales viajan por Tron? | Barato, rápido y llegó primero: cómo una red se volvió la ruta preferida de las estables. |
| `red-trx-energia` | Energía en lugar de gas | Congelás monedas y a cambio podés usar la red: otra forma de cobrar comisiones. |
| `red-trx-27-elegidos` | Los 27 que producen los bloques | Participación delegada: votás a quién produce bloques. Rápido, pero en pocas manos. |
| `red-trx-misma-moneda-otra-red` | La misma moneda, otra red | El mismo dólar digital existe en varias redes; mandarlo por la equivocada puede hacer que lo pierdas (alerta). |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-trx-usdd` | Una estable que perdió el dólar | USDD nació en 2022 en Tron como estable algorítmica, perdió su paridad ese mismo año y cambió su respaldo. | USDD 5/5/2022 algorítmica; perdió la paridad en junio de 2022; pasó a sobrecolateralizada (verificado) |
| `red-trx-congelar-fondos` | Cuando congelan tus dólares digitales | El emisor de un dólar digital puede bloquear direcciones. En Tron se armó un grupo para frenar fondos ilícitos. Qué significa para vos. | T3 FCU con Tether y TRM Labs (septiembre de 2024), verificado; no citar montos |

## 8. XRP Ledger — 1 largo + 6 Shorts

**Ángulo:** «Pagos internacionales sin mineros ni validadores que apuestan», y el juicio más largo con el regulador.

### Largo — `xrp-ledger`
**Ficha:** color `#23292F` con detalles `#00AAE4` (revisar contraste) · ticker `XRP` · miniatura «XRP Ledger / **pagos** / **sin
minería**» · sello «Historia y cómo funciona» · próximo: «TON».

1. **Introducción** [ideas].
2. **El origen de 2012** — tres programadores, una red sin minería y 100.000 millones de monedas creadas de entrada; la
   empresa que se quedó con la mayor parte [linea, dato].
3. **Ripple no es XRP** — la empresa contra la moneda contra la red; los fondos en depósito de garantía (2017) [comparacion].
4. **Cómo se ponen de acuerdo** — cada nodo tiene una lista de validadores de confianza y se acepta lo que apoya una mayoría
   amplia; sin premio por bloque [flujo, red].
5. **Un mercado de cambio dentro de la red** — libro de órdenes nativo, tokens emitidos con líneas de confianza, el formador
   de mercado automático [flujo, tabla].
6. **El juicio** — la demanda de diciembre de 2020, la decisión de julio de 2023 y el cierre del caso [linea, cita].
7. **Monedas importantes** — XRP, RLUSD, otras estables emitidas en la red [monedas].
8. **Ventajas, desventajas y cuándo elegirla** — rápida y barata; contra: concentración de monedas en la empresa, lista de
   validadores, reserva mínima por cuenta [comparacion ×2].
9. **Lo que aprendiste** [cierre].

**Datos verificados (2026-12-04):** fundadores David Schwartz, Jed McCaleb y Arthur Britto; idea de 2011, red en junio de 2012
y Chris Larsen se suma; NewCoin (septiembre de 2012) → OpenCoin → Ripple Labs (2013). **100.000 M XRP** creados de entrada:
**80.000 M** a la empresa y **55.000 M** en depósitos de garantía desde diciembre de 2017 (liberación de 1.000 M por mes).
Consenso: lista única de validadores (UNL) curada por la XRP Ledger Foundation, **35 entidades** y umbral de **más del 80 %**;
enmiendas que tardan **2 semanas**; cierre de libro en **3–5 s**; sin premio por bloque. Reserva: **1 XRP** base + **0,2 XRP** por
objeto desde el **2/12/2024**; las dos primeras líneas de confianza son gratis; cada transacción destruye **10 drops**. AMM
(XLS-30) activado el **22/3/2024**. **RLUSD** lanzado el **17/12/2024** (NYDFS, 1:1; ~2.500 M USD en todas las cadenas y ~1.000 M
en XRPL hacia el Q3 de 2026). Cadena lateral EVM en la red principal a fines de junio/principios de julio de 2025. Caso SEC:
demanda el **22/12/2020**; fallo Torres el **13/7/2023**; sentencia el **7/8/2024** con multa de **125.035.150 USD** y orden
judicial; apelaciones retiradas el **7/8/2025**; el acuerdo de **50 M USD** fue rechazado dos veces y el fallo original quedó
firme. Estables en la red: RLUSD, USDC, USDB, BBRL, EURCV y AUDD.

**Pronunciación:** XRP («equis erre pe»), Ripple («Rípol»), ledger («léyer»), RLUSD («erre ele u ese de»), Jed McCaleb, David
Schwartz, Arthur Britto, Chris Larsen, Analisa Torres, AMM («a eme eme»), UNL.

**Estado:** ficha escrita y validada (cues OK, 12:29, 27 escenas); 4 Shorts escritos y validados. Sin renderizar.

### Shorts de XRP Ledger
| Clave | Título | Idea |
|---|---|---|
| `red-xrp-sin-mineros` | Una red sin mineros | Ni minería ni apuestas: validadores de confianza que votan. Cómo se ponen de acuerdo. |
| `red-xrp-ripple-no-es-xrp` | Ripple no es XRP | Una empresa, una moneda y una red: tres cosas que se confunden siempre. |
| `red-xrp-el-juicio` | El juicio con el regulador | Por qué el regulador de Estados Unidos demandó a la empresa y qué se decidió, sin tecnicismos legales. |
| `red-xrp-mercado-adentro` | Un mercado de cambio dentro de la red | Cambiar una moneda por otra sin salir de la cadena, desde 2012. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-xrp-la-reserva` | La reserva: XRP que no podés gastar | Toda cuenta del XRP Ledger tiene que guardar una reserva mínima. Por qué existe y qué pasa si intentás mandar todo. | 1 XRP base + 0,2 XRP por objeto desde el 2/12/2024; 10 drops por transacción (verificado) |
| `red-xrp-bajo-llave` | Cincuenta y cinco mil millones bajo llave | En 2017 la empresa ligada a XRP puso 55.000 millones de monedas en depósitos de garantía que se liberan de a 1.000 millones por mes. | 100.000 M creados; 80.000 M a la empresa; 55.000 M en depósitos desde diciembre de 2017, 1.000 M por mes (verificado) |

## 9. TON — 1 largo + 6 Shorts

**Ángulo:** «La blockchain que una app de mensajería abandonó… y después volvió a abrazar».

### Largo — `ton`
**Ficha:** color `#0098EA` · ticker `TON` · miniatura «TON / **la red** / **dentro del chat**» · sello «Historia y cómo funciona» ·
próximo: «Cardano».

1. **Introducción** — gancho: pagar dentro de un chat [ideas].
2. **El proyecto de Telegram** — los hermanos Durov, la venta privada de 2018, el regulador que la frena y el abandono de 2020
   [linea, alerta].
3. **La comunidad lo rescata** — la red sigue con otro nombre y una fundación; la distribución inicial de monedas y sus
   críticas [linea, comparacion].
4. **El regreso a Telegram** — billetera dentro de la app, mini apps, publicidad pagada en TON, la decisión de 2025 de usarla
   como única red de las mini apps [linea, flujo].
5. **El fenómeno de «tocar para ganar»** — juegos de 2024 con millones de jugadores: qué eran y qué quedó (alerta) [dato,
   alerta].
6. **Por dentro (técnico)** — cadena maestra, cadenas de trabajo y fragmentación dinámica; mensajes asíncronos entre
   contratos; las billeteras también son contratos; su propio lenguaje y máquina virtual [capas, flujo, comparacion].
7. **Monedas importantes** — TON, USDT, los tokens de la red (jettons) más conocidos [monedas].
8. **Ventajas, desventajas y cuándo elegirla** — alcance enorme por Telegram; contra: dependencia de una empresa, la detención
   de su fundador en 2024, concentración [comparacion ×2].
9. **Lo que aprendiste** [cierre].

**Datos a verificar:** venta privada (2018, ~1.700 M USD); demanda de la SEC (octubre 2019) y abandono (mayo 2020); NewTON /
TON Foundation (2021); subastas de nombres de usuario; billetera en Telegram (2023); USDT en TON (abril 2024); juegos de 2024
y sus cantidades de jugadores; detención de Pavel Durov (agosto 2024, Francia) y estado; exclusividad para mini apps (enero /
febrero 2025); fragmentación dinámica; lenguajes (FunC, Tact, Tolk).

**Pronunciación:** TON («Ton»), Telegram, Pavel / Nikolai Durov («Dúrov»), jetton(s) («yéton»), mini apps («mini aps»),
Notcoin, Hamster Kombat, FunC, Tact, Tolk, sharding («shárding»).

**Datos verificados (2026-12-05):** venta privada de **Gram** en 2018 por **1.700 M USD**; demanda de la SEC en **octubre de
2019**, medida cautelar en **marzo de 2020** y abandono en **mayo de 2020** con devolución de **más de 1.200 M** y multa de
**18,5 M**. La comunidad tomó el código (NewTON, mayo de 2020; transferencia de `ton.org` y del repositorio en marzo de 2021);
en **2021** pasó a llamarse The Open Network y en **2022** terminó la minería inicial y quedó en prueba de participación.
Billetera en Telegram y TON Space en **2023**; **USDT** en TON desde **abril de 2024**; en **enero de 2025** TON quedó como la
única red para mini apps con cripto (plazo 21/2/2025; Telegram ~950 M de usuarios). En **mayo de 2026**, Telegram figura como el
mayor validador y la fuerza detrás de la red; el **15/6/2026** Toncoin pasó a llamarse **Gram** (voto del 81,22 %). Los juegos
tap-to-earn: Notcoin (desde el 1/1/2024, ~40 M de jugadores, 11,5 M reclamaron), Hamster Kombat (~300 M totales, 131 M
elegibles, ~41 M en noviembre de 2024) y una caída de actividad e interés de ~80 % entre junio y diciembre de 2024.
Arquitectura: masterchain, basechain y shardchains con fragmentación dinámica; mensajes asíncronos; la billetera es un contrato;
TVM; FunC y Tact legacy, **Tolk 1.0** recomendado desde julio de 2025; jettons. Catchain 2.0 (9/4/2026) con bloques de ~0,4 s y
finalidad de ~1 s; corte de ~40 min el 1/6/2025 e incidente de rendimiento el 13/7/2026 (shards limitados a 4). Suministro
~5,16–5,29 B sin tope; 5 B iniciales en 20 contratos PoW Giver (julio de 2020–junio de 2022); 98,55 % premineado; 1,081 B
congelados en 171 direcciones por 48 meses (febrero de 2023–febrero de 2027); TON Believers Fund con 1,32 B bloqueados de
julio a octubre de 2023 por 36 meses (hasta octubre de 2028); Telegram con ~327 M (6 %); alta concentración de ballenas.

**Estado:** ficha escrita y validada (cues OK, 11:58, 26 escenas); 4 Shorts escritos y validados. Sin renderizar.

### Shorts de TON
| Clave | Título | Idea |
|---|---|---|
| `red-ton-la-red-de-telegram` | La blockchain que Telegram abandonó | Venta millonaria, demanda, abandono… y la comunidad que la siguió adelante. |
| `red-ton-cripto-en-el-chat` | Cripto dentro de un chat | Mini apps y billetera dentro de la mensajería: la gran ventaja de TON. |
| `red-ton-tocar-para-ganar` | Tocar la pantalla para ganar | Qué fueron esos juegos, por qué atrajeron millones y qué conviene saber (alerta). |
| `red-ton-red-en-pedazos` | Una red partida en pedazos | La fragmentación: dividir el trabajo en cadenas que se reparten la carga según la demanda. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-ton-billetera-contrato` | En TON tu billetera es un contrato | En TON cada billetera es un pequeño programa en la red. Por eso hay versiones de billetera y se activa la primera vez que enviás. | La billetera es un contrato (verificado). Activación con el primer envío y direcciones distintas por versión: confirmar al producir |
| `red-ton-gram` | La moneda de TON cambió de nombre | En junio de 2026 Toncoin pasó a llamarse Gram, el nombre que Telegram había elegido en 2018. Qué cambia y qué no. | 15/6/2026 Toncoin → Gram, voto del 81,22 % (verificado). Confirmar al producir que no hizo falta canjear nada |

## 10. Cardano — 1 largo + 7 Shorts

**Ángulo:** «Lento y revisado por pares: ¿virtud o defecto?».

### Largo — `cardano`
**Ficha:** color `#0033AD` (probablemente oscuro sobre Noche Dorada: alternativa `#3468D1`) · ticker `₳` · miniatura «Cardano /
**despacio** / **y con papers**» · sello «Historia y cómo funciona» · próximo: «Polkadot».

1. **Introducción** [ideas].
2. **El cofundador que se fue de Ethereum** — Charles Hoskinson, la empresa de investigación, la venta en Japón y el
   lanzamiento de 2017 [linea].
3. **Ciencia primero** — protocolos publicados y revisados por pares antes de programarse; las eras con nombres de poetas y
   científicos [linea, capas].
4. **Ouroboros** — participación con sorteo por turnos; delegar sin bloquear ni entregar tus monedas; miles de grupos de
   participación [flujo, analogia].
5. **eUTXO** — los billetes de Bitcoin con más información; ventaja (predecible) y el problema de concurrencia de 2021 [comparacion,
   utxo].
6. **Contratos y lenguajes** — llegada de los contratos en septiembre de 2021, Haskell y sus derivados [codigo, linea].
7. **Una red que se gobierna sola** — las actualizaciones de 2024–2025, la constitución, los votos sobre el tesoro [flujo,
   linea].
8. **Monedas importantes** — ADA, sus estables y las principales de su ecosistema (confirmar al escribir) [monedas].
9. **Ventajas, desventajas y cuándo elegirla** — rigor y estabilidad; contra: lentitud, poco uso comparado [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Datos a verificar:** IOHK (2015), Emurgo, Cardano Foundation; venta (2015–2017, Japón); Byron 29/9/2017; Shelley (julio 2020);
Alonzo (12/9/2021); Vasil (2022); Chang (1/9/2024) y Plomin (enero 2025); constitución aprobada (2025); cantidad de grupos de
participación (orden de magnitud); Hydra; cadena de privacidad Midnight y su token (2025); estables del ecosistema.

**Pronunciación:** Cardano, ADA («Ada»), Charles Hoskinson («Chárls Jóskinson»), Ouroboros («Uroboros»), eUTXO («e iu te equis
o»), Plutus, Haskell («Jáskel»), Aiken, Hydra («Jaidra»), Midnight, Chang, Plomin.

**Datos verificados (2026-12-05):** idea de 2015; IOHK/Input Output (Charles Hoskinson y Jeremy Wood), Emurgo y Cardano
Foundation (Suiza). Venta de vouchers en cinco tandas entre **septiembre de 2015 y enero de 2017**: **108.844,5 BTC** y ~**62,2 M
USD** netos, **25.927.070.538 ADA** vendidas (94,45 % en Japón). Génesis: **31.112.484.646 ADA**, con **5.185.414.108** para las
tres entidades (IOHK 2.463.071.701; Emurgo 2.074.165.644; Fundación 648.176.761); tope de **45.000 M**. Byron en **septiembre de
2017**; Shelley en **julio de 2020**; Alonzo el **12/9/2021**; Vasil el **22/9/2022**; Chang el **1/9/2024**; Plomin el
**29/1/2025**. Constitución ratificada el **18/2/2025**, en vigor el **23/2/2025**, actualizada con **79 %** de los DRep y en vigor
el **24/1/2026**. **van Rossem** el **18/7/2026** (época 644, protocolo 11; primera actualización aprobada por DRep, operadores y
comité). **Dijkstra** con **Leios** en pruebas a fines de 2026. Ouroboros: épocas de **5 días**, slots de **1 s**, bloques de
~**20 s**, saturación de pool ~**78 M ADA** y **k = 500**. En noviembre de 2026: ~**2.654** pools activos (hasta **2.880**
registrados), **21,5 B ADA** en juego (~**58 %** de la circulación), **1,29 M** delegaciones, tesoro ~**1,43 B ADA** y reservas
~**5,98 B**. DeFi ~**50–70 M USD** y estables ~**57 M USD** (USDCx, USDM, USDA, DJED, iUSD). Midnight: **NIGHT** lanzado en
**diciembre de 2025** (Glacier Drop de 4.500 M), génesis de la red principal el **17/3/2026** y lanzamiento público el **30/3/2026**.
Hydra y Mithril siguen en desarrollo; **Aiken** es el lenguaje alternativo a Plutus/Haskell.

**Estado:** ficha escrita y validada (cues OK, 12:02, 27 escenas); 4 Shorts escritos y validados. Sin renderizar.

### Shorts de Cardano
| Clave | Título | Idea |
|---|---|---|
| `red-ada-revisado-por-pares` | Una blockchain revisada por pares | Primero el paper, después el código. Por qué Cardano va despacio a propósito. |
| `red-ada-delegar-sin-entregar` | Delegar sin entregar tus monedas | Participás en la seguridad sin bloquear ni mandar tus ADA a nadie. |
| `red-ada-eutxo` | Billetes con instrucciones | eUTXO: el modelo de Bitcoin con datos extra para contratos. |
| `red-ada-vota-su-presupuesto` | Una red que vota su presupuesto | Constitución, representantes y un tesoro que se reparte con votos en la cadena. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-ada-eras` | Las eras de Cardano | Byron, Shelley, Alonzo, Vasil, Chang: Cardano avanza por eras con nombres de personas. Qué trajo cada una. | Byron sep 2017, Shelley jul 2020, Alonzo 12/9/2021, Vasil 22/9/2022, Chang 1/9/2024, Plomin 29/1/2025, van Rossem 18/7/2026 (verificado) |
| `red-ada-venta-en-japon` | Una venta hecha en Japón | Entre 2015 y 2017 Cardano vendió cupones canjeables por ADA, casi todos en Japón. Cómo se repartieron las monedas al nacer. | Venta sep 2015–ene 2017, 94,45 % en Japón, ~62,2 M USD netos; génesis 31.112 M ADA; tope 45.000 M (verificado) |
| `red-ada-midnight` | Midnight: privacidad en el mundo Cardano | En 2026 abrió Midnight, una red ligada a Cardano pensada para usar datos sin mostrarlos. Qué promete y qué preguntas deja. | NIGHT lanzado en diciembre de 2025; génesis 17/3/2026; lanzamiento público 30/3/2026 (verificado) |

## 11. Polkadot — 1 largo + 7 Shorts

**Ángulo:** «Del cofundador de Ethereum: una idea de muchas cadenas que tuvo que cambiar».

### Largo — `polkadot`
**Ficha:** color `#E6007A` · ticker `DOT` · miniatura «Polkadot / **muchas cadenas** / **una seguridad**» · sello «Historia y cómo
funciona» · próximo: «Avalanche».

1. **Introducción** [ideas].
2. **Gavin Wood** — el documento técnico de Ethereum, la propuesta de Solidity, su salida y su nueva empresa [linea].
3. **La venta de 2017 y el error que congeló todo** — la venta de octubre de 2017 y la falla de noviembre de 2017 que dejó
   congelados cientos de miles de ETH, buena parte del propio proyecto [linea, alerta].
4. **La idea: cadena central y cadenas conectadas** — seguridad compartida; mensajes entre cadenas [capas, red, flujo].
5. **Kusama, la hermana caótica** — la red de pruebas con dinero real [comparacion].
6. **Las subastas de lugares** — préstamos de la comunidad para ganar un lugar, por qué el modelo no escaló [flujo, alerta].
7. **El giro** — tiempo de cómputo a demanda (2024), la nueva máquina (JAM) y los contratos en la red central [linea, capas].
8. **Por dentro (técnico corto)** — participación nominada, gobierno en cadena, el kit para crear cadenas [flujo, tabla].
9. **Monedas importantes** — DOT, estables en su cadena de activos, tokens de sus principales cadenas [monedas].
10. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
11. **Lo que aprendiste** [cierre].

**Datos a verificar:** papel de Gavin Wood en Ethereum (Yellow Paper, Solidity); Parity y Web3 Foundation; documento (2016);
venta (octubre 2017, ~145 M USD); falla de la billetera multifirma (6/11/2017, ~513.000 ETH); Kusama (2019); red principal
(mayo 2020); redenominación de DOT (agosto 2020); subastas (fines de 2021); coretime ágil (2024); JAM (graypaper abril 2024) y
su estado; migración a la cadena de activos y contratos (2025–2026); límite de emisión de DOT votado en 2025.

**Pronunciación:** Polkadot («Pólcadot»), DOT («dot»), Gavin Wood («Gávin Gud»), Kusama («Cusáma»), parachain(s) («paracheins»),
relay chain («rilei chein»), Substrate, XCM, JAM («Yam»), coretime («cortáim»), crowdloan.

**Datos verificados (2026-12-05):** **Gavin Wood** cofundó Ethereum y escribió el **paper amarillo** (2014); propuso **Solidity**;
dejó la Fundación Ethereum en **enero de 2016** y fundó **Parity**. El primer documento de Polkadot es de **octubre de 2016**;
la **Fundación Web3** se creó en **2017** con **Peter Czaban**; **Robert Habermeier** es cofundador. La venta de **octubre de
2017** recaudó ~**144,3 M USD** (~**429.000 ETH**). El **6/11/2017** una falla en la biblioteca multifirma de Parity congeló
~**513.774 ETH** (~**155 M USD** de entonces), incluida buena parte de la venta; nunca se recuperaron. En **2019** hubo una
venta privada de ~**43 M USD**. **Kusama** se lanzó en **septiembre de 2019**; la red principal, el **26/5/2020** (primero con
autoridad, **NPoS** desde junio); las transferencias se habilitaron en **agosto de 2020** y la **redenominación 100×** fue el
**21/8/2020** (de 10 M a 1.000 M de DOT).

**Subastas y giro:** la primera subasta de parachain fue el **11/11/2021** (ganó **Acala**) y las primeras cinco parachains
quedaron activas el **17/12/2021**; **XCM** se lanzó el **4/5/2022**. El **coretime ágil** reemplazó las subastas el
**19/9/2024**: se compra cómputo por **28 días** o por bloque y se puede revender. **JAM** (paper de **abril de 2024**) sigue
sin fecha: en **septiembre de 2026** se publicó el plan de migración y hubo pruebas de estrés con **255 validadores**. La
**migración a Asset Hub** se completó el **4/11/2025** (saldos, staking y gobernanza; depósito mínimo **0,01 DOT**).

**Token y gobernanza:** el **referéndum 1710** (enero de 2026, **81 %** de apoyo) fijó un tope de **2.100 M DOT**; el primer
recorte de emisión fue el **14/3/2026** (**53,6 %**) y luego baja **13,14 %** de la brecha cada dos años. Suministro ~**1.600 M
DOT**, ~**826–908 M** en staking (**51–53 %**), **500 validadores**, desbloqueo de nominadores de **2 eras (~2 días)** desde
2026 (antes 28 días). **OpenGov**: **474 referéndums** en 2025 y ~**319 M DOT** bloqueados en votación (+58 %).

**Estado:** ficha `largos/polkadot.json` escrita y validada (CUES OK, ICONOS OK, **11:56**, 30 escenas); 4 Shorts `red-dot-*`
validados con **0 errores y 0 avisos**. Sin renderizar ni generar voz.

### Shorts de Polkadot
| Clave | Título | Idea |
|---|---|---|
| `red-dot-cadenas-conectadas` | Muchas cadenas, una sola seguridad | Cada cadena hace lo suyo y la central las protege a todas. |
| `red-dot-el-error-de-2017` | El error que congeló medio millón de ETH | Alguien tocó una billetera compartida y quedó todo bloqueado para siempre. |
| `red-dot-subastas` | Subastas para conseguir un lugar | Cómo se repartían los lugares en la red y por qué cambiaron el modelo. |
| `red-dot-la-hermana-caotica` | Una red de pruebas con plata de verdad | Kusama: probar primero donde el error cuesta menos. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-dot-tope` | Polkadot votó ponerse un tope | En 2026 los poseedores de DOT votaron un límite de 2.100 millones de monedas. Antes la emisión no tenía techo. | Referéndum 1710 (enero de 2026, 81 %), tope de 2.100 M; primer recorte 14/3/2026; baja cada dos años (verificado) |
| `red-dot-gobierno` | Una red con cientos de votaciones por año | En Polkadot los cambios se deciden en referéndums en la cadena. En 2025 hubo 474. Cómo funciona y qué problemas tiene. | OpenGov: 474 referéndums en 2025; ~319 M DOT bloqueados en votación (verificado) |
| `red-dot-por-cien` | El día que los DOT se multiplicaron por cien | En agosto de 2020 cada DOT pasó a ser cien. No apareció valor nuevo: cambió la unidad. Por qué se hizo. | Redenominación 100× el 21/8/2020, de 10 M a 1.000 M de DOT (verificado) |

## 12. Avalanche — 1 largo + 7 Shorts

**Ángulo:** «Redes propias para empresas y activos reales».

### Largo — `avalanche`
**Ficha:** color `#E84142` · ticker `AVAX` · miniatura «Avalanche / **una red** / **para cada uno**» · sello «Historia y cómo
funciona» · próximo: «Sui».

1. **Introducción** [ideas].
2. **El paper anónimo y el profesor** — el documento de 2018 de un grupo con seudónimo, Emin Gün Sirer y su empresa, el
   lanzamiento de 2020 [linea].
3. **Decidir preguntando a unos pocos** — la familia de consensos Snow: muestreo repetido hasta que la opinión se vuelve
   avalancha [analogia, red, flujo].
4. **Tres cadenas** — una para activos, una para validadores y redes, una compatible con Ethereum [capas, tabla].
5. **Redes propias** — de las «subredes» a las L1 de Avalanche; la actualización de fines de 2024 que las abarató [flujo,
   linea].
6. **Activos reales y empresas** — fondos, bonos y juegos con su propia red; ejemplos confirmados al escribir [ideas, alerta].
7. **Monedas importantes** — AVAX, USDC, USDT, las principales de su ecosistema [monedas].
8. **Ventajas, desventajas y cuándo elegirla** — finalidad rápida, redes a medida; contra: liquidez repartida, las redes propias
   heredan menos seguridad [comparacion ×2].
9. **Lo que aprendiste** [cierre].

**Datos verificados (2026-12-05):** el paper **«Snowflake to Avalanche»** es de **mayo de 2018**, firmado por el seudónimo
**Team Rocket**; **Emin Gün Sirer** (Cornell) fundó **Ava Labs** con **Kevin Sekniqi** y **Ted Yin**; la red principal llegó el
**21/9/2020**. El consenso **Snow** muestrea ~**20** nodos al azar y repite rondas; la finalidad es **probabilística** y suele
llegar en **1–2 s**. La **X-Chain** mueve activos, la **P-Chain** coordina validadores y el registro de L1, y la **C-Chain** es
compatible con **EVM**. **Etna / Avalanche9000** se activó el **16/12/2024** (ACP-77): eliminó la apuesta de **2.000 AVAX**,
dejó un costo de L1 de ~**1,33 AVAX/mes**, bajó la base fee de la C-Chain de **25** a **1 nAVAX** y habilitó reglas propias de
validación (ACP-103/118/125). **Helicon** llegó el **22/9/2026**: ejecución en paralelo y compromiso mínimo de validación de
**2 semanas a 48 h**.

**Escala y tokenización (Q3 2026):** **594 validadores**, ~**198 M AVAX** en staking (~**42 %**), **75 L1 activas** a fines de
2025 y **191,9 M** transacciones en la C-Chain en el trimestre; los validadores cayeron desde más de **1.400** en 2025. En
activos reales, la C-Chain registró ~**1.220 M USD** (4.º lugar entre redes), **BUIDL** de BlackRock ~**486,5 M USD**,
**BENJI** de Franklin Templeton y **Progmat** con **45 de 89** proyectos de valores tokenizados en Japón; el total distribuido
en RWA rondaba **1.730 M USD** en octubre de 2026. La **NYSE** eligió Avalanche el **9/11/2026** para su plataforma de valores
tokenizados. **AVAX** tiene tope de **720 M** y circulante de ~**446 M**; las fees de la C-Chain se queman, pero la emisión por
staking es mayor: en Q3 la emisión neta fue ~**2,56 M AVAX**.

**Estado:** ficha `largos/avalanche.json` escrita y validada (**CUES OK**, **ICONOS OK**, **11:58**, 30 escenas); 4 Shorts
`red-avax-*` validados con **0 errores y 0 avisos** (~45, 44, 46 y 54 s). Sin renderizar ni generar voz.

**Pronunciación:** Avalanche («Ávalanch»), AVAX («Ávax»), Emin Gün Sirer («Emín Gun Sirér»), Snowman («Snóuman»), subnet(s)
(«subred», decirlo en español), Etna («Étna»), Helicon («Hélicon»), BUIDL («búidl»), BENJI («Bényi»), Progmat («Prógmat»),
NYSE («ene uai ese i»).

### Shorts de Avalanche
| Clave | Título | Idea |
|---|---|---|
| `red-avax-preguntar-a-pocos` | Decidir preguntando a unos pocos | Cada nodo pregunta a un grupito al azar, una y otra vez, hasta que todos coinciden. |
| `red-avax-tres-cadenas` | Una red, tres cadenas | Activos, validadores y contratos: por qué separarlos. |
| `red-avax-una-red-propia` | Una blockchain propia para tu empresa | Qué gana una empresa con su propia red y qué deja de compartir. |
| `red-avax-fondos-en-blockchain` | Fondos y bonos en la cadena | La tokenización de activos reales, con un ejemplo concreto y sus límites. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-avax-team-rocket` | Un paper firmado por Team Rocket | El consenso de Avalanche nació en 2018 en un documento firmado con seudónimo. Después un profesor de Cornell lo llevó a una red. | «Snowflake to Avalanche», mayo de 2018, Team Rocket; Emin Gün Sirer, Ava Labs, red el 21/9/2020 (verificado) |
| `red-avax-finalidad` | ¿Cuándo un pago es final? | Finalidad es el momento en que un pago ya no se puede deshacer. En Avalanche suele llegar en uno o dos segundos. Cómo se compara con Bitcoin. | Finalidad probabilística de 1–2 s en Avalanche (verificado); Bitcoin, costumbre de ~6 bloques |
| `red-avax-quema-y-emision` | Se quema, pero se emite más | En Avalanche las comisiones se queman, pero la emisión para validadores es mayor. Por qué la cantidad de AVAX sigue creciendo. | Comisiones quemadas; emisión neta ~2,56 M AVAX en el Q3 de 2026; tope 720 M; circulante ~446 M (verificado) |

## 13. Sui — 1 largo + 7 Shorts

**Ángulo:** «Todo es un objeto»: una red nueva, con un lenguaje nacido en un proyecto de dinero digital de una red social.

### Largo — `sui`
**Ficha:** color `#4DA2FF` · ticker `SUI` · miniatura «Sui / **todo es** / **un objeto**» · sello «Historia y cómo funciona» ·
próximo: «Hyperliquid».

1. **Introducción** [ideas].
2. **El proyecto que no salió** — la moneda de una gran red social (2019–2022), su lenguaje Move y los ingenieros que fundaron
   dos redes distintas [linea].
3. **Objetos en lugar de cuentas** — cada cosa tiene dueño y versión; comparación con billetes (Bitcoin) y cuentas (Ethereum)
   [comparacion, tabla].
4. **El camino rápido** — lo que tiene un solo dueño no necesita consenso; lo compartido sí [flujo, analogia].
5. **Consenso** — del primer diseño a Mysticeti (2024) [linea, flujo].
6. **Experiencia de usuario** — entrar con una cuenta conocida (zkLogin), transacciones pagadas por terceros, varias acciones
   en una sola transacción [ideas, flujo].
7. **El robo de 2025 y el dilema** — un robo a una aplicación y validadores que congelan los fondos: ¿protección o falta de
   descentralización? [linea, comparacion, alerta].
8. **Monedas importantes** — SUI, USDC, las principales de su ecosistema [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Datos verificados (2026-12-06):** **Libra** se anunció en **junio de 2019** (luego **Diem**; billetera **Novi**); la
asociación vendió sus activos en **enero de 2022** y Novi cerró ese año. **Mysten Labs** se fundó en **2021** por **Evan
Cheng**, **Adeniyi Abiodun**, **Sam Blackshear**, **George Danezis** y **Kostas Chalkias**; de Diem también salió **Aptos**. El
token **SUI** se desplegó el **12/4/2023** y la red principal abrió el **3/5/2023** con más de **100 validadores** y **400
nodos**. **DeepBook** se lanzó el **12/7/2023**; **zkLogin** llegó el **13/9/2023** (Google, Facebook y Twitch); **Walrus**
abrió su red principal el **27/3/2025**.

**Modelo y consenso:** cada objeto tiene ID, dueño y versión; los de un solo dueño usan el camino rápido sin consenso y los
compartidos pasan por consenso. **Narwhal + Bullshark** fue el primer diseño; **Mysticeti** se activó el **25/7/2024** (DAG sin
certificados): con **137 validadores** y 5.000 TPS dio **650 ms** de latencia mediana frente a **2,89 s** de Bullshark; en
condiciones ideales se reportaron **390 ms**. **Mysticeti v2** llegó en **noviembre de 2025** y **PTB** permite hasta **1.024**
operaciones por transacción. En 2026: **10.000 M** de tope, **~4.140 M** circulantes (**41,4 %**), **123 validadores**, **18**
de coeficiente Nakamoto, **~7,07 B SUI** en stake y **~293 M USD** de TVL (DefiLlama, 6/12/2026).

**Cetus (2025):** el ataque fue el **22/5/2025** por **223 M USD**; quedaron **162 M** congelados en Sui y **~61 M** cruzaron a
Ethereum. La votación empezó el **27/5** y cerró con **90,9 %** del stake a favor; los fondos pasaron a un **multisig 4 de 6**
(dos llaves de Cetus, dos de la Sui Foundation y dos de OtterSec). Cetus reabrió en junio con un préstamo de **30 M USD** de la
fundación y devolvió los fondos; el episodio dejó abierto el debate sobre la intervención de los validadores.

**Estado:** ficha `largos/sui.json` escrita y validada (**CUES OK**, **ICONOS OK**, **12:15**, 30 escenas); 4 Shorts
`red-sui-*` validados con **0 errores y 0 avisos** (~43, 43, 42 y 44 s). Sin renderizar ni generar voz.

**Pronunciación:** Sui («Súi»), Move («Muv»), Mysten Labs («Místen Labs»), Mysticeti («Místiseti»), zkLogin («zeta ka loguin»),
Walrus («Uólrus»), Aptos, Diem («Díem»), Cetus («Sétus»), OtterSec («Oter Sec»), DeepBook («Díp Buk»), Narwhal («Narual»),
Bullshark («Bulshark»).

### Shorts de Sui
| Clave | Título | Idea |
|---|---|---|
| `red-sui-todo-es-un-objeto` | Todo es un objeto | Monedas, fichas y obras digitales como objetos con dueño: la idea central de Sui. |
| `red-sui-sin-consenso` | Transacciones que no necesitan consenso | Si nadie más toca tu objeto, no hace falta preguntarle a toda la red. |
| `red-sui-el-lenguaje-move` | Un lenguaje nacido en una red social | Move y por qué trata a las monedas como objetos que no se pueden copiar. |
| `red-sui-congelar-un-robo` | Cuando los validadores congelan un robo | Proteger a los usuarios o no tocar nada nunca: el dilema de 2025. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-sui-entrar-con-google` | Entrar a una red con tu cuenta de Google | Sui permite crear una billetera iniciando sesión con una cuenta conocida, sin anotar una frase. Cómo funciona y qué riesgo cambia. | zkLogin el 13/9/2023 con Google, Facebook y Twitch (verificado) |
| `red-sui-te-pagan-la-comision` | Usar una red sin tener su moneda | En Sui una aplicación puede pagar la comisión por vos. Así alguien nuevo puede probar sin comprar SUI antes. | Transacciones patrocinadas (contadas en el largo); PTB de hasta 1.024 operaciones (verificado) |
| `red-sui-hermana-aptos` | Dos redes de un mismo proyecto fallido | El proyecto de moneda de Facebook se cerró en 2022, pero de su equipo salieron dos redes: Sui y Aptos. | Libra 2019 → Diem; venta de activos en enero de 2022; Mysten Labs 2021; Aptos del mismo tronco (verificado) |

## 14. Hyperliquid — 1 largo + 7 Shorts

**Ángulo:** «Una red entera construida para operar derivados». **Video de alto riesgo**: el derivado perpetuo se explica de
cero, con el riesgo de liquidación bien claro, y sin ninguna invitación a operar.

### Largo — `hyperliquid`
**Ficha:** color `#97FCE4` · ticker `HYPE` · miniatura «Hyperliquid / **una red** / **para derivados**» · sello «Historia y cómo
funciona» · próximo: «La próxima red de la serie» (genérico hasta elegir la red 16; el cierre dice «seguimos con
otra red»).

1. **Introducción** — gancho + alerta temprana: esto es para entender, no para operar [ideas, alerta].
2. **Qué es un derivado perpetuo** — apostar a que algo sube o baja sin tenerlo; la tasa de financiamiento; apalancamiento y
   liquidación con un ejemplo numérico simple y redondo [analogia, flujo, alerta].
3. **Por qué una red propia** — un libro de órdenes necesita velocidad que las redes generales no daban [comparacion].
4. **La historia** — un equipo chico venido del trading, el lanzamiento sin inversores y la entrega de monedas a usuarios de
   noviembre de 2024 [linea, dato].
5. **Por dentro** — HyperBFT, HyperCore (el libro de órdenes en la cadena) y HyperEVM [capas, flujo].
6. **El fondo de la comunidad y los incidentes de marzo de 2025** — una liquidación gigante y un token manipulado que los
   validadores sacaron del mercado [linea, alerta, comparacion].
7. **Pocos validadores** — la crítica central y lo que cambió después [red, comparacion].
8. **Mercados creados por terceros y su estable propia** (2025) [ideas].
9. **Monedas importantes** — HYPE, USDC, la estable propia [monedas].
10. **Ventajas, desventajas y cuándo tiene sentido** — siempre como herramienta, con alerta final [comparacion, alerta].
11. **Lo que aprendiste** [cierre].

**Datos a verificar:** Jeff Yan y el equipo; lanzamiento (2023); génesis de HYPE (29/11/2024) y porcentaje a la comunidad;
HyperBFT; HyperEVM (febrero 2025); incidente de la liquidación de ETH (12/3/2025) y de JELLY (26/3/2025); cantidad de
validadores y cambios posteriores; HIP-3 (octubre 2025); USDH (septiembre 2025); estado en 2026.

**Pronunciación:** Hyperliquid («Jáiperlicuid»), HYPE («Jáip»), HyperBFT, HyperCore, HyperEVM, Jeff Yan, perpetuo (en español),
funding → «tasa de financiamiento».

### Shorts de Hyperliquid
| Clave | Título | Idea |
|---|---|---|
| `red-hype-que-es-un-perpetuo` | ¿Qué es un derivado perpetuo? | Apostar a que algo sube o baja, sin fecha de vencimiento. Explicado de cero (alerta). |
| `red-hype-apalancamiento` | Apalancamiento y liquidación | Con poco movimiento podés perder todo: el ejemplo con números redondos (alerta fuerte). |
| `red-hype-sin-inversores` | Una red lanzada sin inversores | Por qué repartir las monedas a los usuarios llamó tanto la atención. |
| `red-hype-libro-en-la-cadena` | Un libro de órdenes dentro de la cadena | Compradores y vendedores en una lista pública, en vez de un fondo automático. |

**Tanda 2** (planificada el 2026-12-06; fichas escritas y validadas, sin producir):

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-hype-tasa-de-financiamiento` | La tasa de financiamiento | Los perpetuos no vencen. Para que su precio no se aleje del real, unos les pagan a otros cada tanto. Cómo funciona, con alerta. | Mecanismo general de la tasa de financiamiento; no dar tasas ni frecuencias |
| `red-hype-hlp` | HLP: el fondo que hace de contraparte | En Hyperliquid, un fondo al que cualquiera puede aportar hace de contraparte y absorbe liquidaciones. Gana y también pierde, con alerta. | HLP desde mayo de 2023; pérdida de ~4 M USD el 12/3/2025 (verificado) |
| `red-hype-jelly` | El día que los validadores cerraron un mercado | En marzo de 2025 alguien manipuló un token chico en Hyperliquid. Los validadores votaron sacarlo del mercado. ¿Protección o control? | JELLY, 26/3/2025: voto de los validadores para sacarlo y reembolso de la fundación (verificado) |

## 15. Shorts cruzados — 4 Shorts

Van intercalados cuando el tema aparezca en un largo, o al final de la serie. **Fichas escritas y validadas el
2026-12-06, sin producir.** El planificado «Elegí bien la red antes de enviar» se reemplazó por el del memo, porque ese tema
ya lo cubre `red-trx-misma-moneda-otra-red`. Su cierre apunta a la serie completa, no a un largo.

| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-x-por-que-tantas-redes` | ¿Por qué hay tantas redes? | Cada red elige distinto entre velocidad, seguridad y descentralización. Por eso no hay una sola ganadora. | Sin cifras |
| `red-x-puentes` | Puentes entre redes | Una moneda no puede viajar de una red a otra: se bloquea en una y se emite una copia en la otra. Por eso los puentes son blanco de robos. | Ronin (mar 2022, más de 600 M), Wormhole (feb 2022, ~320 M), BNB (oct 2022, 2 M BNB) (verificado) |
| `red-x-compatible-con-ethereum` | ¿Qué significa compatible con Ethereum? | Muchas redes usan la misma máquina virtual que Ethereum: mismos programas y mismas direcciones, pero otras reglas y otra seguridad. | BNB Chain, Polygon, Avalanche C-Chain y capas 2 compatibles con EVM (verificado en cada largo) |
| `red-x-memo-o-etiqueta` | Memo o etiqueta: el dato que no podés olvidar | Algunas redes, como XRP Ledger o TON, usan un memo o una etiqueta para saber de quién es cada depósito en una casa de cambio. | Etiqueta de destino en XRP y comentario o memo en TON (conocimiento general): confirmar con documentación oficial al producir |


## 16. Base — 1 largo + 6 Shorts

**Ángulo:** «Una casa de cambio que cotiza en bolsa construye su propia red sobre Ethereum… y no le pone moneda».

### Largo — `base`
**Ficha:** color `#0052FF` · ticker `BASE` · miniatura «Base / **la red de** / **una casa de cambio**» · sello «Historia y cómo
funciona» · próximo: «Arbitrum: el rollup que nació en Princeton».

1. **Introducción** — gancho: una empresa con millones de clientes que arma una red pública [ideas].
2. **Por qué Coinbase armó una red** — anuncio de febrero de 2023, apertura en agosto de 2023 [linea, comparacion].
3. **Cómo funciona** — rollup optimista explicado con el ejemplo de un envío: secuenciador, lote, Ethereum como juez [flujo, analogia].
4. **Una red sin moneda propia** — se paga en ETH; quién cobra; la exploración de un token desde septiembre de 2025 [comparacion, dato].
5. **De la Superchain a un código propio** — OP Stack, reparto con Optimism y la salida de febrero de 2026 [linea, comparacion].
6. **Por dentro (técnico)** — secuenciador único, pruebas de fallas, etapa 1, consejo de seguridad, retiros [capas, alerta].
7. **Qué se usa en Base** — billeteras con llave de acceso, pagos en USDC, memecoins (alerta) [ideas, alerta].
8. **Monedas importantes** — ETH, USDC, cbBTC, AERO [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Base («Béis»), Coinbase («Cóinbeis», ya estaba), Superchain («Súper chein»), Jesse Pollak («Yési Pólac»),
cbBTC («ce be, be te ce»), Aerodrome («Aerodrom»), AERO («Áero»), passkey → «llave de acceso» (decirlo en español).

### Shorts de Base
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-bas-red-sin-moneda` | Una red sin moneda propia | Base no tiene token: las comisiones se pagan en ether. Por qué una red puede funcionar así y qué cambia para vos. | Sin token a fines de 2026; exploración anunciada el 15/9/2025 (verificado) |
| `red-bas-negocio-de-la-red` | ¿Qué gana una empresa con su propia red? | Coinbase ordena las operaciones de Base y cobra las comisiones. Le paga a Ethereum por los datos y se queda con la diferencia. | Secuenciador operado por Coinbase; reparto con Optimism hasta 2026 (verificado). Sin cifras de ingresos |
| `red-bas-dejo-optimism` | La red que dejó el código de Optimism | Base usaba el mismo código que otras redes de la Superchain. En febrero de 2026 anunció que pasaba a uno propio. Qué cambia. | Anuncio del 18/2/2026, base/base, de 3 a 6 actualizaciones por año, deja de repartir ingresos (verificado) |
| `red-bas-sin-frase-semilla` | Una billetera sin frase semilla | En Base hay billeteras que se abren con la huella o la cara del celular. Qué es una llave de acceso y qué riesgo cambia. | Billeteras inteligentes con llaves de acceso (passkeys) en Base: conocimiento general, confirmar al producir |
| `red-bas-confirmada-no-final` | Confirmada, pero todavía no final | En Base tu operación aparece confirmada en segundos, pero queda final cuando Ethereum la respalda. Por qué hay dos momentos. | Confirmación del secuenciador y publicación en Ethereum (mecanismo general de los rollups) |
| `red-bas-empresa-y-red` | Coinbase y Base no son lo mismo | Una es una casa de cambio que guarda tu cripto; la otra es una red donde vos tenés tus claves. Están conectadas, pero no son iguales. | Diferencia entre custodia en la casa de cambio y uso de la red con billetera propia (conceptual) |
## 17. Arbitrum — 1 largo + 6 Shorts

**Ángulo:** «Un trabajo de universidad sobre cómo resolver discusiones se convirtió en la capa 2 que más valor guarda».

### Largo — `arbitrum`
**Ficha:** color `#28A0F0` · ticker `ARB` · miniatura «Arbitrum / **el rollup que nació** / **en Princeton**» · sello «Historia
y cómo funciona» · próximo: «Optimism: el código que comparten muchas redes».

1. **Introducción** — gancho: un árbitro que solo interviene si hay pelea [ideas].
2. **De Princeton a una empresa** — Ed Felten, Steven Goldfeder, Harry Kalodner; Offchain Labs; red principal en 2021 [linea, analogia].
3. **Cómo funciona: la discusión por partes** — impugnación interactiva, el ejemplo de la cuenta larga [flujo, analogia].
4. **ARB y la DAO** — reparto de marzo de 2023, la polémica de abril de 2023, qué vota la DAO [dato, alerta, comparacion].
5. **BoLD y el consejo de seguridad** — cualquiera puede defender la cadena desde febrero de 2025; etapa 1 [capas, alerta].
6. **Por dentro (técnico)** — Nitro, Stylus, Timeboost [capas, glosario, comparacion].
7. **Una red de redes** — Nova, cadenas Orbit, Robinhood Chain (julio de 2026) [flujo, tabla].
8. **Monedas importantes** — ETH, ARB, USDC, GMX [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2, alerta].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Arbitrum («Árbitrum», ya estaba), Offchain Labs («Ofchein Labs»), Ed Felten («Ed Félten»), Steven Goldfeder («Stíven
Góldfeder»), Harry Kalodner («Jári Kálodner»), Nitro, Nova, Orbit («Órbit»), BoLD («Bold»), Stylus («Stáilus»), Timeboost
(«Táimbust»), AnyTrust («Eni Trast»), Robinhood («Róbinjud»), GMX («ye eme equis»), Princeton («Prínceton»).

### Shorts de Arbitrum
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-arb-el-arbitro` | Un árbitro que parte la cuenta | Cuando alguien impugna en Arbitrum, la cuenta se parte a la mitad una y otra vez hasta encontrar el único paso en disputa. | Impugnación interactiva (mecanismo general de Arbitrum) |
| `red-arb-bold` | Cualquiera puede defender la red | Desde febrero de 2025, con BoLD, cualquier persona puede defender el resultado correcto de Arbitrum sin pedir permiso. | BoLD en Arbitrum One y Nova, 12/2/2025 (verificado) |
| `red-arb-primera-votacion` | La primera votación que salió mal | En abril de 2023, la fundación de Arbitrum pidió 750 millones de ARB, pero parte ya se había movido antes del voto. | AIP-1, abril de 2023, 750 M de ARB: conocimiento general, confirmar al producir |
| `red-arb-timeboost` | Pagar para pasar primero | En Arbitrum existe una fila rápida que se subasta: Timeboost. Quién gana, quién cobra y por qué genera debate. | Timeboost desde 2025; más de 6 M USD a la DAO en 2025 (verificado) |
| `red-arb-red-de-redes` | Una casa de bolsa con cadena propia | Con el código de Arbitrum, empresas y proyectos arman sus propias cadenas. La más llamativa: la de una casa de bolsa, desde julio de 2026. | Robinhood Chain: red de prueba 10/2/2026, red principal 1/7/2026, cadena Orbit (verificado) |
| `red-arb-stylus` | Contratos en otros lenguajes | Con Stylus, en Arbitrum se pueden escribir contratos en lenguajes como Rust, no solo en Solidity. Qué gana un programador. | Stylus en Arbitrum One desde 2024: conocimiento general, confirmar al producir |
## 18. Optimism — 1 largo + 6 Shorts

**Ángulo:** «La capa 2 que regaló su código, armó una familia de redes… y vio irse a su miembro más grande».

### Largo — `optimism`
**Ficha:** color `#FF0420` · ticker `OP` · miniatura «Optimism / **el código que** / **comparten muchas redes**» · sello
«Historia y cómo funciona» · próximo: «Robinhood Chain: acciones en una blockchain».

1. **Introducción** — gancho: regalar la receta [ideas].
2. **De Plasma a Optimism** — Plasma Group, la empresa de 2019, la red de 2021 [linea, comparacion].
3. **Cómo funciona** — rollup optimista, pruebas de fallas desde 2024 [flujo, glosario].
4. **El colectivo y sus dos cámaras** — Token House, Citizens' House, fondos retroactivos [capas, analogia].
5. **El token OP** — reparto de 2022, el número raro, el error de los 20 millones [dato, alerta].
6. **La Superchain** — OP Stack, quiénes lo usan, el reparto de ingresos [analogia, tabla].
7. **2026: recompra y salida de Base** — recompra aprobada en enero, salida de Base en febrero, OP Enterprise [linea, comparacion].
8. **Por dentro (técnico)** — Bedrock, secuenciador, consejo de seguridad, etapa 1 [capas, alerta].
9. **Monedas importantes** — ETH, OP, USDC, VELO [monedas].
10. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
11. **Lo que aprendiste** [cierre].

**Pronunciación:** Optimism («Óptimism», ya estaba), OP Mainnet, OP Stack (ya estaban), Superchain, Bedrock («Bédroc»), Token House
(«Tóquen Jaus»), Citizens' House («Sítisens Jaus»), Wintermute («Uíntermiut»), Velodrome («Vélodroum»), VELO, Karl Floersch
(«Karl Flersh»), Jinglan Wang («Yinglan Uang»).

### Shorts de Optimism
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-op-bienes-publicos` | Pagar después de que sirvió | Optimism reparte fondos a quienes ya hicieron algo útil para todos. Qué es un bien público y por qué pagar después. | Fondos retroactivos (RetroPGF) del Optimism Collective: conocimiento general, sin cifras |
| `red-op-superchain` | Una familia de redes con el mismo código | Optimism regaló su código y armó la Superchain: redes que lo comparten y reparten ingresos. Cómo funciona la franquicia. | OP Stack y Superchain; reparto de 2,5 % o 15 % (conocimiento general, confirmar al producir) |
| `red-op-dos-camaras` | Un gobierno con dos cámaras | En Optimism votan los que tienen tokens y también ciudadanos elegidos, con un voto por persona. Por qué separar las dos. | Token House y Citizens' House del Optimism Collective (conocimiento general, confirmar al producir) |
| `red-op-direccion-vacia` | Veinte millones a una dirección vacía | En 2022 una empresa perdió 20 millones de OP por dar una dirección que existía en Ethereum pero no en Optimism. | Wintermute, junio de 2022, 20 M de OP, devolución parcial: conocimiento general, confirmar al producir |
| `red-op-recompra` | Una recompra que se quedó sin plata | En enero de 2026 Optimism decidió usar la mitad de sus ingresos para comprar OP. En febrero se fue Base, que aportaba casi todo. | Recompra del 50 % aprobada el 22/1/2026; salida de Base el 18/2/2026; recompras mucho menores (verificado) |
| `red-op-numero-raro` | El número raro del token OP | El token OP empezó con 4.294.967.296 unidades. No es casual: es dos elevado a treinta y dos, un guiño para programadores. | Suministro inicial de 4.294.967.296 OP (conocimiento general, confirmar al producir) |
## 19. Robinhood Chain — 1 largo + 6 Shorts

**Ángulo:** «Una casa de bolsa arma su propia blockchain para que las acciones se muevan como cripto. Qué se gana y qué es una ficha que sigue el precio de una acción».

### Largo — `robinhood-chain`
**Ficha:** color `#CCFF00` · ticker `HOOD` · miniatura «Robinhood Chain / **acciones en** / **una blockchain**» · sello «Historia y
cómo funciona» · próximo: «zkSync: pruebas matemáticas en vez de confianza».

1. **Introducción** — gancho: una acción que se mueve un domingo a la noche [ideas].
2. **Quién es Robinhood** — la app sin comisiones, la restricción de enero de 2021, las fichas de acciones de 2025 [linea, alerta].
3. **Qué es una acción tokenizada** — la ficha que sigue el precio, quién guarda la acción real [analogia, flujo, glosario].
4. **El caso de las empresas privadas** — julio de 2025: una empresa dijo que esas fichas no eran sus acciones [alerta, comparacion].
5. **Por qué una cadena propia** — de Arbitrum One a una cadena Orbit: red de prueba en febrero y apertura en julio de 2026 [comparacion, ideas].
6. **Por dentro (técnico)** — cadena Orbit, ether para las comisiones, secuenciador de la empresa, publicación en Ethereum [capas, alerta].
7. **Qué derechos tenés** — exposición al precio, sin voto, reglas por país [comparacion, tabla].
8. **Monedas importantes** — ETH, USDC, fichas de acciones [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Robinhood («Róbinjud»), Robinhood Chain («Róbinjud Chein»), Vlad Tenev («Vlad Ténev»), Baiju Bhatt («Báiyu Bat»),
GameStop («Guéimstop»), Orbit («Órbit»), Arbitrum (ya estaba), SpaceX («Speis Equis»), OpenAI («Óupen ei ai»).

### Shorts de Robinhood Chain
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-hood-accion-tokenizada` | ¿Qué es una acción tokenizada? | Una ficha en una blockchain que sigue el precio de una acción. Quién guarda la acción real y qué tenés vos en la mano. | Mecanismo general de las acciones tokenizadas |
| `red-hood-no-es-la-accion` | La empresa dijo: no son nuestras acciones | En 2025 se ofrecieron fichas de empresas privadas. Una de ellas salió a decir que no eran sus acciones. Qué aprender de eso. | OpenAI y SpaceX, fines de junio y principios de julio de 2025; declaración de OpenAI y respuesta de Vlad Tenev (verificado) |
| `red-hood-bolsa-que-no-cierra` | Una bolsa que no cierra nunca | Las fichas de acciones se pueden operar un domingo a la noche. Qué ventaja tiene y qué riesgo trae un mercado que no cierra. | Operación de fichas de acciones todos los días en Robinhood Chain (verificado, julio de 2026) |
| `red-hood-cadena-propia` | ¿Por qué una casa de bolsa arma su red? | Robinhood empezó en una red compartida y después armó la suya con el código de Arbitrum. Qué gana y qué entrega a cambio. | Fichas en Arbitrum (2025) y Robinhood Chain como cadena Orbit, julio de 2026 (verificado) |
| `red-hood-intermediario` | El día que no pudieron comprar | En enero de 2021, una app de inversión limitó las compras de acciones de moda. Qué enseña sobre cualquier intermediario, también en cripto. | Restricción de compras de enero de 2021: conocimiento general, confirmar al producir |
| `red-hood-quien-guarda` | ¿Quién guarda la acción de verdad? | Detrás de cada ficha de acción hay una acción real guardada por alguien. Qué es un custodio y qué pasa si falla. | Custodia y sociedad vehículo en fichas de acciones (verificado en el caso de 2025, conceptual) |
## 20. zkSync — 1 largo + 6 Shorts

**Ángulo:** «En vez de confiar y dejar una semana para reclamar, demostrar con matemática que las cuentas están bien».

### Largo — `zksync`
**Ficha:** color `#8C8DFC` · ticker `ZK` · miniatura «zkSync / **pruebas en vez** / **de confianza**» · sello «Historia y cómo
funciona» · próximo: «Starknet: la red de las pruebas STARK».

1. **Introducción** — gancho: demostrar sin mostrar [ideas].
2. **Matter Labs y los primeros años** — Alex Gluchowski, la red Lite de 2020, Era en 2023 [linea, comparacion].
3. **Cómo funciona una prueba de validez** — el ejemplo del sudoku, prover y verificador [analogia, flujo, glosario].
4. **Cuentas inteligentes de fábrica** — abstracción de cuentas: pagar comisión con otra moneda, recuperar acceso [comparacion, ideas].
5. **El token ZK y su reparto** — junio de 2024, la polémica, el incidente de abril de 2025 [dato, alerta ×2].
6. **Por dentro (técnico)** — secuenciador, probador, verificador en Ethereum; etapa 0 [capas, alerta].
7. **Una red de redes y los bancos** — ZK Stack, cadenas privadas para bancos, cierre de la red Lite en mayo de 2026 [flujo, comparacion].
8. **Monedas importantes** — ETH, ZK, USDC [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** zkSync / ZKsync («zeta ka sinc», ya estaba), Matter Labs («Máter Labs»), Alex Gluchowski («Álex Gluyóvski»), ZK Stack
(«zeta ka stac»), Boojum («Búyum»), Airbender («Érbender»), Prividium («Privídium»), prover → «probador» (decirlo en español).

### Shorts de zkSync
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-zks-el-sudoku` | Demostrar en vez de confiar | zkSync manda a Ethereum una prueba de que cada lote está bien. Comprobar es mucho más barato que calcular, como en un sudoku. | Mecanismo general de las pruebas de validez |
| `red-zks-cuenta-inteligente` | Una billetera que paga en dólares | En zkSync las cuentas son programas: pueden pagar la comisión con un dólar digital o recuperarse con personas de confianza. | Abstracción de cuentas nativa en zkSync Era (conocimiento general, confirmar al producir) |
| `red-zks-reparto-polemico` | El reparto que dejó a muchos afuera | En junio de 2024 zkSync repartió su token ZK. Los filtros contra cuentas falsas dejaron afuera a usuarios reales y hubo enojo. | Token ZK, junio de 2024, filtros contra cuentas falsas: conocimiento general, confirmar al producir |
| `red-zks-llave-robada` | Cuando roban la llave del administrador | En abril de 2025, alguien usó una cuenta de administración de zkSync para emitir tokens no reclamados. La red no falló: falló una llave. | Incidente de abril de 2025 (~5 M USD, recuperado en gran parte): conocimiento general, confirmar al producir |
| `red-zks-etapa-cero` | Mucha matemática, poca independencia | zkSync usa pruebas matemáticas y aun así estaba en la etapa cero a fines de 2026. Por qué la seguridad no es solo matemática. | ZKsync Era en etapa 0 al 3/12/2026 (verificado) |
| `red-zks-bancos` | Cadenas privadas para bancos | Matter Labs ofrece cadenas privadas que mandan sus pruebas a Ethereum. Un banco muestra que sus cuentas están bien sin mostrar los datos. | Cadenas privadas para bancos (Prividium) y acuerdos de 2026: fuentes secundarias, confirmar al producir |
## 21. Starknet — 1 largo + 6 Shorts

**Ángulo:** «Un profesor que inventó una matemática y armó una red que no copia a Ethereum: lenguaje propio, pruebas sin ceremonia y bitcoin adentro».

### Largo — `starknet`
**Ficha:** color `#EC796B` · ticker `STRK` · miniatura «Starknet / **la red de las** / **pruebas STARK**» · sello «Historia y
cómo funciona» · próximo: «Linea: la capa 2 de los creadores de MetaMask».

1. **Introducción** — gancho: una matemática nombrada en una red [ideas].
2. **StarkWare y Eli Ben-Sasson** — la universidad, StarkEx para aplicaciones, la red de 2021 [linea, comparacion].
3. **Qué es una prueba STARK** — transparente, sin ceremonia, basada en funciones hash [analogia, comparacion, glosario].
4. **Cairo, un lenguaje propio** — por qué no copia a Ethereum, cuentas inteligentes [comparacion, ideas].
5. **El token STRK** — reparto de febrero de 2024, comisiones y participación [dato, alerta].
6. **Por dentro (técnico)** — secuenciador, probador compartido, actualización de 2025, caídas de 2025 y 2026 [capas, linea, alerta].
7. **Bitcoin en Starknet** — participación con bitcoin envuelto, riesgos [flujo, alerta].
8. **Monedas importantes** — STRK, ETH, USDC, bitcoin envuelto [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Starknet («Stárcnet», ya estaba), STARK («Stark»), STRK (ya estaba), StarkWare («Stárcuer»), StarkEx («Stárc Ex»),
Eli Ben-Sasson («Éli Ben Sásson»), Cairo («Cáiro»), Technion («Téknion»), Grinta («Grínta»), SHARP («Sharp»).

### Shorts de Starknet
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-strk-sin-ceremonia` | Una prueba sin ceremonia secreta | Muchas pruebas de conocimiento cero necesitan una ceremonia con números secretos. Las STARK, no. Por qué importa. | STARK transparente, basada en hash (conocimiento general) |
| `red-strk-cairo` | Una red que no copió a Ethereum | Starknet eligió un lenguaje propio, Cairo, en vez de ser compatible con Ethereum. Qué gana y qué pierde con esa decisión. | Lenguaje Cairo y no compatibilidad con la EVM (conocimiento general) |
| `red-strk-se-freno` | Una red con pruebas también se frena | En enero de 2026 Starknet estuvo más de cuatro horas sin bloques. La prueba evitó que una cuenta mal hecha llegara a Ethereum. | Corte del 5/1/2026 de 09:42 a 14:17 UTC, operaciones descartadas, sin pérdida de fondos (verificado) |
| `red-strk-paga-con-strk` | Una capa 2 que cobra con su propia moneda | En Arbitrum, Optimism y zkSync las comisiones se pagan en ether. En Starknet se puede pagar con STRK. Qué cambia. | Comisiones en STRK y participación desde fines de 2024 (conocimiento general, confirmar al producir) |
| `red-strk-motor-para-apps` | Antes de la red, un motor para aplicaciones | Antes de Starknet, StarkWare vendió StarkEx: un motor que usaron intercambios y juegos para procesar afuera y probar en Ethereum. | StarkEx desde 2020 (dYdX, Immutable, Sorare): conocimiento general, confirmar al producir |
| `red-strk-bitcoin` | Bitcoin trabajando en otra red | Desde 2025 se puede usar bitcoin envuelto en la participación de Starknet. Cómo funciona y qué riesgos se suman. | Participación con BTC en Starknet desde 2025 (verificado; cifras sin confirmar, no van) |
## 22. Linea — 1 largo + 6 Shorts

**Ángulo:** «La capa 2 de la empresa que hace una de las billeteras más usadas del mundo: pruebas matemáticas, doble quema y un secuenciador que una vez frenó a un ladrón».

### Largo — `linea`
**Ficha:** color `#61DFFF` · ticker `LINEA` · miniatura «Linea / **la capa 2 de los** / **creadores de MetaMask**» · sello
«Historia y cómo funciona» · próximo: «Unichain: la red de un exchange descentralizado».

1. **Introducción** — gancho: la billetera del zorro y su red [ideas].
2. **Consensys, la empresa detrás** — Joseph Lubin, MetaMask, Infura, la red de 2023 [linea, comparacion].
3. **Cómo funciona** — rollup de conocimiento cero compatible con Ethereum [flujo, glosario].
4. **Puntos antes que moneda** — la campaña de puntos de 2023 y el token de 2025 [linea, alerta].
5. **La doble quema** — 20 % del ether y 80 % para comprar y quemar LINEA [flujo, dato].
6. **El día que frenó la red** — junio de 2024: el secuenciador se detuvo para frenar un robo [alerta, comparacion].
7. **Por dentro (técnico)** — secuenciador, probador, consejo, etapa 0 [capas, alerta].
8. **Monedas importantes** — ETH, LINEA, USDC [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Linea («Línia», ya estaba), LINEA («Línia»), Consensys («Consénsis»), MetaMask («Meta Másc»), Infura («Infiúra»),
Joseph Lubin (ya estaba), Velocore («Vélocor»), LXP («ele equis pe»).

### Shorts de Linea
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-linea-la-red-de-metamask` | La red de la billetera del zorro | La empresa que hace MetaMask también tiene su capa 2: Linea. Qué gana una empresa que tiene la billetera, el acceso y la red. | Consensys, MetaMask e Infura; Linea desde 2023 (conocimiento general y verificado) |
| `red-linea-frenaron-la-red` | Frenaron la red para frenar un robo | En junio de 2024, Linea detuvo su secuenciador para que un atacante no sacara el dinero robado. ¿Protección o censura? | Pausa del 2/6/2024 tras el robo a Velocore: conocimiento general, confirmar al producir |
| `red-linea-doble-quema` | Una red que quema dos monedas | Cada comisión en Linea quema un poco de ether y compra y quema LINEA. Cómo funciona la doble quema y qué no garantiza. | 20 % del ether neto se quema y 80 % compra y quema LINEA (verificado) |
| `red-linea-puntos` | Los puntos no son dinero | Durante dos años Linea repartió puntos por usar la red. Qué son los puntos, por qué atraen tanto y por qué no son una moneda. | Campaña de puntos LXP desde 2023; token en septiembre de 2025 (conocimiento general, confirmar al producir) |
| `red-linea-sin-fondos` | Un reparto sin fondos de inversión | El token LINEA no reservó parte para fondos de inversión. Consensys tiene el 15 %, bloqueado cinco años. Qué significa y qué no. | 15 % para Consensys bloqueado 5 años (verificado); sin parte para fondos y ~85 % ecosistema (conocimiento general, confirmar) |
| `red-linea-retiro-en-horas` | Retirar en horas y no en una semana | En las redes optimistas, retirar a Ethereum tarda una semana. En las de pruebas, como Linea, horas. Por qué la diferencia. | Diferencia de retiros entre rollups optimistas y de pruebas (mecanismo general) |
## 23. Unichain — 1 largo + 6 Shorts

**Ángulo:** «El intercambio descentralizado más grande de Ethereum se armó su propia red, para que el orden de las operaciones deje de favorecer a unos pocos».

### Largo — `unichain`
**Ficha:** color `#F50DB4` · ticker `UNI` · miniatura «Unichain / **la red de un** / **exchange descentralizado**» · sello
«Historia y cómo funciona» · próximo: «MegaETH: la apuesta por el tiempo real».

1. **Introducción** — gancho: un intercambio sin empresa que arma una red [ideas].
2. **Qué es Uniswap** — fondos de liquidez y fórmula, Hayden Adams, de 2018 a v4 [analogia, linea].
3. **Por qué una red propia** — comisiones, orden de operaciones, valor que se iba a otros [comparacion, ideas].
4. **Cómo funciona** — OP Stack, Superchain, bloques de 1 s y sub-bloques [flujo, glosario].
5. **El orden justo** — armado de bloques en un entorno seguro de hardware, MEV [analogia, alerta].
6. **UNI y la quema** — la activación de comisiones de diciembre de 2025, 100 M quemados, ingresos de Unichain [linea, dato, alerta].
7. **Por dentro (técnico)** — secuenciador, pruebas de fallas, red de validación [capas, alerta].
8. **Monedas importantes** — ETH, UNI, USDC, USDT0 [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Unichain («Iúnichein»), Uniswap («Iúniswap», ya estaba), UNI («Iuni»), Hayden Adams («Jéiden Ádams»), Flashblocks («Flash
bloks»), Flashbots («Flash bots»), hooks («juks»).

### Shorts de Unichain
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-uni-pozo-de-monedas` | Un intercambio sin nadie del otro lado | Uniswap cambia monedas con pozos de dos monedas y una fórmula, sin comprador ni vendedor. Cómo funciona un fondo de liquidez. | Mecanismo general de los fondos de liquidez |
| `red-uni-se-cuelan` | Alguien se cuela antes que vos | El orden de las operaciones vale plata: alguien ve tu cambio y se cuela antes. Qué es el MEV y cómo te puede costar dinero. | Mecanismo general del MEV y del deslizamiento |
| `red-uni-quema-uni` | Cinco años para que el token cobre | UNI nació en 2020 solo para votar. En diciembre de 2025 se activó el cobro de comisiones y la quema. Qué cambió. | Votación de diciembre de 2025 (~99,9 %), quema de 100 M UNI, ingresos de Unichain a la quema (verificado) |
| `red-uni-sub-bloques` | Bloques dentro de bloques | Unichain cierra un bloque por segundo, pero te confirma en una fracción de segundo con sub-bloques. Qué son y qué garantizan. | Bloques de 1 s y sub-bloques de ~200–250 ms (conocimiento general, confirmar al producir) |
| `red-uni-por-que-red-propia` | Una aplicación con su propia red | Uniswap funcionaba en muchas redes, pero otros cobraban sus comisiones y ordenaban sus operaciones. Por eso armó Unichain. | Unichain sobre OP Stack, en la Superchain (conocimiento general, confirmar al producir) |
| `red-uni-token-falso` | El token falso con nombre conocido | En un intercambio abierto cualquiera crea un token con el nombre que quiera. Cómo detectar copias antes de cambiar. | Riesgo general de tokens falsos en intercambios descentralizados |
## 24. MegaETH — 1 largo + 6 Shorts

**Ángulo:** «Una capa 2 que apuesta todo a la velocidad: bloques en milisegundos con una sola computadora muy potente, y la pregunta de cuánto se resigna a cambio».

### Largo — `megaeth`
**Ficha:** color `#E8E3D5` · ticker `MEGA` · miniatura «MegaETH / **la apuesta por** / **el tiempo real**» · sello «Historia y
cómo funciona» · próximo: «Stellar: pagos baratos entre países».

1. **Introducción** — gancho: un bloque cada pocos milisegundos [ideas].
2. **De dónde sale** — equipo, apoyo de figuras de Ethereum, venta pública, red principal en febrero de 2026 [linea].
3. **Qué es «tiempo real»** — milisegundos, por qué importa, latencia [analogia, glosario, comparacion].
4. **Cómo lo logra** — nodos especializados: una máquina potente que ordena, muchas livianas que revisan [flujo, capas].
5. **El precio de la velocidad** — centralización, quién puede verificar, datos fuera de Ethereum [alerta, comparacion].
6. **El token MEGA** — 10.000 M, más de la mitad atada a metas de uso [dato, alerta].
7. **USDm** — un dólar digital propio cuyos ingresos recompran MEGA [flujo, alerta].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** MegaETH («Méga i ti eich»), MEGA («Méga»), USDm («u ese de eme»), EigenDA («Áiguen de a»).

### Shorts de MegaETH
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-mega-tiempo-real` | Una blockchain en tiempo real | MegaETH confirma en milisegundos, no en segundos. Para qué sirve tanta velocidad y para qué no hace falta. | Red principal 9/2/2026 (verificado); mini bloques de ~10 ms (conocimiento general, confirmar) |
| `red-mega-un-chef` | Un chef que cocina todo | En MegaETH una sola máquina muy potente ejecuta todo y las demás copian el resultado. Cómo funciona y qué riesgo tiene. | Nodos especializados: secuenciador potente, nodos que replican, probadores (conocimiento general, confirmar) |
| `red-mega-datos-afuera` | Una capa 2 que no guarda sus datos en Ethereum | MegaETH publica los datos de sus bloques en otro servicio, no en Ethereum. Por qué lo hace y qué confianza suma. | Datos en EigenDA (conocimiento general, confirmar al producir) |
| `red-mega-token-con-metas` | Un token que se libera con metas | Más de la mitad de MEGA se libera solo si la red cumple metas de uso. Qué es un KPI y por qué no es una garantía. | 10.000 M MEGA, 53,3 % atado a KPI, lanzamiento tras 10 apps (verificado) |
| `red-mega-dolar-propio` | Una red con su propio dólar | MegaETH tiene USDm, un dólar digital cuyas ganancias se usan para recomprar su token. Cómo funciona y qué mirar. | Ingresos de USDm para recomprar MEGA (verificado); emisión con Ethena (conocimiento general, confirmar) |
| `red-mega-padrinos` | Padrinos famosos no son garantía | MegaETH tuvo inversores conocidos y una venta con mucha más demanda que oferta. Por qué eso no dice nada de su seguridad. | Inversores de 2024 y venta pública de octubre de 2025 (conocimiento general, confirmar al producir) |
## 25. Stellar — 1 largo + 6 Shorts

**Ángulo:** «Una red de 2014 pensada para que mandar plata a otro país cueste casi nada: puntos de entrada y salida, un intercambio incorporado y la mitad de sus monedas quemadas de un día para el otro».

### Largo — `stellar`
**Ficha:** color `#FDDA24` · ticker `XLM` · miniatura «Stellar / **pagos baratos** / **entre países**» · sello «Historia y
cómo funciona» · próximo: «Tempo: la red de pagos de Stripe».

1. **Introducción** — gancho: mandar plata a otro país [ideas].
2. **De Ripple a Stellar** — Jed McCaleb, 2014, fundación sin fines de lucro [linea, comparacion].
3. **Cómo se pone de acuerdo** — el consenso de Stellar, quórums elegidos [analogia, glosario, alerta].
4. **Anclas: la puerta al dinero de verdad** — anclas, MoneyGram, efectivo [flujo, alerta].
5. **Un intercambio incorporado** — libro de órdenes nativo, pagos con conversión [flujo, ideas].
6. **XLM y la gran quema de 2019** — lúmenes, reserva mínima, 55.000 M quemados [dato, linea, alerta].
7. **Por dentro (técnico)** — comisiones mínimas, reserva, Soroban, activos con control del emisor [capas, comparacion].
8. **Fondos tokenizados** — fondos del mercado de dinero en la red [ideas, alerta].
9. **Monedas importantes** — XLM, USDC, EURC, activos de anclas [monedas].
10. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
11. **Lo que aprendiste** [cierre].

**Pronunciación:** Stellar («Stélar»), XLM («equis ele eme»), lumen («lúmen»), Jed McCaleb («Yed Mac Kéileb»), Soroban («Sóroban»),
MoneyGram («Moni Gram»), Franklin Templeton («Fránklin Témpleton»).

### Shorts de Stellar
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-xlm-anclas` | Quién convierte la plata en Stellar | Mandar dinero por Stellar cuesta casi nada. Pero para entrar y salir hace falta un ancla: una empresa que cambia dinero común por digital. | Anclas y alianza con MoneyGram desde 2021 (conocimiento general, confirmar al producir) |
| `red-xlm-gran-quema` | La mitad de las monedas, quemadas | En 2019 la fundación de Stellar quemó 55.000 millones de XLM, casi la mitad del total. Qué dice eso de quién tenía las monedas. | Quema de ~55.000 M XLM en noviembre de 2019 y fin de la inflación (conocimiento general, confirmar al producir) |
| `red-xlm-prima-de-ripple` | La prima de Ripple | Stellar y el XRP Ledger tienen el mismo cofundador y objetivos parecidos. En qué se parecen y en qué se separaron. | Jed McCaleb cofundó Ripple en 2012 y Stellar en 2014 (conocimiento general, confirmar al producir) |
| `red-xlm-aceptar-moneda` | Una red donde tenés que aceptar cada moneda | En Stellar, antes de recibir un activo tenés que aceptarlo con una línea de confianza. Para qué sirve y qué protege. | Líneas de confianza y reserva mínima (mecanismo de la red) |
| `red-xlm-fondos` | Un fondo de inversión en una blockchain | Desde 2021, una gestora tradicional registra las cuotas de un fondo en Stellar. Qué cambia y qué sigue igual. | Fondo del mercado de dinero de Franklin Templeton en Stellar desde 2021 (conocimiento general, confirmar al producir) |
| `red-xlm-circulos` | Una red que se pone de acuerdo por confianza | Stellar no usa minería ni sorteos: cada servidor elige en quién confiar. Cómo funciona y qué pasa cuando fallan varios. | Consenso SCP con quórums; corte de mayo de 2019 (conocimiento general, confirmar al producir) |

## 26. Tempo — 1 largo + 6 Shorts

**Ángulo:** «Una de las empresas de cobros online más grandes del mundo armó su propia blockchain: sin moneda propia, comisiones en dólares digitales y pagos entre máquinas».

### Largo — `tempo`
**Ficha:** color `#7C6BF2` · ticker `USD` · miniatura «Tempo / **la red de pagos** / **de Stripe**» · sello «Historia y cómo
funciona» · próximo: «Arc: la red de los creadores de USDC».

1. **Introducción** — gancho: un procesador de pagos con red propia [ideas].
2. **Stripe y el camino a Tempo** — compra de Bridge y Privy, Paradigm, testnet y red principal [linea, comparacion].
3. **Una red sin moneda propia** — comisiones en monedas estables [analogia, glosario].
4. **Cómo funciona** — capa 1 compatible con Ethereum, finalidad rápida, carriles de pagos [flujo, capas].
5. **Validadores con nombre y apellido** — red con permiso, empresas validadoras [comparacion, alerta].
6. **Pagos entre máquinas** — protocolo de pagos para agentes de IA [flujo, ideas, alerta].
7. **Para qué la usan las empresas** — nómina, remesas, pagos a proveedores, una moneda estable de una fintech [ideas].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Tempo, Stripe («Stráip», ya estaba en largos), Paradigm («Páradaim»), Bridge («Brich»), Privy («Prívi»),
Klarna («Klárna»), MPP («eme pe pe»).

### Shorts de Tempo
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-tempo-sin-token` | Una blockchain sin moneda propia | En Tempo, la red de Stripe, las comisiones se pagan en dólares digitales. No hay una ficha propia que comprar. Por qué. | Sin token propio, comisiones en monedas estables, falta de claridad regulatoria (verificado) |
| `red-tempo-maquinas-pagan` | Cuando los programas se pagan entre sí | Tempo presentó un protocolo para que agentes de IA paguen servicios solos, con centavos en dólares digitales. Qué habilita y qué riesgos tiene. | Protocolo de pagos entre máquinas y directorio de más de 100 servicios al lanzar (verificado) |
| `red-tempo-validadores` | Una red donde solo validan empresas | Tempo arrancó como una red con permiso: solo validan empresas aprobadas. Qué gana y qué pierde frente a una red abierta. | Red con permiso y validadores de empresas (una sola fuente; va con cautela y sin nombres) |
| `red-tempo-tarjeta-o-dolar` | Pagar con tarjeta o con dólar digital | Un pago con tarjeta pasa por varios intermediarios y se liquida en días. Uno con dólar digital, en segundos. Qué cambia para un comercio. | Comparación general de liquidación con tarjeta y con monedas estables |
| `red-tempo-carriles` | Un carril exclusivo para pagos | En Tempo los pagos tienen espacio reservado en cada bloque, para que no se encarezcan cuando hay mucho movimiento. Cómo funciona. | Carriles de pagos con espacio reservado (conocimiento general de la documentación, confirmar al producir) |
| `red-tempo-piezas-de-stripe` | Las piezas que juntó Stripe | Antes de Tempo, Stripe compró una empresa de dólares digitales y otra de billeteras. Con la red, completó el circuito. | Compras de Bridge (2024) y Privy (2025), anuncio de Tempo (sep 2025): conocimiento general, confirmar al producir |
## 27. Arc — 1 largo + 6 Shorts

**Ángulo:** «La empresa que emite uno de los dólares digitales más usados armó su propia red: comisiones en USDC, validadores que son gigantes financieros y un token creado que todavía no salió».

### Largo — `arc`
**Ficha:** color `#3C5BFF` · ticker `USDC` · miniatura «Arc / **la red de los** / **creadores de USDC**» · sello «Historia y
cómo funciona» · próximo: «Plasma: una red hecha para dólares digitales».

1. **Introducción** — gancho: el emisor de un dólar digital con red propia [ideas].
2. **Circle y USDC** — de 2018 a la bolsa, cómo gana un emisor [linea, flujo].
3. **Marzo de 2023: el día que USDC tembló** — reservas en un banco quebrado [alerta, ideas].
4. **Por qué Arc** — depender de redes ajenas, controlar la experiencia [comparacion, ideas].
5. **Cómo funciona** — USDC como comisión, finalidad en menos de un segundo, privacidad opcional, cambio de divisas [flujo, glosario].
6. **Validadores gigantes** — prueba de autoridad, instituciones financieras [comparacion, alerta].
7. **El token ARC** — creado pero no lanzado [dato, alerta].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Circle («Sérkol»), Arc, BlackRock («Blac Roc»), DTCC («de te ce ce»), EURC («e u erre ce»), Malachite («Málakait»).

### Shorts de Arc
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-arc-como-gana-circle` | Cómo gana plata un dólar digital | USDC siempre vale un dólar. Entonces, ¿cómo gana dinero quien lo emite? Las reservas, los bonos y los intereses. | Modelo de negocio general de los emisores de monedas estables |
| `red-arc-usdc-temblo` | El fin de semana que USDC no valió un dólar | En marzo de 2023 quebró un banco donde Circle tenía reservas, y USDC cayó por debajo del dólar. Qué pasó y qué enseña. | 3.300 M USD en Silicon Valley Bank, USDC cerca de 0,87 USD (conocimiento general, confirmar al producir) |
| `red-arc-gigantes-validan` | Una red validada por gigantes financieros | En Arc, la red de Circle, validan instituciones aprobadas, entre ellas grandes gestoras y redes de tarjetas. Qué es la prueba de autoridad. | Prueba de autoridad, 11 validadores institucionales más Circle, con BlackRock, Visa y DTCC (verificado; sin nombres en pantalla) |
| `red-arc-token-no-lanzado` | Un token creado que nadie puede comprar | Circle creó 10.000 millones de ARC pero no lanzó ninguno. Por qué eso atrae estafas y cómo evitarlas. | 10.000 M ARC creados en el bloque inicial, sin lanzamiento público ni función en comisiones (verificado) |
| `red-arc-cobrador-e-imprenta` | La red del cobrador y la del que imprime el billete | Tempo nace de un procesador de pagos; Arc, del emisor de USDC. Dos redes de dólares digitales con dueños muy distintos. | Comparación Tempo (mar 2026) y Arc (sep 2026), ambas con comisiones en dólares (verificado) |
| `red-arc-comision-en-dolares` | Pagar la comisión con el mismo dólar | En Arc mandás USDC y pagás la comisión en USDC, alrededor de un centavo. Por qué eso importa para empresas y personas. | Comisiones en USDC, ~1 centavo por operación (verificado) |
## 28. Plasma — 1 largo + 6 Shorts

**Ángulo:** «Una red hecha para mandar el dólar de Tether sin pagar comisión: un lanzamiento con miles de millones en depósitos, una caída fuerte de actividad y un giro hacia ser un banco digital».

### Largo — `plasma`
**Ficha:** color `#1FBF8F` · ticker `XPL` · miniatura «Plasma / **una red hecha para** / **dólares digitales**» · sello «Historia
y cómo funciona» · próximo: «Aptos: la otra hija de Diem».

1. **Introducción** — gancho: mandar dólares sin comisión [ideas].
2. **Un nombre repetido** — no confundir con la idea de 2017 [comparacion].
3. **De dónde sale** — cercanía con Tether, depósitos récord, lanzamiento de 2025 [linea, alerta].
4. **Envíos sin comisión** — quién paga, límites [flujo, alerta, glosario].
5. **Cómo funciona** — capa 1 compatible con Ethereum, consenso rápido, puente con Bitcoin [capas, comparacion].
6. **El token XPL** — 10.000 M, liberaciones, recompensas [dato, alerta].
7. **Del lanzamiento a la realidad** — actividad que cae cuando terminan los premios [ideas, alerta].
8. **El giro hacia el banco digital** — app, tarjetas, cuentas para empresas, recompras [flujo, alerta].
9. **Monedas importantes** [monedas].
10. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
11. **Lo que aprendiste** [cierre].

**Pronunciación:** Plasma (ya estaba), XPL («equis pe ele»), Tether («Téder», ya estaba), Bitfinex («Bítfinex»), Paolo Ardoino («Páolo
Ardoíno»), USDT0 («u ese de te cero»).

### Shorts de Plasma
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-xpl-quien-paga` | Mandar dólares gratis: quién paga | En Plasma, mandar USDT no cuesta comisión. Pero alguien la paga. Cómo funciona el subsidio y qué límites tiene. | Envíos simples de USDT sin comisión, subsidiados por la red (verificado como mecanismo) |
| `red-xpl-dos-plasmas` | Dos cosas llamadas Plasma | En cripto, Plasma es una idea de 2017 para escalar Ethereum y también una red de 2025 para dólares digitales. No son lo mismo. | Plasma 2017 (Buterin y Poon) y Plasma 2025 (red para monedas estables): conocimiento general |
| `red-xpl-premios-y-uso` | Cuando terminan los premios | Plasma arrancó con miles de millones depositados por premios. Después, la actividad bajó fuerte. Un patrón que se repite. | Campaña de depósitos de 2025, ~2.000 M USD al lanzar, baja de actividad en 2026 (conocimiento general, sin cifras de precio) |
| `red-xpl-banco-digital` | Una red que quiere ser banco | Plasma giró hacia una app con cuenta en dólares digitales, tarjeta y cuentas para empresas. Qué ofrece y qué no. | Cuentas para empresas (1/12/2026), membresías para recomprar XPL (10/12/2026) — fuentes de agregador, cotejar |
| `red-xpl-token-gratis` | Si lo principal es gratis, ¿para qué el token? | En Plasma, mandar USDT es gratis. Entonces, ¿quién necesita XPL? El desafío de un token en una red subsidiada. | 10.000 M XPL, liberación de 1.000 M en julio de 2026, liberaciones mensuales desde octubre de 2026 (fuentes de agregador) |
| `red-xpl-contra-tron` | La pelea por el dólar de Tether | Hoy la mayor parte del USDT circula por Tron. Plasma quiere quedarse con ese uso ofreciendo envíos gratis. Qué tan fácil es. | Tron como red principal de USDT; Plasma con envíos simples gratis (conocimiento general y verificado) |
## 29. Aptos — 1 largo + 6 Shorts

**Ángulo:** «La otra red que nació de las cenizas de la moneda de Facebook: mismo lenguaje que Sui, otra forma de organizar los datos, y una apuesta fuerte por fondos tokenizados de gestoras tradicionales».

### Largo — `aptos`
**Ficha:** color `#3DDBD9` · ticker `APT` · miniatura «Aptos / **la otra hija** / **de Diem**» · sello «Historia y cómo
funciona» · próximo: «Monad: Ethereum en paralelo».

1. **Introducción** — gancho: dos redes hermanas [ideas].
2. **De Libra a Aptos** — Facebook, Diem, el cierre y las dos salidas [linea, comparacion].
3. **Move y las cuentas** — recursos que no se copian, cuentas con inicio de sesión [analogia, glosario].
4. **Ejecutar en paralelo sin avisar** — ejecución optimista, reintentos [flujo, comparacion].
5. **Bloques cada vez más rápidos** — Raptr, 60 milisegundos [dato, glosario].
6. **Tropiezos** — un lanzamiento criticado y frenadas [linea, alerta].
7. **El token APT** — liberaciones, cambio de 2026 con tope y comisiones más altas [dato, alerta].
8. **Fondos de gestoras tradicionales** — fondos tokenizados en la red [ideas, alerta].
9. **Monedas importantes** [monedas].
10. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
11. **Lo que aprendiste** [cierre].

**Pronunciación:** Aptos (ya estaba), APT («a pe te»), Move («Muv», ya estaba), Diem («Díem», ya estaba), Avery Ching («Éivri Ching»),
Mo Shaikh («Mo Shéij»), Block-STM («Bloc ese te eme»), Raptr («Ráptor»).

### Shorts de Aptos
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-apt-moneda-de-facebook` | La moneda de Facebook que nunca salió | En 2019 Facebook anunció Libra. Nunca se lanzó, pero de sus restos nacieron dos redes: Sui y Aptos. | Libra (jun 2019), Diem (dic 2020), cierre (ene 2022), Aptos (oct 2022): conocimiento general, confirmar al producir |
| `red-apt-hacer-y-corregir` | Hacer todo a la vez y corregir después | Aptos ejecuta todas las operaciones de un bloque al mismo tiempo y rehace solo las que chocan. Cómo funciona. | Ejecución optimista Block-STM (conocimiento general) |
| `red-apt-billete-o-foto` | Una moneda que no se puede copiar | En Move, el lenguaje de Aptos, una moneda se comporta como un billete: no se puede copiar ni perder por accidente. | Recursos de Move (conocimiento general) |
| `red-apt-sesenta-ms` | Un bloque cada 60 milisegundos | Aptos bajó su tiempo de bloque de 100 a 60 milisegundos en 2025. Qué es el tiempo de bloque y qué es la finalidad. | Baby Raptr (jun 2025, ~20 % menos de latencia) y 60 ms por bloque desde dic 2025 (verificado) |
| `red-apt-tope-2026` | Una red que cambió las reglas de su moneda | En 2026, Aptos anunció un tope para APT y comisiones más altas para quemar monedas. Qué cambia y qué no garantiza. | Anuncio de febrero de 2026: tope de suministro y comisiones más altas (verificado) |
| `red-apt-entrar-con-google` | Una billetera que se abre con tu cuenta de Google | Aptos permite crear una cuenta entrando con Google o Apple, sin frase semilla. Qué gana en comodidad y qué riesgo suma. | Cuentas sin frase semilla con inicio de sesión de terceros (conocimiento general, confirmar al producir) |
## 30. Monad — 1 largo + 6 Shorts

**Ángulo:** «Las aplicaciones de Ethereum, pero ejecutadas en paralelo: una capa 1 que promete diez mil operaciones por segundo sin pedirle a nadie que reescriba su código».

### Largo — `monad`
**Ficha:** color `#836EF9` · ticker `MON` · miniatura «Monad / **Ethereum** / **en paralelo**» · sello «Historia y cómo funciona»
· próximo: «Sei: de red de trading a red compatible con Ethereum».

1. **Introducción** — gancho: el cuello de botella de Ethereum [ideas].
2. **De dónde sale** — ex operadores de alta frecuencia, rondas, venta pública y red principal en noviembre de 2025 [linea].
3. **Por qué Ethereum va de a una** — ejecución en serie [analogia, glosario].
4. **Cuatro trucos** — ejecución en paralelo optimista, ejecución diferida, consenso propio, base de datos propia [capas, flujo].
5. **Capa 1 compatible, no capa 2** — diferencias con las capas 2 [comparacion, alerta].
6. **El token MON y el reparto** — 100.000 M, reparto a la comunidad, filtro de cuentas falsas [dato, alerta].
7. **Nodos más exigentes** — hardware, cuántos validadores [comparacion, glosario].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Monad («Mónad»), MON («Mon»), Keone Hon («Kéoni Jon»), MonadBFT («Mónad be efe te»), MonadDb («Mónad de be»).

### Shorts de Monad
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-mon-una-sola-caja` | Ethereum tiene una sola caja | Ethereum procesa las operaciones de a una, como un súper con una sola caja. Monad quiere abrir muchas. El problema: que dos no cobren lo mismo. | Ejecución en serie de Ethereum y en paralelo de Monad (conocimiento general) |
| `red-mon-linea-de-montaje` | Primero el orden, después la cuenta | En Monad, los validadores acuerdan el orden de las operaciones y las ejecutan después. Así ganan tiempo. Qué es la ejecución diferida. | Ejecución diferida y bloques de ~0,4 s (conocimiento general, confirmar al producir) |
| `red-mon-no-es-capa-2` | Compatible con Ethereum, pero no es Ethereum | Monad usa las mismas aplicaciones y direcciones que Ethereum, pero tiene su propia seguridad. Por qué no es una capa 2. | Monad como capa 1 compatible con la EVM (conocimiento general) |
| `red-mon-filtro-de-cuentas` | El reparto que dejó afuera a miles | Monad repartió parte de su token a más de 200.000 personas, con un filtro duro de cuentas falsas. Qué es y por qué molestó. | Reparto a más de 230.000 habilitados con filtro de cuentas falsas (verificado) |
| `red-mon-misma-app` | La misma aplicación, en otra red | Una app de Ethereum puede funcionar en Monad sin cambiar una línea. Qué significa para usuarios y qué hay que revisar. | Compatibilidad con aplicaciones de Ethereum (conocimiento general) |
| `red-mon-hardware` | Más velocidad, menos validadores | Monad exige computadoras más potentes que Ethereum para validar. Por qué la velocidad suele reducir la cantidad de participantes. | Requisitos de hardware y pocos cientos de validadores (conocimiento general, confirmar al producir) |
## 31. Sei — 1 largo + 6 Shorts

**Ángulo:** «Una red que nació para operar en bolsa dentro del mundo Cosmos y terminó apagando esa mitad para quedarse solo con la compatibilidad con Ethereum: una historia de cambio de rumbo».

### Largo — `sei`
**Ficha:** color `#9E1F19` · ticker `SEI` · miniatura «Sei / **de red de trading** / **a red compatible con Ethereum**» · sello
«Historia y cómo funciona» · próximo: «Near: una red pensada para ser fácil».

1. **Introducción** — gancho: una red que cambió de identidad [ideas].
2. **Una red para operar** — 2022–2023, Cosmos, libro de órdenes incorporado [linea, glosario].
3. **Dos mundos en una red** — Cosmos y Ethereum a la vez, direcciones dobles [comparacion, alerta].
4. **El giro: solo Ethereum** — votación de 2025, plan para 2026 [flujo, alerta].
5. **Cómo funciona** — consenso, ejecución en paralelo, bloques rápidos [capas, glosario].
6. **Giga** — el plan de 2026: más velocidad y un nuevo consenso [dato, alerta].
7. **El token SEI** [dato, alerta].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Sei («Séi»), SEI («Séi»), CosmWasm («Cósm Uásm»), Giga («Guíga»), Autobahn («Áutoban»), Jeff Feng («Yef Feng»).

### Shorts de Sei
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-sei-apago-la-mitad` | La red que votó apagar su mitad | Sei tenía dos mundos, Cosmos y Ethereum. En 2025 su comunidad votó quedarse solo con Ethereum. Por qué y qué cambia. | SIP-3 aprobada en mayo de 2025, meta de transición a mediados de 2026 (verificado) |
| `red-sei-especializada` | ¿Una red para todo o para una sola cosa? | Sei nació para operar en bolsa y terminó siendo una red general. Qué gana y qué pierde una red especializada. | Sei nació con un libro de órdenes incorporado (2023) y se volvió general (conocimiento general) |
| `red-sei-dos-direcciones` | Una cuenta con dos direcciones | En Sei, una misma cuenta podía tener una dirección de Cosmos y otra de Ethereum. Por qué eso confundía y cómo se resolvió. | Direcciones vinculadas sei… y 0x… durante Sei V2 (conocimiento general) |
| `red-sei-giga` | 200.000 operaciones por segundo: meta o realidad | Sei presentó Giga, un plan para llegar a 200.000 operaciones por segundo. Cómo leer este tipo de promesas. | Plan Giga: 200.000 TPS y 400 ms de finalidad, presentado el 29/5/2026 (verificado) |
| `red-sei-delegar` | Prestarle tus monedas a un validador | En Sei podés delegar SEI a un validador y recibir recompensas sin entregarle la propiedad. Cómo funciona y qué riesgos tiene. | Participación delegada en redes de la familia Cosmos (mecanismo general) |
| `red-sei-todos-a-ethereum` | Por qué todas las redes se acercan a Ethereum | Sei, Monad y muchas más eligieron ser compatibles con Ethereum. Qué ganan y qué dice eso de la industria. | Tendencia de compatibilidad con la máquina de Ethereum (conocimiento general) |
## 32. Near — 1 largo + 6 Shorts

**Ángulo:** «Una red que desde el principio quiso ser fácil: nombres de cuenta legibles, una cadena partida en pedazos y, más tarde, una apuesta por la inteligencia artificial y por operar en otras redes desde una sola cuenta».

### Largo — `near`
**Ficha:** color `#00EC97` · ticker `NEAR` · miniatura «Near / **una red pensada** / **para ser fácil**» · sello «Historia y cómo
funciona» · próximo: «Sonic: Fantom con otro nombre».

1. **Introducción** — gancho: una dirección que se puede leer [ideas].
2. **De la inteligencia artificial a la blockchain** — Illia Polosukhin, el artículo de 2017, la red de 2020 [linea, comparacion].
3. **Cuentas con nombre** — nombres legibles, varias llaves, permisos [analogia, glosario].
4. **Partir la red en pedazos** — fragmentación, Nightshade, fragmentos dinámicos [analogia, flujo].
5. **Operar en otras redes desde Near** — firmas en cadena e intenciones [flujo, alerta].
6. **La apuesta por la IA** — agentes, cómputo confidencial [ideas, alerta].
7. **El token NEAR** — comisiones que se queman, inflación [dato, alerta].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Near/NEAR («Nír»), Illia Polosukhin («Ília Polosújin»), Alexander Skidanov («Alexánder Skídanov»), Nightshade
(«Náitsheid»), Aurora («Auróra»).

### Shorts de Near
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-near-cuenta-con-nombre` | Una dirección que se puede leer | En Near tu cuenta puede llamarse como un usuario, en vez de una tira de 40 caracteres. Qué gana y qué riesgo tiene. | Cuentas con nombre en Near (mecanismo de la red) |
| `red-near-ventanillas` | Una red partida en pedazos | Near se divide en fragmentos que trabajan en paralelo, como abrir más ventanillas. Qué es la fragmentación. | Fragmentación Nightshade y dinámica (conocimiento general; actualización de 2026 verificada en una fuente) |
| `red-near-firmar-en-bitcoin` | Manejar bitcoin desde otra red | Con las firmas en cadena, una cuenta de Near puede firmar operaciones en Bitcoin o Ethereum. Cómo funciona y en quién confiás. | Firmas en cadena desde 2024 (conocimiento general, confirmar al producir) |
| `red-near-intenciones` | Decí qué querés y que otros busquen cómo | Con las intenciones, en Near decís el resultado que buscás y otros compiten por conseguirlo. Cómo funciona. | Intenciones como foco de 2026 (verificado); cifras de volumen de una sola fuente (no van) |
| `red-near-pionero-ia` | Un pionero de la IA que armó una blockchain | Uno de los autores del artículo que dio origen a la IA moderna cofundó Near. Por qué terminó en una blockchain. | Illia Polosukhin, coautor del artículo de 2017; Near fundada en 2018 (conocimiento general, confirmar al producir) |
| `red-near-llaves-con-permiso` | Una llave que solo sirve para una app | En Near podés darle a una aplicación una llave limitada: puede operar, pero no vaciarte la cuenta. Cómo funciona. | Llaves de acceso total y de acceso limitado (mecanismo de la red) |
## 33. Sonic — 1 largo + 6 Shorts

**Ángulo:** «Una red que cambió de nombre para dejar atrás un mal momento: de Fantom a Sonic, con comisiones que se reparten con los programadores y un giro hacia los mercados de Estados Unidos».

### Largo — `sonic`
**Ficha:** color `#FE9A4C` · ticker `S` · miniatura «Sonic / **Fantom** / **con otro nombre**» · sello «Historia y cómo funciona» ·
próximo: «Berachain: liquidez como garantía».

1. **Introducción** — gancho: cambiar de nombre [ideas].
2. **La historia de Fantom** — 2018, el auge de 2021, el golpe de Multichain en 2023 [linea, alerta].
3. **Por qué cambiar de nombre** — reputación, nueva tecnología, cambio de monedas [comparacion, flujo].
4. **Cómo funciona** — consenso por grafos, finalidad en menos de un segundo [analogia, capas].
5. **Comisiones para los programadores** — el sistema que reparte comisiones [flujo, alerta].
6. **El puente con salida de emergencia** [flujo, glosario].
7. **El giro hacia Estados Unidos** — votación de 2025, emisión de tokens [dato, alerta].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Sonic («Sónic»), S (el token: se lee «ese»; no se agregó al mapa porque la letra sola aparece en «S&P» del largo de Hyperliquid — escuchar con --pronunciacion y, si falla, reescribir como «la moneda de Sonic»), Fantom («Fántom»), FTM («efe te eme»), Andre Cronje («Ándre Cróñe»),
Multichain («Multichéin»), FeeM («fi eme»).

### Shorts de Sonic
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-sonic-cambio-de-nombre` | Una red que cambió de nombre | Fantom pasó a llamarse Sonic, con tecnología nueva y una moneda que se cambió uno a uno. Qué cambia con un nombre nuevo y qué no. | Sonic desde diciembre de 2024, cambio FTM a S uno a uno (conocimiento general, confirmar al producir) |
| `red-sonic-puente-que-cayo` | El día que un puente dejó sin valor a una red | En 2023 colapsó el puente más usado de Fantom y muchas monedas perdieron su respaldo. Qué es una ficha puenteada. | Colapso de Multichain en julio de 2023 (conocimiento general, confirmar al producir) |
| `red-sonic-comisiones-programadores` | Una red que le paga a los programadores | En Sonic, hasta el 90 % de la comisión puede ir al programador de la aplicación que usás. Cómo funciona y qué riesgo crea. | Reparto de comisiones de hasta 90 % para programadores (versión de noviembre de 2025, verificado) |
| `red-sonic-salida-de-emergencia` | Un puente con salida de emergencia | El puente oficial de Sonic permite recuperar fondos en Ethereum si deja de funcionar. Por qué eso importa después de 2023. | Puente Sonic Gateway con mecanismo de recuperación (conocimiento general, confirmar al producir) |
| `red-sonic-emitir-para-crecer` | Emitir monedas para crecer | En 2025, Sonic votó emitir unos 150 millones de dólares en tokens nuevos para expandirse en Estados Unidos. Quién paga eso. | Plan aprobado en agosto de 2025: ~150 M USD en S nuevos, empresa en EE. UU. y objetivo de fondo cotizado (verificado) |
| `red-sonic-sin-lider` | Una red sin líder en cada bloque | En Sonic no hay un validador que proponga cada bloque: el orden surge de una red de mensajes. Cómo funciona el consenso por grafos. | Consenso por grafos heredado de Fantom (conocimiento general) |
## 34. Berachain — 1 largo + 6 Shorts

**Ángulo:** «Una red que nació de una colección de dibujos de osos e inventó un sistema para premiar a quien aporta liquidez… y en 2026 lo cambió de raíz. Una lección sobre diseños ingeniosos y reglas que cambian».

### Largo — `berachain`
**Ficha:** color `#C8742B` · ticker `BERA` · miniatura «Berachain / **liquidez** / **como garantía**» · sello «Historia y
cómo funciona» · próximo: «Cosmos: el internet de las blockchains».

1. **Introducción** — gancho: de dibujos de osos a una red [ideas].
2. **De una colección de osos a una red** — 2021, red principal en febrero de 2025 [linea, alerta].
3. **Qué es la liquidez** — pozos de monedas, por qué una red la necesita [analogia, glosario].
4. **Prueba de liquidez: dos monedas** — BERA y BGT, validadores que reparten premios [flujo, capas].
5. **El mercado de votos** — sobornos legales, incentivos [flujo, alerta].
6. **Noviembre de 2025: frenar la red** — un intercambio afectado por un robo, la red se detiene [alerta, comparacion].
7. **2026: el cambio de reglas** — recorte de inflación, fin de BGT y premios en BERA [linea, alerta].
8. **Monedas importantes** [monedas].
9. **Ventajas, desventajas y cuándo elegirla** [comparacion ×2].
10. **Lo que aprendiste** [cierre].

**Pronunciación:** Berachain («Bérachéin»), BERA («Béra»), BGT («be ge te»), WBERA («dóble u Béra»), HONEY («Jáni»), BeaconKit
(«Bícon Kit»).

### Shorts de Berachain
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-bera-que-es-liquidez` | Qué es la liquidez, con una feria | La liquidez es el dinero disponible para comprar y vender. Sin ella, cualquier compra mueve mucho el precio. Explicado con una feria. | Concepto general de liquidez |
| `red-bera-moneda-que-no-se-vende` | Una moneda que no se podía vender | Berachain premiaba con BGT, una moneda intransferible que solo servía para votar. Por qué se diseñó así y por qué se retiró. | BGT intransferible (diseño original, conocimiento general) y fin de su emisión en julio de 2026 (verificado) |
| `red-bera-mercado-de-votos` | Pagar para que te premien | En Berachain, las aplicaciones pagaban a los validadores para que dirigieran premios a sus pozos. Qué es un mercado de votos. | Incentivos a validadores en la prueba de liquidez (diseño original, conocimiento general) |
| `red-bera-frenaron-para-recuperar` | Frenar una red para recuperar lo robado | En noviembre de 2025, los validadores de Berachain frenaron la red para recuperar fondos expuestos por un robo. Qué implica. | Bifurcación de emergencia de noviembre de 2025 tras el robo en Balancer (conocimiento general, confirmar al producir) |
| `red-bera-reglas-que-cambian` | Cuando una red cambia sus reglas de raíz | En julio de 2026, Berachain terminó su sistema de dos monedas. Los usuarios tuvieron que pasar sus fondos a mano. Qué aprender. | Bifurcación del 7–8/7/2026: fin de BGT, premios en WBERA, paso manual a sWBERA (verificado) |
| `red-bera-osos` | Una red que nació de dibujos de osos | Berachain empezó como una broma de una colección de dibujos de osos y terminó siendo una red con 100 millones de inversión. | Origen en la colección Bong Bears (2021), ronda de 100 M USD (2024), red en febrero de 2025 (conocimiento general, confirmar) |
## 35. Cosmos — 1 largo + 6 Shorts

**Grupo:** Conexión e infraestructura. **Ángulo:** «En vez de una red gigante para todo, muchas redes independientes que hablan un idioma común. Una caja de herramientas que dio redes famosas, un derrumbe y una moneda que todavía busca su papel».

### Largo — `cosmos`
**Ficha:** color `#6C7BFF` · ticker `ATOM` · miniatura «Cosmos / **el internet** / **de las blockchains**» · sello «undefined» · próximo: «Celestia: una red que solo guarda datos».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Muchas redes que se hablan [ideas].
2. **Del consenso a un internet de redes** — Una idea de 2014 [linea, cita, glosario].
3. **Una cadena para cada aplicación** — Barrio propio en vez de departamento [analogia, comparacion, glosario].
4. **IBC: cómo se hablan dos redes** — Mandar monedas sin un intermediario [flujo, analogia, alerta].
5. **Por dentro (técnico)** — Consenso, módulos y finalidad [capas, dato, comparacion, glosario].
6. **Redes que nacieron con Cosmos** — Aciertos y un derrumbe [tabla, alerta, ideas].
7. **El Hub y ATOM** — ¿Para qué sirve la moneda? [cita, linea, alerta].
8. **Monedas importantes** — Qué circula por estas redes [monedas, ideas].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Cosmos («Cósmos»), ATOM («Átom»), IBC («i be ce»), Tendermint («Téndermint»), CometBFT («Comet be efe te»), Jae Kwon («Yei Cuon»), Ethan Buchman («Ízan Búcman»), Osmosis («Osmósis»), OSMO («Ósmo»), Interchain Foundation («Ínterchein Faundéishon»), relayer («rilléier»), Terra («Térra»), Cosmos SDK («Cósmos es de ka»), Noble («Nóubel»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Cosmos
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-atom-internet-de-blockchains` | El internet de las blockchains | Cosmos no es una red: son muchas redes independientes que hablan un idioma común. Qué quiere decir eso y por qué importa. | Concepto del proyecto (lema «Internet of Blockchains») |
| `red-atom-una-cadena-por-app` | Una blockchain para una sola aplicación | En Cosmos, un intercambio o un juego puede tener su propia cadena. Qué gana con eso y qué tiene que resolver solo. | dYdX v4 como cadena propia de Cosmos en 2023 (conocimiento general, confirmar) |
| `red-atom-ibc` | Cómo se pasan monedas dos blockchains | IBC permite mandar monedas entre cadenas sin confiar en un custodio: cada red verifica a la otra. Cómo funciona y qué no resuelve. | IBC con clientes livianos y relayers (documentación general) |
| `red-atom-final-en-segundos` | Final en segundos, o frenada | El consenso de Cosmos deja cada bloque final en segundos. A cambio, si faltan validadores, la red se detiene. Por qué es una elección. | Finalidad con 2/3 del poder de voto; se detiene si falta más de 1/3 (diseño de Tendermint/CometBFT) |
| `red-atom-terra` | La red que cayó por su dólar | Terra estaba hecha con la tecnología de Cosmos y se derrumbó en 2022. La red funcionaba: lo que falló fue su dólar digital. | Terra hecha con el Cosmos SDK; derrumbe de mayo de 2022 (conocimiento general) |
| `red-atom-para-que-sirve-atom` | ¿Para qué sirve ATOM? | Las herramientas de Cosmos son gratis y las cadenas no le pagan al Hub. Entonces, ¿qué hace ATOM? Una pregunta que la red discute desde hace años. | Prop. 1063 aprobada en dic. 2026: emisión −22 % para volver al tope de 10 % (verificado con fuentes secundarias, confirmar en el foro) |

## 36. Celestia — 1 largo + 6 Shorts

**Grupo:** Conexión e infraestructura. **Ángulo:** «Una blockchain que no ejecuta nada: solo ordena y publica datos para que otras redes los usen. La idea de las redes modulares, explicada con una cocina por puestos».

### Largo — `celestia`
**Ficha:** color `#7B2BF9` · ticker `TIA` · miniatura «Celestia / **una red que** / **solo guarda datos**» · sello «undefined» · próximo: «Chainlink: el puente entre las blockchains y el mundo».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Una blockchain con una sola tarea [ideas].
2. **De LazyLedger a Celestia** — Una idea académica [linea, cita, glosario].
3. **Las cuatro tareas de una blockchain** — Monolítica o modular [capas, comparacion, analogia].
4. **Qué es la disponibilidad de datos** — El problema que resuelve [flujo, analogia, alerta].
5. **Por dentro (técnico)** — Verificar sin descargar todo [flujo, dato, glosario, capas].
6. **Quién la usa y con quién compite** — Rollups y blobs de Ethereum [ideas, comparacion, alerta].
7. **TIA y su reparto** — Una moneda repartida a muchos [ideas, linea, alerta].
8. **Monedas importantes** — Qué circula por esta red [monedas, ideas].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Celestia («Seléstia»), TIA («te i a»), LazyLedger («Léisi Léyer»), Mustafa Al-Bassam («Mustafá Al Basám»), blob («blob»), blobs («blobs»), airdrop («érdrop»), rollups («róulaps»), rollup («róulap»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Celestia
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-tia-solo-guarda-datos` | Una blockchain que no ejecuta nada | Celestia no tiene contratos ni aplicaciones: solo ordena y guarda datos para otras redes. Por qué alguien querría eso. | Diseño de Celestia: ordenar y publicar datos, sin ejecución (documentación general) |
| `red-tia-disponibilidad` | Qué es la disponibilidad de datos | Un rollup puede decir que todo está bien, pero si no publica sus datos, nadie puede comprobarlo. Por qué importa que estén a la vista. | Concepto de disponibilidad de datos en rollups (general) |
| `red-tia-pedacitos-al-azar` | Verificar un bloque sin descargarlo | En Celestia, un celular puede comprobar que un bloque está completo pidiendo solo pedacitos al azar. Cómo funciona el muestreo. | Muestreo con codificación de borrado 2D; reconstrucción con la mitad (diseño de Celestia) |
| `red-tia-monolitica-o-modular` | Blockchain monolítica o modular | Una blockchain hace cuatro tareas: ejecutar, ordenar, guardar datos y resolver. Algunas las hacen todas juntas; otras las reparten. | Las cuatro tareas: ejecución, orden, datos y resolución (conceptual) |
| `red-tia-blobs` | Blobs: paquetes de datos baratos | Los rollups publican sus datos en paquetes llamados blobs. Ethereum los tiene desde 2024 y Celestia los ofrece más grandes. Qué cambia. | Blobs de Ethereum desde marzo de 2024 (Dencun); blobs de Celestia pagados en TIA (conocimiento general) |
| `red-tia-reparto-y-desbloqueos` | Reparto gratis y desbloqueos | Celestia abrió en 2023 regalando TIA a cientos de miles de direcciones. Un año después empezaron los desbloqueos de inversores. Qué mirar. | Red y reparto el 31/10/2023; primer desbloqueo grande el 30–31/10/2024 (conocimiento general, confirmar) |

## 37. Chainlink — 1 largo + 6 Shorts

**Grupo:** Conexión e infraestructura. **Ángulo:** «Una blockchain es un árbitro perfecto encerrado en una sala sin ventana: alguien le tiene que contar qué pasa afuera. Chainlink es la red que le cuenta, y de ella dependen muchas aplicaciones».

### Largo — `chainlink`
**Ficha:** color `#375BD2` · ticker `LINK` · miniatura «Chainlink / **el puente** / **con el mundo**» · sello «Historia y cómo funciona» · próximo: «Litecoin: la plata digital».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Una blockchain no ve el mundo [ideas].
2. **El problema del oráculo** — Por qué no puede mirar internet [analogia, flujo, glosario].
3. **De dónde sale Chainlink** — De 2014 a la red de hoy [linea, ideas].
4. **Cómo funciona una red de oráculos** — Muchos nodos, un solo precio [flujo, analogia, alerta].
5. **Por dentro (técnico)** — Redes de nodos y actualizaciones [capas, dato, alerta].
6. **Más que precios** — Azar, reservas y mensajes entre redes [tabla, glosario, alerta].
7. **LINK y la Reserva** — Para qué sirve la moneda [ideas, dato, alerta].
8. **Monedas importantes** — Qué circula alrededor de Chainlink [monedas, ideas].
9. **Ventajas, desventajas y cuándo importa** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Chainlink («Chéinlink»), LINK («Link»), CCIP («ce ce i pe»), Sergey Nazarov («Serguéi Názarov»), Steve Ellis («Stiv Élis»), SmartContract («Smart Cóntract»), Cornell («Cornél»), feed («fid»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Chainlink
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-link-blockchain-ciega` | Las blockchains no saben qué pasa afuera | Una blockchain no puede consultar el precio del dólar ni el resultado de un partido. Por qué, y quién le lleva esos datos. | Problema del oráculo (conceptual) |
| `red-link-mediana` | Cómo se arma un precio confiable | Chainlink no le pregunta el precio a uno solo: consulta muchas fuentes con muchos nodos y usa el valor del medio. Por qué eso protege. | Agregación por mediana de varios nodos (documentación general de los feeds) |
| `red-link-precio-manipulado` | Cuando un oráculo miente | Hubo robos grandes en aplicaciones cripto sin un solo error en el código: el atacante movió el precio que leía el contrato. Cómo funciona. | Robos por oráculos de una sola fuente en 2020 y 2022 (conocimiento general, sin nombres ni cifras) |
| `red-link-azar` | Sacar un número al azar en una blockchain | En una blockchain todo es predecible, así que un sorteo justo es difícil. Cómo se genera un número al azar con prueba de que nadie lo eligió. | Azar verificable (VRF) con prueba criptográfica (documentación general) |
| `red-link-prueba-de-reservas` | Comprobar que el respaldo existe | Un dólar digital dice tener un dólar guardado por cada moneda. La prueba de reservas lo publica y lo vigila en la blockchain. Qué muestra y qué no. | Prueba de reservas y freno de emisión en algunos tokens (documentación general) |
| `red-link-no-es-blockchain` | Chainlink no es una blockchain | LINK es una moneda dentro de Ethereum y Chainlink es una red de nodos que trabaja para muchas blockchains. Qué es y para qué sirve LINK. | LINK en Ethereum, 1.000 M en total; Reserva creada en agosto de 2025, ~7,21 M LINK el 10/12/2026 (verificado con fuentes secundarias) |

## 38. Litecoin — 1 largo + 6 Shorts

**Grupo:** Las clásicas. **Ángulo:** «Una de las primeras copias de Bitcoin, de 2011, que sigue funcionando: la «plata» al lado del oro, laboratorio de mejoras y con privacidad opcional».

### Largo — `litecoin`
**Ficha:** color `#4A7BD0` · ticker `LTC` · miniatura «Litecoin / **la plata** / **digital**» · sello «Historia y cómo funciona» · próximo: «Dogecoin: la moneda que empezó como un chiste».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Una copia de Bitcoin que sobrevivió [ideas].
2. **De dónde sale Litecoin** — Charlie Lee y la plata digital [linea, analogia, fork].
3. **Qué cambió de Bitcoin** — Tres cambios [tabla, comparacion, glosario].
4. **Minado y halving** — Scrypt y 84 millones [flujo ×2, barras].
5. **Campo de pruebas** — SegWit y Lightning primero [linea, ideas, glosario].
6. **MWEB: privacidad opcional (técnico)** — Por dentro [flujo, glosario, alerta].
7. **Para qué se usa hoy** — Pagos y casas de cambio [ideas, comparacion, alerta].
8. **Monedas importantes** — Qué circula en esta red [monedas, alerta].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Litecoin («Láitcoin»), litecoin («láitcoin»), litecoins («láitcoins»), LTC («ele te ce»), Charlie Lee («Charli Li»), Scrypt («Escript»), MWEB («eme dóbleve e be»), MimbleWimble («Mímbel Uímbel»), SegWit («Ség uit»), Lightning («Láitnin»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Litecoin
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-ltc-plata-digital` | Litecoin: la plata digital | En 2011, Charlie Lee copió Bitcoin, le cambió tres cosas y la presentó como la plata, si Bitcoin era el oro. Qué cambió y qué significa. | Lanzamiento en octubre de 2011 por Charlie Lee (ex Google), sin venta previa; bloques de 2,5 min; 84 M (conocimiento general) |
| `red-ltc-cuatro-veces-mas-rapido` | Bloques cuatro veces más seguidos | Litecoin hace un bloque cada dos minutos y medio, cuatro veces más seguido que Bitcoin. Qué gana y qué pierde con eso. | Bloques de 2,5 min contra 10 min de Bitcoin (parámetros de la red) |
| `red-ltc-mineria-de-dos` | Minar dos monedas con el mismo trabajo | La mayoría de los mineros de Litecoin mina también Dogecoin al mismo tiempo, sin trabajo extra. Cómo funciona el minado conjunto. | Minado conjunto con Dogecoin desde 2014 (AuxPoW, conocimiento general) |
| `red-ltc-campo-de-pruebas` | La red que probó primero | SegWit se activó en Litecoin meses antes que en Bitcoin, y los primeros pagos con Lightning se probaron ahí. Por qué una red chica sirve de laboratorio. | SegWit en Litecoin en mayo de 2017; en Bitcoin en agosto de 2017; pagos Lightning de prueba en 2017 (conocimiento general) |
| `red-ltc-mweb` | Privacidad opcional en Litecoin | Desde 2022, Litecoin permite ocultar montos y direcciones si querés. Se llama MWEB. Cómo funciona y por qué algunas casas de cambio la sacaron. | MWEB activado en mayo de 2022; Upbit y Bithumb sacaron LTC en junio de 2022 (conocimiento general, confirmar) |
| `red-ltc-84-millones` | 84 millones y un halving cada cuatro años | Litecoin tiene un tope de 84 millones de monedas y corta su emisión a la mitad cada cuatro años. El próximo halving es en 2027. | Halving cada 840.000 bloques; 6,25 desde agosto de 2023; próximo ~mediados de 2027 a 3,125 (verificado) |

## 39. Dogecoin — 1 largo + 6 Shorts

**Grupo:** Las clásicas. **Ángulo:** «Un chiste de 2013 con la cara de un perro que terminó siendo una de las monedas más conocidas: pariente de Litecoin, sin tope de monedas y madre de todas las memecoins».

### Largo — `dogecoin`
**Ficha:** color `#C2A633` · ticker `DOGE` · miniatura «Dogecoin / **empezó como** / **un chiste**» · sello «Historia y cómo funciona» · próximo: «Bitcoin Cash: la pelea por el tamaño del bloque».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Un chiste que salió en serio [ideas].
2. **Cómo nació** — Un perro, dos programadores [linea, analogia, glosario].
3. **Cómo funciona** — Un pariente de Litecoin [tabla, flujo, alerta].
4. **Sin tope de monedas** — 10.000 por bloque, para siempre [linea, barras, comparacion].
5. **Por dentro (técnico)** — Bloques, comisiones y quién decide [capas, ideas, glosario].
6. **Fama y mensajes** — Cuando un famoso escribe [linea, alerta].
7. **Las memecoins** — El chiste se copió [ideas, alerta, flujo].
8. **Monedas importantes** — Qué circula alrededor [monedas, alerta, ideas].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Dogecoin («Dóchcoin»), dogecoin («dóchcoin»), dogecoins («dóchcoins»), DOGE («Dóch»), Doge («Dóch»), Billy Markus («Bíli Márcus»), Jackson Palmer («Yácson Pálmer»), Elon Musk («Ílon Mosc»), Shiba Inu («Shíba Ínu»), shiba («shíba»), Luckycoin («Lákicoin»), memecoin («mímcoin»), memecoins («mímcoins»), Dogecoin Foundation («Dóchcoin Faundéishon»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Dogecoin
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-doge-un-chiste` | La moneda que empezó como un chiste | En 2013, dos programadores crearon Dogecoin para reírse de la fiebre cripto, con la cara de un perro famoso. Por qué el chiste no se apagó. | Creada el 6/12/2013 por Billy Markus y Jackson Palmer; Palmer se alejó en 2015 (conocimiento general) |
| `red-doge-sin-tope` | Una moneda sin tope | Bitcoin tendrá 21 millones. Dogecoin no tiene límite: crea 10.000 monedas por minuto, para siempre. Qué significa y por qué se eligió así. | 10.000 DOGE por bloque desde 2015, bloque de 1 min, >150.000 M en circulación, inflación ~3,4 % (cálculo propio; confirmar al producir) |
| `red-doge-colectas` | Un trineo olímpico pagado con dogecoins | En 2014, la comunidad de Dogecoin juntó dinero para un equipo olímpico de trineo y para pozos de agua. Lo que mostró, y lo que hay que mirar en una colecta cripto. | Colecta para el equipo jamaiquino de bobsleigh (Sochi 2014) y pozos en Kenia (2014) (conocimiento general) |
| `red-doge-mensajes-famosos` | Cuando un famoso mueve una moneda | En 2021, mensajes de Elon Musk y otros famosos movieron el precio de Dogecoin de un día para otro. Qué enseña una moneda que depende de la fama. | Mensajes de Musk en 2021 y su participación en un programa de TV en mayo de 2021; demanda desestimada (conocimiento general, confirmar) |
| `red-doge-memecoins` | Qué es una memecoin | Dogecoin fue la primera moneda famosa basada en un chiste. Hoy se crean miles de memecoins por día. Qué son y por qué la mayoría termina mal. | Memecoins creadas en minutos en Solana o Base (conceptual, ver largos de Solana y Base) |
| `red-doge-salvada-por-litecoin` | La red que Litecoin salvó | En 2014, Dogecoin tenía tan pocos mineros que era fácil de atacar. La salvó un acuerdo para minarla junto con Litecoin. | Minado conjunto con Litecoin desde 2014 (AuxPoW, bloque 371.337) (conocimiento general) |

## 40. Bitcoin Cash — 1 largo + 6 Shorts

**Grupo:** Las clásicas. **Ángulo:** «Una pregunta que parecía técnica, qué tan grande debe ser un bloque, partió Bitcoin en 2017. Bitcoin Cash es el lado de los bloques grandes, y se volvió a partir dos veces».

### Largo — `bitcoin-cash`
**Ficha:** color `#0AC18E` · ticker `BCH` · miniatura «Bitcoin Cash / **la pelea por** / **el tamaño del bloque**» · sello «Historia y cómo funciona» · próximo: «Ethereum Classic: el Ethereum que no quiso volver atrás».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Una pelea que partió una red [ideas].
2. **La guerra del tamaño del bloque** — Dos visiones de Bitcoin [comparacion, linea, glosario].
3. **Cómo se parte una red** — Bifurcación dura [fork, utxo, alerta, glosario].
4. **Se volvió a partir** — Bitcoin SV y eCash [fork ×2, ideas].
5. **Por dentro (técnico)** — Bloques grandes hoy [tabla, capas, alerta].
6. **Direcciones y confusiones** — Cómo no mandar a la red equivocada [codigo, alerta].
7. **Para qué se usa** — Efectivo digital, versión 2026 [ideas, comparacion, alerta].
8. **Monedas importantes** — Tres parientes [monedas, alerta].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Bitcoin Cash («Bítcoin Cash»), BCH («be ce hache»), Bitcoin SV («Bítcoin ese ve»), BSV («be ese ve»), eCash («i Cash»), XEC («equis e ce»), Craig Wright («Créig Ráit»), CashTokens («Cash Tókens»), bitcoincash («bítcoin cash»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Bitcoin Cash
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-bch-la-pelea` | La pelea que partió Bitcoin | En 2017, la comunidad de Bitcoin se dividió por el tamaño de los bloques. Un lado quería bloques grandes; el otro, chicos. Así nació Bitcoin Cash. | División el 1/8/2017, bloque 478.558, bloques de 8 MB (conocimiento general) |
| `red-bch-monedas-duplicadas` | Tenías un bitcoin y amaneciste con dos monedas | Cuando Bitcoin se partió en 2017, quien tenía bitcoins recibió la misma cantidad de Bitcoin Cash. Cómo funciona y qué trampas trajo. | Mismo saldo en BCH para tenedores de BTC; protección contra repetición (conocimiento general) |
| `red-bch-se-volvio-a-partir` | La red que se partió tres veces | Bitcoin Cash nació de una división en 2017, y después se volvió a partir: Bitcoin SV en 2018 y eCash en 2020. Qué enseña eso. | Bitcoin SV el 15/11/2018; eCash (ABC) el 15/11/2020 por el plan de 8 %; fallo británico de 2024 sobre Craig Wright (conocimiento general) |
| `red-bch-direcciones` | Mandé bitcoins a la red equivocada | Bitcoin y Bitcoin Cash usaban direcciones iguales, y mucha gente mandó a la red equivocada. Por qué pasa y cómo evitarlo. | Formato CashAddr (bitcoincash:q…/p…) de enero de 2018 (conocimiento general) |
| `red-bch-bloques-grandes` | Bloques grandes: lo que se gana y lo que se paga | Bitcoin Cash eligió bloques de 32 megabytes o más. Más espacio, comisiones bajas… y nodos más caros. Qué se gana y qué se paga. | 32 MB desde mayo de 2018; límite adaptable (ABLA) desde mayo de 2024 (conocimiento general, confirmar) |
| `red-bch-cashtokens` | Tokens sin contratos como Ethereum | Desde 2023, Bitcoin Cash permite crear tokens dentro de su propia cadena, con el modelo de Bitcoin. Qué son los CashTokens. | CashTokens activados el 15/5/2023 (conocimiento general) |

## 41. Ethereum Classic — 1 largo + 6 Shorts

**Grupo:** Las clásicas. **Ángulo:** «El hackeo de The DAO obligó a Ethereum a decidir si se puede cambiar la historia. La mayoría lo hizo; Ethereum Classic es la minoría que dijo «el código es ley» y siguió minando».

### Largo — `ethereum-classic`
**Ficha:** color `#3AB83A` · ticker `ETC` · miniatura «Ethereum Classic / **el Ethereum que** / **no quiso volver atrás**» · sello «Historia y cómo funciona» · próximo: «Monero: la moneda que esconde todo».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Dos Ethereum [ideas].
2. **El hackeo de The DAO** — Junio de 2016 [linea, flujo, dato, glosario].
3. **Volver atrás o no** — ¿El código es ley? [comparacion, fork, cita].
4. **Cómo funciona** — El Ethereum de antes, con minería [tabla, barras, glosario].
5. **Por dentro (técnico)** — Minería y ataques [flujo, linea, glosario, alerta].
6. **Después del Merge** — Cuando Ethereum dejó la minería [flujo, comparacion].
7. **Monedas importantes** — Qué circula en esta red [monedas, alerta].
8. **Quién la sostiene** — Una red chica y conservadora [ideas, comparacion].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Ethereum Classic («Etéreum Clásic»), ETC («e te ce»), The DAO («de dao»), DAO («dao»), ECIP («e ce i pe»), Merge («Merch»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Ethereum Classic
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-etc-el-hackeo` | El hackeo que partió Ethereum | En 2016, un error en un contrato llamado The DAO permitió sacar unos 3,6 millones de ether. La respuesta partió Ethereum en dos. | The DAO (abril de 2016, ~14 % de los ETH); ataque del 17/6/2016, ~3,6 M ETH (conocimiento general) |
| `red-etc-codigo-es-ley` | ¿El código es ley? | Después del hackeo de The DAO, Ethereum cambió su historia para devolver la plata. Ethereum Classic se negó: el código es ley. Las dos posturas. | Bifurcación del 20/7/2016 en el bloque 1.920.000 (conocimiento general) |
| `red-etc-dos-ethereum` | Dos Ethereum con la misma historia | Ethereum y Ethereum Classic comparten todo hasta julio de 2016. Desde ahí, dos redes y dos monedas distintas. Qué tienen en común y en qué difieren. | Historia común hasta el bloque 1.920.000; ETH pasó a participación en septiembre de 2022 (conocimiento general) |
| `red-etc-ataque-51` | Cuando reescribieron la cadena | En 2019 y 2020, Ethereum Classic sufrió ataques que reescribieron bloques y permitieron gastar dos veces. Cómo es un ataque del 51 %. | Ataques de enero de 2019 y tres en agosto de 2020, uno con miles de bloques reorganizados (conocimiento general, confirmar) |
| `red-etc-mineros-del-merge` | Adónde fueron los mineros de Ethereum | En 2022, Ethereum dejó la minería. Miles de mineros se quedaron sin trabajo y muchos se mudaron a Ethereum Classic. Qué cambió. | Merge del 15/9/2022 y suba fuerte del hashrate de ETC (conocimiento general) |
| `red-etc-menos-cada-era` | Un premio que baja un 20 % cada dos años | Ethereum Classic baja el premio de sus mineros un 20 % cada 5 millones de bloques. Por eso tiene un tope de unos 210 millones de monedas. | ECIP-1017 (5M20): −20 % cada 5 M de bloques; 5 → 4 → 3,2 → 2,56 → 2,048; tope ~210,7 M (conocimiento general) |

## 42. Monero — 1 largo + 6 Shorts

**Grupo:** Privacidad. **Ángulo:** «Bitcoin no es anónimo: su historia queda a la vista. Monero oculta quién manda, quién recibe y cuánto, siempre. Cómo lo hace y cuánto le cuesta, técnica y legalmente».

### Largo — `monero`
**Ficha:** color `#FF6600` · ticker `XMR` · miniatura «Monero / **la moneda que** / **esconde todo**» · sello «Historia y cómo funciona» · próximo: «Zcash: privacidad con pruebas matemáticas».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Bitcoin no es anónimo [ideas].
2. **Por qué hace falta** — Una cadena a la vista [flujo, analogia, ideas].
3. **De dónde sale Monero** — Una comunidad sin dueño [linea, ideas].
4. **Cómo esconde todo** — Tres técnicas [tabla, analogia, flujo].
5. **Por dentro (técnico)** — Montos ocultos y clave de vista [flujo, capas, alerta].
6. **Minería y emisión** — Para computadoras comunes [comparacion, dato, alerta].
7. **Reglas y casas de cambio** — Por qué cuesta conseguirla [linea, comparacion, alerta].
8. **Monedas importantes** — Qué circula en esta red [monedas, ideas].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Monero («Monéro»), monero («monéro»), XMR («equis eme erre»), CryptoNote («Cripto Nout»), RandomX («Rándom equis»), Qubic («Cúbic»), zcash («zi cash»), Zcash («Zi cash»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Monero
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-xmr-bitcoin-no-es-anonimo` | Bitcoin no es anónimo | En Bitcoin no hay nombres, pero todo queda a la vista para siempre. Por qué eso no es anonimato y qué intenta resolver Monero. | Rastreo en Bitcoin por vínculos con casas de cambio (conceptual) |
| `red-xmr-firma-en-grupo` | Una firma que no dice quién firmó | En Monero, tu firma se mezcla con otras 15. Se prueba que fue alguien del grupo, pero no quién. Cómo funciona la firma en anillo. | Anillo de 16 desde agosto de 2022 (conocimiento general) |
| `red-xmr-clave-de-vista` | Privado, pero se puede mostrar | Una billetera de Monero tiene una clave para gastar y otra solo para mirar. Con la clave de vista podés mostrar tus movimientos a quien elijas. | Claves de gasto y de vista; pruebas de pago (documentación general) |
| `red-xmr-direccion-de-un-uso` | Una dirección nueva para cada pago | En Monero publicás una sola dirección, pero cada pago llega a una dirección distinta que nadie puede unir con la tuya. Cómo funciona. | Direcciones de un solo uso (stealth addresses) (documentación general) |
| `red-xmr-minar-con-la-compu` | Una moneda que se mina con la compu | Monero se mina con el procesador de una computadora común. Eso reparte el minado… y también atrae programas que minan a escondidas. | RandomX desde noviembre de 2019; Qubic y reorganizaciones en agosto de 2025 (verificado con fuentes secundarias) |
| `red-xmr-sin-casas-de-cambio` | La moneda que las casas de cambio sacan | Binance y muchas otras casas de cambio dejaron de operar Monero. Por qué pasa, qué dicen quienes la critican y quienes la defienden. | Binance la sacó en febrero de 2024; salidas previas en Japón y Corea (conocimiento general) |

## 43. Zcash — 1 largo + 6 Shorts

**Grupo:** Privacidad. **Ángulo:** «Probar que una operación es válida sin mostrar nada de ella: Zcash llevó las pruebas de conocimiento cero a una moneda. Privacidad matemática fuerte, pero opcional, y una ceremonia famosa».

### Largo — `zcash`
**Ficha:** color `#F4B728` · ticker `ZEC` · miniatura «Zcash / **privacidad con** / **pruebas matemáticas**» · sello «Historia y cómo funciona» · próximo: «Hedera: una red gobernada por empresas».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Probar sin mostrar [ideas].
2. **Probar sin mostrar** — Pruebas de conocimiento cero [analogia, flujo, glosario].
3. **De dónde sale Zcash** — De un paper a una red [linea, glosario, comparacion].
4. **Transparente o blindada** — Dos tipos de dirección [tabla, alerta, ideas].
5. **La ceremonia** — Un secreto que había que destruir [flujo, alerta, comparacion].
6. **Por dentro (técnico)** — Bloques, monedas y pozos [capas, barras, ideas].
7. **Reglas y uso** — Más fácil de conseguir que Monero [comparacion, flujo, alerta].
8. **Monedas importantes** — Qué circula en esta red [monedas, ideas].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Sprout («Spráut»), Zcash («Zi cash»), ZEC («zec»), Zerocash («Ziro cash»), Zooko Wilcox («Zúco Uílcox»), zk-SNARK («zi ka snark»), Sapling («Sápling»), Orchard («Órchard»), Halo 2 («Hálo dos»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Zcash
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-zec-probar-sin-mostrar` | Probar algo sin mostrarlo | Una prueba de conocimiento cero demuestra que algo es cierto sin revelar los datos. Es la base de Zcash. Te lo explico con una cueva. | Ejemplo clásico de la cueva (Quisquater y otros); zk-SNARKs en Zcash (conceptual) |
| `red-zec-transparente-o-blindada` | Privacidad que se elige | Zcash tiene direcciones transparentes, como Bitcoin, y blindadas, privadas. Qué se ve en cada caso y por qué la elección importa. | Direcciones transparentes y blindadas; direcciones unificadas desde NU5 (2022) (documentación general) |
| `red-zec-la-ceremonia` | El secreto que había que destruir | En 2016, seis personas generaron un secreto para lanzar Zcash y después tuvieron que destruirlo. Si alguien lo guardaba, podía crear monedas falsas. | Ceremonia de 2016 con 6 participantes; Halo 2 sin configuración de confianza desde NU5 (mayo de 2022) (conocimiento general) |
| `red-zec-no-salgas-enseguida` | Cómo se pierde la privacidad | En Zcash, entrar al pozo blindado y salir enseguida con el mismo monto deja un rastro clarísimo. Los errores que arruinan la privacidad. | Correlación por monto y tiempo entre pozo blindado y transparente (conceptual) |
| `red-zec-21-millones` | Otra moneda de 21 millones | Zcash copió el tope de Bitcoin: 21 millones de monedas y halving cada cuatro años. Pero con bloques de 75 segundos. | Tope de 21 M; bloque de 75 s; 12,5 → 3,125 (nov. 2020) → 1,5625 (nov. 2024) (conocimiento general) |
| `red-zec-monero-o-zcash` | Monero o Zcash: dos formas de esconder | Las dos monedas privadas más conocidas esconden de formas distintas. Monero mezcla con señuelos y siempre es privada; Zcash prueba sin mostrar y es opcional. | Comparación conceptual con el largo de Monero |

## 44. Hedera — 1 largo + 6 Shorts

**Grupo:** Otras muy consultadas. **Ángulo:** «Una red pública sin bloques ni mineros: un hashgraph donde las computadoras se cuentan todo como en un chisme, gobernada por un consejo de grandes empresas».

### Largo — `hedera`
**Ficha:** color `#8259EF` · ticker `HBAR` · miniatura «Hedera / **una red gobernada** / **por empresas**» · sello «Historia y cómo funciona» · próximo: «Algorand: la red del sorteo».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Ni bloques ni mineros [ideas].
2. **De dónde sale Hedera** — Un algoritmo patentado [linea, comparacion].
3. **Cómo funciona el hashgraph** — El chisme sobre el chisme [flujo, analogia, dato, glosario].
4. **El consejo** — Empresas que gobiernan [ideas, comparacion, alerta].
5. **Por dentro (técnico)** — Servicios y comisiones [capas, flujo, glosario].
6. **HBAR** — 50.000 millones, de una vez [dato, ideas, alerta].
7. **Para qué se usa** — Más allá de las promesas [ideas, flujo, alerta].
8. **Monedas importantes** — Qué circula en esta red [monedas, ideas].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Hedera («Hedéra»), HBAR («hache bar»), hashgraph («jash graf»), Hashgraph («Jash graf»), Leemon Baird («Límon Béird»), Swirlds («Suírlds»), Hiero («Hiéro»), Fundación Linux («Fundación Línux»), Circle («Círcol»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Hedera
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-hbar-consejo-de-empresas` | Una red gobernada por empresas | Hedera no la gobiernan mineros ni votos de monedas, sino un consejo de unas 30 organizaciones, como Google o IBM. Qué significa eso. | Consejo de ~30 organizaciones (hasta 39) con nodos propios (verificado con fuentes secundarias) |
| `red-hbar-hashgraph` | Una red sin bloques | Hedera no usa una cadena de bloques: usa un hashgraph, donde las computadoras se cuentan todo, como un chisme. Cómo llegan a un acuerdo. | Gossip about gossip y votación virtual; finalidad en segundos (documentación general) |
| `red-hbar-comision-en-dolares` | Comisiones que se fijan en dólares | En Hedera, cada operación tiene un precio en dólares que se cobra en HBAR. Si HBAR sube, pagás menos HBAR. Por qué lo eligieron así. | Comisiones fijadas en USD y cobradas en HBAR (documentación general) |
| `red-hbar-patente` | El algoritmo que estaba patentado | El hashgraph estuvo patentado: nadie podía copiarlo. En 2022 se liberó el código y en 2024 pasó a la Fundación Linux. Qué cambió. | Patente de Swirlds; código abierto en 2022; Hiero en LF Decentralized Trust en 2024 (verificado con fuentes secundarias) |
| `red-hbar-50-mil-millones` | 50.000 millones creados de una vez | Todos los HBAR que van a existir se crearon en 2018. La mayoría quedó en una tesorería que los libera de a poco. Qué mirar. | 50.000 M HBAR creados en 2018, tesorería con liberaciones (conocimiento general) |
| `red-hbar-sello-de-tiempo` | Probar cuándo existió un dato | Hedera permite sellar un dato con fecha y hora sin publicarlo: solo se guarda su huella. Para qué lo usan empresas y cómo funciona. | Servicio de consenso (HCS) para ordenar y sellar mensajes (documentación general) |

## 45. Algorand — 1 largo + 6 Shorts

**Grupo:** Otras muy consultadas. **Ángulo:** «Un premio Turing diseñó una red donde, en cada bloque, se sortea en secreto quién propone y quién vota. Bloques finales en segundos y una red que, en vez de partirse, se frena».

### Largo — `algorand`
**Ficha:** color `#2CC7B0` · ticker `ALGO` · miniatura «Algorand / **la red** / **del sorteo**» · sello «Historia y cómo funciona» · próximo: «Kaspa: muchos bloques a la vez».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Un sorteo en cada bloque [ideas].
2. **De dónde sale Algorand** — Un premio Turing [linea, ideas, glosario].
3. **El sorteo** — Quién propone y quién vota [flujo, analogia, glosario].
4. **Nunca se parte** — Finalidad instantánea [comparacion, fork, glosario, alerta].
5. **Por dentro (técnico)** — Cuentas, tokens y firmas [capas, flujo, ideas].
6. **Premios por participar** — Cómo cambiaron [linea, comparacion, dato].
7. **Para qué se usa** — Pagos, activos y gobiernos [ideas ×2, alerta].
8. **Monedas importantes** — Qué circula en esta red [monedas, glosario].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Algorand («Álgorand»), ALGO («Álgo»), Silvio Micali («Sílvio Micáli»), MIT («eme i te»), Turing («Túring»), goBTC («go be te ce»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Algorand
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-algo-el-sorteo` | Un sorteo secreto en cada bloque | En Algorand, en cada bloque se sortea en secreto quién propone y quién vota. Nadie sabe quién fue elegido hasta que ya votó. | Sorteo con función aleatoria verificable (VRF), proporcional al stake (documentación general) |
| `red-algo-nunca-se-parte` | Una red que nunca se partió | En Algorand, un bloque aprobado es final: no hay ramas ni confirmaciones que esperar. Si no hay acuerdo, la red se frena en lugar de partirse. | Finalidad instantánea, bloques de ~2,8–3,3 s, sin bifurcaciones (documentación general) |
| `red-algo-silvio-micali` | El premio Turing detrás de una red | Silvio Micali, coinventor de las pruebas de conocimiento cero y premio Turing 2012, fundó Algorand en 2017. Qué aportó. | Micali: conocimiento cero (1985), premio Turing 2012, Algorand 2017, red principal junio de 2019 (conocimiento general) |
| `red-algo-aceptar-tokens` | Para recibir un token, primero aceptalo | En Algorand no podés recibir cualquier token: primero tenés que aceptarlo. Por qué existe esa regla y la trampa que la aprovecha. | Opt-in de activos y saldo mínimo de 0,1 ALGO por activo (documentación general) |
| `red-algo-premios-a-nodos` | Premios para quien hace el trabajo | Algorand cambió tres veces cómo premia a quien la asegura. Desde 2025, el premio va a los nodos que proponen bloques. Qué cambió y por qué. | Recompensas a proponentes desde enero de 2025, mínimo 30.000 ALGO, bono de la fundación (verificado con fuentes secundarias) |
| `red-algo-firmas-cuanticas` | Firmas pensadas para las computadoras cuánticas | Algorand publica resúmenes de su estado firmados con un tipo de firma resistente a futuras computadoras cuánticas. Qué significa. | Pruebas de estado con firmas Falcon desde 2022 (conocimiento general) |

## 46. Kaspa — 1 largo + 6 Shorts

**Grupo:** Otras muy consultadas. **Ángulo:** «Una red minada que no tira bloques: si dos llegan a la vez, se quedan los dos y después se ordenan. Así hace diez bloques por segundo, sin venta previa y con una emisión que baja todos los meses».

### Largo — `kaspa`
**Ficha:** color `#70C7BA` · ticker `KAS` · miniatura «Kaspa / **muchos bloques** / **a la vez**» · sello «Historia y cómo funciona» · próximo: «Internet Computer: una nube en la blockchain».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Minería sin descartar bloques [ideas].
2. **De dónde sale Kaspa** — De un paper de 2013 [linea, ideas, glosario].
3. **El grafo de bloques** — Que no se pierda ninguno [fork, flujo, analogia, glosario].
4. **Cómo se ordenan** — GHOSTDAG [flujo, analogia, alerta].
5. **Por dentro (técnico)** — Diez bloques por segundo [tabla, capas, glosario].
6. **Emisión** — Un halving que se reparte en el año [comparacion, dato, alerta].
7. **Para qué se usa** — Pagos rápidos con minería [ideas, flujo, comparacion].
8. **Monedas importantes** — Qué circula en esta red [monedas, alerta].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Kaspa («Káspa»), KAS («Kas»), GHOST («Gost»), GHOSTDAG («Gost dag»), PHANTOM («Fántom»), Yonatan Sompolinsky («Yonatán Sompolínski»), Aviv Zohar («Avív Zojar»), Crescendo («Creshéndo»), Rust («Rast»), kHeavyHash («ka Jévi Jash»), BlockDAG («Blok dag»), blockDAG («blok dag»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Kaspa
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-kas-muchos-bloques` | Una red que no descarta bloques | En Bitcoin, si dos bloques llegan a la vez, uno se descarta. En Kaspa se quedan los dos. Qué es un grafo de bloques. | BlockDAG con varios padres y orden GHOSTDAG (documentación general) |
| `red-kas-diez-por-segundo` | Diez bloques por segundo, con minería | En mayo de 2025, Kaspa pasó de 1 a 10 bloques por segundo con la actualización Crescendo. Qué cambió y qué no. | Crescendo el 5/5/2025: de 1 a 10 bloques por segundo, nodo en Rust (verificado con fuentes secundarias) |
| `red-kas-lanzamiento-justo` | Una red sin venta previa | Kaspa salió en 2021 sin venta previa ni monedas reservadas: todas se crearon por minería. Qué es un lanzamiento justo y qué no garantiza. | Lanzamiento el 7/11/2021 sin venta previa ni reservas (conocimiento general) |
| `red-kas-halving-mensual` | Un halving que pasa todos los meses | Kaspa no corta la emisión a la mitad de golpe: la baja un poco cada mes, y en un año queda a la mitad. Cómo funciona. | Emisión que baja cada mes, mitad por año; tope ~28.700 M (conocimiento general, confirmar) |
| `red-kas-borra-lo-viejo` | Una red que borra su pasado | Con diez bloques por segundo, guardar todo llenaría cualquier disco. Por eso los nodos de Kaspa podan los datos viejos. Qué se pierde y qué no. | Poda de datos con nodos de archivo opcionales (documentación general) |
| `red-kas-de-ghost-a-kaspa` | Una idea de 2013 que llegó a Ethereum y a Kaspa | En 2013, dos investigadores propusieron aprovechar los bloques descartados. Una versión llegó al primer Ethereum; años después, a Kaspa. | GHOST (2013, Sompolinsky y Zohar), variante en Ethereum PoW; PHANTOM/GHOSTDAG (2018) (conocimiento general) |

## 47. Internet Computer — 1 largo + 6 Shorts

**Grupo:** Otras muy consultadas. **Ángulo:** «Una red que quiere ser una nube: programas grandes que guardan datos y sirven la página web desde la blockchain, pagados por el propio programa, con nodos en centros de datos y gobernanza con neuronas».

### Largo — `internet-computer`
**Ficha:** color `#29ABE2` · ticker `ICP` · miniatura «Internet Computer / **una nube** / **en la blockchain**» · sello «Historia y cómo funciona» · próximo: «Bittensor: un mercado de inteligencia artificial».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Todo en la red [ideas].
2. **De dónde sale** — DFINITY y un lanzamiento ruidoso [linea, comparacion, glosario].
3. **Canisters** — Programas que sirven páginas [capas, analogia, glosario].
4. **Paga el programa** — Gas al revés [comparacion, flujo, alerta].
5. **Por dentro (técnico)** — Subredes y claves de cadena [capas, flujo, glosario].
6. **Gobernanza con neuronas** — Votar con monedas bloqueadas [flujo ×2, alerta].
7. **Para qué se usa** — Apps, chat e identidad [ideas, flujo].
8. **Monedas importantes** — Qué circula en esta red [monedas, glosario, alerta].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** ck («ce ka»), Internet Computer («Ínternet Compiúter»), ICP («i ce pe»), DFINITY («Difíniti»), Dominic Williams («Dóminic Uíliams»), canister («cánister»), canisters («cánisters»), ckBTC («ce ka be te ce»), ckUSDC («ce ka u ese de ce»), Caffeine («Cafín»), Internet Identity («Ínternet Aidéntiti»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Internet Computer
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-icp-una-nube` | Una página web dentro de la blockchain | En casi todas las redes, la página de una app está en un servidor común. En Internet Computer, la página vive en la red. Qué es un canister. | Canisters que sirven HTTP y guardan datos (documentación general) |
| `red-icp-paga-el-programa` | Una red donde el usuario no paga | En Ethereum, cada operación la paga el usuario. En Internet Computer, paga el programa con ciclos. Cómo funciona el gas al revés. | Modelo de gas al revés con ciclos; ICP quemado para ciclos a precio estable (XDR) (documentación general) |
| `red-icp-neuronas` | Votar con monedas bloqueadas por años | En Internet Computer se vota bloqueando ICP en una neurona, con plazos de hasta 8 años. Cómo funciona y qué hay que mirar antes. | NNS con neuronas y plazo de disolución de hasta 8 años (documentación general) |
| `red-icp-bitcoin-sin-puente` | Bitcoin sin puentes ni custodios | Internet Computer tiene su propia dirección de Bitcoin, firmada entre muchos nodos. Así emite ckBTC sin una empresa custodia. Cómo funciona. | Integración con Bitcoin por firmas de umbral; ckBTC desde 2023 (conocimiento general) |
| `red-icp-subredes` | Quién corre Internet Computer | Internet Computer no se corre desde una computadora de casa: sus nodos están en centros de datos, aprobados por votación. Qué significa. | Proveedores de nodos aprobados por la NNS en centros de datos; subredes (documentación general) |
| `red-icp-apps-por-chat` | Crear una app escribiendo en un chat | Desde 2025, en Internet Computer se pueden crear aplicaciones describiéndolas con palabras a una inteligencia artificial. Qué ofrece y qué cuidar. | Caffeine (2025), creación de apps por chat (verificado con fuentes secundarias) |

## 48. Bittensor — 1 largo + 6 Shorts

**Grupo:** Otras muy consultadas. **Ángulo:** «Una red donde minar es hacer inteligencia artificial: más de cien subredes compiten por tareas, validadores ponen notas y la red reparte monedas según la calidad. Con 21 millones y halving, como Bitcoin».

### Largo — `bittensor`
**Ficha:** color `#B8BFC6` · ticker `TAO` · miniatura «Bittensor / **un mercado de** / **inteligencia artificial**» · sello «Historia y cómo funciona» · próximo: «World Chain: probar que sos humano».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Minar con inteligencia artificial [ideas].
2. **De dónde sale** — Un paper firmado con seudónimo [linea, comparacion, glosario].
3. **Subredes** — Una competencia por tarea [flujo, analogia, glosario].
4. **Quién decide qué es bueno** — El consenso de Yuma [flujo, analogia, alerta].
5. **Por dentro (técnico)** — La cadena y los tokens de subred [capas, flujo, alerta].
6. **TAO** — 21 millones y halving [barras, ideas, alerta].
7. **El robo de 2024** — Un paquete infectado [flujo, alerta, glosario].
8. **Monedas importantes** — Qué circula en esta red [monedas, ideas, alerta].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** Bittensor («Bitténsor»), TAO («Tao»), Jacob Steeves («Yéicob Stívs»), Ala Shaabana («Ala Shabána»), Opentensor («Ópen ténsor»), Subtensor («Sab ténsor»), Yuma («Yúma»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Bittensor
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-tao-minar-con-ia` | Minar haciendo inteligencia artificial | En Bitcoin, los mineros resuelven acertijos sin otro uso. En Bittensor, hacen trabajos de inteligencia artificial y otros los califican. | Mineros y validadores por subred (documentación general) |
| `red-tao-subredes` | Más de cien concursos de inteligencia artificial | Bittensor se divide en subredes: cada una es una competencia para una tarea, con sus mineros, su jurado y su premio. | Más de 100 subredes activas (verificado con fuentes secundarias) |
| `red-tao-tokens-de-subred` | Una moneda para cada subred | Desde febrero de 2025, cada subred de Bittensor tiene su propia moneda. Cuanto más TAO recibe su fondo, más premio recibe la subred. | Dynamic TAO desde el 13/2/2025, tokens alfa y fondos por subred (verificado con fuentes secundarias) |
| `red-tao-halving` | La otra moneda de 21 millones con halving | TAO copió la emisión de Bitcoin: 21 millones y halvings. El primero fue en diciembre de 2025 y bajó la emisión de 7.200 a 3.600 por día. | Primer halving ~14/12/2025: 7.200 → 3.600 TAO por día (verificado con fuentes secundarias) |
| `red-tao-paquete-infectado` | El robo que no rompió la blockchain | En julio de 2024, un paquete de software infectado robó claves de billeteras de Bittensor. La red se pausó. Qué pasó y qué enseña. | Paquete de PyPI infectado y pausa de la red en julio de 2024, ~8 M US$ robados (conocimiento general, sin cifra en el guion) |
| `red-tao-quien-califica` | ¿Quién decide qué respuesta es buena? | En Bittensor, los validadores califican el trabajo de IA, y su voto pesa según cuántos TAO tienen. Cómo se evita que hagan trampa. | Consenso de Yuma, peso por stake, castigo al que se aparta (documentación general) |

## 49. World Chain — 1 largo + 6 Shorts

**Grupo:** Otras muy consultadas. **Ángulo:** «En un internet lleno de bots e IA, World quiere probar que sos humano escaneando tu iris. Una capa 2 que da prioridad a personas, una moneda y una lista larga de reguladores en contra».

### Largo — `world-chain`
**Ficha:** color `#D9D9D9` · ticker `WLD` · miniatura «World Chain / **probar que** / **sos humano**» · sello «Historia y cómo funciona» · próximo: «Pi Network: minar desde el celular».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — ¿Humano o bot? [ideas].
2. **De dónde sale** — Sam Altman y el orbe [linea, ideas, comparacion].
3. **El orbe** — Qué pasa con tu iris [flujo, comparacion, glosario].
4. **Los reguladores** — Países que lo frenaron [linea, ideas, alerta].
5. **World Chain** — Una capa 2 para humanos [capas, comparacion, alerta, flujo].
6. **Por dentro (técnico)** — Probar sin revelar [flujo, glosario, alerta].
7. **WLD** — La moneda [dato, ideas].
8. **Monedas importantes** — Qué circula en esta red [monedas, alerta, glosario].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y próximo video [cierre].

**Pronunciación:** World Chain («Uérld Chein»), World («Uérld»), Worldcoin («Uérldcoin»), WLD («dóbleve ele de»), World ID («Uérld ai di»), World App («Uérld ap»), Sam Altman («Sam Áltman»), Alex Blania («Álex Blánia»), Tools for Humanity («Tuls for Jiumániti»), OpenAI («Open ei ai»), ChatGPT («Chat yi pi ti»), OP Stack («o pe stak»). Escuchar cada entrada nueva antes de publicar.

### Shorts de World Chain
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-wld-probar-que-sos-humano` | ¿Cómo probás que no sos un bot? | Con la inteligencia artificial, va a ser difícil saber si del otro lado hay una persona. World propone una prueba de humanidad. Qué es. | Concepto de prueba de humanidad (conceptual) |
| `red-wld-el-orbe` | Escanear tu iris para tener una cuenta | El orbe de World fotografía tu iris, calcula un código y te da una identidad digital. Qué se guarda, qué dice la empresa y qué preocupa. | Orbe, código de iris, borrado de imágenes y cómputo multipartito (2024) según la empresa (documentación general) |
| `red-wld-paises-que-frenaron` | Los países que frenaron el escaneo | Kenia, España, Portugal, Hong Kong, Alemania, Brasil e Indonesia frenaron o limitaron a World. Qué les preocupa a los reguladores. | Kenia (2023), España, Portugal, Hong Kong (2024), Alemania (dic. 2024), Brasil e Indonesia (2025) (verificado con fuentes secundarias) |
| `red-wld-red-para-humanos` | Una red donde los humanos pasan primero | World Chain es una capa 2 de Ethereum que da prioridad y operaciones gratis a humanos verificados. Qué cambia frente a los bots. | World Chain (OP Stack, octubre de 2024) con prioridad para humanos verificados (conocimiento general) |
| `red-wld-no-vendas-tu-cuenta` | No vendas tu cuenta verificada | Hubo reportes de personas que venden su cuenta de World a otros. Por qué es peligroso y cómo te pueden usar. | Reportes de venta de cuentas verificadas (prensa, conocimiento general) |
| `red-wld-sin-revelar` | Probar que sos humano sin decir quién sos | Cuando usás tu World ID, el celular genera una prueba de conocimiento cero: la app sabe que sos humano, pero no quién sos. | World ID con pruebas de conocimiento cero y nulificadores (documentación general) |

## 50. Pi Network — 1 largo + 6 Shorts

**Grupo:** Otras muy consultadas. **Ángulo:** «Una app que prometió minar desde el celular y juntó decenas de millones de usuarios: qué es de verdad ese minado, la red cerrada durante años, el KYC y la migración, la apertura de 2025 y las estafas con su nombre. Cierra la serie».

### Largo — `pi-network`
**Ficha:** color `#8C3FD1` · ticker `PI` · miniatura «Pi Network / **minar desde** / **el celular**» · sello «Historia y cómo funciona» · próximo: «Repasá la serie completa en el canal».
Escrita el 2026-12-16 (sin voz ni render).

1. **Introducción** — Un botón por día [ideas].
2. **De dónde sale** — Stanford y el Día de Pi [linea, ideas, alerta].
3. **¿Es minar?** — Tocar un botón [comparacion, flujo, glosario].
4. **KYC y migración** — Del saldo de la app a la red [flujo ×2, alerta, glosario].
5. **Por dentro (técnico)** — Círculos de confianza [capas, analogia, alerta].
6. **La moneda PI** — 100.000 millones [barras, alerta].
7. **Para qué se usa** — Apps, pagos y publicidad [ideas, comparacion, glosario].
8. **Estafas con el nombre Pi** — Lo más importante del video [flujo, alerta, glosario].
9. **Ventajas, desventajas y cuándo elegirla** — Lo bueno, lo malo y para quién [comparacion ×2].
10. **Lo que aprendiste** — Resumen y cierre de la serie [cierre].

**Pronunciación:** Pi Network («Pi Nétuork»), Pi Browser («Pi Bráuser»), Nicolas Kokkalis («Nicolás Kokális»), Chengdiao Fan («Chendiáo Fan»), Stanford («Stánford»). Escuchar cada entrada nueva antes de publicar.

### Shorts de Pi Network
| Clave | Título | Idea | Datos a verificar |
|---|---|---|---|
| `red-pi-tocar-no-es-minar` | Tocar un botón no es minar | En Pi Network, «minar» es tocar un botón una vez por día. Tu celular no calcula nada. Por qué no es lo mismo que la minería de Bitcoin. | Minado = toque cada 24 h sin cómputo (documentación general) |
| `red-pi-seis-anos-cerrada` | Seis años esperando que abra la red | Pi Network salió en 2019, tuvo una red cerrada desde 2021 y recién se abrió en febrero de 2025. Qué significaba que estuviera cerrada. | App el 14/3/2019; red cerrada desde dic. 2021; red abierta el 20/2/2025 (verificado con fuentes secundarias) |
| `red-pi-kyc` | Por qué Pi te pide el documento | Para pasar tu saldo de Pi a la red principal, tenés que verificar tu identidad. Qué es el KYC, quién revisa tus datos y qué cuidar. | KYC obligatorio para migrar, con validadores humanos (pioneros) y automáticos (documentación general) |
| `red-pi-24-palabras` | Las 24 palabras que nadie te tiene que pedir | La estafa más común con Pi: alguien que se hace pasar por soporte y te pide las 24 palabras de tu billetera. Cómo reconocerla. | Billetera de Pi con frase de 24 palabras (documentación general) |
| `red-pi-cien-mil-millones` | 100.000 millones de monedas | Pi tiene un tope de 100.000 millones de monedas. Cómo se reparten entre pioneros, equipo y fundación, y por qué importa. | Tope de 100.000 M; reparto 65/20/10/5 según el whitepaper (documentación general) |
| `red-pi-circulos-de-confianza` | Tu círculo de seguridad | En la app de Pi elegís entre 3 y 5 personas de confianza. La empresa dice que esos círculos sirven para el consenso de la red. | Círculos de seguridad de 3 a 5 personas; consenso derivado del SCP de Stellar (documentación general) |
---

# Datos verificados

Se completa red por red antes de escribir cada guion.

## Ethereum

Confirmados con búsqueda (2026-12-01): documento de noviembre de 2013 con Vitalik de 19 años; revista cofundada en 2011 con Mihai
Alisie; anuncio a principios de 2014 (enero, Miami: menos fuentes); preventa jul–sep 2014, ~31.000 BTC; ocho cofundadores
(Buterin, Wood, Hoskinson, Lubin, Di Iorio, Alisie, Chetrit, Wilcke); primer bloque 30/7/2015 (Frontier); DAO: ataque en junio
de 2016, más de 3,6 M ETH; bifurcación 20/7/2016 en el bloque 1.920.000, ~85 % a favor; CryptoKitties dic 2017: 11–12 % de las
operaciones y las pendientes ×6 (según la fecha llega a 20–25 %); Beacon Chain 1/12/2020; London/EIP-1559 5/8/2021; Fusión
15/9/2022, −99,95 % estimado por la fundación (mediciones posteriores ~−99,99 %); Shapella 12/4/2023; Dencun 13/3/2024; Pectra
7/5/2025 (saldo efectivo máximo 2048 ETH); Fusaka 3/12/2025 (PeerDAS); Glamsterdam **sin fecha** de red principal (nov 2026,
se postergó en Hoodi); validadores activos ~860–900 mil en 2026; staking ~36 % de la oferta; oferta ~120 M ETH, sin tope.

Para el video 2 (2026-12-01): límite de gas por bloque 60 M desde el 25/11/2025 (por señal de validadores, sin bifurcación;
plan de pasar de 100 M); Glamsterdam con ePBS (EIP-7732) como cambio principal, en Sepolia desde el 6/10/2026 y en Hoodi el
15/12/2026, **sin fecha** en la red principal; ~90 % de los bloques vía MEV-Boost y pocos constructores con la mayoría; Lido ~21 %
del ether en staking a mediados de 2026 (llegó a ~32 % en 2022); castigo inicial de slashing 1/4096 del saldo efectivo desde
Pectra, más un castigo por correlación a mitad de los 36 días (en el guion, sin cifras).

De memoria, sin confirmar: que La DAO juntó ~14 % del ether; costos de gas aproximados (21.000 exacto; token ~55.000, cambio
~150.000, contrato 1 M+); SSTORE ~20.000; tarifa base ±12,5 % por bloque; blobs se borran a ~18 días; DAI → USDS (2024); comisiones de «decenas de dólares» en los picos; finalidad ~13 min
(dos épocas, se deduce de 12 s × 32 × 2).

## Capas 2

Confirmados con búsqueda (2026-12-03): Plasma (Poon y Buterin, 11/8/2017); Arbitrum One 31/8/2021; OP Mainnet abierta en
diciembre de 2021 (una sola fuente secundaria); Base 9/8/2023; Starknet 16/11/2021; zkSync Era marzo 2023; Linea agosto 2023;
Scroll octubre 2023; ARB marzo 2023; Wormhole (feb 2022, ~320 M USD), Ronin (mar 2022, >600 M), Nomad (ago 2022); en febrero
de 2026 Base anunció que deja el OP Stack y Vitalik escribió (3/2/2026) que la visión original de las capas 2 «ya no tiene
sentido» (por prensa, no se leyó la publicación original); etapas al 3/12/2026 en ethbeat.org (ex L2BEAT): Arbitrum One, OP
Mainnet, Base y Starknet en 1; ZKsync Era, Linea y Scroll en 0. No se confirmaron las fechas de los tokens OP, ZK, STRK y
LINEA: en el guion no se dan.

## Polygon

Confirmados el 2026-12-04: Matic Network 2017 (Kanani, Nailwal, Arjun; Bjelic); nombre Polygon 9/2/2021; **la red principal es de
2020** (no 2019); Hermez ago 2021 (~250 M USD en MATIC); Mir fines de 2021; falla de diciembre 2021 (801.601 MATIC); zkEVM mainnet
beta marzo 2023, retiro anunciado 11/6/2025 y apagada en julio 2026; Polygon 2.0 jun 2023, AggLayer ene 2024, v1.0 nov 2026;
MATIC→POL 4/9/2024 uno a uno, automático en PoS, emisión 2 % anual por una década; Bor y Heimdall; Heimdall v2 jul 2025; demora de
finalidad sep 2025; hasta 105 validadores con entrada permisionada; ethbeat la clasifica como cadena lateral («Other») y marca
actualizaciones sin demora; Open Money Stack ene 2026. Sin confirmar con búsqueda (conocimiento general): venta del token en 2019,
versión puente de los dólares digitales con letra agregada. Checkpoints «cada ~30 min» y retiro «30 min a horas»: fuentes secundarias.

## Solana

Confirmados con búsqueda (2026-12-04): Anatoly Yakovenko, ex Qualcomm (procesadores de señal), tuvo la idea en 2017 y publicó el
documento en **noviembre de 2017**; cofundadores Raj Gokal, Greg Fitzgerald y Stephen Akridge (y otros); el proyecto se llamó
primero Loom y pasó a Solana; implementación de código abierto en febrero de 2018 y organización en GitHub el 28/3/2018; red
principal beta el **16/3/2020**, subasta en CoinList de 1,76 M USD y SOL operable desde abril de 2020. Corte del **14/9/2021,
~17 horas**: una venta de tokens (Grape Protocol) en Raydium saturó las colas de reenvío, desbordó la memoria y tumbó a los
validadores; no se perdieron fondos y el informe oficial salió el 20/9/2021. Otros cortes: 30/4–1/5/2022 (~7 h), 1/6/2022
(~4,5 h), 30/9–1/10/2022 (~6 h 19 min), 25/2/2023 (~19 h) y **6/2/2024 (~5 h)**.

Quiebra de FTX (noviembre de 2022): SOL cayó ~53,8 % entre el 2 y el 15 de noviembre y ~94 % en el año; Alameda tenía 292 M USD en
SOL desbloqueado y 863 M bloqueado; la Fundación pospuso el desbloqueo de 28,5 M SOL; la quiebra se presentó el 11/11/2022. Auge
de memecoins: airdrop de BONK el 25/12/2022, WIF en noviembre de 2023, **pump.fun en enero de 2024**; 455.000 tokens nuevos en
Solana en mayo de 2024 y ~87 % de los tokens nuevos en exchanges descentralizados para octubre de 2024. Clientes:
**Frankendancer** (Firedancer híbrido) en la red principal en septiembre de 2024 (~19 % del stake a fines de 2024); **Firedancer
completo el 12/12/2025**, tras tres años de desarrollo; ~18,8 % del stake en clientes basados en Firedancer en diciembre de 2026.

Alpenglow: SIMD-0326 aprobado en septiembre de 2025 (98,27 % de los votos, ~52 % del stake); activado en la **época 1064, el
21/10/2026 a las ~13:36 UTC**; TowerBFT siguió 5.000 ranuras (~18 min) y el traspaso ocurrió en la ranura 459.653.000, ~13:54 UTC;
el bloque génesis fue la ranura 459.652.999 y el certificado lo firmaron 446 de 654 validadores. Finalidad objetivo **~150 ms**
frente a 12,8 s de TowerBFT; tolera 20 % de stake malicioso + 20 % desconectado; **retira Proof of History del consenso** (sigue
en la construcción de bloques y las marcas de tiempo); `confirmed` y `finalized` pasan a ser el mismo estado. Solo entró Votor;
Rotor (reemplazo de Turbine) quedó para una propuesta posterior, sin fecha.

Ranuras: de 400 ms a **200 ms** en cuatro pasos durante 2026 (350 ms el 21/8, 300 ms el 28/8, 250 ms el 18/9 y 200 ms el
9/10/2026, SIMD-0525); medido ~214 ms. La época sigue siendo de **432.000 ranuras**: 24 h nominales a 200 ms, ~25,7 h reales,
~340 épocas al año. Validadores: **645 votando** (2/12/2026, orden de magnitud 640–700); el mayor con 3,97 % del stake, 8 con
más de 20 % y 18 con más de un tercio; ~66,5 % del SOL en staking. Oferta ~638,6 M SOL; inflación 3,53 % por año de protocolo
(~3,34 % calendario).

Hardware vigente (Anza Agave, 29/11/2026): 12 núcleos/24 hilos a ≥2,8 GHz, extensiones SHA y AVX2, 256 GB de RAM (ECC sugerida),
1 TB+ NVMe para cuentas, 1 TB+ NVMe para el libro, 500 GB+ NVMe para instantáneas, 2 Gbps+ (10 Gbps recomendado), Ubuntu 24.04,
metal preferido y sin Docker ni máquinas virtuales en la red principal. Firedancer mínimo: 24 núcleos, 256 GB (512 GB ECC
recomendado), 2 TB NVMe y AVX512 recomendado. Comisiones: base de **5.000 lamports por firma**, 50 % quemado y 50 % al
validador; la comisión de prioridad va 100 % al validador desde el 12/2/2025 (SIMD-0096) y se calcula como techo(precio de CU ×
límite de CU ÷ 1.000.000); límite de 1,4 M CU por transacción. Cuentas: cinco campos, máximo 10 MiB de datos; el depósito de una
cuenta de token es 0,00148844 SOL.

Tokens: SPL Token y su versión extendida **Token-2022** (metadatos, pausa, congelado por defecto, transfer hooks, transferencias
confidenciales; casi todo se fija al crear la cuenta). Proof of History: cadena secuencial de SHA-256 como sello de tiempo
criptográfico, descrita en noviembre de 2017, antes del trabajo de VDF de Stanford (junio de 2018). Pagos: **Solana Pay** (URL y
QR); Visa mueve millones de USDC sobre Solana en pilotos; Stripe acepta USDC en Solana; Shopify vía la app de MoonPay Commerce;
Western Union lanzó su stablecoin USDPT en Solana en mayo de 2026 (emitida por Anchorage Digital Bank); Worldpay con USDG y
Fiserv con FIUSD. Comisión de red ~0,0005 USD por transacción (a 100 USD/SOL). DePIN: Helium (~980.700 usuarios diarios y
311.200 suscriptores de Helium Mobile a fines del Q2 2025), Hivemapper (~13 M millas únicas, 34 % de cobertura global), GEODNET,
Render, Nosana, NATIX y XNET. Teléfonos: Saga (2023) y **Seeker** (segunda generación, 2025).

**Corrección al plan:** la ranura ya no es de ~400 ms: desde el 9/10/2026 es de 200 ms (medida ~214 ms). Y Alpenglow **sacó
Proof of History del consenso**; conviene decirlo así, no «Solana usa PoH para el consenso».

## BNB Chain

Confirmados con búsqueda (2026-12-04): BNB se vendió en una ICO del **26/6 al 3/7/2017**; oferta inicial de **200 M**, 100 M
vendidos al público a ~0,15 USD (unos 15 M USD recaudados) y el resto entre equipo (40 %) e inversores ángel (10 %); emisión
ERC-20 sobre Ethereum. **Binance Chain en abril de 2019** (BEP-2, pensada para el exchange descentralizado); **BSC (mainnet) el
1/9/2020**; **renombre a BNB Chain el 15/2/2022** («Build and Build»). Beacon Chain apagada el **3/12/2024** (bloque
385.251.927) como cierre de **BNB Chain Fusion** (anunciada en dic 2023; primer sunset 15/4/2024, Feynman 18/4/2024, segundo
14/7/2024 y sunset final 19/11/2024); staking y gobernanza pasaron a BSC (BEP-294/297).

Consenso **PoSA** (prueba de autoridad con participación, híbrido de PoA y DPoS): elección diaria después de las 00:00 UTC; quedan
los **45 validadores** con más stake, **21 gabinetes** + **24 candidatos**; cada época (200 bloques) elige **18 gabinetes + 3
candidatos = 21** para producir. En el Q4 de 2025 se mantuvieron los 45 activos; el 45.º tenía ~75.375 BNB en abril de 2025. Sin
subsidio de bloque: los validadores cobran comisiones (comisión típica 5–10 %). Mayor validador: Fuji, ~1,49 M BNB; top 10 ~46,9 %
y top 21 ~85,9 % del stake; 7 validadores superan un tercio. (La garantía mínima aparece como 2.000 BNB en los documentos y
10.000 en Binance Academy: **no se cita cifra** en el guion.)

**Quema:** BEP-95 propuesto el 22/10/2021 e implementado en noviembre de 2021: **10 % de las comisiones de cada bloque** se
destruye; el Auto-Burn es trimestral y usa una fórmula con precio promedio y bloques producidos. 37.ª quema el **19/10/2026**:
**1.646.196,44 BNB**; oferta restante **131.512.085 BNB**; meta **100 M**. Tras la Fusión las quemas ocurren en BSC (dirección
sin salida). La quema no garantiza el precio: el guion lo dice explícitamente.

**Hack del puente:** **6/10/2022**, puente «BSC Token Hub» entre Beacon Chain (BEP-2) y BSC (BEP-20); **2 M BNB** retirados
(~570 M USD entonces); la cadena se detuvo ~**8 horas** (22:00 UTC del 6/10 a ~06:30 UTC del 7/10) por coordinación con los
validadores, no por un rollback; había **26 validadores activos de 44**. La mayoría de los fondos quedó bajo control; se movieron
fuera de la cadena ~100–110 M USD. Sirve como prueba de que pocos validadores pueden pausar la red.

**Legal:** acuerdo con EE. UU. el **21/11/2023** por **4.300 M USD** (1.805 M de multa + 2.510 M de decomiso); CZ se declaró
culpable por fallas antilavado, dejó la dirección y pagó 50 M USD; condenado el **30/4/2024** a **4 meses** de prisión, que cumplió.
Indulto total e incondicional firmado el **21/10/2025** y anunciado el 23/10/2025 (Reuters); no borra el acuerdo corporativo ni la
condena como hecho histórico.

**Rendimiento (H1 2025):** block time de 3 s a **1,5 s** (Lorentz, 29/4/2025) y luego a **0,75 s** (Maxwell, 30/6/2025); finalidad
de 7,5 s a **1,875 s** (~1,125 s con dos bloques); gas mínimo 0,05 gwei desde octubre de 2025 y comisión mediana ~**0,01 USD**;
MEV malicioso −95 %. Hoja de ruta 2025-2026: cliente en Rust, super instrucciones, StateDB, objetivo de finalidad sub-150 ms y
20.000+ TPS. **opBNB** es una capa 2 optimista (OP Stack, 2023; <0,0001 USD y 5.000–10.000 TPS); **Greenfield** es almacenamiento
descentralizado (2023). Monedas: BNB, USDT, USDC, CAKE (PancakeSwap) y BTCB (bitcoin envuelto, depende del emisor).

## Tron

Confirmados con búsqueda (2026-12-04): proyecto y ICO en **2017** (~**70 M USD**); token **ERC-20** en agosto de 2017; Fundación
en Singapur en julio de 2017. Oferta inicial de **100.000 M TRX**: **40 %** venta pública (40.000 M), **15,75 %** preventa privada
(15.750 M), **34,3 %** reserva/fundación y **10.000 M** a una empresa de Justin Sun. (Algunas fuentes fechan la fundación en marzo
de 2014; el guion dice 2017 para no mezclar proyecto, token y red.)

**Red propia:** mainnet **Odyssey 2.0 el 31/5/2018**; «Día de la Independencia» el **25/6/2018**; migración de tokens el
**26/6/2018**; primeros **27 superrepresentantes el 23/8/2018**; **TVM** (máquina virtual compatible con EVM) el **30/8/2018**.
**BitTorrent** anunciado el **18/6/2018** por ~**140 M USD** (Messari dice 120 M), cerrado a fines de julio de 2018. Acusaciones
de plagio del documento en 2018 (Juan Benet, creador de IPFS/Filecoin); Sun las atribuyó a un error de traducción y el documento
se reemplazó.

**Consenso DPoS:** **27 SRs** y **127 candidatos**; ciclos de votación de **6 horas**; bloques de **3 s**; solidificación con
**≥19 de 27** (~1 min); **1 TRX = 1 TP**; **600** unidades de ancho de banda gratis por día; la energía no tiene cuota gratis;
**100 sun** por unidad de energía; recursos se recuperan en 24 h; **14 días** para descongelar; postulación de SR: **9.999 TRX**
quemados. En 2025 la energía bajó a la mitad (agosto de 2025); la comisión media de quemado pasó de ~4,38 a ~2 USD.

**USDT:** alianza con Tether el **4/3/2019**; primer **USDT-TRC20** en abril de 2019. Es la mayor cadena de USDT: **más de la
mitad** del suministro mundial. Messari Q2 2026: **87,9 B USD** en Tron vs **78,7 B** en Ethereum; Q3 2026: **92,35 B** vs
**86,69 B**; transferencias de USDT en el trimestre: **2,1 T USD**; promedio diario **22,8 B USD**. Otras estables (Q2 2026):
**USDD ~1,08 B**, **TUSD 168 M**, USDC + USD1 < 40 M. **USDD** se lanzó el **5/5/2022** como algorítmica; perdió el peg en junio
de 2022 tras la caída de UST y pasó a **sobrecolateralizada** (ratio ~190 % en Q3 2022, con PSM).

**Legal:** demanda de la SEC el **22/3/2023**, ampliada en abril de 2024 y pausada en febrero de 2025. Acuerdo propuesto el
**5/3/2026**: **Rainberry** (BitTorrent) paga **10 M USD** por una acusación de wash trading; se desestiman con prejuicio los
demás cargos contra Rainberry y **todos** los cargos contra Justin Sun, Tron Foundation y BitTorrent Foundation; aprobado por el
juez el **9/3/2026**. El guion lo cuenta como cierre, no como caso abierto.

**Uso ilícito:** el WSJ (2025) dijo que más de la mitad de la actividad ilícita en cripto de 2024 pasó por Tron, y la UNODC la
señaló como preferida en Asia. El guion lo presenta como «varios informes», sin convertir la acusación en prueba contra todos los
usuarios. **T3 FCU** (con Tether y TRM Labs, septiembre de 2024) llegó a congelar cientos de millones de dólares; no se cita el
monto exacto en el guion.

**Oferta y monedas:** TRX nació con 100.000 M y es deflacionaria por quema de comisiones (Messari: ~88.000 M en circulación en
2024; no se cita cifra actual). Monedas del guion: TRX, USDT, USDD, USDC (Circle dejó de emitir nuevas en Tron; transferencias
hasta febrero de 2025), BTC envuelto; apps: SunSwap y JustLend. **Corrección al plan:** la demanda de la SEC ya cerró en marzo de
2026; el capítulo «Las sombras» debe decir «cerró con cargos desestimados», no «caso abierto».

## XRP Ledger

Confirmados con búsqueda (2026-12-04): idea en **2011** por David Schwartz, Jed McCaleb y Arthur Britto; red en **junio de 2012**
y Chris Larsen se suma ese año; la empresa se llamó **NewCoin** (septiembre de 2012), luego **OpenCoin** y desde **2013 Ripple
Labs**. Se crearon **100.000 M XRP** de entrada: **80.000 M** quedaron en la empresa y **55.000 M** se pusieron en depósitos de
garantía en **diciembre de 2017**, con liberación de **1.000 M por mes**. El nombre «Ripple» viene de la idea de un pago que
salta por varias monedas y redes.

**Consenso:** cada nodo elige una lista de validadores de confianza (UNL); la red acepta lo que apoya **más del 80 %** de la
lista curada por la **XRP Ledger Foundation**, que reúne **35 entidades**. Las enmiendas necesitan **2 semanas** de apoyo
sostenido; el libro se cierra en **3–5 s** y no hay premio por bloque. La empresa corre **uno** de los 35 validadores. Si más
del **20 %** de la lista falla, la red se frena. La UNL no es obligatoria, pero casi todos los operadores usan la recomendada.

**Costos y cuentas:** reserva de **1 XRP** por cuenta + **0,2 XRP** por objeto desde el **2/12/2024**; las dos primeras líneas
de confianza no pagan reserva; cada transacción destruye **10 drops** (0,00001 XRP). El **AMM** (XLS-30) se activó el
**22/3/2024** y convive con el libro de órdenes nativo, que existe desde 2012. Las líneas de confianza atan el token a su emisor.

**Estables:** **RLUSD** se lanzó el **17/12/2024** con aprobación del NYDFS, respaldo 1:1 y ~**2.500 M USD** en todas las cadenas
(~**1.000 M** en XRPL hacia el Q3 de 2026). También hay USDC, USDB, BBRL, EURCV y AUDD. La cadena lateral compatible con EVM
llegó a la red principal a fines de junio/principios de julio de 2025.

**Caso SEC:** demanda el **22/12/2020**; fallo de la jueza **Analisa Torres** el **13/7/2023** (las ventas programáticas a
minoristas no eran contratos de inversión; las institucionales sí); sentencia el **7/8/2024** con multa de **125.035.150 USD** y
una orden judicial; apelaciones retiradas el **7/8/2025**. Un acuerdo de **50 M USD** fue rechazado dos veces y el fallo original
quedó firme. El guion no lo presenta como absolución general.

## Avalanche

Confirmados con búsqueda (2026-12-05): **«Snowflake to Avalanche»** (mayo de 2018) lo firmó el seudónimo **Team Rocket**;
**Emin Gün Sirer**, profesor de Cornell, fundó **Ava Labs** con **Kevin Sekniqi** y **Ted Yin**; la red principal se lanzó el
**21/9/2020**. El consenso **Snow** usa muestreo aleatorio (~**20** nodos) y rondas repetidas; la finalidad es probabilística y
suele llegar en **1–2 s**. La **X-Chain** mueve activos, la **P-Chain** coordina validadores y L1, y la **C-Chain** ejecuta
contratos compatibles con **EVM**.

**Etna / Avalanche9000:** activada el **16/12/2024** (ACP-77); eliminó la apuesta de **2.000 AVAX**, dejó el costo de una L1 en
~**1,33 AVAX/mes**, bajó la base fee de la C-Chain de **25** a **1 nAVAX** y permitió reglas propias de validación
(ACP-103/118/125). **Helicon** se activó el **22/9/2026**: ejecución en paralelo y compromiso mínimo de validación de
**2 semanas a 48 h**.

**Escala (Q3 2026):** **594 validadores**, ~**198 M AVAX** en staking (~**42 %**), **75 L1 activas** a fines de 2025 y
**191,9 M** transacciones en la C-Chain en el trimestre; los validadores cayeron desde más de **1.400** en 2025. En RWA, la
C-Chain registró ~**1.220 M USD** (4.º lugar), **BUIDL** de BlackRock ~**486,5 M USD**, **BENJI** de Franklin Templeton y
**Progmat** con **45 de 89** proyectos de valores tokenizados en Japón; el total distribuido rondaba **1.730 M USD** en octubre
de 2026. La **NYSE** eligió Avalanche el **9/11/2026** para su plataforma de valores tokenizados. **AVAX** tiene tope de
**720 M** y circulante de ~**446 M**; las fees se queman, pero la emisión por staking es mayor (~**2,56 M AVAX** netos en Q3).

## Sui

Confirmados con búsqueda (2026-12-06): **Libra** se anunció en **junio de 2019**, luego se llamó **Diem** y la billetera
**Novi**; la asociación vendió sus activos en **enero de 2022** y Novi cerró ese año. **Mysten Labs** se fundó en **2021** por
**Evan Cheng**, **Adeniyi Abiodun**, **Sam Blackshear**, **George Danezis** y **Kostas Chalkias**, todos con pasado en Diem;
**Aptos** salió del mismo tronco. El token **SUI** se desplegó el **12/4/2023** y la red principal abrió el **3/5/2023** con
más de **100 validadores** y **400 nodos**. **DeepBook** llegó el **12/7/2023**; **zkLogin** el **13/9/2023**; **Walrus** abrió
su red principal el **27/3/2025**.

**Modelo:** cada objeto tiene ID, dueño y versión; los objetos de un solo dueño usan el camino rápido sin consenso y los
compartidos pasan por consenso. **Narwhal + Bullshark** fue el primer diseño; **Mysticeti** se activó el **25/7/2024** (DAG sin
certificados): con **137 validadores** y 5.000 TPS dio **650 ms** de latencia mediana frente a **2,89 s** de Bullshark; en
condiciones ideales se reportaron **390 ms**. **Mysticeti v2** llegó en **noviembre de 2025**; los **PTB** permiten hasta
**1.024** operaciones por transacción.

**Token y red (2026):** tope de **10.000 M SUI**, **~4.140 M** circulantes (**41,4 %**), **123 validadores activos**, **18** de
coeficiente Nakamoto, **~7,07 B SUI** en stake y **~293 M USD** de TVL (DefiLlama, 6/12/2026). La distribución inicial fue
**50 %** Community Reserve, **20 %** early contributors, **14 %** inversores, **10 %** Mysten Labs y **6 %** Community Access.
No hay quema sistemática: las fees de storage van al **storage fund** y los buybacks de la fundación se reinvierten.

**Cetus (2025):** ataque del **22/5/2025** por **223 M USD**; quedaron **162 M** congelados en Sui y **~61 M** cruzaron a
Ethereum. La votación empezó el **27/5** y cerró con **90,9 %** del stake a favor; los fondos pasaron a un **multisig 4 de 6**
(dos llaves de Cetus, dos de la Sui Foundation y dos de OtterSec). Cetus reabrió en junio con un préstamo de **30 M USD** de la
fundación y devolvió los fondos; el episodio dejó abierto el debate sobre la intervención de los validadores.

## Hyperliquid

Confirmados con búsqueda (2026-12-06): **Jeff Yan**, físico y matemático de Harvard con paso por trading de alta frecuencia,
fundó **Chameleon Trading**; tras la caída de **FTX** en **noviembre de 2022** orientó al equipo a construir un exchange donde
el usuario conservara el control. Hyperliquid abrió a fines de **febrero de 2023** y lanzó **HLP** en **mayo de 2023**. En
**enero de 2024** Yan rechazó una oferta de ~**100 M USD** por una valuación de **1.000 M USD**. No hubo capital de riesgo ni
market makers pagos.

**Token y arquitectura:** **HYPE** se distribuyó el **29/11/2024**: **31 %** de **1.000 M** a ~**94.000** usuarios tempranos,
sin bloqueo; fundadores y equipo recibieron **23,8 %** con un año de bloqueo. **HyperBFT** es una variante de **HotStuff**;
**HyperCore** concentra libro de órdenes, margen y liquidaciones; **HyperEVM** se lanzó el **18/2/2025** y es compatible con
Ethereum. La documentación reporta ~**200.000 órdenes/s**, latencia mediana de **0,2 s**, p99 de **0,9 s** y finalidad de un
bloque. En 2026 el suministro era ~**948,6 M HYPE** tras quemas, con **436,1 M** en staking (~**46 %**); la **Assistance
Fund** compra HYPE con parte de las comisiones y lo quema.

**Validadores e incidentes:** **27 validadores activos**; **5** de la fundación concentraban ~**47,49 %** del stake y los **3**
mayores superaban **1/3**. La cola de retiro de stake es de **7 días**. El **12/3/2025** una ballena abrió un largo de ETH con
apalancamiento **50x** y ~**300 M USD**; tras retirar colateral fue liquidada: el usuario ganó ~**1,8 M USD** y **HLP** perdió
~**4 M USD** en un día. Hyperliquid bajó el apalancamiento máximo de BTC/ETH a **40x/25x**. El **26/3/2025** un operador manipuló
**JELLY**; los validadores votaron delistarlo, la fundación reembolsó a los usuarios no marcados y HLP terminó con ~**700k
USDC** de ganancia en 24 h. El episodio mostró que la gobernanza puede intervenir en una crisis.

**Mercados y stablecoin:** **HIP-3** llegó en **octubre de 2025**: crear un mercado de perpetuos requería bloquear **500.000
HYPE**. **TradeXYZ** superó los **100 mercados** y en **2026** se lanzó un perpetuo licenciado sobre el **S&P 500**. **USDH**
se lanzó en **septiembre de 2025** por votación de validadores, pero entró en **sunset** el **14/5/2026**: se deshabilitó el
minting y la redención a **USDC** quedó a cargo de **Native Markets**; **Coinbase** pasó a ser el deployer oficial de USDC/AQA.

## Polkadot

Confirmados con búsqueda (2026-12-05): **Gavin Wood** cofundó Ethereum, escribió el **paper amarillo** y propuso **Solidity**;
dejó la Fundación Ethereum en **enero de 2016** y fundó **Parity** (antes Ethcore). El primer documento de Polkadot es de
**octubre de 2016**; la **Fundación Web3** (Zug) se creó en **2017** con **Peter Czaban**, y **Robert Habermeier** es
cofundador. La venta de **octubre de 2017** vendió el **50 %** del suministro inicial y recaudó ~**144,3 M USD** en ETH
(~**429.000 ETH**), con una parte privada de ~**83 M USD**; excluyó a estadounidenses y chinos. El **6/11/2017** una falla en
la biblioteca de las billeteras multifirma de Parity congeló ~**513.774 ETH** (~**155 M USD** de entonces), incluida buena
parte de la venta; nunca se recuperaron. En **2019** hubo una venta privada de ~**43 M USD**.

**Lanzamiento y arquitectura:** **Kusama** nació en **septiembre de 2019** como red hermana con token **KSM**. La red
principal se lanzó el **26/5/2020** con autoridad y pasó a **NPoS** en junio; las transferencias llegaron en **agosto de
2020** y la **redenominación 100×** se aplicó el **21/8/2020** (de 10 M a 1.000 M de DOT, sin cambiar la participación). La
cadena central (**relay chain**) coordina el consenso y da **seguridad compartida** a las **parachains**; **XCM** es el
formato de mensajes entre cadenas, no un puente. La primera subasta de parachain fue el **11/11/2021** y la ganó **Acala**;
las primeras cinco quedaron activas el **17/12/2021**. **XCM** se lanzó el **4/5/2022**. El **coretime ágil** reemplazó las
subastas el **19/9/2024**: se compra cómputo por **28 días** o por bloque y se puede dividir o revender.

**Estado en 2026:** la **migración a Asset Hub** se completó el **4/11/2025** (saldos, staking y gobernanza; depósito mínimo
**0,01 DOT**), y la cadena central quedó con seguridad e interoperabilidad. **JAM** (paper de **abril de 2024**) sigue sin
fecha: en **septiembre de 2026** se publicó el plan de migración y se probaron **255 validadores**. El **referéndum 1710**
(enero de 2026, **81 %** de apoyo) fijó un tope de **2.100 M DOT**; el primer recorte de emisión fue el **14/3/2026**
(**53,6 %**) y luego baja **13,14 %** de la brecha cada dos años. Suministro ~**1.600 M DOT**, ~**826–908 M** en staking
(**51–53 %**), **500 validadores** y desbloqueo de nominadores de **2 eras (~2 días)** desde 2026 (antes 28 días). **OpenGov**
registró **474 referéndums** en 2025 y ~**319 M DOT** bloqueados en votación (+58 %).

## Cardano

Confirmados con búsqueda (2026-12-05): proyecto de **2015**; IOHK (luego Input Output) de **Charles Hoskinson** y **Jeremy Wood**,
**Emurgo** y la **Cardano Foundation** en Suiza. La venta de vouchers se hizo en **cinco tandas** entre **septiembre de 2015** y
**enero de 2017**: **108.844,5 BTC** (~**62,2 M USD** netos), **25.927.070.538 ADA** vendidas y **94,45 %** de los compradores en
Japón. El génesis tuvo **31.112.484.646 ADA**: **5.185.414.108** para las tres entidades (IOHK 2.463.071.701; Emurgo
2.074.165.644; Fundación 648.176.761) y el resto en reservas; el tope es **45.000 M**. Eras: **Byron** (septiembre de 2017),
**Shelley** (julio de 2020), **Alonzo** (12/9/2021), **Vasil** (22/9/2022), **Chang** (1/9/2024), **Plomin** (29/1/2025) y
**van Rossem** (18/7/2026, época 644, protocolo 11). La **constitución** se ratificó el **18/2/2025**, entró en vigor el
**23/2/2025** y se actualizó con **79 %** de los DRep el **24/1/2026**. **Dijkstra** y **Leios** están en pruebas a fines de 2026.

**Consenso:** Ouroboros es la primera prueba de participación con paper revisado (Crypto 2017). Épocas de **5 días**, slots de
**1 s**, bloques de ~**20 s**; saturación ~**78 M ADA** y **k = 500**. Delegar no bloquea las monedas. En noviembre de 2026 había
~**2.654** pools activos (hasta **2.880** registrados), **21,5 B ADA** delegados (~**58 %** de la circulación), **1,29 M**
delegaciones, tesoro ~**1,43 B ADA** y reservas ~**5,98 B**. La gobernanza usa **DRep**, operadores de pools y comité
constitucional; el tesoro se reparte por votos.

**Modelo y ecosistema:** **eUTXO** (billetes con dueño y datos); la concurrencia fue el problema de 2021. Contratos en **Plutus**
(sobre Haskell), con **Aiken** como alternativa. Estables nativas: **USDCx** (febrero de 2026), **USDM** (marzo de 2024),
**USDA**, **DJED** (enero de 2023, con **SHEN**) e **iUSD** (Indigo). El total de estables ronda **57 M USD** y el DeFi ~**50–70 M
USD**. **Midnight**: **NIGHT** lanzado en **diciembre de 2025** (Glacier Drop de 4.500 M), génesis el **17/3/2026** y lanzamiento
público el **30/3/2026**; **DUST** es el recurso de fees. **Hydra** y **Mithril** siguen en desarrollo.

## TON

Confirmados con búsqueda (2026-12-05): la venta privada de **Gram** en 2018 recaudó **1.700 M USD** para Telegram. La **SEC**
demandó en **octubre de 2019**; en **marzo de 2020** hubo medida cautelar y en **mayo de 2020** Telegram abandonó el proyecto,
devolvió **más de 1.200 M** y pagó **18,5 M** de multa. La comunidad continuó el código como **NewTON** (mayo de 2020) y en
**marzo de 2021** Telegram transfirió `ton.org` y el repositorio. En **2021** tomó el nombre **The Open Network** y en **2022**
terminó la minería inicial: la red pasó a prueba de participación.

**Adopción:** billetera en Telegram y **TON Space** en **2023**; **USDT** en TON desde **abril de 2024** (más de 1.000 M a fin de
ese año); en **enero de 2025** TON quedó como única red para mini apps con cripto (plazo 21/2/2025; Telegram ~950 M de usuarios
mensuales). En **mayo de 2026** Telegram aparece como el mayor validador y la fuerza detrás de la red; el **15/6/2026** Toncoin
pasó a llamarse **Gram** con el **81,22 %** de los votos.

**Juegos tap-to-earn:** Notcoin desde el **1/1/2024** (~**40 M** de jugadores, **11,5 M** reclamaron); Hamster Kombat con ~**300 M**
totales, **131 M** elegibles y ~**41 M** en noviembre de 2024; el interés cayó ~**80 %** entre junio y diciembre de 2024 y la
retención quedó en **5–20 %**. Las billeteras activas de TON pasaron de ~**1,47 M** en septiembre a menos de **500 K** en diciembre.

**Arquitectura:** masterchain, basechain y shardchains con fragmentación dinámica (hasta 2^60); mensajes asíncronos; la billetera
es un contrato; TVM; FunC y Tact legacy, **Tolk 1.0** recomendado desde julio de 2025; jettons. **Catchain 2.0** (9/4/2026) con
bloques de ~**0,4 s** y finalidad de ~**1 s**; corte de ~**40 min** el **1/6/2025** e incidente de rendimiento el **13/7/2026**
(shards limitados a 4). Validadores ~**332–380** con ~**618–680 M TON** en juego.

**Suministro:** ~**5,16–5,29 B** sin tope; **5 B** iniciales en 20 contratos PoW Giver minados entre julio de 2020 y junio de 2022;
**98,55 %** premineado y **1,45 %** a desarrolladores y testers; **1,081 B** congelados en **171** direcciones por **48 meses**
(febrero de 2023–febrero de 2027); **TON Believers Fund** con **1,32 B** bloqueados de julio a octubre de 2023 por **36 meses**
(hasta octubre de 2028); Telegram con ~**327 M** (6 %) y alta concentración de ballenas.

## Bitcoin

Confirmados con búsqueda: documento del 31/10/2008, bloque génesis del 3/1/2009 con su titular, SegWit del 24/8/2017, Taproot del
14/11/2021 en el bloque 709.632, halving de abril de 2024 en el bloque 840.000, próximo halving en el bloque 1.050.000 (2028),
BIP-110 y su separación en agosto de 2026 con 2,53 % de bloques a favor, BIP-360 todavía en borrador.

Calculados a partir del calendario de emisión: más de 20 millones emitidos a esta altura, más del 95 % del total, suma de cada etapa.

Tomados del documento de Satoshi: tabla de probabilidades del atacante con el 10 % de la potencia.

**Escritos de memoria, sin confirmar con búsqueda (conviene una segunda mirada):** el cambio de filtro de datos de Bitcoin Core en
2025; las fechas de DigiCash, Hashcash, b-money y Bit Gold; el error del 15/8/2010 y los 184 mil millones; la pérdida de cerca de
la mitad de la potencia por la prohibición china de 2021; los últimos mensajes de Satoshi (diciembre de 2010 y abril de 2011); el
millón de monedas que se le atribuye (estimación); los años de las placas de video y los ASIC; los fondos cotizados de 2024. El
consumo de energía y la potencia de la red se dicen solo como orden de magnitud.

## Base

Confirmados con búsqueda (2026-12-15): Base anunciada en **febrero de 2023** y abierta el **9/8/2023** (ya en «Capas 2»);
el **15/9/2025** Base dijo que empezaba a **explorar** un token propio, sin fecha, reparto ni promesa a octubre de 2026; el
**18/2/2026** anunció que deja el **OP Stack** por un código propio unificado (repositorio base/base, basado en piezas abiertas
como Reth), sigue compatible con la especificación y reemplaza a Optimism en su consejo de seguridad; pasa de 3 a 6
actualizaciones por año. Con la salida, el reparto de ingresos con el Optimism Collective no continúa. Al 3/12/2026 Base figura
en **etapa 1** (ethbeat.org). **Conocimiento general, confirmar al producir:** Jesse Pollak lidera Base; las comisiones se pagan en
ETH; el secuenciador lo opera Coinbase; cbBTC (septiembre de 2024) es un bitcoin envuelto custodiado por Coinbase; Aerodrome es
el mayor intercambio de la red. Sin cifras de valor bloqueado ni de ingresos en el guion.

## Arbitrum

Confirmados con búsqueda: Arbitrum One abrió el **31/8/2021** y ARB se lanzó en **marzo de 2023** (ver «Capas 2»); **BoLD**
llegó a Arbitrum One y Nova el **12/2/2025** tras un voto de la DAO, con validación sin permiso; **Timeboost** devolvió más de
**6 M USD** a la DAO en 2025; la DAO tuvo **6,19 M USD** de ingresos en el primer semestre de 2026 (comisiones de Arbitrum One,
Timeboost, licencias del programa de expansión y tesorería); **Robinhood Chain** (cadena Orbit) abrió su red de prueba el
**10/2/2026** y la red principal el **1/7/2026**; en julio de 2026 aportó ~35 % de los ingresos de la DAO. Offchain Labs tiene un plan
de compra de ARB desde marzo de 2025. Al 3/12/2026 Arbitrum One está en **etapa 1**. **Conocimiento general, confirmar al producir:**
fundadores Ed Felten, Steven Goldfeder y Harry Kalodner, con origen en investigación de Princeton (paper de 2018); Nitro en
agosto de 2022; Nova (AnyTrust) en 2022; suministro de ARB de 10.000 M; la polémica AIP-1 de abril de 2023 (750 M de ARB ya
movidos por la fundación antes del voto); consejo de seguridad de 12 miembros que actúa con 9 firmas; Stylus en 2024.

## Optimism

Confirmados con búsqueda (2026-12-15): OP Mainnet abierta en **diciembre de 2021** (una fuente secundaria, ver «Capas 2»); el
**22/1/2026** la Fundación Optimism aprobó destinar el **50 %** de los ingresos de la Superchain a recomprar OP cada mes; el **18/2/2026**
Base anunció que dejaba el OP Stack y el reparto de ingresos con el colectivo no continúa; Base aportaba la gran mayoría de esos
ingresos (las fuentes dicen entre ~90 % y 96,5 %) y la recompra mensual cayó fuerte (una fuente: de 6,95 M a 0,93 M de OP); los
ingresos de **OP Enterprise** van a la fundación y no a la recompra. OP Mainnet en **etapa 1** al 3/12/2026. **Conocimiento general,
confirmar al producir:** origen en Plasma Group (2018) y Optimism PBC (2019) con Jinglan Wang, Karl Floersch, Kevin Ho y Ben Jones;
token OP en **mayo de 2022** con un suministro inicial de **4.294.967.296** (2 elevado a 32); el error de **junio de 2022** en que
Wintermute perdió **20 M de OP** por dar una dirección que no existía en Optimism (devolvió la mayor parte después); Bedrock el
**6/6/2023**; pruebas de fallas sin permiso en **junio de 2024**; Token House y Citizens' House; financiamiento retroactivo de bienes
públicos (RetroPGF); reparto de la Superchain: 2,5 % de los ingresos del secuenciador o 15 % de la ganancia neta, lo que sea mayor.
Sin precios ni caídas de cotización en el guion.

## Robinhood Chain

Confirmados con búsqueda (2026-12-15): Robinhood ofreció fichas de acciones de Estados Unidos a clientes elegibles de la
Unión Europea, emitidas sobre **Arbitrum**, a fines de **junio de 2025**; a principios de **julio de 2025** OpenAI dijo que esas
fichas «no son acciones de OpenAI» y que no había participado; el director de Robinhood, **Vlad Tenev**, admitió que técnicamente
no eran acciones y que la exposición era a través de una sociedad vehículo; las fuentes no coinciden sobre los dividendos y el
voto queda en Robinhood. **Robinhood Chain**: red de prueba el **10/2/2026**, red principal pública el **1/7/2026**, cadena de
**Arbitrum Orbit** sobre Ethereum, comisiones en **ETH**; fichas de acciones disponibles en **más de 120 países** según la
jurisdicción. Las cifras de valor bloqueado y volumen no coinciden entre fuentes: no van en el guion. **Conocimiento general,
confirmar al producir:** Robinhood fundada en **2013** por Vlad Tenev y Baiju Bhatt; restricción de compras de GameStop y otras
acciones en **enero de 2021**.

## zkSync

Confirmados con búsqueda: zkSync Era abrió en **marzo de 2023** (ver «Capas 2»); al 3/12/2026 ZKsync Era está en **etapa 0**;
**ZKsync Lite**, la red original, cerró el **4/5/2026** (anunciado en febrero de 2026); en 2026 Matter Labs firmó acuerdos con bancos
para cadenas privadas y una fuente señala que el token no recibía nada de esos acuerdos (opinión de un medio); hubo un piloto de
staking de ZK entre febrero y mayo de 2026 (fuente secundaria). **Conocimiento general, confirmar al producir:** Matter Labs fundada
por **Alex Gluchowski**; zkSync Lite (antes 1.0) en **junio de 2020**; token **ZK** el **17/6/2024** con un suministro de **21.000 M** y un
reparto polémico por los filtros contra cuentas falsas; en **abril de 2025** una cuenta de administración comprometida emitió tokens
del reparto no reclamados (~5 M USD; se recuperó la mayor parte); abstracción de cuentas nativa; probador Boojum (2023) y Airbender
(2025); ZK Stack y cadenas privadas Prividium. Sin precios en el guion.

## Starknet

Confirmados con búsqueda: Starknet abrió el **16/11/2021** (ver «Capas 2») y está en **etapa 1** desde **mayo de 2025** (al 3/12/2026,
también etapa 1); la actualización **Grinta** introdujo una arquitectura de secuenciador descentralizado, preconfirmaciones de menos de un
segundo y un nuevo mercado de comisiones; tras ella hubo un corte en **septiembre de 2025** (unas 9 h según una fuente) y otro el **5/1/2026**,
de **09:42 a 14:17 UTC** según el informe oficial, por una falla del ejecutor: la ejecución incorrecta nunca llegó a Ethereum gracias a las
pruebas y no se perdieron fondos; la participación con bitcoin se introdujo en **2025** (STRK y BTC envuelto; la cifra de 75 %/25 % es de un
artículo de opinión, no va al guion). **Conocimiento general, confirmar al producir:** StarkWare fundada en **2018** por **Eli Ben-Sasson**
(profesor del Technion, coinventor de las pruebas STARK) y otros; **StarkEx** desde 2020 para aplicaciones como dYdX, Immutable y Sorare;
lenguaje **Cairo**; token **STRK** con reparto en **febrero de 2024** y un suministro de **10.000 M**; abstracción de cuentas nativa;
participación de STRK desde noviembre de 2024.

## Linea

Confirmados con búsqueda: Linea abrió en **agosto de 2023** (ver «Capas 2»); está en **etapa 0** al 3/12/2026; su quema: el **20 %** de las
comisiones netas en ether se quema y el **80 %** se usa para comprar LINEA en el mercado y quemarlo; **Consensys** tiene el **15 %** del
suministro bloqueado por **cinco años**; la red anunció rendimiento nativo para el ether que se deposita en ella (2025). **Conocimiento
general, confirmar al producir:** Consensys fundada por **Joseph Lubin** en **2014**, creadora de **MetaMask** e **Infura**; campaña de
puntos **LXP** en 2023; token **LINEA** en **septiembre de 2025** con un suministro de unos **72.000 M** y sin reparto a fondos de inversión;
el **2/6/2024** el secuenciador se detuvo para frenar a quien había robado al intercambio Velocore (~6,8 M USD), con críticas por
censura. Sin precios ni caídas de cotización en el guion; la prueba con bancos y el posible ingreso de Consensys a la bolsa no se
confirmaron y no van.

## Unichain

Confirmados con búsqueda (2026-12-15): Unichain abrió su red principal el **11/2/2025** (algunas fuentes; confirmar); en **diciembre de 2025**
la gobernanza de Uniswap aprobó con ~**99,9 %** la propuesta que activa el cobro de comisiones del protocolo (en pools v2 y v3) y una
quema de **100 M UNI** de la tesorería; los ingresos netos del secuenciador de Unichain van al sistema de quema; el **15/12/2026** otra
votación subió la comisión del protocolo en algunos pools de v4. **Conocimiento general, confirmar al producir:** Uniswap lanzado en
**noviembre de 2018** por **Hayden Adams**; Unichain anunciada en **octubre de 2024**, construida con el **OP Stack** y miembro de la
Superchain; bloques de **1 s** y sub-bloques de ~**200–250 ms** (Flashblocks, con Flashbots); armado de bloques dentro de entornos
seguros de hardware; Uniswap v4 con «hooks» desde **enero de 2025**; red de validación con UNI en participación (planificada); Unichain
en etapa 1. Las cifras anualizadas de volumen e ingresos son de una sola fuente: no van al guion.

## MegaETH

Confirmados con búsqueda (2026-12-15): red principal pública el **9/2/2026**; token **MEGA** lanzado el **30/4/2026**, suministro fijo de
**10.000 M**, **53,3 %** reservado para recompensas de participación atadas a metas de uso (KPI); el lanzamiento se habilitó cuando
**10 aplicaciones** cumplieron la primera meta; la fundación dice que usará los ingresos de la moneda estable **USDm** para recomprar MEGA;
objetivo declarado de **100.000** operaciones por segundo. **Conocimiento general, confirmar al producir:** fundadores **Lei Yang** (y
Shuyao Kong); ronda inicial de **2024** con participación de **Vitalik Buterin** y **Joseph Lubin** como inversores individuales; red de
prueba pública en **marzo de 2025**; venta pública del token en **octubre de 2025**, con mucha más demanda que oferta; mini bloques de
~**10 ms**; datos publicados en **EigenDA** (no en Ethereum); USDm emitido con **Ethena**. Cifras de valor bloqueado y precios: no van.

## Stellar

**Conocimiento general, confirmar al producir** (la búsqueda de 2026-12-15 solo trajo agregadores): Stellar fundada en **2014** por
**Jed McCaleb** (cofundador de Ripple y creador de Mt. Gox antes de venderlo) y **Joyce Kim**; la **Stellar Development Foundation** es una
fundación sin fines de lucro; en **2015** cambió a su propio protocolo de consenso (SCP, de David Mazières); el **4/11/2019** la fundación
quemó unos **55.000 M XLM**, cerca de la mitad del suministro, y se había eliminado la inflación ese mismo año; suministro total ~**50.000 M**;
comisión base **0,00001 XLM**; cada cuenta necesita una reserva mínima (1 XLM); un libro de órdenes incorporado; alianza con **MoneyGram**
desde **2021** para cargar y retirar efectivo con USDC; contratos inteligentes **Soroban** desde **febrero de 2024**; el fondo del mercado de
dinero de **Franklin Templeton** registra sus cuotas en Stellar desde **2021**; corte de la red en **mayo de 2019** (~1 h). Fuentes de agregador
(sin confirmar, no van): MoneyGram y Figure como validadores (7/2026) y unos 3.000 M USD en activos tokenizados (8/2026).

## Plasma

Confirmados con búsqueda (2026-12-15, fuentes de agregadores, cotejar): Plasma es una capa 1 para monedas estables con envíos de
**USDT sin comisión**; **XPL** paga las comisiones de lo que no está subsidiado; suministro total **10.000 M**; el **28/7/2026** se liberaron
**1.000 M XPL** (10 %) a compradores de la venta en Estados Unidos; desde el **25/10/2026**, liberaciones mensuales de equipo e inversores;
**1/12/2026**: cuentas en dólares para empresas; **10/12/2026**: la empresa anunció que destinará las cuotas de membresía en dólares a recomprar
XPL y que planea terminar las recompensas en XPL a principios de **2027**; alianza con **Stripe** para tarjetas en más de **30** países
(octubre de 2026, una fuente: va con cautela). **Conocimiento general, confirmar al producir:** fundador **Paul Faecks**; inversores
vinculados a **Bitfinex** y Tether (incluido **Paolo Ardoino**); campaña de depósitos de **junio de 2025** que se llenó en minutos; red
principal y token el **25/9/2025**, con unos **2.000 M USD** en monedas estables desde el inicio; consenso PlasmaBFT; puente con Bitcoin
planificado; app **Plasma One**; caída fuerte de la actividad y del valor del token después del lanzamiento (sin cifras en el guion).

## Monad

Confirmados con búsqueda (2026-12-15): red principal y token **MON** el **24/11/2025**; reparto a más de **230.000** personas habilitadas,
con reclamos entre mediados de octubre y el **3/11/2025** y un filtro fuerte de cuentas falsas; el reparto fue cerca del **3 %** del total y unas
**3.330 M** de MON; suministro total **100.000 M** MON (otra fuente dice 1.000 M: no va); objetivo de rendimiento comparable con Solana manteniendo
compatibilidad con Ethereum. **Conocimiento general, confirmar al producir:** fundada en **2022** por **Keone Hon** y James Hunsaker, ex
**Jump Trading**; ronda de **225 M USD** en **2024** liderada por **Paradigm**; venta pública en la plataforma de Coinbase en **noviembre de
2025**; objetivo de **10.000** operaciones por segundo, bloques de **0,4 s** y finalidad cercana a **0,8 s**; ejecución en paralelo optimista,
ejecución diferida, consenso MonadBFT y base de datos MonadDb. Sin datos de actividad de 2026 confirmados: no van cifras de uso.

## Arc

Confirmados con búsqueda (2026-12-15): red principal de **Arc** el **16/9/2026**; las comisiones se pagan en **USDC** (apunta a ~**1 centavo**
por operación); consenso de **prueba de autoridad** con **11** validadores institucionales más Circle (otra fuente dice más de 100: no va);
entre los fundadores validadores, **BlackRock, Visa y DTCC**; Circle creó **10.000 M ARC** en el bloque inicial pero aclaró que eso no es un
compromiso de lanzamiento público y que ningún token ARC se lanzó; ARC no tiene función en las comisiones. **Conocimiento general, confirmar
al producir:** **Circle** emite **USDC** desde **2018** (al principio junto con Coinbase); salió a la bolsa de Nueva York en **junio de 2025**;
en **marzo de 2023**, con **3.300 M USD** de reservas atrapadas en Silicon Valley Bank, USDC llegó a cotizar cerca de **0,87 USD** por un fin de
semana hasta que se garantizaron los depósitos; Arc anunciada en **agosto de 2025**, red de prueba en **octubre de 2025**; consenso
Malachite, privacidad opcional y un motor de cambio de divisas (StableFX); **EURC** es el euro digital de Circle.

## Tempo

Confirmados con búsqueda (2026-12-15): red principal de Tempo el **18/3/2026**, tras una red de prueba pública en **diciembre de 2025**;
la impulsan **Stripe** y **Paradigm**; no tiene token propio: las comisiones se pagan en monedas estables, y el equipo citó la falta de
claridad regulatoria; junto con la red principal presentó un protocolo abierto de **pagos entre máquinas** (Machine Payments Protocol,
MPP) para que programas y agentes de IA paguen servicios; un directorio con **más de 100** servicios integrados; empresas como
**Mastercard, UBS, Klarna y Visa** probaron pagos en la red de prueba; **Klarna** anunció una moneda estable en Tempo. Una sola fuente
(sin confirmar, va con cautela): validadores externos (Stripe, Visa, Zodia Custody) desde abril de 2026 y red con permiso, con plan de
abrirse. **Conocimiento general, confirmar al producir:** Tempo anunciada en **septiembre de 2025**, compatible con la máquina de Ethereum;
ronda de **500 M USD** en **octubre de 2025**; Stripe compró **Bridge** (moneda estable, anunciado en 2024) y **Privy** (billeteras, 2025).

## Aptos

Confirmados con búsqueda (2026-12-15): **Baby Raptr**, primera parte del consenso Raptr, llegó a la red principal en **junio de 2025** y
redujo la latencia de finalidad cerca de un **20 %**; con **Velociraptr** el tiempo de bloque bajó de unos **100 ms** a **60 ms** en
**diciembre de 2025**; en **febrero de 2026** la fundación anunció un cambio del token con **tope máximo de suministro** y comisiones más altas
(se habló de **10 veces**), buscando que APT se vuelva deflacionario; **BlackRock y Franklin Templeton** gestionan más de **723 M USD** en
activos tokenizados en Aptos; contratos de futuros de APT regulados en Estados Unidos. **Conocimiento general, confirmar al producir:**
Aptos fundada en **2021** por **Mo Shaikh** y **Avery Ching**, ex integrantes del proyecto Diem de Meta; red principal el **17/10/2022**;
**Libra** anunciada en **junio de 2019**, rebautizada **Diem** en **diciembre de 2020**, cerrada en **enero de 2022**; ejecución en paralelo
Block-STM; cuentas sin frase semilla con inicio de sesión de Google o Apple; red frenada unas **5 h** el **19/10/2023**; suministro inicial
**1.000 M APT** con liberaciones mensuales.

## Sei

Confirmados con búsqueda (2026-12-15): la comunidad aprobó en **mayo de 2025** la propuesta **SIP-3**, que retira los contratos CosmWasm y las
operaciones nativas de Cosmos, para que solo direcciones compatibles con Ethereum puedan enviar operaciones; en **enero de 2026** Sei fijó
como meta terminar la transición a **mediados de 2026** (con pasos en la red de prueba entre enero y marzo); el plan **Giga**, presentado el
**29/5/2026**, apunta a **200.000** operaciones por segundo y finalidad de **400 ms**, con un nuevo motor de ejecución, uno de almacenamiento y
el consenso **Autobahn**; según una fuente, la versión **6.6** de la red principal ya incluyó los dos primeros (sin confirmar si la
transición completa terminó: el guion lo dice con cautela). **Conocimiento general, confirmar al producir:** Sei fundada en **2022** por
**Jeff Feng** y **Jayendra Jog**; red principal en **agosto de 2023**, construida con herramientas de Cosmos y un libro de órdenes incorporado;
**Sei V2** (mediados de 2024) sumó una máquina compatible con Ethereum con ejecución en paralelo; bloques de ~**400 ms**.

## Near

Confirmados con búsqueda (2026-12-15, fuentes secundarias, cotejar): las prioridades de 2026 se centraron en las **intenciones** (NEAR
Intents) y en **NEAR AI**; una fuente dice que las intenciones llegaron a **10.000 M USD** de volumen acumulado en **enero de 2026** (no va al
guion como cifra exacta); en **febrero de 2026** Near presentó infraestructura confidencial entre redes para agentes de IA; una actualización
de **julio de 2026** sumó firmas resistentes a computadoras cuánticas (estándar aprobado por el NIST) y fragmentación dinámica. **Conocimiento
general, confirmar al producir:** Near fundada en **2018** por **Illia Polosukhin** (coautor del artículo de **2017** que presentó los
transformadores, base de los modelos de lenguaje actuales) y **Alexander Skidanov**; red principal en **2020**; fragmentación **Nightshade**;
cuentas con nombre (por ejemplo «ana.near»); el **70 %** de las comisiones se quema; inflación anual de alrededor de **5 %**, con una
propuesta aprobada en **2025** para bajarla a **2,5 %** (la búsqueda no la confirmó: va con cautela); **firmas en cadena** desde **2024**.

## Sonic

Confirmados con búsqueda (2026-12-15): en **agosto de 2025** los poseedores de S aprobaron un plan que autoriza emitir unos **150 M USD** en
tokens S para expandirse en Estados Unidos (otra cifra: 633,9 M S nuevos, ~196 M USD), con una empresa en Estados Unidos, un fondo cotizado
que siga a S y una oficina en Nueva York; en **noviembre de 2025**, Sonic Labs presentó una nueva versión del sistema de reparto de comisiones
(**hasta 90 %** para programadores; en otras operaciones, la mitad se quema y la mitad va a validadores) y más quema programada; la búsqueda no
trajo novedades de 2026. **Conocimiento general, confirmar al producir:** Fantom nació en **2018**; **Andre Cronje** fue una figura clave en el
auge de **2021**; en **julio de 2023** colapsó **Multichain**, el puente más usado por Fantom, y muchas monedas puenteadas perdieron su respaldo;
Sonic abrió en **diciembre de 2024**, con cambio de **FTM a S uno a uno**; finalidad en menos de un segundo; puente **Sonic Gateway** con un
mecanismo de salida si el puente deja de funcionar.

## Berachain

Confirmados con búsqueda (2026-12-15): en **enero de 2026** se propuso bajar la inflación anual de **BGT** de **8 % a 5 %**; el **7 y 8 de julio
de 2026** una bifurcación de la red principal («PoL Next») terminó la emisión de BGT y pasó los premios a **WBERA** (BERA envuelto); quienes
tenían BGT o derivados debían pasarlos a mano a sWBERA con las herramientas oficiales; hubo críticas porque quitar la función de gobierno de
BGT concentra poder; un resumen de fin de **2025** habla de más de **25 M BERA** en prueba de liquidez y más de **30 M USD** en ingresos
repartidos (fuente secundaria, no va como cifra). **Conocimiento general, confirmar al producir:** nació de la colección de dibujos de osos
**Bong Bears** (2021), con fundadores seudónimos; ronda de **100 M USD** en **2024**; red principal y token **BERA** el **6/2/2025** con un reparto;
prueba de liquidez con BGT intransferible que los validadores dirigen a «bóvedas de premios»; BGT se podía quemar 1 a 1 por BERA; moneda
estable **HONEY**; en **noviembre de 2025**, tras un robo en Balancer que afectó al intercambio nativo de Berachain, los validadores frenaron la
red y aplicaron una bifurcación de emergencia para recuperar fondos.

## Cosmos

Confirmados con búsqueda (2026-12-16): el **26/11/2026** Cosmos Labs publicó una hoja de ruta de cuatro votaciones sobre la economía de ATOM; la primera, la **Prop. 1063**, se aprobó el **10–11/12/2026** y recorta la emisión por bloque cerca de **22 %** para volver al tope de **10 %** anual (la emisión se había ido a ~12,8 %); las siguientes (enero y febrero de 2027) tratan premios para quien reinvierte y bajar la inflación según ingresos; la seguridad compartida (Interchain Security) ya no es parte de la estrategia del Hub; el 12/12/2026 se formó un grupo para migrar a criptografía poscuántica (fuentes secundarias: confirmar en el foro del Hub). **Conocimiento general, confirmar al producir:** Tendermint (Jae Kwon, 2014), documento de Cosmos (2016, con Ethan Buchman), venta de ATOM en **abril de 2017** completada en minutos, Hub el **13/3/2019**, IBC en **2021** (actualización Stargate), Tendermint renombrado **CometBFT** en 2023; ATOM 2.0 rechazado en noviembre de 2022; seguridad compartida desde 2023; tope de inflación de 10 % votado en 2024; Terra hecha con el Cosmos SDK, derrumbe en mayo de 2022; dYdX v4 como cadena propia en octubre de 2023; la primera cadena de Binance (2019) usaba Tendermint; Celestia hecha con el Cosmos SDK; USDC llega por IBC desde la cadena Noble.

## Celestia

Confirmados con búsqueda (2026-12-16): en **2026** se presentó una propuesta («economía sostenible de blobs», septiembre) para cobrar por capacidad reservada y que esos ingresos reemplacen parte de la emisión de TIA; hubo actualizaciones de la red durante 2026 (una fuente habla de bloques de 6 a 3 segundos en julio y de una versión 10 con una nueva capa de datos): **no van como cifras** porque las fuentes se contradicen. **Conocimiento general, confirmar al producir:** paper **LazyLedger** (2019, Mustafa Al-Bassam y otros); nombre Celestia en **2021**; red principal y TIA el **31/10/2023** con un reparto gratuito («Genesis Drop») a cientos de miles de direcciones; desbloqueo grande de inversores y equipo a fines de **octubre de 2024** y después mensual; muestreo de disponibilidad con codificación de borrado; hecha con el Cosmos SDK; blobs de Ethereum desde **marzo de 2024** (Dencun).

## Chainlink

Confirmados con búsqueda (2026-12-16): la **Reserva de Chainlink** llegó a unos **7,21 M LINK** tras un depósito del **10/12/2026**; se alimenta con ingresos (pagos de empresas fuera de la red y comisiones convertidas a LINK) y el contrato nunca sacó LINK; CCIP se desactivó en **11 redes** el **30/11/2026**; un cambio de comisión de CCIP de 0,05 % hizo pausar servicios a Lido en cuatro capas 2; Fidelity presentó un fondo cotizado de LINK (fuentes secundarias). **Conocimiento general, confirmar al producir:** SmartContract fundada en **2014** por Sergey Nazarov y Steve Ellis; documento de **2017** con Ari Juels (Cornell) y venta de LINK en septiembre de 2017; red principal el **30/5/2019**; azar verificable (2020); CCIP en **julio de 2023**; participación (staking) desde diciembre de 2022; Reserva anunciada en **agosto de 2025**; LINK es un token de Ethereum con un total de **1.000 M**; robos por oráculos débiles en 2020 y 2022.

## Litecoin

Confirmados con búsqueda (2026-12-16): el próximo halving se espera para **mediados de 2027** (de 6,25 a 3,125 LTC por bloque); hay fondos cotizados de Litecoin en EE. UU. desde 2025 (no van en el guion); una fuente informa una falla en MWEB y una reorganización de 13 bloques en 2026: **no se usa** hasta confirmarla. **Conocimiento general, confirmar al producir:** lanzamiento el **13/10/2011** por Charlie Lee, sin venta previa; bloques de **2,5 min**, Scrypt, tope de **84 M**; halvings en 2015, 2019 y **agosto de 2023**; minado conjunto con Dogecoin desde **2014**; SegWit en **mayo de 2017** (Bitcoin en agosto); Lee anunció en **diciembre de 2017** que vendió o donó sus LTC; MWEB en **mayo de 2022**; Upbit, Bithumb y otras casas coreanas sacaron LTC en junio de 2022 por MWEB.

## Dogecoin

Confirmados con búsqueda (2026-12-16): hay fondos cotizados de Dogecoin en EE. UU. (uno de 21Shares desde enero de 2026; no van en el guion); hay una propuesta pendiente para bajar la recompensa a 1.000 DOGE por bloque, **no aprobada**. **Conocimiento general, confirmar al producir:** creada el **6/12/2013** por Billy Markus y Jackson Palmer a partir de Luckycoin (copia de Litecoin); premios al azar al principio; recompensa fija de **10.000 DOGE** por bloque desde el bloque 600.000 (febrero de 2015); bloque de **1 minuto**; minado conjunto con Litecoin desde **agosto–septiembre de 2014**; colectas de 2014 para el equipo de trineo de Jamaica (Sochi) y pozos en Kenia; Palmer se alejó en 2015; mensajes de Musk en 2021 y su paso por Saturday Night Live en **mayo de 2021**; Dogecoin Foundation reactivada en **2021**; Shiba Inu (SHIB) es un token de Ethereum de 2020; más de **150.000 M** en circulación en 2026 (cálculo: ~5.256 M por año).

## Bitcoin Cash

Confirmados con búsqueda (2026-12-16): la actualización programada del **15/5/2026** sumó más funciones a los contratos (bucles y números grandes, según fuentes secundarias; **no van con nombre** en el guion: se dice «actualizaciones cada mayo»). **Conocimiento general, confirmar al producir:** límite de 1 MB de 2010; acuerdo de Nueva York (mayo de 2017); división el **1/8/2017** en el bloque **478.558**, bloques de 8 MB; 32 MB desde mayo de 2018; Bitcoin SV el **15/11/2018**; eCash (Bitcoin ABC) el **15/11/2020**; formato CashAddr; CashTokens el **15/5/2023**; límite adaptable desde **mayo de 2024**; halving de abril de 2024 a 3,125 BCH; fallo del Tribunal Superior de Londres (marzo de 2024): Craig Wright no es Satoshi.

## Ethereum Classic

Confirmados con búsqueda (2026-12-16): no se encontró una actualización de red de Ethereum Classic en 2026 que cambie lo que dice el guion. **Conocimiento general, confirmar al producir:** The DAO (abril–mayo de 2016, ~14 % de los ETH); ataque del **17/6/2016** (~3,6 M ETH, reentrada); bifurcación de Ethereum el **20/7/2016** en el bloque **1.920.000**; Poloniex listó ETC días después; política monetaria **ECIP-1017** (−20 % cada 5 M de bloques, tope ~210,7 M); ataques del 51 % en **enero de 2019** y **agosto de 2020** (tres, uno de más de 3.000 bloques); cambio de algoritmo a Etchash (noviembre de 2020); suba de la potencia tras el **Merge** del 15/9/2022; investigación periodística de 2022 que señaló a un posible autor del ataque de The DAO, que lo negó.

## Monero

Confirmados con búsqueda (2026-12-16): en **agosto de 2025**, Qubic juntó gran parte de la potencia y hubo reorganizaciones de algunos bloques; la mejora **FCMP++** (pruebas de pertenencia sobre toda la cadena) sigue en pruebas, **no en la red principal** (no se menciona como hecho); el 5/12/2026 se presentó una hoja de ruta poscuántica (no va en el guion). **Conocimiento general, confirmar al producir:** CryptoNote (2012); Monero el **18/4/2014** desde Bytecoin, con la comunidad tomando el control; montos ocultos (RingCT) obligatorios desde **2017**; Bulletproofs en **2018**; RandomX desde **noviembre de 2019**; anillo de **16** desde agosto de 2022; emisión de cola de **0,6 XMR** por bloque desde **junio de 2022**, ~18,1 M emitidos antes; bloque de **2 min**; Binance la sacó en **febrero de 2024**.

## Zcash

Confirmados con búsqueda (2026-12-16): hubo cambios en los equipos de desarrollo en 2026 y una actualización de red (NU7) anunciada con fechas que no se pudieron confirmar: **no van en el guion**; tampoco las afirmaciones sin confirmar sobre fallas recientes. **Conocimiento general, confirmar al producir:** paper Zerocash (**2014**); lanzamiento el **28/10/2016** (Electric Coin Company, Zooko Wilcox); ceremonia de 2016 con **6** participantes; Sapling (**octubre de 2018**) y su ceremonia con ~90 participantes; falla de falsificación descubierta en 2018 y corregida en secreto (publicada en **febrero de 2019**), sin señales de uso; NU5 con Orchard y **Halo 2** en **mayo de 2022**; bloque de **75 s**; halvings en noviembre de **2020** y **2024**; 20 % del premio para fundadores (2016–2020) y fondo de desarrollo (2020–2024); desde noviembre de 2024, becas comunitarias y fondo bloqueado.

## Hedera

Confirmados con búsqueda (2026-12-16): el consejo tiene alrededor de **30** organizaciones; el código pasó a **Hiero**, proyecto de la LF Decentralized Trust (Fundación Linux). **Conocimiento general, confirmar al producir:** paper de hashgraph de Leemon Baird (**2016**), Swirlds; Hedera fundada en **2018**, apertura en **septiembre de 2019**; el consejo compró los derechos y liberó el código en **2022**; **50.000 M** HBAR creados de una vez; comisiones en dólares (transferencia ~0,0001 US$); participación delegada (staking) desde 2022; ataque a contratos en **marzo de 2023** con cierre temporal de los proxies; USDC nativo en Hedera; miembros como Google, IBM, Boeing, Deutsche Telekom, LG, Dell.

## Algorand

Confirmados con búsqueda (2026-12-16): desde **enero de 2025** los premios por participar van a los nodos que proponen bloques, con un mínimo de **30.000 ALGO** y un bono de la fundación por ~24 meses. **Conocimiento general, confirmar al producir:** Micali (MIT) coinventor de las pruebas de conocimiento cero (**1985**), premio Turing **2012**; Algorand fundada en **2017**; red principal en **junio de 2019**; tope de **10.000 M** ALGO; programa de gobernanza **2021–2024**; bloques de ~**2,8–3,3 s** con finalidad instantánea; saldo mínimo de **0,1 ALGO** y opt-in de activos; pruebas de estado con firmas poscuánticas **Falcon** (2022); USDC nativo.

## Kaspa

Confirmados con búsqueda (2026-12-16): la actualización **Crescendo** se activó el **5/5/2025** y llevó la red a **10 bloques por segundo**; hay planes de contratos y nuevas actualizaciones en 2026–2027 con fechas que no se pudieron confirmar: **no van con fecha** en el guion. **Conocimiento general, confirmar al producir:** GHOST (**2013**, Sompolinsky y Zohar) y su variante en Ethereum; PHANTOM/GHOSTDAG (**2018**); lanzamiento el **7/11/2021** sin venta previa; minería kHeavyHash (hoy con ASIC); emisión que baja mes a mes (mitad por año); tope ~**28.700 M** KAS; nodo reescrito en Rust; poda de datos viejos; estándar de tokens KRC-20 de la comunidad.

## Internet Computer

Confirmados con búsqueda (2026-12-16): **Caffeine**, la herramienta para crear apps por chat con IA, se presentó en **2025** y tuvo nuevas versiones en 2026; hubo propuestas para bajar la inflación de ICP que no se pudieron confirmar en fuente primaria: **no van como hecho** (el guion dice que «la comunidad discute cómo bajar los premios»). **Conocimiento general, confirmar al producir:** DFINITY (Dominic Williams, Suiza, **2016**); reparto y rondas de inversión en **2018**; red principal el **10/5/2021** y fuerte caída de ICP en las semanas siguientes; canisters con ciclos (precio atado al XDR); neuronas con plazo de hasta **8 años**; integración nativa con Bitcoin y ckBTC (**2023**); ckETH y ckUSDC; Internet Identity con llaves de acceso.

## Bittensor

Confirmados con búsqueda (2026-12-16): **Dynamic TAO** (tokens alfa por subred) desde **febrero de 2025**; primer **halving** hacia el **14/12/2025**, de **7.200 a 3.600 TAO** por día; más de **100 subredes**. **Conocimiento general, confirmar al producir:** primer paper y red en **2021**, sin venta previa; Jacob Steeves y Ala Shaabana (Fundación Opentensor); red Finney en **marzo de 2023**; robo con un paquete de software infectado y pausa de la red en **julio de 2024**; cadena Subtensor hecha con Substrate (Polkadot); tope de **21 M** TAO.

## World Chain

Confirmados con búsqueda (2026-12-16): unos **18 M** de personas verificadas con orbe (no va como cifra en el guion); frenos o restricciones de reguladores en **Kenia, España, Portugal, Hong Kong, Alemania, Brasil e Indonesia**; World Chain sobre el **OP Stack**; los repartos de WLD a verificados se fueron reduciendo. **Conocimiento general, confirmar al producir:** Tools for Humanity fundada en **2019** por Sam Altman y Alex Blania; lanzamiento y WLD el **24/7/2023** (con escaneos en Argentina); cambio de nombre a World y World Chain en **octubre de 2024**; llegada a EE. UU. en **2025**; tope inicial de **10.000 M** WLD con 75 % para la comunidad; comisiones de World Chain en ETH; reportes de venta de cuentas verificadas.

## Pi Network

Confirmados con búsqueda (2026-12-16): **red abierta el 20/2/2025**; problemas y demoras con KYC y migración; unos **16,5 M** de pioneros migrados hacia el Pi Day de 2026 (no va como cifra en el guion). **Conocimiento general, confirmar al producir:** fundadores Nicolas Kokkalis y Chengdiao Fan (doctores de Stanford); app el **14/3/2019**; red cerrada desde **diciembre de 2021**; tope de **100.000 M** PI con reparto **65 / 20 / 10 / 5 %**; círculos de seguridad de **3 a 5** personas; consenso derivado del SCP de Stellar; frase de **24 palabras**; fuerte caída tras la apertura y grandes casas de cambio que no la listaron.

# Decisiones del dueño (2026-12-01)

Aprobadas tal como estaban propuestas:
1. **Marcas en los Shorts de redes:** red, moneda y fundadores; la empresa ligada solo cuando la red no se entiende sin ella.
2. **Calendario:** un largo por semana a las 12:00 y un Short de redes por día a las 18:00; los Shorts de Bitcoin cubren desde el 3/12.
3. **Orden:** el de la tabla.
4. **Hyperliquid:** entra, con escena de alerta en el largo y en cada Short de derivados.
