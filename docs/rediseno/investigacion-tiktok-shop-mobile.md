# Investigación mobile first — rediseño de `/tiktok-shop/`

Segunda ronda. La primera (`investigacion-tiktok-shop.md`) se hizo en un visor de escritorio y sus variantes se rechazaron por estar pensadas para escritorio y luego adaptadas. Esta parte de 375 px.

Fecha: 10 de diciembre de 2026. Todo se revisó en el navegador con el viewport emulado a **375×812**, agente de usuario de Android, puntos táctiles activos y `hover: none`, recargando cada sitio después de cambiar el tamaño.

**Límites de lo verificado**

- Es emulación en un navegador de escritorio, no un teléfono real. No se probó con el dedo: el recorrido se hizo con la rueda y con scripts. Inercia, rebote, barra del navegador que se esconde y teclado en pantalla quedan sin verificar.
- No se probó dentro de los navegadores internos de las apps de correo (Gmail, Outlook), que es por donde llega el tráfico. Las recomendaciones sobre `svh` y barras fijas son para ese caso, pero hay que comprobarlas ahí.
- El peso de cada sitio es parcial: el navegador no reporta el tamaño de los recursos de otros dominios sin permiso. Solo se citan cifras donde la medición fue utilizable.
- No se pudo obtener la lista de ganadores de «Mobile Excellence» de Awwwards (la página no cargó el listado y la búsqueda no devolvió ninguno). FWA, Godly y Mobbin no se consultaron. Ningún sitio de abajo se presenta como premiado por su versión móvil.
- En varios sitios el aviso de cookies quedó abierto durante la revisión; no se aceptó ni rechazó nada.

---

## 1. Diagnóstico de las variantes actuales en 375 px

Página revisada: `http://localhost:4322/tiktok-shop/` (variantes A–J de `lab-tiktok-shop/`).

Un dato previo: el CSS de las variantes ya está escrito con `min-width`. El problema no es de sintaxis, es de concepto: varias ideas necesitan dos columnas o un teléfono dibujado para funcionar, y en 375 px quedan como una miniatura de sí mismas.

| Variante | Alto en 375 px | Veredicto | Por qué |
| --- | --- | --- | --- |
| **A** Hero «El feed» | 1.3 pantallas | Idea de escritorio reducida | Es un teléfono dibujado dentro del teléfono: el feed mide 202 px de ancho. El titular empieza a 539 px y el botón a 802 px del inicio de la sección, es decir, fuera de la primera pantalla. Los textos de la maqueta bajan hasta 6.6 px y las rayitas de navegación miden 22×18 px. |
| **B** Hero «Tres pantallas» | 1.2 | Idea de escritorio reducida | Los teléfonos laterales quedan cortados y ninguno se lee; son decoración. El titular en Anton a 49 px sí funciona. El botón queda a 714 px, en el borde de la primera pantalla. |
| **C** Hero «La portada se encoge» | 1.8 | **Funciona**, con ajustes | Es el único hero con titular (a 165 px) y botón (a 325 px) en la primera pantalla. La escena fija añade casi una pantalla de recorrido, y la ficha final lleva texto de 6.5 px. |
| **D** Beneficios «La baraja» | 2.8 | **Funciona de verdad** | Apilar cartas con `sticky` es un patrón vertical; nace bien en el teléfono. Solo falla el enlace a LIVE, de 26 px de alto. |
| **E** Guía «El teléfono explica» | 2.2 | A medias | Otra vez teléfono dentro del teléfono (texto de 6.4 px, 13 textos por debajo de 12 px). En móvil el teléfono no queda fijo, así que al deslizar las tarjetas de reglas (208 px de alto) deja de verse. La píldora fija tapa parte de las tarjetas. |
| **F** Guía «Mosaico de reglas» | 3.3 | Funciona, pero es larga | Es la sección más larga de la página. Lo mejor que tiene es la baldosa que muestra la misma foto en 1:1 y en 9:16; esa sí es una idea móvil. |
| **G** Puente a LIVE | 1.5 | Idea de escritorio reducida | El video, que es el argumento, queda debajo del texto y del botón. El viaje de la ficha hacia el teléfono, que era la gracia en escritorio, no existe al apilar. |
| **H** Proceso «Historias» | 1.5 | **Funciona de verdad** | Pista horizontal nativa, sin atrapar el scroll. El calendario en dos carriles se lee bien. |
| **I** Planes «Arma tu combinación» | 2.2 | Funciona, con ajustes | Las fichas de canal miden más de 44 px y responden al toque. Pero debajo se listan los tres planes completos y el botón queda a 1,706 px del inicio: dos pantallas después de elegir. |
| **J** Preguntas «El hilo» | 1.7 | **Funciona** | `<details>` nativo, objetivos táctiles grandes, texto de 16 px. |

**Problemas de toda la página**

- **Dos elementos flotantes a la vez.** La píldora «Solicitar diagnóstico» (203×49, abajo a la izquierda) y el botón de WhatsApp (54×54, abajo a la derecha) ocupan los últimos 70 px de la pantalla, que es la zona del pulgar, y tapan contenido. En la sección de planes hay además un tercer «Solicitar diagnóstico» dentro del contenido.
- **Maquetas ilegibles.** Las secciones A, C, E y G llevan textos de entre 6 y 8 px dentro de los teléfonos dibujados.
- **Peso.** La página de laboratorio completa transfirió unos 2.2 MB (0.8 MB de imágenes, 0.65 MB de video). Con todas las variantes apiladas no es representativa, pero marca el orden de magnitud a vigilar.

**Qué se salva:** D, H y J tal cual (con retoques). C e I con ajustes. De A, E, F y G se rescata la idea, rediseñada desde 375 px (sección 3). B no se rescata en móvil; puede ser la forma en que un hero móvil escale a escritorio.

---

## 2. Referencias revisadas en 375×812

### Las que mejor resuelven el teléfono

**1. BeReal** · https://bereal.com/
La primera pantalla es un video a pantalla completa (el elemento mide 375×812), con el logotipo, una frase y un enlace. Nada más. Toda la página son 4.8 pantallas.
*Técnica:* video como fondo con `object-fit: cover`; más abajo, videos de 262×349 (proporción 3:4 al 70 % del ancho). Unos 340 KB medidos en la carga inicial.
*Qué quita respecto a escritorio:* todo lo que no sea una idea por pantalla.

**2. Poppi** · https://www.drinkpoppi.com/
En móvil sirve **otro video**: uno vertical de 1080×1920 que ocupa 365×649, en lugar del horizontal de escritorio. Después, una baldosa por pantalla a todo el ancho, cada una con su botón de 52 px de alto pegado al borde inferior de la baldosa.
*Técnica:* dirección de arte por tamaño (fuente distinta para móvil), baldosas de ancho completo con radio grande, una pegatina flotante abajo a la derecha.
*Lección:* el mosaico de escritorio no se encoge; se convierte en una fila de pantallas.

**3. Cash App** · https://cash.app/
Titular de 40 px arriba, y el teléfono ocupa 284 px de los 375 (76 % del ancho) con video a resolución de dispositivo. Al pasar el hero entra una **barra de acción fija abajo**, de 360×45, que invierte su color según la sección (negra sobre blanco, blanca sobre negro).
*Técnica:* `position: fixed` con margen lateral; dos `sticky`; ocho videos que solo cargan al acercarse.
*Lección:* una sola acción fija, de ancho completo, que no compite con nada.

**4. Partiful** · https://partiful.com/
Titular, subtítulo y dos botones caben en los primeros 190 px; la foto llena el resto de la pantalla. El botón principal vive en la cabecera flotante («Create an invite»), así que siempre está a la vista sin barra inferior. Los pasos van uno por pantalla: un teléfono **recortado** (solo se ve la parte de arriba, casi a todo el ancho) y dos líneas de texto debajo.
*Técnica:* Framer; cabecera fija de 88 px con el botón dentro; teléfonos recortados con `overflow: hidden` en un contenedor más bajo que el teléfono.
*Lección:* si hay que mostrar una interfaz, se recorta y se agranda; no se muestra el teléfono entero en pequeño.

**5. Duolingo** · https://www.duolingo.com/
La primera pantalla está completa: ilustración arriba, titular de 32 px en el centro y dos botones de ancho completo apilados en el tercio inferior, donde cae el pulgar. Al hacer scroll, la cabecera se encoge y gana un botón «Get started».
*Técnica:* sin librerías de animación; cabecera que cambia de estado al pasar el hero.

**6. Depop** · https://www.depop.com/
Hero completo en unos 250 px: conmutador «Buy / Sell» de dos segmentos, titular de 32 px, un botón y tres fichas de datos. Debajo, categorías en retícula de dos columnas con toda la baldosa como zona de toque. La página entera mide 4.8 pantallas.
*Técnica:* control segmentado con dos botones; retícula de dos columnas; un botón flotante de 56×56.

**7. Starface** · https://starface.world/
Arriba, una fila de fichas de categoría deslizable. El hero es un mazo de tarjetas que se desliza en horizontal, cada una de 714 px de alto, con la siguiente asomando por la derecha. Después, una baldosa por pantalla. Cuerpo de texto de 17 px en monoespaciada.
*Técnica:* cuatro pistas con `scroll-snap-type: x mandatory` (la del hero mide 1767 px de contenido en 369 de visor). Todo el movimiento es scroll nativo.
*Lección:* el gesto horizontal funciona cuando la tarjeta siguiente asoma y la pista ocupa todo el ancho.

**8. Opal** · https://opalapp.com/
Titular centrado de 57 px en tres líneas, un solo botón (detecta la plataforma y muestra una sola tienda) y, en móvil, un video vertical propio de 680×1080 a todo el ancho. El párrafo que se enciende palabra por palabra con el scroll funciona incluso mejor que en escritorio, porque el texto llena la pantalla.
*Técnica:* GSAP y Swiper; video del teléfono a 224×486 (60 % del ancho); píldoras fijas abajo.
*Advertencia:* 17 pantallas de largo y una píldora de descuento fija. Demasiado.

**9. SPOT** · https://getspot.live/
El botón principal mide 343×60 y cae en la primera pantalla; al pasar el hero aparece otro fijo abajo, de ancho completo (375×76). Los pasos van uno por pantalla, cada uno en una tarjeta con borde y radio grande. El aviso de cookies es una tarjeta inferior con dos botones.
*Técnica:* una pista `scroll-snap-type: x mandatory`; Lenis. Las anotaciones a mano de escritorio casi desaparecen en móvil.
*Lección:* lo decorativo (cursores, flechas) se quita; queda el botón grande.

**10. Linktree** · https://linktr.ee/
Titular de 36 px, botón de 300×48 a 519 px del inicio. Cada bloque de color termina con su propio botón de 48 px, de modo que siempre hay uno cerca sin barra fija.
*Técnica:* Next.js sin librerías de animación; bloques a sangre.
*Advertencia:* el aviso de privacidad es una hoja inferior que tapa más de media pantalla.

### Las que sirven de contexto o de advertencia

**11. TikTok Shop Seller Center México** · https://seller-mx.tiktok.com/
En móvil el campo de registro y el botón «Continuar» entran en la primera pantalla, abajo. Después del hero aparece una píldora flotante centrada, «Registrarse ahora». Los videos verticales (750×1336) se muestran a 260×463, el 69 % del ancho, no a pantalla completa.
*Lección:* el formulario empieza en la primera pantalla. Para Manglar, el equivalente es que el primer campo o el botón de WhatsApp esté ahí.

**12. Gymshark** · https://www.gymshark.com/
Fotos a sangre en 3:4 con el titular encima, abajo, y dos botones lado a lado sobre la imagen. Las elecciones (región) salen como **hoja inferior** con filas grandes. Pistas de producto con `scroll-snap`.
*Advertencia:* al entrar se apilan un aviso de app, uno de cookies y la hoja de región. Tres capas antes de ver nada.

**13. Glossier** · https://www.glossier.com/
Un bloque de color a pantalla completa con dibujos a mano en línea blanca, tipografía monoespaciada y el logotipo cortado por el borde inferior. Demuestra que la dirección de «anotaciones a mano» aguanta bien en 375 px si los trazos son grandes.
*Advertencia:* ventana emergente de correo al primer scroll.

**14. First Chair** · https://www.firstchair.app/
El hero es el video a pantalla completa, recortado al centro con `object-fit: cover` (el video horizontal de 1500×712 se muestra a 952×452 y se corta por los lados). El único botón está en la cabecera fija. El titular queda a 515 px, bajo el video.
*Advertencia:* de nuevo la ventana emergente a los dos scrolls.

**15. Fourthwall** · https://fourthwall.com/
Retícula de productos en dos columnas, y la cabecera gana un botón «Start now» al pasar el hero.
*Advertencia:* al cargar, el titular y el botón tardan en aparecer por la animación de entrada: durante los primeros segundos la primera pantalla está casi vacía. En una página que se abre desde un correo eso es perder al visitante.

**16. Whatnot — vender** · https://www.whatnot.com/es-US/seller
El contraejemplo. En móvil pierde la tira de videos verticales de escritorio y deja un solo video horizontal de 295×166; el resto son muros de texto. Mide 9.9 pantallas y la medición dio unos 9.6 MB transferidos (5.8 MB de imágenes y 3.6 MB de video).
*Lección:* es lo que pasa cuando la versión de escritorio se apila sin rediseñar. Es el mismo defecto que se le señaló a nuestras variantes.

### Patrones que se repiten

1. **El teléfono es el marco.** Ningún sitio bueno dibuja un teléfono completo en pequeño. El medio va a pantalla completa (BeReal, Poppi, First Chair), al 70–76 % del ancho (Cash App, Opal) o recortado y agrandado (Partiful).
2. **Video vertical propio para móvil.** Poppi y Opal sirven un archivo distinto en vertical.
3. **La primera pantalla está completa:** titular de 32–40 px, una frase, un botón. Duolingo, Depop y Partiful lo resuelven en menos de 400 px.
4. **Una sola acción fija.** O barra inferior de ancho completo (Cash App, SPOT) o botón en la cabecera (Partiful, Duolingo, Fourthwall). Nunca dos flotantes.
5. **Una idea por pantalla.** Los mosaicos y las columnas se vuelven una fila vertical de baldosas de ancho completo.
6. **Lo horizontal siempre con asomo.** Pistas con `scroll-snap-type: x`, de borde a borde, con la tarjeta siguiente visible. No se vio ningún `scroll-snap` vertical dentro de una página.
7. **En vez de hover:** tocar un control segmentado (Depop), deslizar (Starface) o abrir una hoja inferior (Gymshark).
8. **Tipografía:** titulares de 32 a 40 px (57 px si es la pieza gráfica), cuerpo de 16–17 px.
9. **Lo que se quita:** paralaje, anotaciones decorativas, columnas laterales, videos simultáneos.
10. **Lo que estorba:** ventanas emergentes y hojas de cookies que tapan media pantalla.

---

## 3. Conceptos diseñados primero para 375 px

### Reglas comunes

- **Lienzo:** 375 px de ancho, márgenes de 20 px (`--gutter` actual). La primera pantalla útil se calcula en **unos 600 px de alto**: 812 menos la cabecera de 64 y menos las barras del navegador o de la app de correo. Lo que deba verse sin scroll cabe ahí.
- **Alturas con `svh`,** no `vh`, para que las barras del navegador no provoquen saltos.
- **CSS mobile first:** los estilos base son los de 375 px; las mejoras entran con `@media (min-width: 768px)` y `(min-width: 1024px)`. Nada de `max-width` para «arreglar» el móvil.
- **Objetivos táctiles:** mínimo 44×44 px, con 8 px de separación. Botones principales de 52 px de alto y ancho completo.
- **Texto:** titular de hero `clamp(2rem, 9vw, 2.5rem)`; títulos de sección 1.75 rem; cuerpo 1 rem; nada por debajo de 12 px, tampoco dentro de las maquetas. Campos de formulario a 16 px para que iOS no haga zoom.
- **Sin teléfono dibujado por debajo de 768 px.** La pantalla del visitante es el teléfono. El componente `Phone.astro` solo se muestra desde tablet.
- **Gestos:** lo horizontal usa `scroll-snap-type: x mandatory` con asomo; lo vertical es siempre el scroll de la página. Todo lo que se pueda deslizar también se puede tocar (flechas, puntos o fichas de 44 px).
- **Video:** un solo video activo a la vez (ya lo hace `lab.ts`), `muted`, `playsinline`, `preload="none"` y póster WebP. `manglar-live-mobile.mp4` pesa 121 KB y es vertical: es el archivo correcto para móvil.
- **Movimiento reducido:** ningún video arranca solo, ninguna pista avanza sola y ningún contenido depende del scroll para ser visible.
- **Presupuesto de peso por página:** menos de 250 KB antes de la primera interacción (HTML, CSS, fuente e imagen principal), y menos de 1 MB en total al terminar el recorrido. Imagen principal con `fetchpriority="high"` y `sizes="100vw"`.

### Pieza transversal — La barra de acción

Sustituye a la píldora y al botón de WhatsApp flotantes, que hoy compiten.

- **Composición en 375 px:** barra fija abajo, de borde a borde con 12 px de margen, 56 px de alto. A la izquierda, el botón principal «Solicitar diagnóstico» ocupando el espacio libre; a la derecha, un botón cuadrado de 56 px con el icono de WhatsApp. Fondo `--bg-soft`, filete superior de 1 px.
- **Comportamiento:** aparece cuando el botón del hero sale de la pantalla y se esconde al llegar al formulario de contacto, igual que hace hoy `StickyCta`. En la banda de LIVE, el botón principal cambia a «Conoce TikTok LIVE».
- **Inspiración:** Cash App y SPOT (barra única de ancho completo).
- **Escala:** desde 768 px desaparece; el botón vive en la cabecera, y el botón de WhatsApp vuelve a su esquina.
- **Implementación:** `position: fixed; inset: auto 12px calc(12px + env(safe-area-inset-bottom)) 12px`. Un `IntersectionObserver` sobre el botón del hero y otro sobre `#contacto` alternan una clase. Todas las secciones reservan `padding-bottom` para que la barra no tape su último renglón.
- **Movimiento reducido:** entra y sale sin transición.

### Heroes

#### Concepto 1 — Hero «Pantalla completa»

Rescata la idea de la variante A, al revés: en vez de un teléfono dibujado con un feed dentro, la pantalla del visitante es el feed.

- **Contenido:** eyebrow, título («Tu catálogo listo para TikTok Shop.»), una línea de subtítulo, el botón principal y la disponibilidad en dos fichas («TikTok LIVE · desde el inicio», «TikTok Shop · desde el mes 2»). Cuatro pantallas de medio real: suéter, termo, tenis y la presentadora en vivo.
- **Composición en 375 px:** el medio ocupa todo el ancho y `min(100svh - 64px, 640px)` de alto, en vertical. Arriba, cuatro segmentos de progreso de 3 px. En el tercio inferior, sobre un degradado oscuro: eyebrow, título a 36 px en dos líneas y las dos fichas. El botón principal, de ancho completo y 52 px, queda pegado al borde inferior del medio, a unos 560 px del inicio de la pantalla: dentro de la primera pantalla y en la zona del pulgar.
- **Gesto:** tocar la mitad derecha avanza a la siguiente pantalla y la izquierda retrocede; mantener presionado pausa. También avanza solo cada 4 s. Es el gesto de las historias, que el público del canal ya conoce. La cuarta pantalla es el LIVE, con su etiqueta, y un toque en ella lleva a `/tiktok-live/`.
- **Inspiración:** BeReal y First Chair (medio a pantalla completa), Poppi (video vertical propio), Gymshark (titular y botones sobre la foto).
- **Escala:** en 768 px el medio deja de ir a sangre y pasa a la derecha dentro del contorno de `Phone.astro`, con el texto a la izquierda: es la variante A actual. En 1024 px el teléfono crece a 320 px de ancho y se añaden las pegatinas.
- **Implementación:** las cuatro pantallas son hijos superpuestos con `opacity`; un temporizador cambia `data-active` en el contenedor y el CSS resuelve el resto. Dos `<button>` invisibles de media pantalla cada uno, con `aria-label` «Anterior» y «Siguiente». `pointerdown` y `pointerup` pausan y reanudan. Los segmentos se llenan con una animación CSS de `scaleX` de 4 s. La primera pantalla es una imagen (`fetchpriority="high"`); el video del LIVE solo se pide al llegar a la cuarta.
- **Movimiento reducido:** sin avance automático; los segmentos se convierten en cuatro puntos de 44 px tocables y el video muestra su póster.
- **Peso:** primera imagen de unos 60–80 KB en WebP a 750 px de ancho; el resto con `loading="lazy"`.
- **Riesgo:** el texto sobre foto necesita un degradado suficiente para dar contraste con cualquiera de las cuatro imágenes; hay que comprobarlo foto por foto.

#### Concepto 2 — Hero «Titular primero»

Rescata la variante C, la única que ya ponía texto y botón en la primera pantalla.

- **Contenido:** eyebrow, título, subtítulo completo, botón principal, enlace secundario («Ver cómo preparamos tus fotos») y las dos fichas de disponibilidad. Una foto lifestyle y la ficha de producto resultante.
- **Composición en 375 px:** fondo liso. Eyebrow a 96 px del borde superior; título a 34 px en tres líneas; subtítulo de tres líneas; botón de ancho completo a unos 380 px; enlace secundario de 44 px debajo; fichas a 480 px. A partir de 540 px asoma el borde superior de una tarjeta 1:1 con la foto, cortada por el límite de la pantalla para invitar a seguir.
- **Gesto:** ninguno especial, solo scroll. Al bajar, la tarjeta sube completa y debajo aparece su ficha (nombre, variantes de color, etiqueta «Portada 1:1»). Las muestras de color son botones de 44 px: al tocar uno cambia la foto de la tarjeta (los cuatro colores del suéter en TikTok Shop).
- **Inspiración:** Duolingo y Depop (primera pantalla completa y corta), Partiful (texto arriba, foto llenando el resto), TikTok Shop Seller Center (la acción en la primera pantalla).
- **Escala:** en 768 px, dos columnas con la tarjeta a la derecha. En 1024 px se activa la escena de la variante C: la foto a sangre que se encoge hasta ser la portada. Es decir, el efecto con scroll es una mejora de escritorio, no la base.
- **Implementación:** HTML normal sin JS para la primera pantalla. Las muestras de color son `<input type="radio">` con `:has()` para cambiar la imagen visible. La escena fija de escritorio va dentro de `@media (min-width: 1024px) and (prefers-reduced-motion: no-preference)`.
- **Movimiento reducido:** idéntico; en móvil ya no hay nada animado.
- **Peso:** es el hero más ligero. El elemento más grande de la primera pantalla es texto, así que el LCP no depende de ninguna imagen.
- **Cuándo elegirlo:** si se prioriza que la página abra al instante desde el correo.

#### Concepto 3 — Hero «Desliza el catálogo»

- **Contenido:** título y botón, más un mazo de cuatro tarjetas: tres productos como fichas de TikTok Shop y una de TikTok LIVE.
- **Composición en 375 px:** título a 32 px en dos líneas y una frase, en los primeros 170 px. Debajo, una pista horizontal de borde a borde: cada tarjeta mide 300 px de ancho (80 %) por 375 de alto (4:5), con 12 px de separación, de modo que la siguiente asoma 43 px. Dentro de cada tarjeta, la foto llena el fondo y abajo va una franja con el nombre del producto y una etiqueta («Ficha lista»). Bajo la pista, cuatro puntos de posición. El botón principal no cabe con holgura en la primera pantalla, así que en este hero la barra de acción aparece desde el inicio.
- **Gesto:** deslizar en horizontal. La cuarta tarjeta, la de LIVE, lleva punto rojo y un toque la abre.
- **Inspiración:** Starface (mazo deslizable con asomo como hero), Gymshark (pistas de producto), Shop.
- **Escala:** en 768 px caben dos tarjetas y media; en 1024 px las cuatro en fila sin scroll, con el titular en Anton cruzando por encima: ahí encaja la variante B.
- **Implementación:** `<ul>` con `display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 20px; scrollbar-width: none`. Cada `<li>` con `flex: 0 0 80%; scroll-snap-align: start`. Los puntos se actualizan con `IntersectionObserver` y, al tocarlos, llaman a `scrollIntoView`. Sin `touch-action` especial: el navegador separa solo el gesto horizontal del vertical.
- **Movimiento reducido:** igual, sin desplazamiento suavizado al tocar los puntos.
- **Peso:** solo la primera tarjeta carga con prioridad; las otras tres con `loading="lazy"`.
- **Riesgo:** dentro de los navegadores de las apps de correo, deslizar en horizontal desde el borde puede activar el gesto de «atrás». Por eso la pista lleva 20 px de margen interior.

### Secciones

#### Concepto 4 — Beneficios «La baraja»

Es la variante D, que ya funciona. Ajustes para que nazca del teléfono:

- **Contenido:** los cuatro `benefits`; el cuarto (TikTok LIVE) es la carta de acento.
- **Composición en 375 px:** cada carta ocupa el ancho completo: franja superior de 48 px con número y título, foto 4:3 y dos líneas de texto. Alto máximo de carta `min(70svh, 520px)` para que siempre asome la siguiente.
- **Gesto:** scroll. Las cartas se apilan y dejan visibles las franjas de las anteriores. La carta de LIVE es **toda ella un enlace** a `/tiktok-live/` (hoy el enlace mide 26 px de alto).
- **Escala:** en 768 px la foto pasa a la derecha del texto; en 1024 px el mazo se centra con ancho máximo de 960 px.
- **Implementación:** la actual (`position: sticky` con `top` creciente, sin JS). Conservar la regla que desactiva el `sticky` en pantallas de menos de 640 px de alto.
- **Movimiento reducido:** el apilado se queda; sin oscurecer la carta tapada.
- **Peso:** cuatro fotos de 40–50 KB con `loading="lazy"`; el video de la carta de LIVE solo arranca visible.

#### Concepto 5 — Guía de fotos «Toca la regla»

Rescata la variante E sin el teléfono dibujado.

- **Contenido:** las cuatro `photoRules` con su imagen, las cuatro `listingRules` y la nota de «una publicación al día».
- **Composición en 375 px:** título de sección. Luego un medio grande a todo el ancho (375×375, 1:1) que muestra la regla activa. **Debajo** del medio, donde llega el pulgar, una fila de cuatro fichas de 44 px: «Portada», «Lifestyle», «Tienda», «LIVE». Bajo las fichas, el título de la regla y sus dos líneas. Todo cabe en una pantalla: 375 de medio, 60 de fichas y unos 130 de texto.
- **Gesto:** tocar una ficha cambia el medio; también se puede deslizar el medio en horizontal, y la ficha activa lo sigue. Estados: «Portada» muestra el producto en 1:1 con la guía de encuadre punteada; «Lifestyle», la foto con persona; «Tienda», una retícula de 3×3 con el catálogo; «LIVE», el fotograma de la transmisión con el producto anclado.
- **Después:** las reglas de ficha como lista de palomitas, y una tarjeta con lo que no va (sin textos promocionales, sin marcas de agua, sin bordes, sin emojis).
- **Inspiración:** Depop (control segmentado), Starface (fila de fichas), SPOT (fichas que cambian la demostración).
- **Escala:** en 768 px, medio a la izquierda y las cuatro reglas en lista a la derecha, todas visibles, con la activa resaltada. En 1024 px vuelve el teléfono fijo de la variante E.
- **Implementación:** el medio es una pista `scroll-snap-type: x mandatory` con cuatro diapositivas de `flex: 0 0 100%`. Las fichas son `<button role="tab">` que llaman a `scrollTo`; un `IntersectionObserver` marca la ficha activa y muestra el texto de la regla. Sin JS, la pista sigue siendo deslizable y las cuatro reglas se listan debajo.
- **Movimiento reducido:** cambio instantáneo, sin desplazamiento suavizado.
- **Peso:** cuatro imágenes cuadradas de 750 px, unas 50 KB cada una; solo la primera con prioridad.

#### Concepto 6 — «Antes y después: mantén presionado»

Sale de lo mejor de la variante F (la misma foto en 1:1 y en 9:16) y aprovecha un material que solo Manglar tiene: la foto que manda el cliente y cómo queda.

- **Contenido:** el suéter tal como lo envía el cliente (`manglar-sueter-basico-prenda-*`) y su ficha de TikTok Shop (`manglar-sueter-basico-tiktok-*`). Dos formatos del resultado: portada 1:1 y vertical para el feed.
- **Composición en 375 px:** una sola imagen a todo el ancho en 4:5 (375×469) con el resultado. Arriba a la izquierda, una etiqueta: «Así queda». Debajo, un botón ancho de 52 px: «Mantén presionado para ver la foto original». Bajo el botón, un conmutador de dos segmentos, «Portada 1:1» y «Feed 9:16», que cambia el encuadre de la misma foto.
- **Gesto:** mantener presionado el botón (o la imagen) muestra la foto original; al soltar, vuelve el resultado. El conmutador se toca.
- **Inspiración:** el patrón de comparar manteniendo presionado de las apps de edición de fotos; el control segmentado de Depop. Es propuesta propia: ninguno de los sitios visitados lo usa en web.
- **Escala:** en 768 px, las dos fotos lado a lado, sin gesto: original a la izquierda, resultado a la derecha. En 1024 px se suma una tercera columna con el formato vertical.
- **Implementación:** dos `<img>` superpuestas; `pointerdown` añade una clase que muestra la original y `pointerup`, `pointercancel` y `pointerleave` la quitan. `touch-action: pan-y` en la imagen para no bloquear el scroll, y `user-select: none` y `-webkit-touch-callout: none` para que no salga el menú de «guardar imagen». Para teclado y lectores de pantalla, el botón alterna con un toque (`aria-pressed`). El encuadre cambia con `aspect-ratio` y `object-position`.
- **Movimiento reducido:** fundido sustituido por cambio directo.
- **Cuidado de contenido:** si la foto de resultado está hecha con apoyo de IA, aquí va el aviso de revisión y transparencia.

#### Concepto 7 — Puente a LIVE «Entra al vivo»

Rescata la variante G con el orden invertido: primero el video.

- **Contenido:** eyebrow «TikTok LIVE», título («Vende en vivo con presentador incluido.»), los tres `highlights`, la nota de disponibilidad y el botón a `/tiktok-live/`. Sin precio.
- **Composición en 375 px:** banda vino/carmesí a sangre. Arriba, eyebrow y título a 30 px en dos líneas (unos 110 px). Luego el video vertical a todo el ancho menos márgenes (335×596, 9:16), con radio de 6 px. **Dentro** del video: arriba a la izquierda, la píldora «EN VIVO» con punto rojo; a media altura, tres preguntas neutras de producto que suben; abajo, la ficha del producto anclado, y debajo de ella, aún dentro del video, el botón de ancho completo «Conoce TikTok LIVE». Bajo el video, los tres puntos con palomita y la nota «Disponible desde el inicio del servicio».
- **Gesto:** un toque en cualquier parte del video abre `/tiktok-live/` (todo el video es el enlace). El botón dentro del video queda a unos 660 px del inicio de la sección, alcanzable con el pulgar cuando el video está centrado.
- **Inspiración:** BeReal y Poppi (video vertical grande), Gymshark (botones sobre la imagen), Whatnot (la transmisión como argumento).
- **Escala:** en 768 px, dos columnas: texto y puntos a la izquierda, video a la derecha con 320 px de ancho. En 1024 px vuelve la animación de la variante G, con la ficha viajando desde la izquierda hasta anclarse.
- **Implementación:** reusar `.live-mock` y `Vid.astro` con `manglar-live-mobile.mp4`. Las preguntas son una lista con `animation-delay` escalonado que arranca con la clase `is-in`. El botón es un `<a>` que cubre el video con un pseudoelemento.
- **Movimiento reducido:** póster fijo con botón de reproducir, preguntas visibles sin animación, punto sin parpadeo.
- **Peso:** póster de unos 40 KB y video de 121 KB pedido solo al entrar en pantalla.
- **Cuidado de contenido:** sin contador de espectadores, sin nombres ni fotos de perfil, sin «me gusta».

#### Concepto 8 — Proceso «Historias»

Es la variante H, que ya funciona. Ajustes:

- **Contenido:** los cinco `processSteps` y el calendario del servicio.
- **Composición en 375 px:** barra segmentada de cinco tramos arriba. Pista horizontal con tarjetas de 300 px de ancho (80 %) y **4:5** de proporción (375 px de alto, en lugar de los 488 actuales), para que el calendario asome en la misma pantalla. Cada tarjeta: número grande, título y descripción a 16 px. Debajo, el calendario como **línea de tiempo vertical** de tres filas: «Desde el inicio · TikTok LIVE» (primera, en tinte de acento), «Mes 1 · SHEIN», «Desde el mes 2 · TikTok Shop, según tu catálogo; sin fecha garantizada».
- **Gesto:** deslizar. Flechas de 44 px a los lados de la barra para quien prefiera tocar.
- **Escala:** en 768 px caben tres tarjetas; en 1024 px las cinco en fila sin scroll y el calendario pasa a dos carriles horizontales, como hoy.
- **Implementación:** la actual, cambiando proporción y calendario.
- **Movimiento reducido:** sin cambios; es scroll nativo.

#### Concepto 9 — Planes «Arma tu combinación»

Es la variante I, acortada de 2.2 pantallas a una.

- **Contenido:** los tres `plans`, `planIncludes` y la nota de LIVE. Precio publicado: Esencial desde $10,000 MXN al mes (solo SHEIN); los otros, «A medida».
- **Composición en 375 px:** título. Las tres fichas de canal de 56 px en una columna, cada una con su nota («SHEIN · mes 1, siempre», «TikTok Shop · desde el mes 2», «Mercado Libre · desde el mes 2»); TikTok Shop viene marcada. Inmediatamente debajo, **una sola tarjeta de resultado**: nombre del plan, número de canales, precio o «A medida», y el botón de ancho completo. Así el botón queda a unos 520 px del inicio, no a 1,706. Los otros dos planes y la lista de lo que incluyen van plegados en dos `<details>`: «Ver los tres planes» y «Qué incluye». Al final, la franja de LIVE: «Se cotiza aparte · alcance en el diagnóstico».
- **Gesto:** tocar las fichas. La tarjeta de resultado cambia en el sitio.
- **Inspiración:** Depop (conmutador que cambia el contenido), Gymshark (elecciones en filas grandes).
- **Escala:** en 768 px las fichas van en fila; en 1024 px se muestran las tres columnas de planes con la seleccionada resaltada, como en la variante actual.
- **Implementación:** la actual (`<input type="checkbox">` con `:has()`), mostrando en móvil solo la tarjeta que corresponde y ocultando las demás con `display: none`.
- **Movimiento reducido:** sin transición.
- **Cuidado de contenido:** no se calcula ningún precio para dos o tres canales.

#### Concepto 10 — Preguntas y contacto «Dos botones y un formulario corto»

Rescata la variante J para las preguntas y rediseña el cierre para el teléfono.

- **Contenido:** las cinco preguntas de `pageFaqs`, `contactTitle`, `contactLead` y el formulario.
- **Composición en 375 px:** las preguntas como acordeón (`<details>`), cada fila de al menos 56 px. Después, el título de contacto a 30 px y, antes del formulario, **dos botones de 56 px apilados**: «Escribir por WhatsApp» (principal) y «Prefiero que me contacten» (abre el formulario). El formulario muestra de entrada solo tres campos (nombre, WhatsApp o correo, qué vendes); el resto va tras «Agregar detalles».
- **Gesto:** tocar. El formulario se despliega en el sitio, sin hoja ni ventana.
- **Inspiración:** TikTok Shop Seller Center (formulario mínimo desde el inicio), Duolingo (dos botones apilados en la zona del pulgar).
- **Escala:** en 768 px, preguntas a la izquierda y contacto a la derecha; el formulario se muestra completo desde el inicio. En 1024 px vuelve el título que se enciende palabra por palabra.
- **Implementación:** campos con `inputmode`, `autocomplete` y `type` correctos (`tel`, `email`), tamaño de letra de 16 px, etiquetas visibles encima del campo y botón de envío de ancho completo. La barra de acción se esconde al llegar aquí.
- **Movimiento reducido:** el acordeón abre sin transición.

### Orden sugerido para la página en móvil

Hero (1, 2 o 3) → 7 Puente a LIVE → 4 Baraja → 5 Toca la regla → 6 Antes y después → 8 Historias → 9 Planes → 10 Preguntas y contacto.

El puente a LIVE sube al segundo lugar: es el servicio primario y hoy está en la séptima sección, muy abajo para quien llega desde un correo.

Largo estimado: entre 9 y 10 pantallas, frente a las más de 20 del laboratorio actual.

---

## 4. Dos direcciones de estilo mobile first

Las dos respetan el sistema: fondo `#0e0e10`, acento `#e80048`, Plus Jakarta Sans y Manrope, filetes de 1 px, sin sombras.

### Dirección A — «Pantalla por pantalla»

La página es una serie de pantallas, cada una con una sola idea y un medio grande.

- **Módulo:** el medio va a todo el ancho en la proporción del canal: 9:16 para TikTok LIVE, 4:5 y 1:1 para TikTok Shop, 3:4 para SHEIN, 1:1 sobre blanco para Mercado Libre. Ningún teléfono dibujado por debajo de 768 px.
- **Texto sobre el medio,** en el tercio inferior y sobre un degradado, con el botón al pie. Es la composición de BeReal, Poppi y Gymshark.
- **Separación:** un filete de 1 px entre pantallas y mucho aire. El color solo aparece en la banda vino/carmesí de LIVE.
- **Navegación:** barra de acción única abajo; segmentos de progreso donde haya historias.
- **Tipografía:** Plus Jakarta 500. Anton solo en el titular del hero y solo desde 768 px, donde hay ancho para que luzca.
- **Movimiento:** fundidos y scroll nativo. Las escenas fijas con scroll quedan como mejora de escritorio.
- **A favor:** es el lenguaje del canal y hace que las fotos y el video de Manglar sean el diseño. **En contra:** depende de tener buen material vertical para las cuatro páginas, y pesa más.

### Dirección B — «Fichas y hojas»

La página se comporta como una app: controles que se tocan y contenido que cambia en el sitio.

- **Módulo:** tarjetas de ancho completo con filete de 1 px y radio de 6 px, filas de fichas deslizables, controles segmentados y acordeones.
- **Texto primero:** heroes sin imagen de fondo, con titular, botón y fichas de disponibilidad en la primera pantalla. El medio entra después, en tarjetas 1:1 o 4:5.
- **Detalle bajo demanda:** lo secundario (los tres planes, lo que incluye cada uno, las reglas de ficha) se pliega en `<details>` o se abre en una hoja inferior con `<dialog>`. La página queda corta.
- **Anotaciones:** las pegatinas de la dirección anterior se reducen a etiquetas rectas de 24 px, sin girar. Los trazos a mano se reservan para escritorio.
- **Movimiento:** casi ninguno; transiciones de 150 ms al cambiar de ficha.
- **A favor:** es la más rápida de cargar, la más clara para un comprador B2B y la más fácil de mantener. **En contra:** es menos memorable; puede sentirse genérica en las páginas de TikTok.

### Recomendación

Base **B** para las cuatro páginas (barra de acción, fichas, controles segmentados, escala tipográfica y presupuesto de peso comunes), con las pantallas de medio a sangre de **A** en dos momentos de las páginas de TikTok: el hero y la banda de LIVE. SHEIN y Mercado Libre se quedan en B pura, con su proporción propia en las tarjetas.

Con el home: la barra de acción y la banda vino/carmesí son los dos elementos que deben verse iguales en todo el sitio.

---

## 5. Reglas de contenido que afectan al diseño móvil

- **Sin afiliación:** la interfaz de las pantallas de medio es genérica, sin logotipo ni iconos de TikTok. El gesto de historias (tocar para avanzar) es común a muchas apps y no implica marca.
- **Sin métricas ni testimonios:** nada de contadores de espectadores, «me gusta», nombres o fotos de perfil en el video de LIVE ni en las preguntas.
- **Calendario siempre a la vista:** las dos fichas de disponibilidad van en la primera pantalla de cualquier hero. LIVE primero.
- **Sin precio de LIVE** y sin precios calculados en el selector de planes.
- **IA:** el concepto 6 muestra el antes y el después de una foto; si el resultado usa IA, lleva el aviso de revisión.
- **Videos de demostración:** los `manglar-galeria-demo-*.mp4` siguen siendo marcadores de posición. Los conceptos de arriba solo dependen de `manglar-live-mobile.mp4` y de fotos reales.

## 6. Pendientes antes de implementar

- Probar en un teléfono real, y dentro de Gmail y Outlook: el gesto de mantener presionado (concepto 6), la pista horizontal del hero 3 junto al gesto de «atrás», y la barra de acción con el teclado abierto.
- Comprobar el contraste del texto sobre cada foto del hero 1.
- Confirmar con las otras tres páginas que la barra de acción sustituye en todo el sitio a la píldora y al botón flotante de WhatsApp.
- Medir el peso real de la página ya sin variantes apiladas, contra el presupuesto de 250 KB iniciales y 1 MB en total.
