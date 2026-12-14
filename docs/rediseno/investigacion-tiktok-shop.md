# Investigación de referencias — rediseño de `/tiktok-shop/`

Fase 1 (solo investigación). Territorio: social commerce, productos mobile-first, maquetas de teléfono y video vertical, marcas de consumo para generación Z, agencias de contenido y creadores.

Fecha de las visitas: 10 de diciembre de 2026. Todas se hicieron en un navegador real con un visor de escritorio de 800×600; en cada sitio se inspeccionó el DOM (elementos `sticky`, `scroll-snap`, `clip-path`, `mix-blend-mode`, videos y su resolución, librerías cargadas, tipografías).

**Límites de lo verificado**

- No se probó ningún sitio en un teléfono ni con emulación móvil: el comportamiento móvil que se propone abajo es diseño propio, no observación.
- Las animaciones de entrada que dependen del scroll no siempre se dispararon en las capturas; donde la técnica se deduce del DOM y no de verla en movimiento, se indica como «deducido».
- Solo tres de los sitios (The Unread, SPOT y First Chair) salieron del listado de nominados de Awwwards en la categoría de apps móviles. No se comprobó qué premio tiene cada uno, ni si los demás sitios tienen alguno. FWA, CSS Design Awards, Godly y Siteinspire no se consultaron directamente.

---

## 1. Punto de partida

### La página hoy

`src/pages/[marketplace].astro` arma `/tiktok-shop/` con las mismas piezas que `/mercado-libre/`:

1. `Hero` de texto (eyebrow «Marketplace · TikTok Shop», título «Tu catálogo listo para TikTok Shop.», dos botones).
2. `Benefits`: cuatro beneficios con icono (Visuales consistentes, Fichas claras, Tienda y mantenimiento, TikTok LIVE).
3. `PhotoGuide`: cuatro reglas de foto, cuatro reglas de ficha y cuatro fotos de ejemplo en retícula 2×2.
4. Puente a LIVE: un `SectionHeader` con un enlace de texto a `/tiktok-live/`.
5. `Process` (cinco pasos), `CtaBand` con la disponibilidad, `Pricing`, `Faq` (cinco preguntas) y `Contact`.

Problemas de fondo:

- Es una página sobre un canal de video vertical que no tiene ni un teléfono ni un video.
- El puente al servicio primario (TikTok LIVE) es la sección más débil de la página: un titular y un enlace.
- La disponibilidad («desde el mes 2, no garantizado») está escondida en una banda de CTA, cuando es justo lo que el prospecto necesita entender para no sentirse engañado.
- Nada la distingue de la página de Mercado Libre salvo el texto.

### Qué hay en el home que conviene heredar

- **Hero 3D** (`HeroWorld.astro`): set de estudio con aro de luz, teléfono y portal; paleta vino/carmesí propia y titular en Anton (solo ahí).
- **`ChannelPhone.astro`**: el mismo producto visto como ficha en el celular de cada marketplace. Ya existe la maqueta de teléfono y las fotos por canal.
- **`.live-mock` y `.tt`** en `global.css`: maqueta de transmisión en vivo con unidades `cqw` (container queries), reutilizable.
- **`gallery-lab/`**: cinco variantes ya construidas (marco que se expande, índice con vista previa, pista horizontal, bento con View Transitions, linterna). Varias técnicas de abajo ya tienen un precedente ahí; conviene reusar `LabMedia.astro` y `lab-video.ts` para los videos.
- **Tokens**: fondo `#0e0e10`, paneles `#151518` / `#1c1c21`, filetes `rgba(255,255,255,.1)` y `.22`, acento `#e80048`, tinte `#ff8c95`, radios 2–6 px, botones píldora, `--ease: cubic-bezier(.2,.7,.2,1)`.

### Material real disponible para esta página

| Material | Archivos | Uso natural |
| --- | --- | --- |
| Suéter básico como ficha de TikTok Shop, 4 colores × 2 tomas | `manglar-sueter-basico-tiktok-{azul,crema,negro,oliva}{,-34}.webp` | Feed, variantes, deslizar entre colores |
| Suéter tal como lo manda el cliente | `manglar-sueter-basico-prenda-*.webp` | «Antes» de cualquier comparación |
| Termo en TikTok Shop, 3 tomas | `manglar-termo-tiktok-{1,2,3}.webp` + `manglar-termo-referencia.webp` | Segundo producto del feed |
| Ejemplos de la guía de TikTok Shop | vasos de cristal, tenis negros, top deportivo, mochila con patineta (`manglar-galeria-*`) | Guía de fotos |
| Video vertical de LIVE | `public/videos/manglar-live-mobile.mp4` (121 KB), `manglar-live-presentadora.mp4/.webm` | Puente a LIVE, hero |
| Loops de producto | `manglar-galeria-demo-*.mp4` (5) | Feed. **Ojo:** `items.ts` los marca como marcadores de posición generados a partir de fotos; hay que reemplazarlos por video real antes de publicar |

---

## 2. Referencias visitadas

### Social commerce y venta en vivo

**1. Whatnot — inicio** · https://www.whatnot.com/
Hero de una sola pantalla: bloque de color plano, un teléfono con una transmisión en vivo real y un código QR. No hay nada más que mirar.
*Técnica:* un `<video>` vertical de 500×1080 en bucle dentro de un marco de teléfono hecho con CSS; la página entera mide un visor de alto. El QR sustituye al botón de descarga en escritorio.

**2. Whatnot — vender** · https://www.whatnot.com/sell
Página para vendedores, el caso más parecido al nuestro. Hero oscuro con el titular a la izquierda y una tira de tres videos verticales de vendedores transmitiendo; al terminar, el fondo cambia de golpe a amarillo. Luego: lista de razones con icono y filete, y «Cómo funciona» en pasos numerados con foto.
*Técnica:* videos en bucle recortados a tarjetas verticales con esquinas redondeadas, alineados en fila y cortados por el borde derecho del visor para sugerir que hay más. Sin librerías de animación.
*Advertencia:* usa testimonios con cifras de ventas. Para Manglar eso está prohibido; se toma la estructura, no el contenido.

**3. Shop (Shopify)** · https://shop.com/ (redirige desde shop.app)
Los nombres de categoría («Belleza», «Mujer») aparecen como palabras gigantes en una fila, y un producto recortado se monta encima de la palabra activa. Debajo, carruseles de producto.
*Técnica:* carruseles con `scroll-snap-type: x mandatory` nativo (cuatro contenedores detectados), 52 elementos con `mix-blend-mode`, 28 videos en bucle dentro de tarjetas de tienda. La palabra gigante y el recorte encima son dos capas con `position: absolute`.

**4. TikTok Shop Seller Center México** · https://seller-mx.tiktok.com/
Es el contexto nativo del canal: fondo negro, titular blanco con «TikTok Shop» en rosa-rojo, formulario de registro a la derecha.
*Qué se aprende:* el rosa-rojo de TikTok está muy cerca del `#e80048` de Manglar. Es una ventaja (la página se siente del canal sin copiar nada) y un riesgo (parecer afiliados). Ver la nota de la sección 5.

**5. Depop** · https://www.depop.com/
El hero tiene un conmutador «Buy / Sell» que cambia titular, foto y botón sin salir de la página. Color de marca plano a sangre.
*Técnica:* dos paneles y un grupo de botones tipo pestañas; 17 `clip-path` para recortes de imagen. Sin librerías.

**6. Fourthwall** · https://fourthwall.com/
Hero oscuro con titular en dos tonos: la primera frase en blanco, la segunda en gris. Sigue una retícula de productos con las columnas desfasadas en altura, y un carrusel de lanzamientos.
*Técnica:* Webflow; pista `scroll-snap-type: x mandatory`; el desfase es `margin-top` distinto por columna; tarjetas de función con una mini interfaz dentro (un chat de soporte dibujado en HTML).

### Apps y productos mobile-first

**7. Cash App** · https://cash.app/
El teléfono se queda fijo en el centro mientras el contenido pasa: el texto entra por la izquierda y la derecha, y el fondo cambia de verde a blanco y a negro entre secciones. Más abajo, ofertas apiladas como una baraja de píldoras.
*Técnica:* dos elementos `position: sticky`; videos de pantalla del teléfono en resolución real de dispositivo (1560×3376) y uno cuadrado de 2160×2160; 11 capas con `mix-blend-mode`. El cambio de fondo es una transición de `background-color` disparada al cruzar cada sección. Tipografía pequeña y mucho aire.

**8. Family** · https://family.co/
Cada función se explica con una grabación real de la app dentro de un marco de teléfono, y con mini widgets interactivos en tres columnas («Easy / Powerful / Fun»). Cierra con una retícula de «Details that matter»: muchos detalles pequeños, cada uno con su título y dos líneas.
*Técnica:* nueve videos de 1170×2532 (resolución de iPhone), unos en bucle y otros que se reproducen una vez al entrar en pantalla (deducido: `IntersectionObserver`); marco de teléfono en CSS; dos `sticky`.

**9. Opal** · https://opalapp.com/ (redirige desde opal.so)
Sitio oscuro. Navegación flotante en forma de píldora, un párrafo grande que se «enciende» palabra por palabra al hacer scroll, y un contador vivo fijo en una píldora al pie de la pantalla.
*Técnica:* Webflow con GSAP y ScrollTrigger; cinco `sticky`; carruseles Swiper con `scroll-snap`. El párrafo es texto partido en `<span>` cuya opacidad pasa de 0.3 a 1 según el progreso del scroll mientras el bloque está fijado.
*Advertencia:* abre con una ventana emergente de descuento que tapa todo. No imitar.

**10. Phantom** · https://phantom.com/
Los titulares llevan la mascota incrustada como una palabra más («Trading tools for 👻 everyone»). Las tarjetas de función se apilan como una baraja al hacer scroll, y las tarjetas verticales llevan fichas de interfaz flotando encima de una ilustración.
*Técnica:* cuatro `sticky` (la baraja es `position: sticky` con `top` creciente por tarjeta); cuatro `<canvas>` y 26 videos para las ilustraciones; 16 `mix-blend-mode`. El sticker del titular es un `<span>` en línea con `vertical-align` ajustado.

**11. Retro** · https://retro.app/
El sitio completo es una pantalla. Abre con una foto a sangre que va cambiando, y la foto se encoge hasta convertirse en una tarjeta redondeada bajo el titular en serif.
*Técnica:* sin scroll (la página mide un visor); fundido cruzado de imágenes y una animación de escala y `border-radius` de pantalla completa a tarjeta. Sin librerías.

**12. Linktree** · https://linktr.ee/
Cada sección es un bloque de color distinto a sangre (lima, azul, granate, crema) con titular muy pesado, y la imagen es siempre una foto con una tarjeta de teléfono montada encima y pegatinas flotando.
*Técnica:* Next.js sin librerías de animación; ocho `clip-path`; elementos rotados con `transform`. Un `sticky` para la navegación.

### Marcas de consumo para generación Z

**13. Poppi** · https://www.drinkpoppi.com/
Toda la página es un mosaico de baldosas de color saturado: foto, tipografía gigante («looking juicy»), una carita, producto con botón. Cinta de texto en movimiento bajo la cabecera.
*Técnica:* retícula CSS con baldosas de distinto tamaño; Swiper para el carrusel de producto; un solo video horizontal en el hero. El efecto es composición, no animación.

**14. Starface** · https://starface.world/
Fondo negro que solo se ve como separación entre baldosas redondeadas de color pleno. El logotipo corre en vertical por un riel fijo a la izquierda. Todo en minúsculas y con tipografía monoespaciada.
*Técnica:* Shopify sin librerías; tres pistas `scroll-snap-type: x mandatory` (menú y galerías de producto); un `sticky` para el riel. La personalidad sale de tres decisiones tipográficas, no de movimiento.

**15. Partiful** · https://partiful.com/
Hero negro con titular en mayúsculas condensadas y una foto de fiesta inclinada con una burbuja de chat pegada a la esquina. El resto del sitio es claro, con tres pasos («Create your invite / Guests RSVP / Stay on the same page»).
*Técnica:* Framer con Lenis (scroll suavizado); cinco elementos rotados; un `sticky`. La burbuja es un elemento absoluto sobre la foto con una animación de puntos suspensivos.

### Agencias de contenido y creadores

**16. Movers+Shakers** · https://moversshakers.co/
Tres teléfonos en fila reproduciendo video de fondo, y encima un titular condensado en mayúsculas de lado a lado. Es la imagen más directa de «agencia que hace contenido vertical».
*Técnica:* sin librerías detectadas; el titular va en una capa superior con color pleno sobre los teléfonos atenuados; tipografía DIN condensada.
*Advertencia:* el resto de la página se apoya en cifras de alcance, citas de clientes y logos de premios. Nada de eso es utilizable.

### Nominados de Awwwards (categoría apps móviles)

**17. The Unread (Resn)** · https://the-unread.com/
En escritorio la experiencia móvil se muestra dentro de una columna del ancho de un teléfono, centrada sobre un fondo ilustrado, con un QR arriba a la derecha para seguir en el celular.
*Técnica:* un `<canvas>` para el fondo, 13 videos cortos, nueve `mix-blend-mode`. La columna tiene ancho fijo y `aspect-ratio` de teléfono; lo de fuera es decoración.

**18. SPOT** · https://getspot.live/
Fondo negro y un solo color de acento, como Manglar. Lo que lo hace memorable son las anotaciones a mano: flechas, corazones, palabras subrayadas con marcador y cursores falsos con nombre que se mueven por la página. Una fila de fichas («Highlight / Comment / Screenshot…») cambia la demostración.
*Técnica:* Lenis; 80 elementos con transformaciones (los cursores y garabatos son SVG posicionados en absoluto y animados con `transform`); el subrayado es un fondo en degradado detrás del texto.

**19. First Chair (Konpo)** · https://www.firstchair.app/
El hero es un video a sangre de un teléfono apoyado en un sillón: el teléfono en su contexto real, no flotando. Titular en serif abajo a la izquierda.
*Técnica:* Webflow con GSAP, ScrollTrigger, Lenis y Swiper; dos pistas `scroll-snap-type: x mandatory`; 14 videos; un degradado inferior para que el texto se lea sobre el video.
*Advertencia:* a los dos scrolls aparece una ventana emergente de captura de correo.

### Lo que se repite

1. **El teléfono es el formato, no un adorno.** Los mejores (Cash App, Family, Whatnot) meten video real a resolución de dispositivo en un marco dibujado con CSS.
2. **Casi nadie usa librerías para lo esencial.** `position: sticky` y `scroll-snap` nativos resuelven la mayoría; GSAP aparece solo en los sitios hechos en Webflow.
3. **La personalidad sale de dos o tres decisiones tipográficas**, no de la cantidad de animación (Starface, Partiful, Phantom).
4. **Un solo acento sobre negro funciona** si se le suma un recurso gráfico propio (los garabatos de SPOT).
5. **Las ventanas emergentes arruinan la primera impresión** (Opal, First Chair). No usar.

---

## 3. Conceptos de sección para `/tiktok-shop/`

Convenciones para todos:

- Astro + CSS + JS vanilla, sin librerías de UI. Cada concepto es un componente nuevo en `src/components/sections/`, con sus estilos acotados, para poder apilar variantes como en `gallery-lab/`.
- Los videos siguen el patrón de `lab-video.ts`: `muted`, `playsinline`, `preload="none"`, con póster WebP, y se reproducen solo cuando están en pantalla.
- El marco de teléfono es CSS (borde de 1 px, radio grande solo en el marco, sin sombra) y **no lleva logotipos ni iconos de TikTok**: una interfaz genérica de «tienda en video».
- Con `prefers-reduced-motion: reduce` ningún video arranca solo y ningún elemento depende del scroll para ser visible.

### Heroes (tres alternativas)

#### Concepto 1 — Hero «El feed»

- **Contenido:** eyebrow, título y subtítulo de `marketplacePages['tiktok-shop']`, los dos botones actuales y la disponibilidad en una línea bajo los botones («Se incorpora desde el mes 2 · TikTok LIVE disponible desde el inicio»).
- **Cómo se ve:** texto a la izquierda; a la derecha, un teléfono con un feed vertical de cuatro pantallas reales: suéter en TikTok Shop, termo, tenis y la presentadora en vivo. Cada pantalla lleva abajo una ficha mínima (nombre del producto y una etiqueta «Ficha lista»). La cuarta es el LIVE y enlaza a `/tiktok-live/`.
- **Cómo se mueve:** el feed avanza solo cada cuatro segundos con un deslizamiento vertical; el usuario puede deslizarlo con el dedo o la rueda. Cuatro rayitas a la derecha del teléfono marcan la posición.
- **Inspiración:** Whatnot (teléfono con video vertical como único protagonista), Cash App (teléfono centrado y texto a los lados), The Unread (columna de ancho de teléfono en escritorio).
- **Implementación:** el feed es un contenedor con `overflow-y: auto; scroll-snap-type: y mandatory; overscroll-behavior: contain` y cuatro hijos de `height: 100%` con `scroll-snap-align: start`. El avance automático es un `setInterval` que llama a `scrollTo({ top, behavior: 'smooth' })` y se detiene con `pointerdown`, `wheel` o `focusin`. Un `IntersectionObserver` con `root` en el feed actualiza las rayitas y reproduce solo el video visible. Tipografía interior en `cqw`, como `.live-mock`.
- **Móvil:** el teléfono pasa arriba del texto y ocupa cerca del 70 % del ancho. `overscroll-behavior: contain` y una altura menor que el visor evitan que el feed atrape el scroll de la página; si aun así estorba, en táctil se cambia a deslizamiento horizontal (`scroll-snap-type: x`).
- **Reduced motion:** sin avance automático, sin `behavior: 'smooth'`; los videos muestran su póster. El feed sigue siendo deslizable a mano.

#### Concepto 2 — Hero «Tres pantallas»

- **Contenido:** el título como pieza gráfica, el subtítulo y los botones debajo.
- **Cómo se ve:** tres teléfonos en fila ocupando el ancho, el central un poco más grande. Izquierda: fotos de producto que rotan (portada cuadrada). Centro: el video del LIVE. Derecha: fotos lifestyle. El titular «Tu catálogo listo para TikTok Shop.» cruza por encima de los tres, muy grande. Los teléfonos están atenuados para que el texto se lea.
- **Cómo se mueve:** al cargar, los teléfonos suben escalonados. Con el scroll, los laterales se desplazan unos píxeles más rápido que el central (paralaje leve). El titular no se mueve.
- **Inspiración:** Movers+Shakers (tres teléfonos tras un titular gigante), Whatnot «vender» (tira de videos verticales), Partiful (titular condensado sobre negro).
- **Implementación:** retícula de tres columnas con `aspect-ratio: 9 / 19.5`; el titular en una capa superior con `position: absolute` y `mix-blend-mode: difference` o color pleno, según contraste. La rotación de fotos es un fundido con `opacity` controlado por una clase que alterna un temporizador. El paralaje se hace con `animation-timeline: view()` dentro de `@supports`, y sin paralaje donde no haya soporte.
- **Móvil:** se conserva solo el teléfono central a sangre y los laterales asoman cortados por los bordes; el titular baja a `clamp(2.25rem, 11vw, 3.5rem)` y va debajo, no encima.
- **Reduced motion:** sin entrada escalonada, sin paralaje, sin rotación de fotos; cada teléfono muestra una imagen fija.
- **Decisión pendiente:** el titular gigante pide una tipografía condensada. Anton solo está cargada en el home; usarla aquí depende de la dirección de estilo (sección 4).

#### Concepto 3 — Hero «La portada se encoge»

- **Contenido:** título, subtítulo y botones; además cuenta sola la primera regla de la guía («Foto principal cuadrada y limpia»).
- **Cómo se ve:** la página abre con una foto lifestyle a sangre (la mochila con patineta o los vasos de cristal) y el titular encima. Al hacer scroll, la foto se encoge y se recorta hasta quedar como la portada cuadrada de una ficha dentro de un teléfono, y a su alrededor aparecen el título de la ficha, las variantes y la etiqueta «Publicada».
- **Cómo se mueve:** transición continua ligada al scroll durante una pantalla y media: de foto a sangre a miniatura 1:1 con filete. Los textos de la ficha entran al final con un fundido.
- **Inspiración:** Retro (foto a sangre que se encoge a tarjeta), First Chair (el teléfono dentro de una escena real), y el `GalleryExpand` del propio home en sentido inverso.
- **Implementación:** sección de `height: 250vh` con un escenario `position: sticky; top: 0; height: 100svh`. La foto anima `clip-path: inset(...)` y `scale` con `animation-timeline: scroll()` y `animation-range`. Para navegadores sin soporte, un respaldo en JS: listener de `scroll` pasivo que escribe una variable `--p` (0–1) con `requestAnimationFrame`, igual que hace `GalleryExpand`.
- **Móvil:** misma idea con recorrido más corto (`180vh`) y `100svh` para que la barra del navegador no provoque saltos. La foto de portada necesita una versión con el producto centrado para que el recorte 1:1 no lo corte.
- **Reduced motion:** sin escenario fijo. Se muestran dos bloques estáticos uno bajo el otro: la foto lifestyle y el teléfono con la ficha terminada.
- **Riesgo:** es el hero más costoso y el que más depende de elegir bien la foto. El LCP es la imagen a sangre; hay que servirla con `fetchpriority="high"`.

*Variante económica de cualquier hero:* titular tipográfico con fotos en miniatura incrustadas como palabras («Tu catálogo [foto] listo para TikTok Shop [foto]») y una flecha a mano señalando el botón, al estilo de Phantom y SPOT. Sin video ni scroll; sirve de respaldo si los tres anteriores resultan pesados.

### Secciones

#### Concepto 4 — Beneficios «La baraja»

- **Contenido:** `benefitsTitle`, `benefitsLead` y los cuatro `benefits`. El cuarto (TikTok LIVE) es la carta de acento y enlaza a `/tiktok-live/`.
- **Cómo se ve:** cuatro cartas de ancho completo con filete de 1 px. Cada una: número grande (01–04), título, descripción y, a la derecha, una foto vertical recortada. La carta de LIVE lleva el video en lugar de foto y un punto rojo.
- **Cómo se mueve:** al hacer scroll las cartas se apilan una sobre otra, dejando asomar la franja superior de las anteriores con su número y título, como un mazo. La carta tapada se oscurece ligeramente.
- **Inspiración:** Phantom (baraja apilada con `sticky`), Cash App (ofertas apiladas), y el bloque `.roles` del home, que ya apila fichas con `position: sticky`.
- **Implementación:** cada carta con `position: sticky; top: calc(var(--header-h) + var(--i) * 56px)` y fondo opaco `var(--bg)`. El oscurecimiento de la carta tapada va con `animation-timeline: view()` como mejora opcional. Sin JS.
- **Móvil:** misma baraja con franja de 44 px; la foto pasa arriba del texto en proporción 4:3. Si las cartas superan el alto del visor en teléfonos pequeños, se desactiva el `sticky` con una media query de altura (`max-height: 640px`).
- **Reduced motion:** el `sticky` puede quedarse (no es animación), pero sin el oscurecimiento. Alternativa más conservadora: lista normal con filetes.

#### Concepto 5 — Guía de fotos «El teléfono explica»

- **Contenido:** `photoGuides['tiktok-shop']` completo: las cuatro `photoRules`, las cuatro `listingRules` y los cuatro `examples`.
- **Cómo se ve:** un teléfono fijo en el centro con una ficha de producto. A la izquierda pasan las reglas de foto; a la derecha, las reglas de ficha. La regla activa resalta la parte correspondiente del teléfono con un filete en `--brand-tint` y una línea que la une al texto.
- **Cómo se mueve:** al avanzar, el teléfono cambia de estado. «Foto principal cuadrada» muestra la portada 1:1 sobre fondo claro; «Fotos lifestyle» desliza la galería a la foto con persona; «Consistencia de tienda» aleja la vista a una retícula de la tienda; «Listo para el LIVE» sube la ficha como producto anclado sobre el video. Las reglas no activas quedan atenuadas.
- **Inspiración:** Cash App (teléfono fijo con el texto a los lados), Family (cada función con su pantalla real), SPOT (anotaciones que señalan partes de la interfaz), y `ChannelPhone.astro`, que ya tiene la maqueta.
- **Implementación:** retícula de tres columnas; la central con `position: sticky; top: 50%; translate: 0 -50%`. Cada regla es un bloque de `min-height: 70vh` con `data-step`. Un `IntersectionObserver` con `rootMargin: '-45% 0px -45% 0px'` escribe `data-active="n"` en la sección, y el CSS resuelve todos los estados del teléfono con selectores `[data-active="2"] .phone__gallery { translate: -100% 0 }`. Las líneas de unión son SVG con `stroke-dashoffset`.
- **Móvil:** el teléfono se fija arriba ocupando un 45 % del alto, y las reglas pasan por debajo como tarjetas en una pista horizontal con `scroll-snap-type: x mandatory`; cada tarjeta que encaja cambia el estado del teléfono. Las reglas de ficha salen del escenario y van después como lista con palomitas.
- **Reduced motion:** sin escenario fijo. Cada regla se muestra junto a su imagen estática, en lista.
- **Nota de contenido:** la regla «Una publicación de producto al día para mantener tu cuenta activa» es la única con un dato concreto; puede ir destacada como nota al pie del teléfono.

#### Concepto 6 — Guía de fotos «Mosaico de reglas» (alternativa al 5)

- **Contenido:** el mismo de `photoGuides['tiktok-shop']`.
- **Cómo se ve:** un mosaico de ocho a diez baldosas de tamaños distintos. Las de foto son los cuatro ejemplos, cada una con su pie («Producto y empaque», «Producto en uso»…). Las de texto son las reglas, en tipografía grande sobre fondo `--bg-soft` con filete. Una baldosa doble muestra el mismo producto en 1:1 y en vertical lado a lado. Una baldosa de acento lleva las cosas que no van («Sin textos promocionales · sin marcas de agua · sin bordes · sin emojis») tachadas.
- **Cómo se mueve:** las baldosas entran escalonadas con `data-reveal`. Al pasar el cursor por una foto, se superpone la guía de encuadre (un cuadrado 1:1 punteado) y el nombre de la regla que cumple. En las baldosas con video, el video arranca al pasar el cursor.
- **Inspiración:** Poppi (mosaico de baldosas de foto y tipografía), Starface (negro como separación entre baldosas), Family («Details that matter»), y el `GalleryBento` del home.
- **Implementación:** `display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-flow: dense`, con clases de tamaño como las de `GalleryBento` (`big`, `tall`, `wide`). La guía de encuadre es un pseudoelemento con `outline: 1px dashed`. Sin JS salvo el de video.
- **Móvil:** dos columnas; las baldosas de texto ocupan el ancho completo y se intercalan cada dos fotos. La guía de encuadre se muestra siempre, ya que no hay cursor.
- **Reduced motion:** entrada sin desplazamiento, videos en póster, guía de encuadre visible desde el inicio.
- **Cuándo elegirlo:** es más barato y más fácil de leer en diagonal que el concepto 5; pierde la demostración en el teléfono.

#### Concepto 7 — Puente a LIVE «Del catálogo al vivo»

Esta es la sección que más importa de la página: lleva al servicio primario.

- **Contenido:** eyebrow «TikTok LIVE», el título y el texto del puente actual («Vende en vivo con presentador incluido», «Tu tienda en TikTok Shop es la base de tus transmisiones…»), los tres `highlights` de `liveService` y un botón grande a `/tiktok-live/`. Sin precio. La nota «Disponible desde el inicio del servicio» va visible, porque contrasta con el «desde el mes 2» del resto de la página.
- **Cómo se ve:** una banda a sangre con la paleta vino/carmesí del hero del home, la única zona de color de la página. Izquierda: la ficha de producto de las secciones anteriores. Derecha: un teléfono con el video del LIVE. Entre ambos, una línea punteada.
- **Cómo se mueve:** al entrar en pantalla, la ficha viaja desde la izquierda y se ancla sobre el video como «producto anclado»; aparece la píldora «EN VIVO» con el punto parpadeando y suben dos o tres comentarios genéricos («¿Tienen talla M?»). Luego el botón se ilumina.
- **Inspiración:** Whatnot (el video vertical en vivo como argumento), Opal (píldora fija con estado vivo), Partiful (burbuja de chat sobre la foto), y `.live-mock` del home, que ya dibuja esa interfaz.
- **Implementación:** reusar `.live-mock` con `manglar-live-mobile.mp4`. El viaje de la ficha es una animación CSS de `translate` y `scale` disparada por una clase `is-in` que pone un `IntersectionObserver` (una sola vez). Donde haya soporte, se puede usar View Transitions con `view-transition-name` compartido entre la ficha y el producto anclado; `GalleryBento` ya usa esa API. Los comentarios son una lista con `animation-delay` escalonado.
- **Móvil:** se apila: primero el teléfono con el video, y la ficha entra desde abajo ya anclada. El botón ocupa el ancho completo.
- **Reduced motion:** estado final directo: ficha anclada, píldora sin parpadeo, video en póster con botón de reproducir.
- **Cuidado de contenido:** los comentarios deben ser preguntas neutras de producto, nunca elogios ni cifras de espectadores o ventas (contarían como testimonios o métricas).

#### Concepto 8 — Proceso y disponibilidad «Historias»

- **Contenido:** los cinco `processSteps` y el texto de `availability`. Aquí se explica con claridad el calendario: mes 1 en SHEIN, TikTok Shop desde el mes 2 según el catálogo (sin fecha garantizada), TikTok LIVE desde el inicio.
- **Cómo se ve:** una pista horizontal de cinco tarjetas verticales 9:16, como historias. Arriba, una barra segmentada en cinco tramos que se van llenando. Cada tarjeta: número, título, descripción y una foto de fondo atenuada. Debajo de la pista, dos carriles finos a modo de calendario: «Catálogo: mes 1 SHEIN → mes 2 en adelante TikTok Shop» y «TikTok LIVE: desde el inicio», este último en tinte de acento.
- **Cómo se mueve:** la pista se desliza con el dedo o con flechas; el tramo de la barra correspondiente se llena al encajar cada tarjeta. En escritorio caben tres tarjetas y media, con la última cortada para invitar a seguir.
- **Inspiración:** Partiful (tres pasos lineales), First Chair y Shop (pistas con `scroll-snap`), Whatnot «vender» («Cómo funciona» numerado), y el formato de historias propio del canal.
- **Implementación:** lista `<ol>` con `display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none`. La barra se actualiza con un `IntersectionObserver` de `threshold: 0.6` sobre las tarjetas. Flechas con `scrollBy({ left: cardWidth })`. Los carriles del calendario son una retícula CSS de tres columnas con filetes.
- **Móvil:** es el terreno natural del patrón: una tarjeta al 82 % del ancho y la siguiente asomando. Los carriles del calendario se apilan en dos filas.
- **Reduced motion:** la pista sigue siendo deslizable (es scroll nativo), sin desplazamiento suavizado en las flechas y con la barra completa desde el inicio.
- **Por qué reemplaza a `CtaBand`:** la disponibilidad deja de ser letra pequeña y pasa a ser parte del proceso.

#### Concepto 9 — Planes «Arma tu combinación»

- **Contenido:** los tres `plans`, `planIncludes` y la nota de que LIVE se cotiza aparte. Precio real publicado: Esencial desde $10,000 MXN al mes (un marketplace, SHEIN). Crecimiento y Expansión siguen «A medida».
- **Cómo se ve:** tres fichas conmutables con los canales: SHEIN (fija, marcada como «mes 1»), TikTok Shop (preseleccionada en esta página) y Mercado Libre. Debajo, las tres columnas de planes separadas por filetes; la que corresponde a la selección se resalta y las otras se atenúan. Con SHEIN + TikTok Shop se resalta Crecimiento, lo que deja claro que TikTok Shop no entra en el plan Esencial. Al pie, una franja para TikTok LIVE: «Se cotiza aparte · alcance en el diagnóstico».
- **Cómo se mueve:** al tocar una ficha, el resaltado se desliza de una columna a otra y el medidor de tres puntos (`plan-card__meter`) se llena. El enlace de WhatsApp del botón cambia su mensaje según la combinación.
- **Inspiración:** Depop (conmutador que cambia el contenido), SPOT (fila de fichas que cambia la demostración), Starface (baldosas con precio y botón).
- **Implementación:** las fichas son `<input type="checkbox">` reales dentro de un `<fieldset>`; el estado se refleja con `:has()` (`.plans:has(#c-tiktok:checked):not(:has(#c-ml:checked)) .plan--crecimiento { ... }`), así el resaltado funciona sin JS. Un script corto solo actualiza el `href` de WhatsApp. El resaltado deslizante es un pseudoelemento con `translate` en transición.
- **Móvil:** las fichas en una fila con scroll horizontal si no caben; los planes se apilan y el seleccionado sube al primer lugar con `order`.
- **Reduced motion:** el resaltado cambia sin transición.
- **Cuidado de contenido:** el selector no debe mostrar un precio calculado para dos o tres canales; solo cambia qué plan se resalta.

#### Concepto 10 — Preguntas «El hilo» y cierre

- **Contenido:** las cinco preguntas de `pageFaqs` (incluida «¿Qué incluye la gestión de TikTok LIVE?») y, a continuación, `contactTitle`, `contactLead` y el formulario de `Contact`.
- **Cómo se ve:** las preguntas como un hilo de comentarios: cada pregunta es una burbuja alineada a la izquierda y la respuesta de Manglar se despliega debajo, con sangría y el logotipo como avatar. Al final del hilo hay una burbuja de entrada, «Escribe tu pregunta…», que en realidad es el botón de WhatsApp. Después, el título de contacto en tipografía muy grande.
- **Cómo se mueve:** las burbujas entran escalonadas. Al abrir una pregunta aparecen un instante tres puntos de «escribiendo» y luego la respuesta. El título de contacto se enciende palabra por palabra con el scroll.
- **Inspiración:** Partiful (burbuja de chat), Fourthwall (mini chat dibujado en HTML), Opal (texto que se enciende con el scroll).
- **Implementación:** `<details>` y `<summary>` nativos, con lo que se conserva la accesibilidad y el marcado de `faqItems` para el JSON-LD. Animación de apertura con `interpolate-size: allow-keywords` y transición de `height` donde haya soporte; sin soporte, abre sin transición. El texto que se enciende: el título partido en `<span>` por palabra, cada una con `animation-timeline: view()` y `animation-range` escalonado.
- **Móvil:** las burbujas ocupan el 92 % del ancho. En páginas interiores móviles conviene sumar una píldora fija al pie, «Solicitar diagnóstico», que aparece al pasar el hero y se oculta al llegar al formulario; hay que coordinarla con el botón fijo de WhatsApp (`.wa-fab`) para que no se encimen.
- **Reduced motion:** sin los tres puntos, sin encendido por palabras (texto en color pleno) y sin píldora animada (aparece sin transición).
- **Cuidado de contenido:** el hilo no debe parecer comentarios de clientes reales. Sin nombres, sin fotos de perfil, sin «me gusta». Son preguntas frecuentes con forma de conversación.

### Combinaciones sugeridas para la fase 2

- **Más segura:** 1 (feed) → 4 (baraja) → 6 (mosaico) → 7 (puente LIVE) → 8 (historias) → 9 (selector) → 10 (hilo).
- **Más ambiciosa:** 3 (portada que se encoge) → 5 (teléfono explica) → 7 → 8 → 9 → 10. Ojo: 3 y 5 usan los dos un escenario fijo con teléfono; juntos pueden cansar. Si se elige el hero 3, la guía debería ser la 6.
- Los conceptos 5 y 6 son alternativas para el mismo contenido; no van juntos.

---

## 4. Dos direcciones de estilo para las cuatro páginas interiores

Las dos respetan el sistema actual: fondo `#0e0e10`, acento `#e80048`, Plus Jakarta Sans y Manrope, filetes de 1 px, sin sombras.

### Dirección A — «El formato es la identidad»

Cada página interior se reconoce por la **proporción** de su canal, no por un color.

| Página | Módulo propio | De dónde sale |
| --- | --- | --- |
| TikTok LIVE | 9:16 con video | la transmisión |
| TikTok Shop | 1:1 dentro de 9:16 | portada cuadrada en un feed vertical |
| SHEIN | 3:4 | la regla del canal, y la de la galería actual |
| Mercado Libre | 1:1 sobre blanco | foto principal en fondo blanco |

- Ese módulo aparece en el hero, en las tarjetas, en las pistas deslizables y hasta en los marcadores de lista de cada página.
- El teléfono se dibuja siempre como **contorno** de 1 px con radio grande; nunca relleno ni con sombra. Es la versión en línea del teléfono 3D del home.
- El color queda casi ausente: el rojo solo para botones, el punto de «en vivo» y un filete activo. La paleta vino/carmesí del hero del home se reserva para **una** banda por página: la que habla de TikTok LIVE. Así el servicio primario tiene el mismo color en las cuatro páginas.
- Tipografía sin cambios: Plus Jakarta 500 con tracking negativo, etiquetas en mayúsculas espaciadas.
- Movimiento: escenarios fijos, `scroll-snap` y encendido de texto. Sobrio y continuo.
- **A favor:** es la continuación natural del home; no agrega fuentes ni colores; las reglas de cada canal se vuelven diseño. **En contra:** puede sentirse frío para un canal de entretenimiento.

### Dirección B — «Pegatinas sobre negro»

La misma base oscura, con una capa gráfica de **anotaciones** encima, tomada de SPOT, Starface y Phantom.

- **Etiquetas pegadas:** píldoras con contorno de 1 px, giradas entre −4° y 4°, sobre fotos y teléfonos: «Ficha lista», «Mes 2», «En vivo». Contorno y texto en `--brand-tint`; sin relleno ni sombra.
- **Trazo a mano:** flechas, círculos y subrayados en SVG de un solo trazo, que se dibujan al entrar en pantalla (`stroke-dashoffset`). Marcan la regla que cumple una foto o la palabra clave de un titular.
- **Titulares de impacto en Anton:** solo el titular de hero de cada página, en mayúsculas, como en el home. El resto sigue en Plus Jakarta. Requiere cargar Anton en las cuatro páginas (hoy solo se carga en el home).
- **Fotos incrustadas en los titulares:** miniaturas redondeadas que van en línea como una palabra más.
- **Baldosas:** las secciones de retícula usan el negro como separación entre baldosas con radio de 6 px; las de texto con fondo `--bg-soft`, y una sola por sección en vino/carmesí.
- **Cinta:** la cinta de `MarqueeStrip` del home se repite al inicio de cada página interior con el vocabulario del canal.
- **Lo que distingue a cada página:** el vocabulario de las etiquetas y la forma del trazo. LIVE usa el punto rojo y la píldora «En vivo»; TikTok Shop, etiquetas de ficha y flechas; SHEIN, marcas de talla y encuadre; Mercado Libre, casillas de ficha técnica.
- **A favor:** tiene la energía del canal y es barata de producir (SVG y CSS). **En contra:** está más lejos del «minimal premium» actual; hay que dosificarla (máximo tres o cuatro anotaciones por pantalla) para que un comprador B2B que llega por correo no la lea como informal.

### Recomendación

La dirección **A como base** para las cuatro páginas, y la capa de anotaciones de **B solo en las dos páginas de TikTok** (LIVE y Shop), que es donde el tono lo justifica. Así SHEIN y Mercado Libre quedan sobrias, las de TikTok ganan carácter, y el sistema sigue siendo uno.

---

## 5. Reglas de contenido que afectan al diseño

- **Sin afiliación con marketplaces.** Las maquetas de teléfono deben ser una interfaz genérica: sin el logotipo de TikTok, sin sus iconos ni su tipografía. El nombre «TikTok Shop» va solo como texto. Como el rojo de Manglar se parece al de TikTok, conviene no pintar la interfaz simulada con el acento; mejor en blanco y gris, con el rojo solo en el punto de «en vivo».
- **Sin testimonios ni métricas.** Los comentarios simulados del LIVE y el hilo de preguntas no llevan nombres, fotos de perfil, contadores de espectadores, «me gusta» ni cifras de ventas.
- **Sin garantías.** Las etiquetas tipo «Ficha lista» o «Publicada» describen el entregable, no un resultado. Evitar «Vende más», «Detén el scroll garantizado» y similares.
- **Calendario.** Siempre que aparezca TikTok Shop como plan o paso, debe verse «desde el mes 2, según tu catálogo». TikTok LIVE siempre con «disponible desde el inicio» y sin precio.
- **Orden.** Donde se nombren los dos servicios juntos, LIVE va primero.
- **IA.** Si alguna pieza menciona las fotografías con IA (aparece en `planIncludes`), mantener el aviso de revisión y transparencia que ya usa el sitio.
- **Videos de demostración.** Los cinco `manglar-galeria-demo-*.mp4` son marcadores de posición. Cualquier concepto que los use en producción necesita video real de producto.

## 6. Pendientes para la fase 2

- Probar en un teléfono real el feed con `scroll-snap` vertical dentro de la página (concepto 1): es el punto con más riesgo de atrapar el scroll.
- Medir el peso: tres videos simultáneos en el hero 2 pueden afectar el LCP en conexiones móviles; cargar solo el central y dejar los laterales en foto hasta que haya interacción.
- Decidir si Anton se carga fuera del home (lo pide el hero 2 y la dirección B).
- Coordinar con las otras tres investigaciones el uso de la banda vino/carmesí para LIVE, para que sea igual en las cuatro páginas.
