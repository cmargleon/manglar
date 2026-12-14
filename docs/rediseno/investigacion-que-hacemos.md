# Investigación mobile first — sección «Qué hacemos» de `/mercado-libre/` y `/tiktok-live/`

Fecha: 13 de diciembre de 2026 · Segunda ronda. Sustituye la primera versión de este documento, que midió las
páginas completas y no las secciones, y dejó las opciones con vicios de escritorio.
Todo se observó en **viewport de 375 × 812** (emulación móvil con agente de usuario de Android, recargando cada
sitio). No se copió texto ni recursos de terceros.

Laboratorios (noindex, fuera del sitemap): `/lab/que-hacemos-mercado-libre/` y `/lab/que-hacemos-tiktok-live/`.

Por qué importa: el tráfico llega de correos de prospección, que se abren en el teléfono. La sección tiene que
explicarse en una pantalla y media, con el pulgar, sin depender de ver dos columnas a la vez.

---

## 1. Diagnóstico de la primera versión de las seis opciones en 375 px

Medido en el DOM: altura en pantallas de 812 px, textos menores de 12 px, objetivos táctiles menores de 44 px.

| Opción | Altura | Problema en el teléfono | Corrección aplicada | Altura final |
|---|---|---|---|---|
| **ML-A · Índice** | 1,35 | 4 rótulos de 11 px («Obligatorio»). Las etiquetas en píldora parecían botones y no lo eran. | Rótulos a 12 px; las etiquetas pasan a texto corrido con puntos medios. | 1,33 |
| **ML-B · Anatomía** | 1,39 | La leyenda quedaba **debajo** de la publicación: al tocar un renglón, la parte resaltada ya no estaba en pantalla. Era la composición de escritorio (objeto + lista) puesta en fila. | Bajo la publicación, una fila de cinco números de 48 px y **una sola explicación que cambia**. La ficha de ejemplo muestra 3 atributos en vez de 4. La lista completa vuelve desde 900 px. | 1,13 |
| **ML-C · Reparto** | 1,98 | Cuatro pares apilados: dos pantallas para cuatro ideas. | Carrusel con `scroll-snap`, tarjetas al 86 %, la siguiente asomando y contador «1 / 4 · desliza». La tabla de dos columnas entra desde 768 px. | 0,91 |
| **LIVE-A · Créditos** | 1,76 | Repetía «MANGLAR» en cada renglón: gasta un tercio del ancho y fuerza saltos de línea (el mismo defecto que el informe de `/tiktok-live/` ya había señalado en su variante E). Titular de 48,75 px, por encima del rango acordado. | «Manglar» una vez por grupo, en la cabecera; los puntos conductores vuelven desde 640 px. Titular a 44 px. | 1,50 |
| **LIVE-B · El set** | 1,25 | Carrusel sin contador: no se sabía cuántos puntos había. | Contador «1 / 5 · desliza» sobre las tarjetas. | 1,28 |
| **LIVE-C · La lista** | 1,42 | 10 rótulos de 11 px. La columna «MANGLAR» repetida en ocho renglones partía cada tarea en dos o tres líneas. | Rótulos a 12 px. En el teléfono la casilla marcada ya dice quién lo hizo; la cabecera lleva «8 tachados por Manglar». La columna vuelve desde 640 px. | 1,30 |

Sin desbordamiento horizontal del documento y sin objetivos táctiles menores de 44 px, antes y después.

Patrón, igual que en la ronda anterior: fallaron las partes que dependían de **ver dos cosas a la vez** (objeto +
lista, dos columnas, etiqueta repetida a la derecha) y funcionaron las que usan **un gesto del teléfono**.

**Pendiente común, fuera de estas secciones:** el botón flotante de WhatsApp tapa la esquina inferior derecha de
las tarjetas y del botón de LIVE-C. Se resuelve a nivel de página (barra de acción), no dentro de la sección.

---

## 2. Referencias visitadas en móvil

11 sitios en 375 × 812, buscando cómo explican «qué hacemos / qué obtienes» en el teléfono.

### Venta en marketplaces y en vivo

**1. Mercado Libre — Vendedores** · vendedores.mercadolibre.com.mx
6,6 pantallas. «Beneficios para potenciar tu negocio» ocupa 1,7 pantallas: tarjetas apiladas a todo el ancho, cada
una con **un fragmento de interfaz arriba** («Tu reputación: Verde claro») y debajo titular de dos líneas y una
frase. H2 de 24 px centrado. Barra fija inferior de cookies de 86 px al entrar.
→ La ilustración es la interfaz, no un ícono (ML-A y ML-B). Apiladas pesan: por eso ML-C va en carrusel.

**2. TikTok Shop Seller Center (MX)** · seller-mx.tiktok.com
7,5 pantallas. Beneficios como **ícono + titular + párrafo centrados, uno bajo otro**: correcto pero plano, cuatro
bloques iguales seguidos. Más abajo, sección oscura con H2 a la izquierda, párrafo largo y **capturas de la app que
se deslizan de lado** con la siguiente asomando; píldora «Registrarse ahora» flotando sobre el contenido.
→ El tramo que funciona es el de capturas deslizables sobre fondo oscuro (LIVE-B).

**3. Whatnot — Vender** · whatnot.com/sell
10 pantallas. Tres argumentos como **titular corto en negrita + párrafo**, alineados a la izquierda sobre color
pleno, sin íconos ni tarjetas. Se leen en una pantalla.
→ Tres o cuatro ideas no necesitan tarjetas: texto con jerarquía basta (LIVE-A en el teléfono).

**4. Etsy — Vender** · etsy.com/mx/sell
14,3 pantallas (advertencia de largo). Círculo ilustrado enorme + titular de 18 px + párrafo centrado + enlace
«Más información», repetido; cada bloque gasta media pantalla en la ilustración.
→ Contraejemplo: la ilustración decorativa cuesta scroll y no explica nada.

**5. Airbnb — Anfitriones** · airbnb.mx/host/homes
9,4 pantallas. Dos patrones útiles: (a) **filas con ícono de 48 px a la izquierda, titular en negrita y dos líneas**,
separadas por filetes: tres por pantalla; (b) «Tu alojamiento se ve increíble»: **un teléfono con el anuncio real**
dentro de una tarjeta que se desliza, con el texto debajo. Botón «Empezar» fijo abajo (375 × 81).
→ (a) es la medida de densidad para listas; (b) es ML-B: enseñar el resultado dentro de su interfaz.

### Agencias y producto

**6. Instrument — Services** · instrument.com/services
10 pantallas; «Our offerings» mide 8,5. Cada servicio: nombre en serif grande, una frase, píldora «Learn more» y
**tarjetas de caso con imagen a todo el ancho**. Rótulos de 11 px (16 ilegibles) y la mitad de los botones bajo
44 px. La hoja de cookies ocupa 156 px fijos.
→ La estructura «nombre + una frase» sirve; el largo y los rótulos pequeños, no.

**7. Linear** · linear.app
11,7 pantallas. Titular en dos tonos (frase blanca + frase gris) y **filas «Nombre. descripción» con botón circular
de 44 px a la derecha**, separadas por filetes; carruseles con snap.
→ Renglón completo tocable con un control visible en vez de hover (ML-A).

**8. Stripe (MX)** · stripe.com/mx
24,5 pantallas (demasiado). Tarjetas con **fragmentos de interfaz** y carruseles con snap de tarjetas de 343 px
(91 % del ancho) con la siguiente asomando.
→ Medida de tarjeta en carrusel: 86–91 % del ancho.

**9. Apple — iPhone (MX)** · apple.com/mx/iphone
11,6 pantallas; 5 de 6 carruseles con `scroll-snap`. Foto protagonista y texto corto debajo.
→ Foto grande arriba y tarjetas que se deslizan debajo (LIVE-B).

**10. Shopify (MX)** · shopify.com/mx
13,6 pantallas. H2 de 36–56 px en dos o tres líneas, un video por sección y **una sola acción por bloque**; cada
sección mide alrededor de una pantalla.
→ Presupuesto: una sección ≈ una pantalla, un mensaje.

**11. Cash App** · cash.app
13,3 pantallas. Imagen grande, H2 de 28 px a la izquierda, **lista de tres o cuatro viñetas cortas** y una píldora
fija inferior de 360 × 61 con la única acción.
→ Viñetas de una línea: la densidad que busca LIVE-C tras quitar la columna repetida.

### Lo que hacen las buenas en 375 px

1. **Una sección ≈ 1 a 1,5 pantallas.** Las que pasan de 2 (Instrument 8,5; ML vendedores 1,7 apilando) se sienten largas.
2. **La ilustración es el resultado en su interfaz** (Mercado Libre, Airbnb, Stripe), no un ícono.
3. **Conjuntos de 3 a 6 elementos iguales → carrusel con snap**, tarjeta al 86–91 %, siguiente asomando.
4. **Listas densas**: fila con filete, titular en negrita y una o dos líneas; tres por pantalla (Airbnb, Linear).
5. **Lo que se toca y lo que cambia se ven a la vez.** Nadie pone el control lejos de su efecto.
6. **Nada se repite por renglón**: la etiqueta común va en la cabecera.
7. **H2 de 24 a 36 px** en dos o tres líneas, cuerpo de 16 px, ningún rótulo bajo 12 px en las que se leen bien.

---

## 3. Reglas aplicadas (las de `investigacion-tiktok-live-mobile.md`, sin cambios)

Estilos base = 375 px y solo `min-width` para ampliar · cuerpo 16 px, rótulos ≥ 12 px · objetivos ≥ 44 px, la fila
entera es el botón · carruseles con `scroll-snap-type: x mandatory`, `overscroll-behavior-x: contain`, tarjetas al
86 % y contador visible · tramos `sticky` solo desde 768/900 px · `prefers-reduced-motion` respetado.

---

## 4. Las seis opciones, como quedan en 375 px

### `/mercado-libre/`

| | Contenido | En el teléfono | Desde 768/900 px | Archivo |
|---|---|---|---|---|
| **A · Índice** | El servicio tarea por tarea (6) | Renglones de 68 px que se abren de uno en uno; dentro, texto, palabras clave y la muestra (par referencia → portada, ficha en blanco o foto) | Índice a la izquierda y la muestra del renglón abierto a la derecha | `lab-mercado-libre/WhatIndex.astro` |
| **B · Anatomía** | Qué preparamos en cada parte de una publicación (5) | Publicación de ejemplo con cinco marcas; debajo, cinco números de 48 px y una explicación que cambia | Publicación fija a la izquierda, leyenda completa a la derecha | `lab-mercado-libre/WhatAnatomy.astro` |
| **C · Reparto** | Qué envías y qué entregamos (4) + «tu cuenta sigue siendo tuya» | Cuatro tarjetas deslizables: borrador punteado → recuadro blanco, con contador | Tabla de dos columnas con cabeceras fijas | `lab-mercado-libre/WhatSplit.astro` |

### `/tiktok-live/`

| | Contenido | En el teléfono | Desde 640/900 px | Archivo |
|---|---|---|---|---|
| **A · Créditos** | Quién hace cada rol de una sesión | Fondo vino, titular en Anton de 44 px, tu parte en un recuadro y cinco grupos de dos renglones con «Manglar» en la cabecera | Renglones «rol ····· Manglar» y titular fijo a la izquierda | `lab-tiktok-live/LiveWhatCredits.astro` |
| **B · El set** | Qué hay en el estudio y quién lo pone (5) | Foto a sangre con cinco marcas de 44 px; debajo, tarjetas deslizables sincronizadas y contador | Foto a la izquierda, los cinco puntos en lista | `lab-tiktok-live/LiveWhatSet.astro` |
| **C · La lista** | 8 pendientes de Manglar, 2 del cliente | Hoja clara con tachado animado, las dos casillas del cliente destacadas y botón de WhatsApp a todo el ancho | Titular y botón a la izquierda, hoja a la derecha | `lab-tiktok-live/LiveWhatList.astro` |

**Recomendación en el teléfono:** ML-B (se entiende en 1,1 pantallas y enseña el trabajo sobre una publicación) y
LIVE-C (la única sección clara de la página; deja a la vista lo poco que le toca al cliente y trae su botón).

---

## 5. Pendientes

- Textos nuevos por aprobar (`what-data.ts` y el final de `lab-tiktok-live/data.ts`). Tres frases son inferencias:
  «Una foto de referencia de cada producto, como la tengas», «Los precios y descuentos que autorizas» (ML-C) e
  «Iluminación, cámara y audio» como desglose de «Equipo completo de producción» (LIVE-B y C).
- El botón flotante de WhatsApp sobre el contenido (ver sección 1).
- Al elegir: importar el componente en la página, ajustar el número de bloque (`no`) y borrar `src/pages/lab/`.
