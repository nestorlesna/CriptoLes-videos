# Serie «Las grandes redes»: videos largos horizontales

Videos de 20 minutos o más, en 1920×1080, pensados para verse en PC. Cada red tiene una explicación para cualquiera y después una
parte técnica. Se producen con `plantilla/largos/` (ver `plantilla/largos/README.md`). Las fichas van en `largos/<slug>.json`.

Estado (2026-12-01): **Piloto de Bitcoin aprobado por el dueño** (2 videos: 19:35 y 18:23, voz corregida y verificada con Whisper), sin subir. Se puede seguir con las otras nueve redes.

## Las 10 redes y por qué

| # | Red | Moneda | Videos | Por qué entra | Ángulo de la historia |
|---|---|---|---|---|---|
| 1 | **Bitcoin** | BTC | 2 | La red original | Dinero sin intermediario |
| 2 | **Ethereum** | ETH | 2 | Donde nacieron los contratos inteligentes, y la red con más valor en DeFi | Una computadora mundial |
| 3 | **Solana** | SOL | 2 | La gran apuesta por la velocidad en una sola capa | Rápida a costa de exigirle más a los nodos |
| 4 | **BNB Chain** | BNB | 1 | Pedida por el dueño; la más ligada a una empresa | Comodidad contra descentralización |
| 5 | **XRP Ledger** | XRP | 1 | De las más antiguas, con otro consenso | Pagos internacionales y su juicio con el regulador |
| 6 | **Tron** | TRX | 1 | Muy usada para mover dólares digitales, relevante en Latinoamérica | Una red famosa por una sola cosa |
| 7 | **Cardano** | ADA | 1 | Pedida por el dueño; el enfoque académico | Lento y revisado por pares, ¿virtud o defecto? |
| 8 | **Polkadot** | DOT | 1 | Pedida por el dueño; muchas cadenas conectadas | Del cofundador de Ethereum, una idea que tuvo que cambiar |
| 9 | **Avalanche** | AVAX | 1 | Otro consenso y cadenas a medida | Redes propias para empresas y activos reales |
| 10 | **Hyperliquid** | HYPE | 1 | La novedad que más da que hablar en 2026 | Una red entera construida para operar derivados |

Quedan como candidatas si la serie sigue: Sui, TON y las capas 2 de Ethereum (que igual aparecen en el video de Ethereum).

Total estimado: 13 videos.

## Esqueleto de cada video

1. **Gancho:** una pregunta o una historia concreta, nunca una definición.
2. **El problema:** qué quería resolver esta red que las anteriores no resolvían.
3. **Historia:** personas, fechas, crisis y decisiones.
4. **Cómo funciona, sin tecnicismos:** con un ejemplo que atraviesa todo el capítulo.
5. **Modo técnico:** consenso, modelo de datos, comisiones, lenguaje, cifras verificables.
6. **Monedas importantes de la red:** nativa, estables y las principales aplicaciones (`kind: monedas`).
7. **En qué se especializa, ventajas y desventajas.**
8. **Cuándo elegirla y cuándo no:** comparación de herramientas, no consejo de inversión.
9. **Cierre:** cinco ideas y el enlace con la próxima red.

Si la red da para dos videos: la parte 1 llega hasta el punto 4 y a su propio balance (7 y 8), y la parte 2 es técnica (5 y 6).

## Temario

### 2. Ethereum (2 videos)
- **Parte 1:** los límites de Script que vimos en Bitcoin, Vitalik Buterin con 19 años, la DAO y la división de 2016 (Ethereum y Ethereum Classic), el auge de las aplicaciones, la Fusión de 2022 y qué cambió, las comisiones y por qué aparecieron las capas 2. Balance.
- **Parte 2:** máquina virtual, modelo de cuentas contra UTXO, gas y quema de comisiones, prueba de participación y validadores, capas 2 y cómo publican datos, contratos con un ejemplo real.
- **Monedas:** ETH, las estables (USDT, USDC y las descentralizadas), UNI, AAVE, LINK, bitcoin envuelto.

### 3. Solana (2 videos)
- **Parte 1:** Anatoly Yakovenko y el reloj de la red, el golpe de la quiebra de FTX en 2022, los cortes de servicio, el regreso con las memecoins y los pagos. Balance.
- **Parte 2:** prueba de historia, ejecución en paralelo, requisitos de hardware de un validador, clientes alternativos, modelo de comisiones.
- **Monedas:** SOL, USDC y USDT en Solana, las principales de sus aplicaciones (se confirman al escribir).

### 4. BNB Chain
Del token de una casa de cambio a una red, compatibilidad con Ethereum, pocos validadores y qué implica, quema periódica de BNB, la relación con Binance y sus problemas legales. Monedas: BNB, CAKE, estables.

### 5. XRP Ledger
El origen de 2012, por qué no hay minería, consenso entre validadores de confianza, Ripple la empresa contra XRP la moneda, el juicio con la SEC, la emisión y el libro de órdenes propio. Monedas: XRP, RLUSD.

### 6. Tron
Justin Sun, la compatibilidad con Ethereum, por qué terminó siendo la vía de muchos dólares digitales, energía y ancho de banda en lugar de gas, 27 superrepresentantes, críticas sobre centralización. Monedas: TRX, USDT, USDD.

### 7. Cardano
Charles Hoskinson, el camino académico, Ouroboros, el modelo eUTXO y por qué es distinto a las cuentas, gobernanza en cadena, las críticas por la lentitud y el uso. Monedas: ADA y las principales de su ecosistema.

### 8. Polkadot
Gavin Wood y el documento que definió Solidity, cadena central y cadenas conectadas, seguridad compartida, las subastas que no terminaron de funcionar, el giro hacia un modelo más flexible. Monedas: DOT y las principales de sus cadenas.

### 9. Avalanche
La familia de consensos Snow, las tres cadenas y las redes propias, por qué interesa a empresas y a la tokenización de activos reales, sus límites. Monedas: AVAX, estables, las principales de su ecosistema.

### 10. Hyperliquid
Qué es un derivado perpetuo (explicado de cero y con su riesgo bien claro), una red hecha a medida, HyperBFT, HyperCore y HyperEVM, el lanzamiento sin inversores, el incidente de marzo de 2025 y la crítica por los pocos validadores. Monedas: HYPE, USDC.

## Reglas de contenido (qué cambia respecto de los Shorts)

| Regla | Shorts | Videos largos |
|---|---|---|
| Formato | 1080×1920, ~60 s | 1920×1080, sin máximo; mínimo el que el tema pida |
| Ideas por video | Una | Una historia completa, por capítulos |
| Marcas | Ninguna | **Se nombran cuando son parte de la historia** (Binance, Mt. Gox, Uniswap), y siempre de forma descriptiva |
| Logos | Ninguno | Siguen sin usarse: fichas con el símbolo de la moneda |
| Precios | Ninguno | **Siguen sin usarse**, tampoco capitalización ni rankings por valor |
| Recomendaciones | Ninguna | **Siguen sin usarse.** «Cuándo elegirla» compara herramientas |
| Voseo, voz, identidad | Daniela, Noche Dorada | Igual |
| Música | 0,18 | 0,09: 20 minutos de cama exigen menos volumen |
| Datos | Verificables | Verificados con búsqueda antes de escribir; los que cambian se escriben sin cifra o como orden de magnitud |

## Datos de Bitcoin verificados

Confirmados con búsqueda: documento del 31/10/2008, bloque génesis del 3/1/2009 con su titular, SegWit del 24/8/2017, Taproot del 14/11/2021 en el bloque 709.632, halving de abril de 2024 en el bloque 840.000, próximo halving en el bloque 1.050.000 (2028), BIP-110 y su separación en agosto de 2026 con 2,53 % de bloques a favor, BIP-360 todavía en borrador.

Calculados a partir del calendario de emisión: más de 20 millones emitidos a esta altura, más del 95 % del total, suma de cada etapa.

Tomados del documento de Satoshi: tabla de probabilidades del atacante con el 10 % de la potencia.

**Escritos de memoria, sin confirmar con búsqueda (conviene una segunda mirada):** el cambio de filtro de datos de Bitcoin Core en 2025; las fechas de DigiCash, Hashcash, b-money y Bit Gold; el error del 15/8/2010 y los 184 mil millones; la pérdida de cerca de la mitad de la potencia por la prohibición china de 2021; los últimos mensajes de Satoshi (diciembre de 2010 y abril de 2011); el millón de monedas que se le atribuye (estimación); los años de las placas de video y los ASIC; los fondos cotizados de 2024. El consumo de energía y la potencia de la red se dicen solo como orden de magnitud.

## Pendiente

- Revisión del dueño: formato, largo, modo técnico y pronunciación (`plantilla/largos/pronunciacion.json`).
- Subir y programar: no se hizo. El flujo de `youtube-upload` debería servir apuntando a `salida/largos/`, sin probar todavía.
