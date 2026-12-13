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


## 16. Base — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 17. Arbitrum — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 18. Optimism — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 19. Robinhood Chain — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 20. zkSync — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 21. Starknet — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 22. Linea — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 23. Unichain — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 24. MegaETH — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Capas 2 y redes de empresas sobre Ethereum.

## 25. Stellar — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Pagos y dólares digitales.

## 26. Tempo — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Pagos y dólares digitales.

## 27. Arc — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Pagos y dólares digitales.

## 28. Plasma — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Pagos y dólares digitales.

## 29. Aptos — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Nueva generación.

## 30. Monad — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Nueva generación.

## 31. Sei — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Nueva generación.

## 32. Near — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Nueva generación.

## 33. Sonic — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Nueva generación.

## 34. Berachain — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Nueva generación.

## 35. Cosmos — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Conexión e infraestructura.

## 36. Celestia — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Conexión e infraestructura.

## 37. Chainlink — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Conexión e infraestructura.

## 38. Litecoin — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Las clásicas.

## 39. Dogecoin — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Las clásicas.

## 40. Bitcoin Cash — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Las clásicas.

## 41. Ethereum Classic — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Las clásicas.

## 42. Monero — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Privacidad.

## 43. Zcash — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Privacidad.

## 44. Hedera — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Otras muy consultadas.

## 45. Algorand — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Otras muy consultadas.

## 46. Kaspa — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Otras muy consultadas.

## 47. Internet Computer — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Otras muy consultadas.

## 48. Bittensor — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Otras muy consultadas.

## 49. World Chain — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Otras muy consultadas.

## 50. Pi Network — por planificar

Solo el nombre (agregada el 2026-12-06). Grupo: Otras muy consultadas.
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

# Decisiones del dueño (2026-12-01)

Aprobadas tal como estaban propuestas:
1. **Marcas en los Shorts de redes:** red, moneda y fundadores; la empresa ligada solo cuando la red no se entiende sin ella.
2. **Calendario:** un largo por semana a las 12:00 y un Short de redes por día a las 18:00; los Shorts de Bitcoin cubren desde el 3/12.
3. **Orden:** el de la tabla.
4. **Hyperliquid:** entra, con escena de alerta en el largo y en cada Short de derivados.
