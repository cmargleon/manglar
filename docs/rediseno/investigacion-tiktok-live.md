# Investigación de referencias — rediseño de `/tiktok-live/`

Fecha: 10 de diciembre de 2026 · Fase 1 (solo investigación; no se tocó código del sitio).
Territorio: streaming y transmisión en vivo, entretenimiento, productoras de video, estudios con video inmersivo, live shopping.

## 0. Punto de partida

**La página hoy** (`src/pages/tiktok-live.astro`) es una pila de nueve bloques casi idénticos: `Live` como hero (texto a la izquierda, simulador de teléfono a la derecha), y después cinco rejillas de tres o cuatro "benefits" con icono + título + párrafo (qué necesitamos, horarios, formatos, más que el LIVE, qué ganas), el proceso en cuatro pasos, FAQ, contacto y la banda de presentadores. El contenido es bueno y concreto; el problema es que **todo se ve igual** y nada, salvo el simulador, se siente "en vivo".

**Lo que ya existe y conviene reutilizar:**

- El simulador de `Live.astro`: video del presentador, chat que entra solo, corazones, tarjeta de producto anclado, temporizador de oferta flash, carga diferida con `IntersectionObserver` y corte con `prefers-reduced-motion`. Es la pieza más valiosa de la página.
- Videos: `public/videos/manglar-live-presentadora.{webm,mp4}`, `manglar-live-mobile.mp4`, y cinco demos de producto `manglar-galeria-demo-*.mp4`.
- Imágenes: `manglar-live-presentadora.webp`, `manglar-live-mobile-stage.webp`, la serie `manglar-roles-*.webp` (campañas, canales, fichas, fotografía, publicación, tienda) y toda la galería 3:4.
- Patrones ya probados en el home: `data-reveal`, el laboratorio `gallery-lab/` (marco que se expande, índice con vista previa al cursor, pista horizontal, linterna de video) y `LabBanner` para apilar variantes — exactamente el formato que pide la fase 2.
- El hero 3D del home (`HeroWorld` + `hero-world-scene.ts`): aro de luz, teléfono con ficha, pantalla de LIVE y portal de neón, con paleta vino/carmesí y titular en Anton.

**Contenido real que hay que repartir entre secciones:** hero (`liveService`: título, lead, tres highlights, CTA de WhatsApp) · qué necesitamos de ti (producto + mínimo por prenda) · estrategia de horarios · formatos (4 horas, personalizable, maratón) · qué incluye cada sesión (5 puntos) · fases antes/durante/después (`liveService.phases`) · estructura del live (`liveStructure`: gancho, demostración, oferta, cierre — hoy **no se usa** en la página) · servicios de TikTok Shop (4) · qué ganas (3) · proceso (`liveProcess`, 4 pasos) · FAQ (`liveFaqs` + 7 del home) · contacto · convocatoria de presentadores.

## 1. Referencias visitadas

Se abrieron 18 sitios en el navegador. En cada uno anoté lo que vi en pantalla y medí el DOM (número de `<canvas>` y `<video>`, elementos `position: sticky`, `clip-path`, `mix-blend-mode`, altura del documento, tipografías).

> **Nota de método.** El navegador corrió en segundo plano, y varios sitios 100 % WebGL no pasaron de su pantalla de carga (Active Theory, Obys; Lusion, Unseen e Immersive Garden solo mostraron la intro). En esos casos describo lo que sí vi y marco como *no verificado en esta visita* lo que sé del sitio por su reputación. No conviene basar una decisión solo en esas cinco fichas.

### Transmisión en vivo y streaming

**1. Twitch — página "About"** · https://www.twitch.tv/p/en/about/
*La referencia más útil de todo el recorrido.* Fondo de un solo color plano; el titular aparece **palabra por palabra** a tamaño enorme. Una ventana de video real se monta sobre la frontera entre dos secciones (mitad en un color, mitad en otro). Más abajo, las categorías son una **lista tipográfica gigante**: la misma serie de palabras repetida en filas que llenan la pantalla en tono apagado, con una sola palabra activa en blanco y subrayada, y un clip en vivo flotando encima. Cada sección tiene un titular de dos o tres palabras en imperativo.
Técnica: sin canvas; 3 `<video>`; 6 elementos con `mix-blend-mode`; scroll nativo (5 900 px). Todo es DOM + CSS + video. Reproducible sin librerías.

**2. NTS Radio** · https://www.nts.live
Arriba de todo, pegada, una **barra con los dos canales al aire** (número de canal + nombre del programa en curso) que nunca desaparece. Tipografía condensada en mayúsculas, retícula densa, fondo negro, cero adornos. El hero es un cartel tipográfico sobre barras de color tipo carta de ajuste.
Técnica: DOM puro, 1 elemento sticky, 2 `<video>`. La idea que vale es la **barra de estado "al aire" persistente**, no el layout.

**3. Boiler Room** · https://boilerroom.tv
Marca en mayúsculas a todo el ancho **encima de un video a sangre** oscurecido; debajo, una fila de miniaturas de video. Negro, tipografía Univers, navegación mínima.
Técnica: 5 `<video>`, 15 `clip-path`, 5 `mix-blend-mode`, sin canvas. El video trabaja como fondo de la tipografía.

**4. Poolsuite** · https://poolsuite.net
Toda la web es un **escritorio retro** con ventanas: el reproductor es una ventana con barra de título, estado "sintonizando… en vivo", nombre del canal y controles; abajo, un dock de iconos. El título de la pestaña cambia a "reproduciendo ahora".
Técnica: DOM + CSS. Idea: tratar cada bloque de contenido como una **ventana/monitor con su barra de título**.

**5. Mux** · https://www.mux.com
Fondo de **papel cuadriculado**, titular en mayúsculas, etiquetas en monoespaciada, botón píldora naranja. Lo notable: un **reproductor de video real, a ancho completo, con sus controles visibles** (línea de tiempo, tiempo restante, calidad) como pieza central, y un botón "probar otro video" encima.
Técnica: scroll nativo (10 600 px), 5 `<video>`, 75 elementos con `clip-path` (esquinas recortadas y marcos), 1 sticky. El reproductor con su cromo es el diseño.

### Live shopping

**6. Whatnot** · https://www.whatnot.com
Home de **diapositivas a pantalla completa**: la primera, amarillo plano con un teléfono que reproduce un live real; al avanzar, la pantalla pasa a negro y el teléfono queda **sobre un pedestal con reflejo**, como un producto en un set. Abajo, una píldora "cómo funciona" y flechas.
Técnica: la altura del documento es igual a la del viewport (el scroll está secuestrado y cambia de panel); 2 `<video>`, 2 `<canvas>`, 7 `clip-path`. Para Manglar sirve la **imagen** (teléfono como objeto de estudio, cambio brusco de fondo), no el secuestro del scroll.

**7. Bambuser** · https://bambuser.com
Hero con **video a sangre** de una presentadora y el titular centrado encima; después, un reproductor vertical con tarjetas de producto superpuestas y una cinta de logotipos.
Técnica: Webflow + GSAP, 11 `<video>`, 11 `mix-blend-mode`, 1 sticky. **Qué no copiar:** sus mosaicos de cifras ("3x…"), la cinta de logos de clientes y el tono de plataforma SaaS chocan de frente con las reglas de contenido de Manglar.

**8. TikTok Shop Seller Center México** · https://seller-mx.tiktok.com
Negro puro, titular en dos tonos (blanco + rosa-rojo de la plataforma). Sirve como **calibración**: el lenguaje visual nativo de la plataforma ya coincide con `#0e0e10` + `#e80048`. La página de Manglar puede parecer "del mismo mundo" sin imitar la marca ni sugerir afiliación.

### Productoras, cine y estudios creativos

**9. A24** · https://a24films.com
Blanco, navegación diminuta en mayúsculas, Neue Montreal + una monoespaciada para metadatos. Los títulos se repiten en **cintas de texto**; el sitio es una lista larguísima de carteles (8 200 px) con 2 cabeceras sticky. Lección: **metadatos pequeños y precisos** (fecha, formato, estado) dan aire de catálogo de cine con casi nada.

**10. BUCK** · https://buck.co
Una sola frase de posicionamiento y, enseguida, una retícula **asimétrica** de piezas (una grande, dos chicas, desfasadas) con etiqueta mínima encima del título. Sin canvas, sin video en la portada, 3 `clip-path`. La asimetría es lo que rompe la monotonía; justo lo que le falta a las rejillas de tres columnas de la página actual.

**11. Locomotive** · https://locomotive.ca
Pantalla de carga con **texto que se descifra** carácter a carácter, como una terminal. Luego: lista de **filas separadas por filetes de 1 px** (nombre + flecha) junto a una pieza vertical de video/3D, y titulares en serif gigante que asoman cortados por el borde inferior.
Técnica: Lenis para el scroll suave, 2 `<canvas>`, 1 `<video>`. Es el sitio que más se parece al sistema de diseño de Manglar (filetes, sin sombras, mucho aire).

**12. Frame.io** · https://frame.io
Fondo casi negro con tinte violeta; bajo el titular, la **interfaz del producto sube desde el borde inferior** y se vuelve nítida al hacer scroll. Lista de funciones en dos columnas con iconos de línea.
Técnica: 1 `<canvas>`, 1 `<video>`, scroll nativo (12 000 px). Idea: **la interfaz de trabajo como imagen del hero** (en nuestro caso, la consola del operador detrás de cámara).

**13. Igloo Inc** · https://www.igloo.inc (Site of the Year 2024 de Awwwards)
Una sola escena Three.js a pantalla completa: arranca como **nube de puntos y líneas** y al avanzar se materializa en un objeto sólido sobre un terreno. No hay DOM de contenido; el scroll es virtual (documento = alto del viewport).
Lección: la transición **alámbrico → sólido** es un recurso barato para el hero 3D que Manglar ya tiene (el set de estudio "se enciende"). No hace falta otra escena.

**14. Lusion** · https://lusion.co
Pantalla de carga con **contador numérico grande** en la esquina inferior y una barra mínima al centro. La portada abre con un **paralelogramo inclinado** (un recorte en diagonal) que deja ver el render 3D y se endereza hasta ocupar la pantalla.
Técnica: 3 `<canvas>`, scroll virtual. *No verificado en esta visita:* el resto de la portada. La idea útil es el **recorte en diagonal que se abre**; se hace con `clip-path: polygon()` animado, sin WebGL.

**15. Unseen Studio** · https://unseen.co
Puerta de entrada: un par de ojos de caricatura que siguen al cursor, botón "entrar" y la opción "entrar sin audio". 1 `<canvas>`, scroll virtual. *No verificado:* el interior. Lección aplicable: **ofrecer el sonido como elección explícita** (un interruptor "activar sonido" en el video del presentador en lugar de silencio forzado o autoplay con audio).

**16. Immersive Garden** · https://immersive-g.com (Studio of the Year 2024 de Awwwards)
Intro casi vacía: gris claro, logotipo pequeño, una línea en serif. 12 `<canvas>`. *No verificado:* el recorrido interior. Lección: **contención** — una sola línea de texto bien puesta antes del espectáculo.

**17. Active Theory** · https://activetheory.net
Solo vi la pantalla de carga: un bloque de **caracteres tipo ASCII** sobre negro. *No verificado:* la experiencia. La textura de caracteres sirve como motivo para estados de "conectando señal".

**18. Obys** · https://obys.agency
Solo vi el cargador: un círculo de línea fina sobre negro. El DOM tenía 40 elementos con `clip-path` y tipografía propia, lo que confirma que sus transiciones son **máscaras de recorte sobre DOM**, no WebGL. *No verificado:* el contenido.

### Lo que se repite en las mejores

1. **Video real con su cromo** (controles, estado, línea de tiempo) como protagonista: Mux, Twitch, Whatnot, Poolsuite.
2. **Tipografía enorme en DOM** que hace de imagen: Twitch, Boiler Room, NTS, A24.
3. **Un indicador de estado "al aire" persistente**: NTS, Poolsuite.
4. **Asimetría y filetes** en vez de tarjetas iguales: BUCK, Locomotive.
5. Las más premiadas (Igloo, Lusion, Unseen) secuestran el scroll con WebGL; **eso no conviene aquí**: el tráfico llega de correo, mucho en móvil, y la página tiene que cargar y convertir.

## 2. Conceptos de sección para `/tiktok-live/`

Convenciones para todos: Astro + CSS + JS vanilla; un `<script>` por componente; progreso de scroll expuesto como propiedad CSS `--p` (0→1) calculada en un `requestAnimationFrame` a partir de `getBoundingClientRect()`, activo solo mientras la sección es visible (`IntersectionObserver`). Donde se indique, se puede usar `animation-timeline: view()` dentro de `@supports` y dejar el JS como respaldo. Videos siempre `muted playsinline preload="none"`, con `src` asignado al entrar en pantalla (patrón actual de `Live.astro`). Anton solo en los heroes.

**Advertencia de contenido común:** el simulador actual muestra espectadores, "me gusta" y precios ficticios. En una página que no puede publicar métricas, conviene etiquetarlo siempre como **"Simulación"** y evitar que esos números crezcan en tamaño o protagonismo en cualquiera de las variantes.

---

### Concepto 1 — Hero A: «Al aire»

- **Contenido:** eyebrow, H1, lead, los tres highlights y el CTA de WhatsApp de `liveService`.
- **Cómo se ve:** pantalla completa oscura. Al centro-derecha, un marco 9:16 con el video del presentador, tratado como **monitor de programa**: luz roja "● EN VIVO" arriba a la izquierda, código de tiempo corriendo (`00:00:00`), marcas de encuadre en las cuatro esquinas (filetes de 1 px en L) y un tercio inferior con el eyebrow. El H1 en Anton ocupa la izquierda y se monta unos píxeles sobre el marco.
- **Cómo se mueve:** el titular entra palabra por palabra (cada palabra es un `<span>` con retraso escalonado). El código de tiempo avanza de verdad desde que carga la página. Los tres highlights aparecen como **mensajes fijados** del chat, uno tras otro. Al hacer scroll, el marco se desplaza ligeramente más lento que el texto.
- **Inspiración:** Twitch (palabra por palabra, video que pisa el borde), Boiler Room (tipografía sobre video), NTS (estado al aire).
- **Implementación:** `LiveHeroOnAir.astro`. Titular dividido en el servidor (`title.split(' ')`) con `aria-label` en el `<h1>` y los `<span>` con `aria-hidden`. Animación con `@keyframes` + `animation-delay: calc(var(--i) * 70ms)`. Código de tiempo con `setInterval` de 1 s sobre un `<span>` con `font-variant-numeric: tabular-nums`. Marcas de encuadre con cuatro pseudo-elementos. Sin Three.js.
- **Móvil:** el marco pasa arriba a ancho completo (alto máx. 62 svh), titular debajo, CTA pegado al borde inferior. El video usa `manglar-live-mobile.mp4`.
- **Reduced motion:** póster fijo en vez de video, titular completo sin animación, código de tiempo detenido en `00:00:00`, highlights visibles desde el inicio.

### Concepto 2 — Hero B: «Entra al LIVE»

- **Contenido:** el mismo del hero + **qué incluye cada sesión** (set, equipo de producción, presentador y back-office, guion, reporte).
- **Cómo se ve:** arranca como el hero actual (texto + teléfono), pero el teléfono está sobre fondo negro con una línea de horizonte, como objeto en un set.
- **Cómo se mueve:** la sección mide ~260 vh con un contenedor `position: sticky`. Con el scroll, el teléfono **crece hasta llenar la pantalla** (el marco desaparece y queda el video a sangre) y los elementos de la interfaz se despegan hacia los lados convertidos en **etiquetas con filete** que nombran lo que incluye la sesión: la tarjeta de producto → "Productos anclados y guion", el chat → "Operación detrás de cámara", el presentador → "Presentador de nuestro equipo", etc. Al final, el video se oscurece y queda la lista completa.
- **Inspiración:** Whatnot (teléfono como objeto, corte a negro), Lusion (recorte que se abre), Frame.io (interfaz que emerge), y el `GalleryExpand` del propio home.
- **Implementación:** `LiveHeroExpand.astro`. `clip-path: inset(calc((1 - var(--p)) * 18%) calc((1 - var(--p)) * 34%) round 28px)` sobre el contenedor del video; etiquetas con `opacity`/`translate` en función de tramos de `--p` (`clamp()`). Reutiliza el script del simulador tal cual.
- **Móvil:** el teléfono ya casi llena la pantalla, así que el recorrido se acorta a ~160 vh y las etiquetas aparecen apiladas debajo, sin despegarse.
- **Reduced motion:** sin sticky; teléfono estático y la lista "Cada sesión incluye" debajo como lista normal.

### Concepto 3 — Hero C: «Letras ventana»

- **Contenido:** H1, lead y CTA; la palabra "EN VIVO" como imagen.
- **Cómo se ve:** "EN VIVO" en Anton a todo el ancho de la pantalla, y **el video del presentador se ve solo a través de las letras**. Debajo, en una sola línea con filete, el H1 real a tamaño medio, el lead y el botón. Una cinta horizontal lenta repite las categorías que la página ya menciona (moda, calzado, accesorios, belleza, hogar).
- **Cómo se mueve:** al hacer scroll, las letras escalan hasta que una de ellas "se traga" la pantalla y el video queda a sangre, dando paso a la siguiente sección.
- **Inspiración:** Boiler Room (marca sobre video), Twitch (lista tipográfica gigante), Igloo (una sola imagen que se transforma).
- **Implementación:** `LiveHeroType.astro`. Video detrás y, encima, una capa negra con el texto en blanco y `mix-blend-mode: multiply` (el blanco deja pasar el video, el negro lo tapa); alternativa más robusta: `<svg>` con `<mask>` de texto. Escala con `transform: scale(calc(1 + var(--p) * 14))` y `transform-origin` en el hueco de una letra. El H1 semántico es el texto de abajo; "EN VIVO" va con `aria-hidden`.
- **Móvil:** "EN / VIVO" en dos renglones; se elimina el zoom final (queda un fundido).
- **Reduced motion:** letras rellenas con el póster fijo (`background-clip: text`), sin escala ni cinta.

### Concepto 4 — Hero D: «Sala de control»

- **Contenido:** hero + un adelanto de **antes / durante / después** (`liveService.phases`) y de la **operación detrás de cámara**.
- **Cómo se ve:** un muro de **monitores** separados por filetes de 1 px, cada uno con su barra de título en mayúsculas pequeñas: *PROGRAMA* (video del presentador, el más grande), *PRODUCTO* (uno de los `manglar-galeria-demo-*.mp4`), *CHAT* (el feed del simulador), *GUION* (lista de productos en orden, el actual resaltado), *OFERTA* (tarjeta del producto anclado con temporizador). El H1 va en un "monitor" de texto a la izquierda.
- **Cómo se mueve:** los monitores se encienden en secuencia al cargar (barrido vertical con `clip-path`). El guion avanza cada pocos segundos y, al cambiar de producto, cambian en cadena el monitor de producto y la tarjeta de oferta: se entiende que hay un equipo operando.
- **Inspiración:** Poolsuite (ventanas con barra de título), NTS (canales al aire), Mux (reproductor con cromo), Frame.io (interfaz de trabajo como imagen).
- **Implementación:** `LiveHeroControl.astro`. `display: grid` con `grid-template-areas`; estado compartido en un solo script que emite un `CustomEvent('live:scene')` al que reaccionan los monitores (reutiliza `liveDemos` de `Live.astro`). Solo se reproducen dos videos a la vez.
- **Móvil:** se queda en *PROGRAMA* a ancho completo y debajo un carrusel con `scroll-snap` de los otros monitores.
- **Reduced motion:** todo estático en el primer producto; sin rotación automática.

### Concepto 5 — «La escaleta»: estructura del live con cabezal de reproducción

- **Contenido:** `liveStructure` (gancho → demostración → oferta → cierre), que hoy no aparece en la página, y las fases antes / durante / después.
- **Cómo se ve:** sección sticky. A la izquierda, el teléfono con el video; a la derecha, el bloque activo en grande (número, título, descripción). Abajo, a todo el ancho, una **línea de tiempo** de 1 px con cuatro tramos rotulados y un cabezal rojo.
- **Cómo se mueve:** el scroll mueve el cabezal. Al entrar en cada tramo cambia la superposición sobre el video: en *Gancho*, un tercio inferior con el nombre de la sesión; en *Demostración*, etiquetas de talla/color/tela; en *Oferta*, salta la tarjeta de producto anclado y arranca el temporizador; en *Cierre*, repaso de productos en fila. Antes y después de la línea, dos tramos atenuados rotulados "Antes" y "Después" con sus puntos.
- **Inspiración:** Mux (línea de tiempo del reproductor como elemento gráfico), Frame.io, la narrativa de un solo plano de Igloo.
- **Implementación:** `LiveRundown.astro`, contenedor de ~400 vh. `--p` decide el tramo activo (`data-step` en la raíz; el CSS hace el resto con selectores de atributo). Los tramos son botones: clic lleva al punto de scroll correspondiente.
- **Móvil:** video sticky arriba (40 svh), los bloques pasan debajo como tarjetas a pantalla completa; la línea de tiempo queda como barra de progreso fina bajo el video.
- **Reduced motion:** cuatro bloques apilados con una imagen fija cada uno; sin sticky.

### Concepto 6 — «Parrilla»: horarios y formatos como guía de programación

- **Contenido:** estrategia de horarios (según categoría, tiempo al aire, uno o varios turnos) y los tres formatos (sesión de 4 horas, personalizable, maratón).
- **Cómo se ve:** una **guía de programación** dibujada con filetes: tres columnas (mañana, tarde, noche) y tres filas, una por formato. Cada formato es una **barra** cuya longitud cuenta la historia: la de 4 horas es un bloque continuo; la personalizable, varios bloques de tamaños distintos; la maratón se sale por el borde derecho de la pantalla.
- **Cómo se mueve:** las barras se dibujan de izquierda a derecha al entrar. Al pasar el cursor (o tocar) sobre una, se expande la fila y muestra su descripción. Un selector de categoría (hogar, moda, belleza, fitness) **recoloca los bloques** con una transición.
- **Cuidado de contenido:** la recolocación es ilustrativa. No se deben mostrar horas concretas ni insinuar datos ("a las 8 pm se vende más"); la parrilla lleva la nota "Ejemplo ilustrativo; el calendario se define en el diagnóstico".
- **Inspiración:** NTS (programación de dos canales), Boiler Room (próximas sesiones), A24 (metadatos pequeños y precisos).
- **Implementación:** `LiveSchedule.astro`. CSS grid; barras con `scaleX` desde `transform-origin: left`; selector con `<input type="radio">` y `:has()` para mover bloques sin JS (JS solo para analítica).
- **Móvil:** la parrilla gira: formatos en vertical como tres filas altas, con la barra arriba y el texto siempre visible.
- **Reduced motion:** barras ya dibujadas; el selector cambia sin transición.

### Concepto 7 — «Créditos»: tú pones dos cosas, nosotros todo lo demás

- **Contenido:** qué necesitamos de ti (tu producto, tu mínimo por prenda), qué incluye cada sesión y qué ganas.
- **Cómo se ve:** pantalla partida por un filete vertical. A la izquierda, fija, una columna corta con solo **dos renglones** en tipografía grande: "Tu producto" y "Tu mínimo por prenda". A la derecha, una columna larga que corre como **créditos de cine**: cargo a la izquierda en gris, responsable a la derecha ("Set — Manglar", "Presentador — Manglar", "Guion — Manglar", "Operación detrás de cámara — Manglar", "Reporte — Manglar"…). El contraste de longitudes es el argumento.
- **Cómo se mueve:** la izquierda queda sticky mientras la derecha pasa. Cada renglón se ilumina al cruzar el centro de la pantalla.
- **Inspiración:** A24 (lenguaje de cine), Locomotive (filas con filete), BUCK (asimetría).
- **Implementación:** `LiveCredits.astro`. Dos columnas, `position: sticky` en la izquierda; resaltado con `animation-timeline: view()` (`opacity` de 0.35 a 1 en el tramo central) y respaldo con `IntersectionObserver` y `rootMargin: '-45% 0px'`. Es una `<dl>` semántica.
- **Móvil:** los dos renglones del cliente quedan sticky arriba en una franja compacta; los créditos pasan debajo.
- **Reduced motion:** todo a opacidad completa, sin resaltado progresivo.

### Concepto 8 — «Cuatro tomas»: el proceso como claqueta

- **Contenido:** `liveProcess` (diagnóstico, preparación, primer LIVE, ajuste continuo).
- **Cómo se ve:** cuatro paneles a pantalla casi completa con un número enorme (01–04) en trazo fino, el título, la descripción y una franja de claqueta arriba: "TOMA 03 · PRIMER LIVE". El panel 1 destaca el dato "menos de 48 horas" (es una promesa del servicio, no una métrica de resultados); el 3 es el único con video: el presentador al aire.
- **Cómo se mueve:** pista horizontal movida por el scroll vertical; los números se desplazan más lento que el texto. Al llegar a la toma 3, la luz "EN VIVO" se enciende y el fondo pasa de `#0e0e10` al vino del hero del home.
- **Inspiración:** Locomotive, Lusion (contador numérico grande), y el `GalleryTrack` del home.
- **Implementación:** `LiveTakes.astro`. Contenedor de 400 vh, pista con `transform: translateX(calc(var(--p) * -75%))`. El `<ol>` semántico se conserva.
- **Móvil:** sin pista horizontal secuestrada: carrusel nativo con `scroll-snap-type: x mandatory` e indicador 1/4, o lista vertical con los números pegados a la izquierda.
- **Reduced motion:** lista vertical de cuatro pasos (el diseño actual, con los números grandes).

### Concepto 9 — «Además del LIVE»: índice de servicios de TikTok Shop

- **Contenido:** los cuatro servicios de TikTok Shop (catálogo listo para vender, campañas y promociones, fotos lifestyle, publicación diaria) y el argumento "el mismo equipo que prepara tu catálogo lo presenta en vivo".
- **Cómo se ve:** cuatro **filas tipográficas grandes** separadas por filetes, con número, título y flecha. A un lado, una única ventana 3:4 que muestra la imagen del servicio activo.
- **Cómo se mueve:** al pasar por una fila, las demás se atenúan y la imagen cambia con un **barrido de recorte** vertical; la descripción se despliega dentro de la fila. La última línea enlaza a las páginas de SHEIN y Mercado Libre.
- **Inspiración:** Locomotive (filas + pieza vertical), Twitch (lista con un elemento activo y medio flotante), Obys (máscaras de recorte), y el `GalleryIndex` del home.
- **Implementación:** `LiveShopIndex.astro`. Imágenes: `manglar-roles-fichas`, `-campanas`, `-fotografia-ia`, `-publicacion` (la de fotografía obliga a mantener el aviso de apoyo con IA y revisión que pide `CLAUDE.md`). Cambio con `clip-path: inset()` y clases; filas como `<button aria-expanded>`.
- **Móvil:** acordeón: al tocar una fila se abre con su imagen dentro.
- **Reduced motion:** cambio de imagen instantáneo.

### Concepto 10 — «Preguntas del chat» y cierre

- **Contenido:** FAQ (`pageFaqs`), contacto y convocatoria de presentadores.
- **Cómo se ve:** las preguntas aparecen como **mensajes de chat** (inicial en un círculo de color + pregunta); al abrir una, la respuesta sale como **mensaje fijado del anfitrión**, con la "M" de Manglar. La caja inferior del chat ("Escribe algo…") es el campo real que abre WhatsApp con el texto escrito. El contacto cierra con un marco 9:16 vacío rotulado "Tu marca, al aire" y el dato del diagnóstico en menos de 48 horas. La convocatoria de presentadores se presenta como **llamado a casting**: misma banda, con un recuadro de encuadre y "Envíanos un video de un minuto".
- **Cómo se mueve:** los mensajes entran escalonados desde abajo, como en el simulador; la respuesta se despliega con `grid-template-rows: 0fr → 1fr`.
- **Inspiración:** Twitch (el chat como promesa de la marca), TikTok Shop (lenguaje nativo), Unseen (elección explícita del usuario).
- **Implementación:** `LiveFaqChat.astro` sobre `<details>/<summary>` para que funcione sin JS y siga alimentando el `FAQPage` de `Layout.astro`. El campo usa `whatsappLink()` con el texto codificado; sin envío de formulario.
- **Móvil:** es su formato natural; ocupa todo el ancho.
- **Reduced motion:** sin entrada escalonada; `<details>` abre sin transición.

### Combinaciones sugeridas para la fase 2

- **Página "broadcast":** Hero A → 7 Créditos → 5 Escaleta → 6 Parrilla → 9 Índice → 8 Tomas → 10 Chat.
- **Página "inmersiva":** Hero B (ya cubre "qué incluye") → 5 Escaleta → 6 Parrilla → 9 Índice → 8 Tomas → 10 Chat.
- Los conceptos 2, 5 y 8 son los tres con scroll fijado; **no más de dos por página**, y nunca seguidos.

## 3. Dos direcciones de estilo para unificar las cuatro páginas interiores

Ambas respetan el sistema actual: `#0e0e10`, paneles `#151518`/`#1c1c21`, acento `#e80048` con tinte `#ff8c95` para texto, Plus Jakarta Sans 500 en titulares, Manrope en texto, Anton solo en el hero, filetes de 1 px, sin sombras, radios de 2–6 px, botones píldora.

### Dirección 1 — «Señal»

Cada página interior es un **canal**, y la interfaz de transmisión es el lenguaje común.

- **Marco:** todo bloque importante es un "monitor" con filete de 1 px y barra de título en mayúsculas con tracking amplio (Manrope, `tabular-nums`). Marcas de encuadre en L en las esquinas de fotos y videos.
- **Estado:** una barra fina persistente bajo el header con el nombre del canal y un punto rojo (`CANAL 01 · TIKTOK LIVE`, `CANAL 02 · SHEIN`, `CANAL 03 · MERCADO LIBRE`, `CANAL 04 · TIKTOK SHOP`). Es el único lugar, junto con los CTA, donde aparece `#e80048`.
- **Números:** contadores de sección tipo código de tiempo (`01/07`) en vez de iconos; desaparecen los `icon-badge` repetidos.
- **Movimiento:** barridos de recorte al encender un monitor, texto palabra por palabra en los titulares, cabezales de reproducción como indicador de progreso.
- **Cómo se adapta:** en LIVE los monitores muestran video; en SHEIN y Mercado Libre, fichas y fotos de catálogo; en TikTok Shop, la tienda. El hero 3D del home es "el estudio" del que salen las cuatro señales.
- **Riesgo:** puede sentirse técnico o parecer software. Se controla con fotos y video reales dentro de los monitores y manteniendo el texto en lenguaje de servicio.
- **Referencias:** NTS, Mux, Poolsuite, Twitch, A24.

### Dirección 2 — «Set»

Cada página interior es **un rincón del estudio del home**, iluminado por una sola luz.

- **Marco:** casi sin cajas. Fotografía y video a sangre o en ventanas 3:4 / 9:16, que se abren con recortes (`clip-path`) al entrar. La estructura la dan filas tipográficas grandes con filete, al estilo de un índice.
- **Luz:** cada página hereda un objeto y un tono del hero 3D: LIVE = el aro de luz (carmesí); SHEIN = el teléfono con ficha; Mercado Libre y TikTok Shop = la pantalla y el portal. Un solo degradado radial muy tenue en vino detrás del hero y otro en el cierre; el resto, `#0e0e10` plano. No son sombras: es luz de fondo, como el `live__glow` actual.
- **Tipografía:** Anton en el hero de cada página a gran tamaño, pisando la imagen; el resto en Plus Jakarta Sans con mucho aire. Composición asimétrica (una pieza grande, dos chicas) en lugar de rejillas de tres columnas iguales.
- **Movimiento:** lento y físico: ventanas que crecen con el scroll, parallax leve, imagen que cambia al recorrer un índice.
- **Cómo se adapta:** es la continuación natural del home (cruzar el portal y ver el muro de fotos); las páginas de catálogo lucen sus fotos reales, que es su mejor argumento.
- **Riesgo:** depende de tener buen material propio por página. Hoy LIVE tiene un solo video de presentadora repetido en las tres escenas del simulador; con esta dirección esa escasez se nota más.
- **Referencias:** Locomotive, BUCK, Whatnot, Lusion, Boiler Room, Igloo.

**Recomendación:** «Señal» para la página de TikTok LIVE (es su lenguaje natural y disimula mejor la escasez de video) con la disciplina tipográfica y la asimetría de «Set». Si hay que elegir una sola para las cuatro, **«Set»** unifica mejor con el home y favorece a las tres páginas de catálogo.

## 4. Pendientes y riesgos para la fase 2

- **Material de video:** hay un solo clip de presentadora. Los conceptos 1, 4 y 5 mejoran mucho con dos o tres clips distintos (plano del producto, plano abierto del set, detrás de cámara).
- **Números del simulador:** decidir si se mantienen espectadores y "me gusta" ficticios o se sustituyen por elementos sin cifras (chat, producto anclado, temporizador).
- **`liveStructure`** está definido en `site.ts` pero la página no lo usa; el concepto 5 lo recupera.
- **Rendimiento:** cada sección con scroll fijado añade altura y trabajo de pintura; medir en un Android de gama media antes de aprobar una combinación.
- **Verificación pendiente:** Active Theory, Obys y los interiores de Lusion, Unseen e Immersive Garden no se pudieron recorrer en esta sesión.
