# Investigación mobile first — rediseño de `/tiktok-live/`

Fecha: 10 de diciembre de 2026 · Segunda ronda. Sustituye el enfoque de `investigacion-tiktok-live.md`, que se pensó en escritorio y se adaptó después.
Todo lo de este informe se observó en **viewport de 375 × 812** (emulación móvil con agente de usuario de Android, recargando cada sitio para que sirviera su versión móvil). No se tocó código del sitio.

Por qué importa: el tráfico llega de correos de prospección, que se abren en el teléfono. La primera pantalla de 375 px es la página; lo demás es una ampliación.

---

## 1. Diagnóstico de las variantes actuales en 375 px

Página revisada: `http://localhost:4322/tiktok-live/` (variantes A–J apiladas). Medí cada sección en el DOM: altura en pantallas, objetivos táctiles menores de 44 px, textos menores de 12 px, elementos que desbordan el ancho.

### Problemas comunes a todas

- **Cromo fijo de ~100 px arriba**: header (64 px) + barra de canal con código de tiempo (~38 px). Es el 12 % de la pantalla ocupado antes de que empiece el contenido.
- **Texto ilegible**: todas las variantes tienen rótulos de 9 a 11 px (entre 6 y 26 por sección). Las etiquetas en mayúsculas con tracking, que en escritorio se leen como detalle fino, en el teléfono no se leen.
- **El botón flotante de WhatsApp choca con el contenido**: tapa el CTA del hero A y el rótulo "Continúa →" de la parrilla. Hay dos llamados a la acción compitiendo (el flotante verde y el botón rojo) y ninguno está siempre disponible de forma ordenada.
- **No hay CTA persistente**. La página apilada mide 25,7 pantallas; entre el hero y el contacto no hay forma de actuar salvo el flotante.
- Sin desbordamiento horizontal del documento: eso está bien resuelto.

### Variante por variante

| Var. | Altura | Veredicto en 375 px | Por qué |
|---|---|---|---|
| **A · Al aire** | 1,3 pant. | **Rescatable, mal ordenada** | La idea (video vertical) es nativa del teléfono, pero la primera pantalla es solo la barra de canal y el monitor: **el H1 y el lead quedan bajo el pliegue** y el CTA aparece cortado en el borde inferior, debajo del flotante. Es la composición de escritorio (monitor + texto) puesta en fila. |
| **B · Entra al LIVE** | 1,9 pant. | **Versión reducida** | En móvil no hay scroll fijado: queda texto → botón → teléfono → lista. El teléfono que "crece" es la idea entera y aquí no existe; el resultado es la página original. Lo único bueno: H1 y CTA sí caben en la primera pantalla. |
| **C · Letras ventana** | 1,1 pant. | **Rota** | "EN VIVO" no cabe: se ve "IVO" cortado contra el borde y 35 elementos quedan fuera del ancho. El video apenas asoma por letra y media. Depende de una palabra a todo lo ancho de un monitor. |
| **D · Sala de control** | 1,9 pant. | **Versión reducida** | Los monitores pasan a un carrusel de mosaicos de ~170 px con texto de 9 px (18 rótulos ilegibles); el chat no se puede leer. Un muro de monitores necesita ancho; en el teléfono es una tira de miniaturas. |
| **E · Créditos** | 2,7 pant. | **Funciona, sobra largo** | Los dos renglones fijos arriba y la lista que corre debajo se entienden y el argumento sobrevive. Pero son casi tres pantallas de renglones, y la columna "MANGLAR" repetida en cada fila gasta un tercio del ancho. |
| **F · La escaleta** | 4,2 pant. | **Funciona; la mejor** | Video fijo arriba, bloque que cambia abajo: es el patrón correcto para el teléfono. Problemas: 4,2 pantallas de scroll fijado es demasiado recorrido, los rótulos son de 9 px y el video se recorta apaisado cuando el material es vertical. |
| **G · Parrilla** | 2,4 pant. | **Versión reducida** | Tres columnas (mañana/tarde/noche) de ~100 px con barras blancas: abstracto y pequeño. **Los 8 objetivos táctiles miden menos de 44 px.** Después repite los tres horarios como texto plano, lo que delata que la parrilla no comunicó. |
| **H · Además del LIVE** | 1,7 pant. | **Funciona** | Acordeón con la imagen dentro: gesto nativo. Mejorable: la fila cerrada no muestra imagen y la única pista de que se toca es una flecha pequeña. |
| **I · Cuatro tomas** | 0,8 pant. | **Funciona** | Carrusel con `scroll-snap` y la tarjeta siguiente asomando: gesto nativo, cabe en una pantalla, el dato de 48 horas se lee. Le falta un indicador de progreso tocable. |
| **J · Preguntas del chat** | 2,0 pant. | **Funciona** | El chat es el formato natural del teléfono. Mejorable: diez preguntas cerradas ya ocupan pantalla y media, el "+" es pequeño y la caja de WhatsApp queda al final, lejos. |

**Se salvan:** F, I, J y H tal como nacieron (con ajustes de tamaño y longitud); E recortada; A recompuesta. **No se salvan en móvil:** B, C, D y G, que son ideas de pantalla ancha.

Patrón detrás del diagnóstico: funcionaron las que usan **un gesto del teléfono** (deslizar tarjetas, tocar para abrir, video fijo arriba) y fallaron las que dependen de **ver varias cosas a la vez** (monitores, columnas, palabra gigante, objeto junto a texto).

---

## 2. Referencias visitadas en móvil

18 sitios, todos en 375 × 812. De cada uno: qué hace bien en el teléfono y con qué técnica. Los pesos de red no se pudieron medir de forma fiable desde el navegador, así que no cito cifras de KB de terceros.

### Live shopping y transmisión en vivo

**1. Whatnot** · https://www.whatnot.com
**Una sola pantalla, sin scroll.** Arriba, un racimo de tres teléfonos con un live real; debajo, H1 de 32 px en dos líneas centradas; **un único botón píldora al 64 % de la altura** (zona del pulgar) y, al 93 %, una segunda píldora "Cómo funciona" que hace de invitación a bajar. Respecto a escritorio **quitan el código QR** y lo cambian por "continuar en la app".
Técnica: dos `<video>` (uno a 375 × 812), el documento mide exactamente una pantalla; paneles a pantalla completa.

**2. Twitch — About** · https://www.twitch.tv/p/en/about/
H1 de **56 px** que entra palabra por palabra; una tarjeta blanca de texto se monta sobre el fondo de color y, debajo, el video a todo el ancho (344 × 193). Las filas de categorías corren como cintas. Cada sección: titular de 56 px en dos líneas, dos frases en 16 px negrita y **un enlace de texto con flecha**. Solo 4,9 pantallas; ningún elemento fijo.
Técnica: DOM + CSS, 3 videos, sin canvas. Demuestra que la tipografía enorme funciona a 375 px si son **dos o tres palabras por línea**.

**3. NTS Radio** · https://www.nts.live
Barra superior fija de solo **44 px**. Debajo, los dos canales al aire como **dos filas de ~40 px con botón de reproducir**: el estado "en vivo" es contenido, no adorno. El hero es un carrusel con `scroll-snap-type: x mandatory` (375 × 538) con **contador "1 / 12" y línea de progreso**.
Técnica: scroll-snap nativo, sin librerías de carrusel.

**4. Boiler Room** · https://boilerroom.tv
Marca en mayúsculas, lema, y **el botón principal al 23 % de la pantalla**, amarillo sobre negro, con un enlace de texto debajo como acción secundaria. Fila de tarjetas de video con la siguiente asomando. Banda fija inferior de 56 px.
Técnica: DOM, video diferido (el `<video>` no tiene tamaño hasta que se necesita).

**5. Kick** · https://kick.com
Toda la portada son **carruseles horizontales con snap** (375 × 239 y 375 × 352) de tarjetas en vivo, cada una con punto verde y contador. Encabezado fijo de 60 px. Lección: en el teléfono, un conjunto de tarjetas iguales **se desliza de lado**, no se apila.

**6. TikTok for Business** · https://ads.tiktok.com/business/es
El hero es **una tarjeta de video casi a pantalla completa con esquinas redondeadas**; el titular rota palabras en el centro, el párrafo va sobre el video y **abajo de la tarjeta, la píldora roja "Comenzar" junto a un botón circular con flecha hacia abajo**. Es el lenguaje nativo de la plataforma en la que Manglar trabaja.

**7. Bambuser** · https://bambuser.com — *contraejemplo*
Al cargar en móvil se apilan **una franja promocional, una ventana emergente y la hoja de cookies**: no se ve nada del sitio. Detrás hay un buen hero con video de 375 × 639. Lección: en el primer segundo no puede haber nada encima del mensaje.

### Video, entretenimiento y productoras

**8. A24** · https://a24films.com
Cartel a pantalla completa con **el título en 103 px pegado al borde inferior** y, justo encima a la derecha, un botón de contorno. El contenido importante está abajo, donde llega el pulgar. Después, "In theaters" en 40 px con un enlace diminuto en monoespaciada y un carrusel con la siguiente pieza asomando.
Técnica: capa fija con la imagen, DOM; sin video ni canvas.

**9. Netflix Tudum** · https://www.netflix.com/tudum
Hero en carrusel con snap (375 × 700) y botón de reproducir en la esquina inferior izquierda de la imagen; titular en condensada pesada, centrado, tres líneas, **debajo** de la imagen. Encabezado de 116 px (demasiado).

**10. Apple TV** · https://www.apple.com/mx/apple-tv/
**Subnavegación local fija con el nombre de la página y una píldora de acción a la derecha**: el CTA viaja con el usuario sin tapar contenido. Galerías horizontales con snap, una de ellas **más alta que la pantalla** (375 × 1007). Texto como afirmaciones de 24–28 px en negrita, de tres o cuatro líneas; tarjetas apiladas con esquinas redondeadas.

**11. YouTube Creators** · https://www.youtube.com/creators/
Video a todo el ancho arriba (375 × 211), H1 de 56 px en cuatro líneas, barra de 48 px. Las ventajas son **filas con ilustración a la izquierda, texto y un enlace con flecha**: tres por pantalla, legibles.

**12. Mux** · https://www.mux.com
H1 de 32 px en mayúsculas, dos líneas; **dos botones apilados a todo el ancho** al 49 % y 58 %. El reproductor ocupa todo el ancho con controles grandes. Contraejemplo parcial: la hoja de cookies cubre 392 px (media pantalla) y la página mide 18 pantallas.

**13. CapCut** · https://www.capcut.com
H1 de 38 px centrado, **dos botones a todo el ancho apilados** al 26 % y 36 %. Al bajar aparece una **tarjeta fija inferior** con icono, una línea y un botón. Los pasos "01, 02, 03" son texto simple bajo una sola imagen: no necesitan tres tarjetas.

**14. Locomotive** · https://locomotive.ca
En móvil mantiene la pantalla de carga de texto que se descifra y un video a pantalla completa (375 × 812). No pasé de la carga en esta visita: el costo de entrada se nota más en el teléfono.

### Referentes de web móvil fuera del territorio

**15. Cash App** · https://cash.app — *la referencia más útil*
H1 de 40 px alineado a la izquierda, dos líneas de texto y, debajo, **un teléfono con video (284 × 615) que arranca a media pantalla y se corta en el pliegue**, invitando a bajar. Lo esencial: **una píldora fija inferior de 338 × 61 px con el único llamado a la acción y una flecha**, que acompaña las 13 pantallas y cambia de color según la sección. Varios videos verticales pequeños (188 × 406) a lo largo.
Técnica: `position: fixed` + videos `muted playsinline`.

**16. Linear** · https://linear.app
Las funciones son **filas de texto con un botón circular de 44 px a la derecha** (sustituto explícito del hover) y carruseles con snap (367 × 358) para las tarjetas. El H1 es de solo 24 px: sobrio, pero pequeño para una landing de correo.

**17. Igloo Inc** · https://www.igloo.inc — *contraejemplo*
En móvil, tras 8 segundos seguía en la pantalla de carga. Documento de una sola pantalla con scroll virtual.

**18. Lusion** · https://lusion.co — *contraejemplo*
Igual: clase `is-mobile`, tres `<canvas>` y contador de carga tras 10 segundos. Los sitios más premiados en escritorio son los que peor tratan a quien llega desde un correo con datos móviles.

### Lo que hacen las buenas en 375 px

1. **CTA siempre a la mano**: píldora fija abajo (Cash App, CapCut, Boiler Room) o subnavegación fija con botón (Apple). Nunca un botón flotante redondo encima del contenido.
2. **El botón principal cae entre el 25 % y el 65 % de la primera pantalla** y suele ir a todo el ancho.
3. **H1 de 32 a 56 px en dos a cuatro líneas**, texto de 16 px. Nada por debajo de 12 px.
4. **Lo importante abajo**: título al pie de la imagen (A24, TikTok for Business).
5. **Conjuntos de 3–6 elementos = carrusel horizontal con snap**, la tarjeta siguiente asomando y un contador (NTS, Kick, Apple, Linear, A24).
6. **En vez de hover**: fila completa tocable con un botón de flecha visible (Linear, YouTube Creators).
7. **Video vertical** grande, como tarjeta o a pantalla completa, silenciado y en línea.
8. **Qué quitan**: códigos QR, columnas, objetos junto a texto, menús desplegados. **Qué no deberían conservar**: WebGL con carga, ventanas emergentes al entrar.

---

## 3. Reglas base para todas las secciones (mobile first)

- **CSS**: las reglas sin media query son las de 375 px. Se amplía solo con `@media (min-width: 640px)`, `900px` y `1024px`. Ningún `max-width` para "arreglar" el móvil. Efectos de cursor solo dentro de `@media (hover: hover) and (pointer: fine)`.
- **Medidas**: margen lateral de 20 px; alturas con `svh`/`dvh` (no `vh`); `padding-bottom: env(safe-area-inset-bottom)` en lo que se fije abajo.
- **Tipografía mínima**: cuerpo 16 px; rótulos en mayúsculas ≥ 12 px con tracking moderado; H1 en Anton 44–48 px; H2 en Plus Jakarta Sans 28–32 px.
- **Táctil**: todo objetivo ≥ 44 × 44 px (preferible 48–56); 8 px de separación mínima; la fila entera es el botón.
- **Cromo**: un solo elemento fijo arriba (header ≤ 56 px) y uno solo abajo (la barra de acción). **La barra de canal con código de tiempo no va en móvil.**
- **Scroll**: nada de secuestro. Tramos fijados (`position: sticky`) de **máximo 1,5 pantallas**. Carruseles con `scroll-snap-type: x mandatory`, `overscroll-behavior-x: contain`, tarjetas al 84–86 % del ancho y contador visible.
- **Video**: póster WebP como primera imagen; `muted playsinline preload="none"`; el `src` se asigna al entrar en pantalla; **un solo video reproduciéndose a la vez**; pausa fuera de pantalla; con `navigator.connection.saveData` se queda el póster.
- **Peso**: el material ya es ligero y conviene aprovecharlo: `manglar-live-mobile.mp4` pesa 122 KB y su póster `manglar-live-mobile-stage.webp` 32 KB, frente a los 660 KB del video de escritorio. Presupuesto: primera pantalla útil sin esperar video, menos de ~15 KB de JS propio en la página, sin Three.js.
- **`prefers-reduced-motion`**: sin reproducción automática, sin avance automático, sin transiciones de entrada; todo el contenido visible y alcanzable con scroll y toques.

---

## 4. Conceptos de sección, diseñados primero para 375 px

### Concepto 1 — Hero «Vertical»: la pantalla es el LIVE

- **Contenido:** eyebrow, H1, lead, tres highlights y CTA de `liveService`.
- **Composición en el teléfono:** el video del presentador ocupa los **100 svh completos, sin marco de teléfono dibujado** (el teléfono del usuario ya es el marco). Header transparente encima. Arriba a la izquierda, solo el punto rojo y "EN VIVO · Simulación" en 12 px. El **tercio inferior** lleva un degradado oscuro y, de abajo hacia arriba: botón a todo el ancho de 56 px ("Quiero operar mi TikTok LIVE") a 20 px del borde; lead de dos líneas en 16 px; H1 en Anton 44 px en tres líneas. Justo encima del H1, los tres highlights entran uno a uno como **comentarios del chat** y se quedan.
- **Primera pantalla:** todo: video, H1, lead, CTA. Nada bajo el pliegue.
- **Gesto:** ninguno obligatorio; scroll normal. Tocar el video activa o silencia el sonido (botón de 44 px, abajo a la derecha sobre el CTA).
- **Referencias:** A24 (título al pie), TikTok for Business (tarjeta de video con píldora abajo), Whatnot (una pantalla), Cash App.
- **Cómo escala:** ≥ 640 px el video deja de ir a sangre y pasa a una columna 9:16 de máx. 420 px centrada con el texto debajo. ≥ 900 px, dos columnas: texto a la izquierda, columna de video a la derecha con las marcas de encuadre de la variante A. Es el mismo componente; el escritorio es la versión con aire.
- **Implementación:** `LiveHeroVertical.astro`. `<section>` con `min-height: 100svh; display: grid; align-content: end`. `<img>` del póster con `fetchpriority="high"` como fondo real (es el LCP) y `<video>` encima que aparece con `opacity` al evento `playing`. Degradado con `linear-gradient` en un pseudo-elemento. Highlights: tres `<li>` con `animation-delay` escalonado.
- **Reduced motion:** póster fijo, highlights visibles desde el inicio.
- **Peso:** póster de 32 KB + video de 122 KB cargado tras `load`.

### Concepto 2 — Hero «Historias»: toca para avanzar

- **Contenido:** el hero repartido en cuatro pantallas: (1) H1 + lead; (2) "Presentador de nuestro equipo incluido"; (3) "Disponible desde el inicio del servicio"; (4) "Estrategia, operación y análisis a nuestro cargo".
- **Composición en el teléfono:** pantalla completa. Arriba, **cuatro barras de progreso** finas con 4 px de separación. Fondo: video o foto vertical distinta por historia (presentadora, set, producto, detrás de cámara). Texto grande (Anton 40 px en la primera; Plus Jakarta Sans 30 px en las demás) en el tercio inferior. **El CTA de 56 px permanece fijo abajo en las cuatro.**
- **Primera pantalla:** H1, lead y CTA en la historia 1; no hace falta tocar para entender la oferta.
- **Gesto:** tocar la mitad derecha avanza, la izquierda retrocede, **mantener presionado pausa**; avance automático cada 5 s. Deslizar hacia arriba sigue a la página.
- **Referencias:** el formato de historias de las redes en las que vive el producto; NTS y Netflix Tudum (hero en carrusel con contador); Apple (galería con snap).
- **Cómo escala:** ≥ 900 px las cuatro historias se ven **a la vez** como cuatro tarjetas 9:16 en fila; la activa es más ancha y muestra el texto, las otras quedan atenuadas. El avance automático continúa y el cursor encima lo pausa.
- **Implementación:** `LiveHeroStories.astro`. Cuatro `<article>` superpuestos con `data-active`. Dos `<button>` invisibles del 50 % del ancho (muy por encima de 44 px), con `aria-label`. Progreso: `@keyframes` de `scaleX` y `animationend` → siguiente; `pointerdown`/`pointerup` ponen `animation-play-state`. La zona del CTA queda fuera de los botones de avance.
- **Reduced motion:** sin avance automático; se vuelve un carrusel manual con snap y contador "1 / 4".
- **Riesgo:** tres mensajes quedan detrás de un toque. Se mitiga con el avance automático y porque los mismos highlights reaparecen en el concepto 5.

### Concepto 3 — Hero «Titular primero»: el video se asoma

- **Contenido:** el mismo del hero.
- **Composición en el teléfono:** fondo `#0e0e10`. Eyebrow de 12 px; H1 en Anton 46 px alineado a la izquierda en tres o cuatro líneas; lead de dos líneas; **botón a todo el ancho al ~52 % de la altura**. Debajo, una tarjeta de video 9:16 con esquinas superiores de 6 px que **arranca al 64 % y se corta en el pliegue**: se ve la cara de la presentadora y el punto "EN VIVO".
- **Primera pantalla:** mensaje y CTA completos, más la promesa del video.
- **Gesto:** scroll. Al bajar, la tarjeta crece del 88 % al 100 % del ancho hasta quedar a sangre, y entonces aparecen el chat y el producto anclado del simulador.
- **Referencias:** Cash App (teléfono cortado por el pliegue), CapCut y Mux (botones a todo el ancho arriba), Twitch (tipografía enorme).
- **Cómo escala:** ≥ 900 px, texto a la izquierda y tarjeta a la derecha, entera, con el simulador completo. Es la opción de **carga más rápida**: el primer pintado es solo texto.
- **Implementación:** `LiveHeroHeadline.astro`. Crecimiento con `animation-timeline: view()` dentro de `@supports` (`scale` de 0,88 a 1) y, sin soporte, tarjeta al 100 % desde el inicio. Reutiliza el script del simulador de `Live.astro`.
- **Reduced motion:** tarjeta a tamaño final, sin chat animado.

### Concepto 4 — «Barra de acción»: el CTA viaja abajo

- **Contenido:** el CTA de WhatsApp y una línea de contexto que cambia según la sección visible ("Diagnóstico sin costo en 48 horas", "Presentador incluido", "Sin precio publicado: lo definimos contigo").
- **Composición en el teléfono:** píldora fija a 12 px del borde inferior (más el área segura), 56 px de alto, ancho completo menos márgenes: texto a la izquierda, icono de WhatsApp y flecha a la derecha. Fondo `#e80048`, sin sombra, filete de 1 px. **Sustituye en esta página al botón flotante verde**, que hoy tapa contenido.
- **Comportamiento:** aparece cuando el CTA del hero sale de pantalla y se oculta cuando entra la sección de contacto o la caja del chat. Mientras un carrusel o una hoja inferior está en uso, baja a 44 px con solo icono y verbo.
- **Referencias:** Cash App (píldora fija en todo el recorrido), CapCut (tarjeta inferior), Apple (acción siempre disponible).
- **Cómo escala:** ≥ 900 px desaparece de abajo y la acción pasa al header como botón (ya existe allí).
- **Implementación:** `LiveDock.astro` + `IntersectionObserver` sobre el CTA del hero, las secciones con `data-dock-label` y el contacto. `position: fixed; inset-inline: 12px; bottom: calc(12px + env(safe-area-inset-bottom))`. El `<main>` recibe `padding-bottom` equivalente. Conserva `data-track="cta_live_click"` con etiqueta `dock`.
- **Reduced motion:** aparece sin deslizarse.
- **Nota:** es la pieza con más efecto sobre la conversión y sirve igual a las otras tres páginas interiores.

### Concepto 5 — «Dos cosas»: tú pones dos, nosotros el resto

- **Contenido:** qué necesitamos de ti (producto, mínimo por prenda), qué incluye cada sesión y qué ganas. Rescata la variante E, comprimida de 2,7 pantallas a una.
- **Composición en el teléfono:** H2 de 30 px ("Tú pones el producto. Nosotros, todo lo demás."). Debajo, **dos mosaicos lado a lado** de ~160 × 150 px con filete: número grande "1" y "2", "Tu producto", "Tu mínimo por prenda". Luego el rótulo "Manglar pone" y **cinco filas de 48 px** con marca de verificación (set, equipo de producción, presentador y operación, guion, reporte). Cierra una fila-botón de 56 px: "Ver todo lo que incluye".
- **Primera pantalla de la sección:** el contraste completo, 2 contra 5, sin scroll.
- **Gesto:** tocar un mosaico o la fila final abre una **hoja inferior** que sube hasta el 85 % de la pantalla con el detalle (descripciones y los tres puntos de "qué ganas"). Se cierra con el botón, tocando fuera o arrastrando hacia abajo.
- **Referencias:** Whatnot y Cash App (una idea por pantalla), Linear (filas tocables), hojas inferiores de las apps de compra.
- **Cómo escala:** ≥ 900 px la hoja deja de existir: el detalle se muestra abierto como la lista de créditos de la variante E, con los dos renglones del cliente fijos a la izquierda.
- **Implementación:** `LiveTwoThings.astro`. Hoja con `<dialog>` y `showModal()` (foco y Escape resueltos por el navegador), `translate` de 100 % a 0, botón de cierre de 44 px. Arrastre opcional con eventos de puntero sobre el asa. En escritorio, el mismo marcado se pinta en línea.
- **Reduced motion:** la hoja aparece sin deslizarse.

### Concepto 6 — «La escaleta» en una pantalla

- **Contenido:** `liveStructure` (gancho, demostración, oferta, cierre) y, en los extremos, antes y después de `liveService.phases`. Rescata la variante F, de 4,2 pantallas a 1,2.
- **Composición en el teléfono:** arriba, video **vertical** fijo de 46 svh con sus superposiciones. Debajo, una **línea de tiempo de seis segmentos tocables** (44 px de alto, 3 px de trazo visible) rotulada con números. Debajo, tarjetas al 86 % del ancho en carrusel: rótulo de 12 px ("Bloque 2 de 4"), título de 26 px, dos líneas de texto.
- **Primera pantalla de la sección:** video, línea de tiempo y la primera tarjeta completa con la segunda asomando.
- **Gesto:** **deslizar las tarjetas de lado**; cada tarjeta que se centra cambia la superposición del video (tercio inferior en gancho, etiquetas de talla y tela en demostración, producto anclado con temporizador en oferta, fila de productos en cierre). Tocar un segmento salta a su tarjeta.
- **Referencias:** NTS (carrusel con progreso), Kick (tarjetas en vivo deslizables), Mux (línea de tiempo como gráfico).
- **Cómo escala:** ≥ 640 px dos columnas (video a la izquierda, tarjetas en vertical a la derecha). ≥ 1024 px puede volver al scroll fijado con cabezal de la variante F, donde sí hay espacio.
- **Implementación:** `LiveRundownSwipe.astro`. Contenedor con `scroll-snap-type: x mandatory`; un `IntersectionObserver` con `root` en el carrusel y `threshold: 0.6` pone `data-step` en la sección, y el CSS cambia las superposiciones por selector de atributo. Segmentos: `<button>` que llaman a `scrollIntoView({ inline: 'center' })`.
- **Reduced motion:** `scroll-behavior: auto`; superposiciones sin transición; video en póster.

### Concepto 7 — «Formatos»: tres tarjetas y una barra que se sale

- **Contenido:** los tres formatos (sesión de 4 horas, personalizable, maratón) y la estrategia de horarios. Sustituye a la parrilla (G), que no se lee en 375 px.
- **Composición en el teléfono:** H2 de 28 px. Carrusel de tres tarjetas al 84 % del ancho, cada una con rótulo, título de 24 px, **una sola barra horizontal de 12 px de alto** y dos líneas de texto. La barra de "4 horas" es un bloque continuo; la de "Personalizable", tres tramos desiguales; la de **"Maratón" sale de la tarjeta y cruza hasta el borde de la pantalla**. Debajo del carrusel, los tres criterios de horario como filas-acordeón de 56 px (título visible, texto al tocar).
- **Primera pantalla de la sección:** título, primera tarjeta, la siguiente asomando y los tres títulos de horario.
- **Gesto:** deslizar entre formatos; tocar para abrir un horario.
- **Cuidado de contenido:** no se muestran horas ni franjas concretas; al pie, "El calendario se define en el diagnóstico".
- **Referencias:** Apple y Linear (tarjetas con snap), CapCut (pasos como texto simple), A24 (rótulo pequeño + título grande).
- **Cómo escala:** ≥ 900 px las tres tarjetas en fila sin carrusel y los horarios abiertos en tres columnas. La parrilla de mañana/tarde/noche solo tendría sentido ahí, y es opcional.
- **Implementación:** `LiveFormats.astro`. Barras con `<span>` y `flex`; la de maratón con `margin-inline-end: -40vw` y el `overflow` recortado en la sección. Horarios con `<details>`.
- **Reduced motion:** barras ya dibujadas.

### Concepto 8 — «Cuatro tomas» con progreso tocable

- **Contenido:** `liveProcess`. Rescata la variante I casi intacta.
- **Composición en el teléfono:** H2 de 28 px en tres líneas. **Cuatro segmentos de progreso** a todo el ancho (cada uno con zona táctil de 44 px) rotulados 01–04. Tarjetas al 86 %: franja de claqueta con "Toma 01" en 12 px, número de contorno de 96 px, título de 26 px, texto de 16 px. La toma 1 destaca "Menos de 48 horas"; la toma 3 lleva un video vertical corto en lugar del número.
- **Primera pantalla de la sección:** título, progreso y la tarjeta 1 entera con la 2 asomando.
- **Gesto:** deslizar; tocar un segmento salta.
- **Cómo escala:** ≥ 640 px dos tarjetas visibles; ≥ 1024 px las cuatro en fila o la pista horizontal fijada que ya existe.
- **Implementación:** la variante actual más el componente de segmentos del concepto 6 (un solo script compartido de "carrusel con progreso" para los conceptos 6, 7 y 8).
- **Reduced motion:** carrusel manual sin desplazamiento suave.

### Concepto 9 — «Además del LIVE»: filas con miniatura

- **Contenido:** los cuatro servicios de TikTok Shop. Rescata la variante H.
- **Composición en el teléfono:** H2 de 28 px. Cuatro filas de **72 px**: miniatura cuadrada de 56 px a la izquierda (de `manglar-roles-*`), título de 18 px y un botón circular de 44 px con flecha a la derecha. La primera fila llega abierta: debajo de ella, la imagen 3:4 a todo el ancho y dos líneas de texto. Abrir otra cierra la anterior.
- **Primera pantalla de la sección:** las cuatro filas (o la primera abierta y tres títulos): se ve el servicio completo sin tocar nada.
- **Gesto:** tocar la fila entera.
- **Referencias:** Linear (fila + botón circular como sustituto del hover), YouTube Creators (ilustración a la izquierda), Locomotive.
- **Cómo escala:** ≥ 900 px se convierte en el índice con ventana lateral que cambia al pasar el cursor (variante H de escritorio).
- **Implementación:** `<details name="shop">` (acordeón exclusivo nativo) con miniaturas de `astro:assets` a 112 px. La fila de fotografía conserva el aviso de apoyo con IA y revisión que exige `CLAUDE.md`.
- **Reduced motion:** apertura instantánea.

### Concepto 10 — «Preguntas del chat» con respuestas rápidas

- **Contenido:** FAQ, contacto y convocatoria de presentadores. Rescata la variante J.
- **Composición en el teléfono:** H2 de 28 px. Una **fila de fichas deslizables de 44 px** con las preguntas más cortas ("¿Cuánto cuesta?", "¿Qué necesito?", "¿Quién conduce?", "¿Envío mis productos?"). Debajo, solo **cuatro preguntas** como mensajes de chat (las tres de `liveFaqs` y la de costo); las otras seis tras el botón "Ver las 10 preguntas". La respuesta aparece como mensaje fijado del anfitrión. **La caja "Escribe tu pregunta" + botón de WhatsApp se pega al borde inferior mientras la sección está en pantalla** y releva a la barra de acción.
- **Primera pantalla de la sección:** fichas, cuatro preguntas y la caja para escribir.
- **Gesto:** tocar una ficha desplaza y abre su respuesta; tocar una pregunta la abre; escribir y enviar abre WhatsApp con el texto.
- **Cierre:** contacto en una pantalla (título, una línea, botón) y la convocatoria de presentadores como tarjeta con encuadre 9:16 y su propio botón de contorno, para no competir con el principal.
- **Referencias:** Twitch (el chat como promesa), fichas de respuesta rápida de las apps de mensajería, CapCut (acción pegada abajo).
- **Cómo escala:** ≥ 900 px dos columnas: preguntas a la izquierda, caja y contacto fijos a la derecha.
- **Implementación:** `<details>` por pregunta (alimenta el `FAQPage` existente); caja con `position: sticky; bottom: 0` dentro de la sección; `whatsappLink()` con el texto codificado.
- **Reduced motion:** sin entrada escalonada.

### Recorrido recomendado en el teléfono

Hero 1 «Vertical» → 5 «Dos cosas» → 6 «Escaleta» → 7 «Formatos» → 9 «Además del LIVE» → 8 «Cuatro tomas» → 10 «Preguntas del chat», con la barra de acción (4) en todo el trayecto. Estimación: **8 a 9 pantallas** en total, frente a las ~13 que suma hoy una selección equivalente.

Para la página de variantes de la fase 2 conviene apilar los tres heroes y, del resto, mostrar cada concepto junto a la variante actual que reemplaza (5↔E, 6↔F, 7↔G, 8↔I, 9↔H, 10↔J), **revisándolas en el teléfono, no en el monitor**.

---

## 5. Dos direcciones de estilo mobile first para las cuatro páginas interiores

Ambas mantienen `#0e0e10`, acento `#e80048` (tinte `#ff8c95` para texto), Plus Jakarta Sans y Manrope, Anton solo en el hero, filetes de 1 px, sin sombras, radios de 2–6 px y botones píldora.

### Dirección 1 — «Pantalla completa»

La unidad de diseño es **una pantalla de teléfono con una sola idea**.

- **Estructura:** cada sección ocupa cerca de 100 svh y responde una pregunta. Fotos y video verticales a sangre con el texto al pie; lo que son tres o cuatro elementos iguales se desliza de lado con la tarjeta siguiente asomando.
- **Cromo:** header transparente de 56 px y la barra de acción inferior. Nada más fijo.
- **Tipografía:** Anton 44–48 px en el hero de cada página; H2 de 28–32 px; rótulos de 12 px. Pocas palabras por pantalla.
- **Movimiento:** el del dedo (deslizar, tocar, hoja que sube). Sin efectos ligados al scroll, salvo el crecimiento leve de una tarjeta.
- **En las otras páginas:** SHEIN y Mercado Libre abren con una foto de producto vertical a sangre y la ficha como hoja inferior; TikTok Shop, con la tienda en pantalla. El home ya habla este idioma: su hero gira alrededor de un teléfono.
- **En escritorio:** las pantallas se convierten en una **columna de medios de máx. 420 px** (9:16) junto a texto grande con mucho aire. El sitio de escritorio se ve como un teléfono bien diseñado con espacio alrededor, no al revés.
- **Riesgo:** exige material vertical propio por página; con un solo clip de presentadora se repite.

### Dirección 2 — «Hilo»

La página se lee como **una conversación**, que es lo que el visitante acaba de dejar (un correo) y adonde se le quiere llevar (WhatsApp).

- **Estructura:** tarjetas apiladas separadas por filetes, cada una como una publicación: rótulo, medio, dos líneas, una acción. Mensajes, respuestas fijadas y fichas de respuesta rápida como lenguaje común.
- **Cromo:** header de 56 px y una **caja de mensaje fija abajo** que siempre abre WhatsApp: el CTA es escribir.
- **Tipografía:** más texto y más pequeño que en la dirección 1 (H2 de 24–28 px, cuerpo de 16 px); Anton solo en el titular de entrada.
- **Movimiento:** mínimo: mensajes que entran, hojas que suben. Es la opción **más ligera y rápida**, casi todo es texto.
- **En las otras páginas:** cada ficha de SHEIN o Mercado Libre es una tarjeta del hilo ("así queda tu producto publicado"); las preguntas frecuentes son la conversación misma.
- **En escritorio:** hilo centrado de 640 px con una columna lateral fija para la caja de mensaje y el contacto; o dos columnas de tarjetas.
- **Riesgo:** puede sentirse menos "premium" y más utilitaria que el home; hay que cuidar el aire y la fotografía.

**Recomendación:** «Pantalla completa» como dirección general, porque continúa el hero del home y hace que el producto (video en vivo, fotos de catálogo) sea la interfaz; con dos préstamos de «Hilo»: la sección de preguntas como chat y la acción fija inferior.

---

## 6. Pendientes

- **Video vertical:** solo existe `manglar-live-mobile.mp4`. Los conceptos 2 y 6 necesitan tres o cuatro tomas verticales distintas (producto en mano, set abierto, detrás de cámara).
- **Cifras del simulador:** espectadores y "me gusta" ficticios siguen rozando la regla de no publicar métricas; en las propuestas solo se usan chat, producto anclado y temporizador, rotulados como simulación.
- **Botón flotante de WhatsApp:** decidir si la barra de acción lo reemplaza en las cuatro páginas interiores o solo en esta.
- **Prueba real:** este diagnóstico es en emulación. Antes de elegir, abrir la página de variantes en un Android de gama media y en un iPhone desde un enlace de correo.
- **Sin verificar:** Locomotive, Igloo y Lusion no pasaron de la pantalla de carga en móvil; se citan justamente por eso. Patreon no se pudo abrir en el navegador.
