# Investigación de rediseño · `/gestion-shein/`

Fase 1 (solo investigación). Territorio: moda y ecommerce de moda, sitios editoriales y lookbooks, estudios de
fotografía de producto y marcas con dirección de arte fuerte. No se tocó código del sitio.

Fecha: 10 de diciembre de 2026. Sitios visitados con el navegador: 20 (lista al final).

---

## 0. Punto de partida

**Qué es hoy la página.** `src/pages/gestion-shein.astro` apila 12 secciones genéricas compartidas con el resto del
sitio: `Hero` (texto a la izquierda + una "ficha de producto" tipo ventana con el suéter navideño en 4 colores),
`TrustStrip`, `Problems`, `Benefits` (3 íconos), `Services`, `PhotoGuide marketplace="shein"`, `Gallery`, `Process`,
`CtaBand`, `Pricing`, `Faq` y `Contact`. La landing hermana `vender-en-shein.astro` usa casi la misma pila.

**Qué le falta frente al home.** El home abre con un set 3D recorrido con scroll, titular en Anton y un muro de
fotos reales. La página de SHEIN, en cambio, es una secuencia de retículas de tarjetas con filete: correcta, pero
sin una idea visual propia y sin que la fotografía (que es el servicio) sea la protagonista. Las fotos reales
aparecen pequeñas (4 miniaturas en `PhotoGuide`) y tarde.

**Contenido real disponible** (todo en `src/data/site.ts`):

| Bloque | Fuente | Notas |
|---|---|---|
| Guía de fotos SHEIN | `photoGuides.shein` | 4 reglas de foto (vertical 3:4, producto protagonista, modelo y detalle, cada variante su foto), 4 reglas de ficha, 4 ejemplos |
| Problemas | `problems` | 6 puntos de dolor |
| Servicios | `services` | 4 servicios con 3 puntos cada uno |
| Proceso | `processSteps` | 5 pasos |
| Planes | `plans`, `planIncludes` | Esencial: 1 marketplace (SHEIN), $10,000 MXN/mes. Crecimiento y Expansión sin precio público |
| FAQ | `faqs` (4 filtradas) | ya vendo en SHEIN, control de cuentas, varios marketplaces, qué incluye el precio |
| Beneficios | props de la página | menos trabajo manual, consistencia visual, lanzamientos más ágiles |

**Fotos y video reales** (`src/assets/images/`, `public/videos/`):

- **Suéter básico en 4 colores** (azul, crema, negro, oliva) × 5 tomas: `prenda-*` (la foto simple que manda el
  cliente), `shein-*` y `shein-*-34` (cómo queda en SHEIN, frente y tres cuartos), más las de ML y TikTok. Es el
  único par real de "antes → después" y además cubre la regla "cada variante, su foto". Es el material más valioso
  para esta página.
- **Suéter navideño en 4 colores** (`manglar-ficha-sueter-navideno-*`): ya se usa en la ficha del hero actual.
- **15 fotos de galería en 3:4** (1200×1600): 9 son de moda (suéteres, polo, look de niña, bolso, mochilas, top
  deportivo, tenis). 3:4 es exactamente el formato que pide SHEIN: la proporción ya es el argumento.
- **5 videos demo** de galería (suéter navideño y tenis sirven para moda) y 6 imágenes `manglar-roles-*`.

**Restricciones que condicionan el diseño** (de `CLAUDE.md`): sin testimonios, métricas, logos de clientes,
garantías ni afiliación con marketplaces (no usar el logotipo ni la interfaz de SHEIN como si fuera oficial: toda
ficha simulada lleva la etiqueta "Ejemplo ilustrativo", como ya hace el hero actual); la IA solo se menciona como
apoyo de imagen con aviso de revisión; el primer mes es SHEIN. Sin librerías de UI; tema oscuro `#0e0e10`, acento
`#e80048` con moderación, filetes de 1px, sin sombras, radios de 2–6px.

---

## 1. Referencias

Método: cada sitio se abrió en el navegador, se recorrió con scroll y se inspeccionó el DOM (elementos `sticky`,
valores de `clip-path`, máscaras, `mix-blend-mode`, carruseles con `scroll-snap`, `canvas`, video, tipografía y
librerías cargadas). Donde digo "se infiere" es porque la técnica se dedujo de esa inspección y no de ver la
animación completa (el navegador de trabajo a veces solo pintó el cargador).

### 1.1 Marcas de moda con dirección de arte fuerte

**1. Thebe Magugu** — https://thebemagugu.com/ (listado en Awwwards, moda, nov. 2026)
- *Notable:* la portada es una pila de ~17 "capítulos" editoriales a pantalla completa (campaña, ensayo, película),
  cada uno con una foto que llena el viewport y un bloque de texto pequeño abajo a la izquierda; entre capítulos se
  intercalan filas de producto. Una sola familia tipográfica en peso 900 y a tamaño mínimo (12–22px): el contraste
  lo da la foto, no la letra.
- *Técnica:* cada banner es una `section` con `position: sticky; height: 100vh` dentro del mismo contenedor largo
  (≈19 pantallas), de modo que el siguiente capítulo sube y tapa al anterior ("cartas apiladas") sin JavaScript.
  GSAP + ScrollTrigger para los remates, Swiper en las filas de producto, Barba para transiciones de página.
- *Para Manglar:* la mecánica de cartas apiladas es CSS puro y sirve para recorrer las 4 reglas de foto con una
  foto real a sangre por regla.

**2. Sease · Point of View (colección de esquí)** — https://ski.sease.it/ (listado en Awwwards, dic. 2026)
- *Notable:* el hero es una **puerta partida en dos** (Hombre / Mujer): dos retratos a media pantalla sobre fondo
  casi negro `#07090c`, cada mitad es un enlace. Después, ocho pantallas "El look": cada una es una escena con
  nombre (día de esquí, après-ski, cena) y un rótulo "3 piezas" con el desglose de las prendas que lo forman.
- *Técnica:* secciones de `100vh` exactos; carrusel horizontal con `scroll-snap-type: x mandatory` (seis pantallas
  de ancho) para las piezas; `clip-path: polygon()` con esquinas cortadas en botones y marcos; `@keyframes` propios
  (deriva lenta del video del hero, entrada de palabras una a una); un `canvas` para la nieve. Sin librerías de
  animación: Next + CSS.
- *Para Manglar:* la puerta partida resuelve de forma elegante las dos landings hermanas ("ya vendo en SHEIN" /
  "quiero empezar"). El "look descompuesto en piezas" se traduce a "una ficha descompuesta en sus partes".

**3. Oflyn** — https://oflyn.fr/ (Awwwards Site of the Day, 3 jul. 2025)
- *Notable:* streetwear en blanco y negro puro. Hero de video a pantalla completa con cuatro palabras repartidas en
  las esquinas (marca, colección, año) y un manifiesto que se "tiñe" palabra por palabra al hacer scroll. Tarjetas
  de producto con "añadido rápido" de tallas visible al pasar el cursor.
- *Técnica:* el manifiesto está duplicado en el DOM (una copia tenue y otra encendida) y la copia encendida se
  descubre con `clip-path: inset(0 100% 0 0)` → `inset(0)` ligado al scroll. Lenis para el scroll suave, `canvas`
  WebGL (OGL/three) para la distorsión de imágenes, pie `sticky; bottom: 0` que se revela al final.
- *Para Manglar:* el texto que se enciende con el scroll es barato (dos capas + `clip-path`) y encaja con la frase
  de problema ("Tu equipo no debería pasar el día subiendo productos").

**4. Permian** — https://www.permianworld.com/ (Awwwards Site of the Day)
- *Notable:* portada de una sola pantalla: negro total, texto monoespaciado diminuto con coordenadas geográficas y
  un único medio que crece con el scroll hasta ocupar todo.
- *Técnica:* contenedor de 300vh con un hijo `sticky` de 100vh; el medio se abre con `clip-path: inset(calc(50% -
  24px) 50% …)` → `inset(0)` (de una ranura de 48px a pantalla completa). Máscaras CSS en los bordes del video.
- *Para Manglar:* la "ranura que se abre" es un hero alternativo muy sobrio; y los metadatos monoespaciados
  (coordenadas, códigos) son un buen recurso para rotular fotos con sus especificaciones (3:4, 1200×1600).

**5. Atticus Finch Clothing** — https://atticusfinchclothing.com.au/ (Awwwards Honorable Mention, nov. 2026)
- *Notable:* hero oscuro con un detalle de producto muy cerrado (zapato y dobladillo) y una sola línea de texto con
  fecha de lanzamiento. Luego retícula de producto sobre fondo arena con el nombre y precio en una línea de versalitas.
- *Técnica:* View Transitions API entre páginas (la foto de la tarjeta "viaja" a la ficha); `clip-path: circle()` y
  `inset(0 0 100% 0)` para revelar imágenes al entrar; 18 elementos con `mix-blend-mode` (cabecera que invierte su
  color sobre la foto).
- *Para Manglar:* cabecera con `mix-blend-mode: difference` sobre fotos a sangre, y View Transitions de Astro entre
  las cuatro páginas interiores (Astro lo trae nativo con `<ClientRouter />`).

**6. Almada Label** — https://almadalabel.com/ (Awwwards Honorable Mention, oct. 2026)
- *Notable:* lookbook silencioso: fotos enormes de 2 pantallas de alto, y como único texto un rótulo en cursiva de
  16–18px centrado bajo cada imagen ("Occasion Edit"). Nada compite con la fotografía.
- *Técnica:* casi sin técnica: imágenes responsivas, mucho margen, View Transitions, un Swiper. La lección es de
  edición, no de código.
- *Para Manglar:* pies de foto mínimos centrados; una sección "lookbook" de las fotos reales sin tarjetas ni cajas.

**7. Morrow** (Valerian Studio) — https://morrow.valerian.studio/ (Awwwards Honorable Mention, nov. 2026)
- *Notable:* retícula editorial de periódico: tres avisos en una barra superior, hero en blanco y negro, bloques
  "Categorías" de dos fotos a media pantalla con la palabra en serif encima, y pie con dirección y coordenadas.
- *Técnica:* imágenes que se descubren lateralmente con `clip-path: inset(0 X% 0 0)` animado (medí valores
  intermedios como `inset(0 85.4% 0 0)`, o sea, ligado al scroll); marquesina CSS; Lenis.
- *Para Manglar:* el par de fotos a media pantalla con palabra encima es un formato ideal para "Foto con modelo" /
  "Foto de detalle".

**8. Davaris Textiles** — https://davaris.gr/ (Awwwards Honorable Mention, oct. 2026)
- *Notable:* fabricante textil B2B (el caso más parecido a los clientes de Manglar) con tratamiento de marca de
  lujo: hero con una tela ondulando en video, nombre gigante recortado por el borde superior, y tarjetas con
  números grandes.
- *Técnica:* la colección más rica de `clip-path` de la muestra: `inset(0 100% 0 0)` (cortina lateral),
  `inset(100% 0 0 round 10px)` (persiana desde abajo con esquinas redondeadas), `inset(50% round 10px)` (crece
  desde el centro) y `polygon(50% 50%, …)` (rombo que se abre). GSAP + Lenis + Barba; 9 videos cortos en bucle.
- *Para Manglar:* es la prueba de que un proveedor B2B puede verse editorial. Las persianas con `round` respetan
  los radios pequeños del sistema de Manglar.

**9. Polène** — https://www.polene-paris.com/ (Awwwards, categoría E-commerce)
- *Notable:* hero de taller (manos trabajando el cuero): el oficio como imagen principal, no el producto terminado.
  Tres familias tipográficas con roles estrictos (serif ligera para títulos, sans para datos, versalitas de 8px
  para etiquetas).
- *Técnica:* Barba para transiciones, retícula de imágenes con animación `image-grid-slide`, video en bucle.
- *Para Manglar:* mostrar el "detrás" (la foto simple que llega, la mesa de trabajo) da credibilidad sin
  necesidad de testimonios.

**10. Jacquemus** — https://www.jacquemus.com/
- *Notable:* portada partida en dos mitades verticales asimétricas (foto de campaña / bodegón de producto) y una
  retícula larga de 4 pantallas donde se mezclan módulos de tamaños distintos.
- *Técnica:* sin librerías visibles; `mix-blend-mode` en la cabecera para que el logotipo se lea sobre cualquier
  foto; todo el peso está en el recorte fotográfico y el espacio en blanco.
- *Para Manglar:* la mezcla "modelo + bodegón" lado a lado ilustra por sí sola la regla "modelo y detalle".

**11. Aimé Leon Dore** — https://www.aimeleondore.com/
- *Notable:* la portada es una sola escena cinematográfica (video a pantalla completa) y un logotipo; nada más.
- *Técnica:* video de fondo + Swiper + Barba. Lo notable es la contención.
- *Para Manglar:* referencia de tono: una sola imagen fuerte vale más que seis tarjetas.

**12. Deadly Ponies** — https://deadlyponies.com/ (Awwwards Honorable Mention, oct. 2026)
- *Notable:* marroquinería sobre gris piedra; tipografía monoespaciada propia para todo (navegación, títulos,
  precios), que da un aire de etiqueta de taller.
- *Técnica:* dos módulos de 90vh con GSAP ScrollTrigger y luego una franja de categorías; sobrio.
- *Para Manglar:* una sola fuente con roles por tamaño y mayúsculas, como ya hacen las etiquetas del sitio.

### 1.2 Estudios y servicios de fotografía de producto

**13. Elina Kustlyvy, fotógrafa de producto** — https://www.elinakustlyvy.com/ (Awwwards Honorable Mention, 28
ago. 2025)
- *Notable:* el cargador es la pieza: un contador de tres dígitos tipo odómetro en serif enorme (≈164px) abajo a la
  derecha, mientras las fotos se van **apilando una sobre otra** en una esquina como copias sobre una mesa; al
  terminar, la pila viaja y crece hasta el centro. Después, una pista horizontal de cuatro pantallas de ancho.
- *Técnica:* contador hecho con columnas de dígitos 0–9 que se desplazan en Y; pila de `<img>` con posición absoluta
  y pequeños desfases; transición tipo FLIP hacia el centro; sección horizontal con GSAP ScrollTrigger; Lottie para
  el logotipo. Webflow.
- *Para Manglar:* "pila de copias + contador" traduce literalmente "cada variante, su foto" (4 colores × tomas).

**14. Pixelz** — https://www.pixelz.com/
- *Notable:* servicio B2B de retoque para ecommerce (competidor conceptual). Hero con foto de campaña a sangre y,
  debajo, una franja de fotos de moda recortadas de distinto alto; lista de servicios como acordeón tipográfico
  ("retoque de producto", "editorial y campaña") en mayúsculas.
- *Técnica:* Swiper para las franjas; el resto es retícula estática. No usa el deslizador antes/después en la
  portada: enseña resultados terminados.
- *Para Manglar:* estructura de contenidos de un servicio parecido: qué hacemos → para qué → trabajo → plataforma →
  servicios → FAQ. Y la lección inversa: un antes/después real sería un diferenciador.

**15. Squareshot** — https://www.squareshot.com/ (hoy muestra aviso de cierre, pero el sitio sigue completo)
- *Notable:* el servicio de foto de producto explicado como menú: cuatro columnas (foto de producto, con modelo,
  concepto visual, imágenes con IA) cada una con su foto, descripción y precio "desde". Proceso en cuatro verbos.
  Titulares en mayúsculas gruesas.
- *Técnica:* retícula de 4 columnas con filetes; FAQ con columna de introducción `sticky` mientras las preguntas
  corren; carrusel con `scroll-snap`; marquesina CSS.
- *Para Manglar:* la FAQ con columna fija y el precio "desde" junto a la foto de cada entregable. (Su bloque de
  reseñas y logotipos no aplica por las reglas de contenido.)

**16. Studio Size** — https://studio-size.com/ (Awwwards Site of the Day, 19 jul. 2024)
- *Notable:* fondo negro, titular en grotesca a 77px y 40 videos cortos en bucle de producto y empaque en una
  retícula; cada pieza se reproduce sola al entrar.
- *Técnica:* `<video muted loop playsinline>` activados con IntersectionObserver; Splide para carruseles; Swup para
  transiciones.
- *Para Manglar:* el patrón de video diferido ya existe en `gallery-lab/lab-video.ts`; aquí confirma que sobre
  negro funciona muy bien.

### 1.3 Comercio con tema oscuro y scroll narrativo

**17. Selva del Rey** — https://selvafragrances.com/ (listado en Awwwards, dic. 2026)
- *Notable:* fondo `#0a0807`, serif de exhibición a 101px, acento dorado: el pariente más cercano al tema de
  Manglar. Toda la portada es una pila de capas fijadas: el hero queda `sticky` y la colección sube encima; más
  abajo, un tríptico fijado recorre tres fragancias en 3,25 pantallas de scroll.
- *Técnica:* `section` `sticky` de 100vh dentro de un contenedor de ≈10 pantallas; tríptico `sticky` dentro de un
  padre de 325vh (≈1 pantalla de scroll por panel); `clip-path: inset(100% 0 0)` e `inset(0 100% 0 0)` como
  cortinas; 13 máscaras CSS (degradados que funden las fotos con el fondo) y 31 capas con `mix-blend-mode`. **Sin
  librerías**: solo CSS y `@keyframes`.
- *Para Manglar:* máscaras de degradado para fundir fotos con `#0e0e10` (evita recuadros duros) y el tríptico
  fijado como modelo para el proceso o los planes.

**18. Enigma** — https://www.enigmascult.com/ (Awwwards Honorable Mention, oct. 2026)
- *Notable:* fondo `#0a0a0a`, serif ultrafina en mayúsculas (peso 100–250) a 53–96px, y números de capítulo
  enormes "01". Una franja horizontal mezcla texto gigante con fotos de distinto tamaño que pasan de lado.
- *Técnica:* imágenes partidas en dos mitades con `clip-path: inset(0 0 calc(50% + 26px))` e `inset(calc(52% +
  26px) 0 0)` que se separan para dejar ver un rótulo en medio; cortinas laterales `inset(0 101% 0 0)`; Lenis;
  cuatro `canvas` three.js.
- *Para Manglar:* la foto que se parte por la mitad para mostrar un dato en medio (por ejemplo, "3:4") es un gesto
  memorable y barato.

**19. Becore** — https://becore.se/ (listado en Awwwards, oct. 2026)
- *Notable:* estructura completa de servicio sobre plantilla de comercio: video de clase en el hero con dos
  botones, bloques alternos foto/texto, fila horizontal de productos y FAQ breve al final con "ver todas".
- *Técnica:* fila horizontal con desborde nativo (150% de ancho) y columna de título `sticky`; `mix-blend-mode` en
  la cabecera.
- *Para Manglar:* la FAQ corta (4 preguntas, como la de esta página) con título fijo a la izquierda.

**20. Sail Racing** — https://sailracing.com/ (listado en Awwwards, nov. 2026)
- *Notable:* ropa técnica sobre gris carbón `#1f1f1f`; las prendas flotan sobre el fondo oscuro sin recuadro y una
  línea de luz recorre el borde de los botones.
- *Técnica:* 10 videos en bucle; animación `border-trace` (un degradado cónico que gira detrás de un borde de 1px);
  íconos recortados con `clip-path: url(#…)`.
- *Para Manglar:* el trazo de luz sobre un filete de 1px es un detalle de acento que respeta "sin sombras".

### 1.4 Lo que se repite en los mejores

1. **La foto manda.** En 16 de 20 la imagen ocupa el viewport completo o la mitad exacta; el texto es pequeño y
   está anclado a una esquina. Nadie usa tarjetas con ícono para hablar de fotografía.
2. **`position: sticky` + `clip-path: inset()` es el 80% del efecto.** Cartas apiladas (Thebe Magugu, Selva),
   cortinas (Davaris, Morrow, Oflyn), ranuras que se abren (Permian), fotos partidas (Enigma). Todo eso es CSS; el
   JavaScript solo calcula el avance.
3. **Un solo gesto fuerte por pantalla** y capítulos de 100vh exactos.
4. **Tipografía en dos extremos:** exhibición muy grande (60–160px) o etiqueta muy pequeña en mayúsculas (8–14px).
   Casi nada en medio.
5. **Metadatos como ornamento:** coordenadas, números de capítulo, "3 piezas", códigos. Para Manglar esos metadatos
   existen y son verdad: 3:4, 1200×1600, variante, talla, categoría.
6. **Los fondos oscuros funden las fotos** con máscaras de degradado en lugar de enmarcarlas.
7. **Los sitios sin librerías** (Sease, Selva, Jacquemus) no se ven más pobres que los de GSAP + WebGL.

---

## 2. Conceptos de sección para `/gestion-shein/`

Convenciones comunes a todos los conceptos:

- **Avance de scroll:** un único módulo compartido (la sesión de Mercado Libre ya propuso `src/scripts/
  scroll-progress.ts`): IntersectionObserver para activar y `requestAnimationFrame` para escribir `--p` (0–1) en la
  sección; el CSS hace el resto con `calc()`. Donde haya soporte, `animation-timeline: view()` como mejora
  progresiva dentro de `@supports`.
- **Imágenes:** `<Picture>` de `astro:assets` con `formats={['avif','webp']}`, como ya hace `PhotoGuide.astro`.
- **Movimiento reducido:** todo lo fijado se "despliega" en flujo normal; los `clip-path` quedan en `inset(0)`; los
  videos muestran su póster. Nunca se pierde contenido, solo el recorrido.
- **Presupuesto:** máximo 3 escenas fijadas en la página y nunca dos seguidas.
- **Ficha simulada:** siempre con la etiqueta "Ejemplo ilustrativo" y sin logotipo ni colores de SHEIN.

### Héroes (cuatro alternativas)

#### Concepto 1 · Hero A — «De tu foto a la ficha» (cortina antes/después)

- **Contenido:** eyebrow, H1 "Externaliza la operación de tu catálogo en SHEIN.", subtítulo, CTA de diagnóstico y
  CTA secundario. Visual: el par real `manglar-sueter-basico-prenda-azul` (la foto que manda el cliente) →
  `manglar-sueter-basico-shein-azul` (la foto lista para SHEIN).
- **Cómo se ve y se mueve:** marco vertical 3:4 que ocupa el alto del viewport a la derecha. Arranca mostrando la
  foto simple; una cortina vertical con filete de 1px carmesí la recorre sola una vez (1,2 s) y deja la foto
  terminada; después el usuario puede arrastrar la cortina. Dos rótulos pequeños en mayúsculas en las esquinas:
  "Lo que nos envías" / "Lo que publicamos". Debajo del marco, cuatro puntos de color cambian la variante y las dos
  capas cambian a la vez.
- **Inspiración:** cortinas `inset()` de Davaris y Morrow; el antes/después que Pixelz no enseña; rótulos de
  Thebe Magugu.
- **Implementación:** dos `<Picture>` superpuestas; la de arriba con `clip-path: inset(0 calc(100% - var(--x)) 0
  0)`. Un `<input type="range">` invisible encima controla `--x` (teclado y lector de pantalla gratis, con
  `aria-label="Comparar foto original y foto para SHEIN"`). La entrada automática es una `@keyframes` sobre `--x`
  registrada con `@property`. Las variantes reutilizan el patrón de muestras del `Hero.astro` actual.
- **Móvil:** el marco pasa arriba del texto a 4:5 de alto; el arrastre funciona con el dedo porque es un `range`
  nativo (`touch-action: pan-y` para no bloquear el scroll vertical).
- **Movimiento reducido:** sin entrada automática; la cortina queda al 50% y sigue siendo arrastrable.

#### Concepto 2 · Hero B — «Portada» (tipografía enorme con la foto por delante)

- **Contenido:** el mismo H1 partido en tres líneas, con "SHEIN" como palabra gigante; subtítulo y CTA en una
  franja inferior con filete; una foto real 3:4 con modelo (`manglar-galeria-sueter-negro-mujer`).
- **Cómo se ve y se mueve:** composición de portada de revista. La palabra "SHEIN" ocupa todo el ancho en Plus
  Jakarta Sans peso 500 a `clamp(5rem, 22vw, 20rem)`, y la foto 3:4 se coloca centrada **por encima** de las
  letras, tapándolas en parte. Alrededor, metadatos diminutos en las cuatro esquinas (n.º de página, "Formato
  3:4", "Primer mes: SHEIN", fecha de edición), como la cabecera de Oflyn y Permian. Al hacer scroll la foto sube
  más despacio que las letras (paralaje de 8%) y la palabra se va vaciando a solo contorno.
- **Inspiración:** Oflyn (palabras en las esquinas), Davaris (nombre gigante recortado), Enigma (serif enorme sobre
  negro), Morrow (retícula de periódico).
- **Implementación:** CSS Grid de una celda con las capas superpuestas; contorno con `-webkit-text-stroke: 1px
  var(--line-strong)` y `color: transparent`; paralaje con `translate` ligado a `--p`. Sin fuentes nuevas: para
  mantener coherencia con el home se puede usar Anton solo en la palabra gigante (ya está cargada en `index.astro`
  vía `<Font cssVariable="--font-anton" />`); decidir en fase 2.
- **Móvil:** la palabra se parte o gira 90° en el borde izquierdo; la foto ocupa el 78% del ancho; metadatos en dos
  esquinas en lugar de cuatro.
- **Movimiento reducido:** composición estática, sin paralaje.

#### Concepto 3 · Hero C — «Dos puertas» (ya vendo / quiero empezar)

- **Contenido:** une las dos landings hermanas en un solo gesto. Mitad izquierda: "Ya vendo en SHEIN" (esta
  página). Mitad derecha: "Quiero empezar en SHEIN" (enlaza a `/vender-en-shein/`). H1 y CTA comunes debajo.
- **Cómo se ve y se mueve:** dos fotos verticales a media pantalla (un catálogo amplio: la tira de 4 colores del
  suéter; un primer producto: una sola prenda), oscurecidas con velo. Al pasar el cursor una mitad crece a 62% y
  la otra se atenúa; el rótulo de cada puerta va en la base, como en Sease. La mitad activa (según la página)
  entra ya abierta.
- **Inspiración:** la puerta Hombre/Mujer de Sease; la portada partida de Jacquemus.
- **Implementación:** `display: grid; grid-template-columns: var(--a, 1fr) var(--b, 1fr)` con transición (las
  pistas de grid son animables); `:hover` y `:focus-within` cambian las fracciones; cada mitad es un `<a>` real.
  Fundido inferior con `mask-image: linear-gradient()`.
- **Móvil:** las puertas se apilan (dos franjas de 38vh) y la activa va primero y más alta; sin efecto de cursor.
- **Movimiento reducido:** sin transición de anchos; resaltado solo con el filete carmesí.
- **Nota:** es el único hero que cambia la arquitectura (convierte la hermana en destino explícito). Vale la pena
  solo si el usuario quiere tratar las dos landings como una pareja.

#### Concepto 4 · Hero D — «Hoja de contactos» (pila de copias + contador)

- **Contenido:** H1 y CTA a la izquierda; a la derecha las 8 tomas reales del suéter básico para SHEIN (4 colores
  × frente y tres cuartos) y un contador "08 fotos · 4 variantes".
- **Cómo se ve y se mueve:** al cargar, las ocho copias caen una sobre otra en una pila ligeramente desordenada
  (rotaciones de ±3°) mientras el contador tipo odómetro corre de 00 a 08; después la pila se abre en una hoja de
  contactos ordenada de 4×2 con filetes y numeración de fotograma. Al pasar el cursor por una copia se amplía y
  aparece su rótulo ("Oliva · tres cuartos").
- **Inspiración:** el cargador de Elina Kustlyvy (pila + contador de dígitos); "3 piezas" de Sease.
- **Implementación:** las imágenes ya están en su celda de grid definitiva; el estado inicial les aplica un
  `transform` calculado (FLIP invertido) que las junta en la pila y una transición escalonada con `--i` las
  suelta. Contador: columna de dígitos con `translateY` por pasos. Unas 40 líneas de JS.
- **Móvil:** hoja de 2×4 bajo el texto, o tira horizontal con `scroll-snap`; la pila inicial se conserva.
- **Movimiento reducido:** la hoja aparece ya ordenada y el contador muestra el valor final.

### Secciones interiores

#### Concepto 5 · «Las cuatro reglas» (guía de fotos como cartas apiladas)

- **Contenido:** `photoGuides.shein.photoRules` (las 4 reglas) con una foto real por regla y, al final, el aviso
  de lineamientos e IA que ya trae `PhotoGuide.astro`.
- **Cómo se ve y se mueve:** cuatro capítulos de 100vh que se apilan como cartas. Cada uno: foto a sangre con
  fundido al fondo, número enorme "01–04" con contorno, título de la regla y su descripción en una esquina. La
  foto **demuestra** la regla con anotaciones dibujadas con filetes de 1px: (1) un marco 3:4 con cotas "3" y "4";
  (2) la silueta del producto resaltada y el fondo atenuado; (3) foto partida en dos: modelo a un lado y detalle
  de tela al otro; (4) tira de las 4 variantes de color.
- **Inspiración:** pila `sticky` de Thebe Magugu y Selva del Rey; foto partida de Enigma; modelo + bodegón de
  Jacquemus.
- **Implementación:** cada `<article>` con `position: sticky; top: 0; height: 100svh` dentro del mismo contenedor
  (cero JS para apilar). Las anotaciones son `<svg>` en línea con `stroke-dasharray` que se dibuja cuando la carta
  entra (clase puesta por IntersectionObserver). La carta saliente se oscurece con `--p`.
- **Móvil:** se mantiene el apilado (funciona bien con el dedo), a 86svh para que asome la siguiente carta.
- **Movimiento reducido:** lista vertical normal de cuatro bloques foto + texto, anotaciones ya dibujadas.

#### Concepto 6 · «La ficha, pieza por pieza» (escena fijada)

- **Contenido:** `photoGuides.shein.listingRules` (títulos descriptivos, atributos completos, tablas de tallas,
  variantes organizadas) más los tres beneficios de la página como remate.
- **Cómo se ve y se mueve:** una ficha de producto ilustrativa queda fija en el centro; con el scroll se va
  **armando** campo por campo: primero la foto 3:4, luego se escribe el título, se llenan los atributos, se
  despliega la tabla de tallas y aparecen las muestras de color. A la izquierda, la lista de las cuatro reglas
  funciona como índice y resalta la activa. Al terminar, la ficha se encoge y pasa a ser una de muchas en una
  retícula tenue de fondo (la idea de escala sin dar cifras).
- **Inspiración:** "El look · 3 piezas" de Sease; tríptico fijado de Selva del Rey; la ficha del `Hero.astro`
  actual, que ya tiene el lenguaje visual.
- **Implementación:** padre de 320vh con hijo `sticky`; `--p` se convierte en paso 0–4 y se escribe en
  `data-step`; el CSS muestra cada campo con `[data-step="2"] .campo-2 { … }`. El título "se escribe" con
  `clip-path: inset(0 calc(100% - var(--w)) 0 0)`. Reutiliza el marcado `.sheet` existente.
- **Móvil:** la ficha queda fija en la mitad superior y los textos de cada regla pasan por debajo; o versión sin
  fijar con cada campo revelándose al entrar.
- **Movimiento reducido:** ficha completa de entrada y lista de reglas al lado, sin fijado.

#### Concepto 7 · «Lookbook» (galería editorial de trabajo real)

- **Contenido:** las 9 fotos de moda de la galería, todas 3:4, y los 2 videos demo de moda. Sustituye a `Gallery`
  en esta página con una edición solo de moda.
- **Cómo se ve y se mueve:** retícula editorial asimétrica de 12 columnas: una foto grande de 7 columnas junto a
  dos pequeñas de 5, luego un par a media pantalla con palabra encima ("Con modelo" / "Detalle"), luego una
  tira horizontal. Cada foto lleva un único pie centrado en mayúsculas pequeñas con su especificación ("Foto con
  modelo · 3:4"). Las fotos entran con persiana desde abajo y al pasar el cursor la que tiene video lo reproduce.
- **Inspiración:** pies mínimos de Almada Label; pares de Morrow; persianas `inset(100% 0 0 round …)` de Davaris;
  videos en bucle de Studio Size.
- **Implementación:** CSS Grid con `grid-column: span N`; persiana con `clip-path` y transición al entrar (el
  `data-reveal` existente, ampliado); video con el módulo `gallery-lab/lab-video.ts`. Debe coordinarse con la
  variante de galería que el usuario elija en el home para no tener dos lenguajes.
- **Móvil:** una columna con alternancia de ancho completo / dos medias; la tira horizontal con `scroll-snap`.
- **Movimiento reducido:** sin persianas; los videos no se reproducen solos (póster + botón).

#### Concepto 8 · «Cinco tomas» (proceso como tira de fotogramas)

- **Contenido:** `processSteps` (5 pasos: diagnóstico, alcance, fotografías y fichas, publicación y revisión,
  seguimiento) con la nota "el primer mes nos enfocamos en SHEIN" anclada al paso 2.
- **Cómo se ve y se mueve:** una tira horizontal de cinco fotogramas 3:4 con numeración de negativo ("01 ▸ 05") y
  perforaciones sugeridas con filetes. El scroll vertical desplaza la tira; el fotograma activo se ilumina y los
  demás quedan en contorno. Una línea carmesí de 1px avanza por debajo como barra de progreso. Cada fotograma
  combina una imagen `manglar-roles-*` o una foto real con el título y la descripción del paso.
- **Inspiración:** pista horizontal de Elina Kustlyvy; carrusel con `scroll-snap` de Sease; franja de Enigma.
- **Implementación:** padre de 300vh, hijo `sticky`, pista con `transform: translateX(calc(var(--p) * -1 *
  (100% - 100vw)))`. Alternativa sin fijar: contenedor con desborde horizontal nativo y `scroll-snap-type: x
  mandatory` más botones anterior/siguiente.
- **Móvil:** siempre la versión nativa con `scroll-snap` (el fijado horizontal en táctil se siente como scroll
  secuestrado).
- **Movimiento reducido:** lista ordenada vertical `<ol>` con las cinco tomas.

#### Concepto 9 · «Etiqueta» (planes y precio como etiqueta de prenda)

- **Contenido:** `plans` y `planIncludes`. Plan Esencial: 1 marketplace (SHEIN), $10,000 MXN al mes, con lo que
  incluye. Crecimiento y Expansión como siguientes pasos sin precio ("desde el mes 2, se cotiza en el
  diagnóstico"). CTA de diagnóstico.
- **Cómo se ve y se mueve:** en lugar de tres tarjetas iguales, una **etiqueta colgante** grande (rectángulo
  vertical con ojal y esquina cortada) para el plan Esencial: nombre, precio en cifra grande, "composición" (lo
  que incluye, escrito como la etiqueta de una prenda: "Fotografía comercial · Fichas · Publicación · Campañas") e
  "instrucciones de cuidado" (qué necesita Manglar del cliente). Al lado, dos etiquetas más pequeñas y en
  contorno para los otros planes. La etiqueta principal entra con un leve balanceo y una línea de luz recorre su
  borde una vez.
- **Inspiración:** esquinas cortadas con `clip-path: polygon()` de Sease; trazo de luz de Sail Racing; precio
  "desde" junto al entregable de Squareshot; tipografía de etiqueta de Deadly Ponies.
- **Implementación:** `clip-path: polygon()` para la esquina y un `radial-gradient` para el ojal; como
  `clip-path` recorta el `border`, el filete se dibuja con un pseudo-elemento de fondo 1px más grande. Balanceo:
  `@keyframes` con `transform-origin: top center`. Trazo: `conic-gradient` animado con `@property --ang` detrás del
  borde.
- **Móvil:** etiqueta principal a ancho completo; las otras dos en fila debajo.
- **Movimiento reducido:** sin balanceo ni trazo; el orden y la jerarquía no cambian.
- **Cuidado de contenido:** no escribir nada que suene a garantía de ventas en la "composición".

#### Concepto 10 · «Preguntas en dos columnas» + cierre con foto a sangre

- **Contenido:** las 4 FAQ filtradas y `Contact` (título "Solicita el diagnóstico de tu catálogo en SHEIN.").
- **Cómo se ve y se mueve:** columna izquierda fija con el título, un contador "01 / 04" que cambia según la
  pregunta abierta y el CTA; columna derecha con las preguntas como filas tipográficas grandes separadas por
  filetes, que abren con transición de alto. El cierre de contacto es un capítulo de 100vh con una foto real
  oscurecida a sangre, el título a gran tamaño y el formulario existente sobre un panel `--bg-soft`.
- **Inspiración:** FAQ con introducción `sticky` de Squareshot y Becore; cierre a pantalla completa de Thebe
  Magugu; fundidos con máscara de Selva del Rey.
- **Implementación:** `<details name="faq">` (acordeón exclusivo nativo) con `interpolate-size: allow-keywords` y
  `::details-content` para animar la altura donde haya soporte; contador con el evento `toggle`. Columna
  `position: sticky; top: calc(var(--header-h) + 24px)`. Mantener el JSON-LD de FAQ que `Layout` ya genera con
  `faqItems`.
- **Móvil:** una sola columna, sin fijado; el contador va junto al título.
- **Movimiento reducido:** apertura instantánea.

### Extra · «Texto que se enciende» (puente de problema)

Pieza corta para sustituir `Problems` + `Benefits` (que hoy son 9 tarjetas): la frase "Tu equipo no debería pasar
el día subiendo productos." a gran tamaño, en gris tenue, que se enciende palabra por palabra con el scroll; al
terminar, los seis problemas de `problems` aparecen tachándose uno a uno y los tres beneficios quedan como remate.
Inspirado en el manifiesto de Oflyn. Dos capas de texto (la segunda con `aria-hidden`) y `clip-path` o
`background-clip: text` con un degradado desplazado por `--p`. En móvil igual; con movimiento reducido, texto
encendido completo y lista estática.

### Combinaciones sugeridas para la fase 2

| Recorrido | Hero | Cuerpo | Carácter |
|---|---|---|---|
| **A · Demostrativo** (recomendado) | 1 «De tu foto a la ficha» | Extra → 5 «Cuatro reglas» → 6 «Ficha pieza por pieza» → 7 «Lookbook» → 8 → 9 → 10 | Prueba el servicio con el par real antes/después. El más claro para tráfico frío de correo |
| **B · Editorial** | 2 «Portada» | 7 «Lookbook» → 5 → 8 → 9 «Etiqueta» → 10 | El más cercano a una revista de moda; depende de la calidad de las fotos |
| **C · Operativo** | 4 «Hoja de contactos» | Extra → 6 → 5 → 8 → 9 → 10 | Subraya volumen y variantes; bueno para quien ya tiene catálogo grande |

Escenas fijadas por recorrido: A usa tres (5, 6 y 8 en escritorio); si se siente pesado, pasar la 8 a su versión
con `scroll-snap`.

---

## 3. Dos direcciones de estilo para unificar las cuatro páginas interiores

Ambas respetan el sistema actual: `#0e0e10`, paneles `#151518`/`#1c1c21`, acento `#e80048` (tinte `#ff8c95` en
texto), Plus Jakarta Sans 500 y Manrope, filetes de 1px, sin sombras, radios de 2–6px, botones píldora.

### Dirección 1 · «Edición» (cada página es un número de revista)

- **Idea:** el home es el set donde se produce; las páginas interiores son las publicaciones que salen de él. Cada
  página interior se trata como un número: portada, sumario, capítulos numerados, colofón.
- **Elementos fijos en las cuatro páginas:**
  - *Folio:* una línea superior con filete bajo la cabecera: "N.º 02 · SHEIN · Gestión de catálogo" a la izquierda
    y el índice de capítulos a la derecha (LIVE = 01, SHEIN = 02, Mercado Libre = 03, TikTok Shop = 04, respetando
    que LIVE va primero).
  - *Capítulos:* cada sección abre con número grande en contorno (01, 02…) y etiqueta en mayúsculas con tracking
    amplio: el patrón `eyebrow` actual, llevado al extremo.
  - *Escala tipográfica de dos extremos:* titulares a `clamp(3rem, 9vw, 8.5rem)` y etiquetas a 11–12px. Menos
    tamaños intermedios que hoy.
  - *Fotos a sangre o a media página*, con pie centrado mínimo; nunca dentro de tarjeta.
  - *Transiciones:* cortinas y persianas `clip-path: inset()` con el `--ease` existente; View Transitions de Astro
    entre las cuatro páginas para que el folio y la foto de portada "viajen".
- **Qué cambia por página:** la forma del marco (coincide con la propuesta "una proporción por canal" de la
  sesión de Mercado Libre: LIVE 9:16, SHEIN 3:4, Mercado Libre cuadrado, TikTok Shop cuadrado + tira vertical) y
  la foto de portada. El color no cambia: el carmesí sigue siendo el único acento.
- **Vínculo con el home:** Anton solo en la palabra de portada de cada número (como en el hero 3D) y el muro de
  fotos del final del recorrido 3D como origen visual de las portadas.
- **Referencias:** Thebe Magugu, Morrow, Almada Label, Oflyn, Enigma.
- **Riesgo:** exige buenas fotos en todas las páginas; donde el material sea flojo (objetos de Mercado Libre) hay
  que cuidar el recorte.

### Dirección 2 · «Mesa de luz» (el estudio visto desde arriba)

- **Idea:** si el home es el set en 3D, las páginas interiores son la mesa de trabajo donde se revisa el material:
  hojas de contacto, marcos de recorte, cotas, etiquetas, marcas de registro. Más técnica y operativa que
  editorial; habla de proceso y criterio.
- **Elementos fijos en las cuatro páginas:**
  - *Retícula visible:* líneas de 1px muy tenues (`--line`) que cruzan la página como guías, con marcas de recorte
    en las esquinas de cada bloque (cuatro "L" de 10px dibujadas con degradados lineales, sin imágenes).
  - *Anotaciones:* cotas con flechas, proporciones ("3:4", "1:1", "9:16"), numeración de fotograma, estados
    ("Recibida", "En edición", "Publicada") en mayúsculas pequeñas. Opcionalmente en `ui-monospace` del sistema
    solo para esos metadatos (no agrega fuentes).
  - *Fotos como copias:* con un margen fino claro de 1px y numeración; se pueden apilar, ordenar en hoja de
    contactos o ampliar.
  - *Luz como acento:* el carmesí aparece como la línea que "escanea" (cortina del antes/después, barra de
    progreso del proceso, trazo que recorre un borde), el eco del aro de luz y el neón del set 3D.
  - *Interacción:* arrastrar, comparar y ordenar antes que solo mirar: deslizadores antes/después, pilas que se
    abren, tiras con `scroll-snap`.
- **Qué cambia por página:** el objeto sobre la mesa. SHEIN: hoja de contactos de moda y etiqueta de prenda.
  Mercado Libre: ficha técnica y fondo blanco. TikTok Shop: tira vertical y miniaturas de video. LIVE: escaleta y
  monitor (compatible con la dirección "Señal" de la sesión de TikTok LIVE).
- **Vínculo con el home:** continúa `ChannelPhone` (ropa → ficha por canal), que ya es una demostración de mesa de
  trabajo, y reutiliza el patrón de variantes con muestras de color.
- **Referencias:** Elina Kustlyvy, Sease, Permian, Sail Racing, Squareshot, Selva del Rey.
- **Riesgo:** si se abusa de guías y cotas puede verse como plantilla de software, que es justo lo que `CLAUDE.md`
  pide evitar; usar las anotaciones solo donde demuestran una regla real.

### Recomendación

**«Mesa de luz» como sistema y «Edición» como tono de portada.** La mesa de luz deja que cada página demuestre su
servicio con material real e interacción, y encaja con las propuestas de las otras sesiones (una proporción por
canal, un script de scroll compartido). De «Edición» conviene tomar tres cosas para las cuatro páginas: el folio
numerado, la escala tipográfica de dos extremos y las fotos a sangre con pie mínimo.

---

## 4. Notas para la fase 2

- **Activo clave:** los pares `manglar-sueter-basico-prenda-*` → `-shein-*` son el único antes/después real.
  Conviene verificar con el usuario que la foto "prenda" puede mostrarse como "lo que nos envías" (es así como la
  usa `ChannelPhone`).
- **Aviso de IA:** donde se muestre un antes/después, mantener visible la línea que ya existe en `PhotoGuide`
  ("Algunas imágenes pueden prepararse con apoyo de IA; siempre se revisan y te lo informamos").
- **`marketplacePages.shein`** existe en `site.ts` pero, según su comentario, solo lo usa un borrador; la página
  actual pasa sus textos por props. La fase 2 puede mover los textos de SHEIN a datos para igualar a las otras.
- **Patrón de variantes:** `gallery-lab/` + `LabBanner` ya sirve para apilar alternativas con un rótulo; reutilizar.
- **Rendimiento:** ninguna propuesta necesita WebGL ni librerías. El costo está en las imágenes: `loading="lazy"`
  salvo el hero, `fetchpriority="high"` en la primera, y `sizes` reales en las fotos a sangre.
- **Accesibilidad:** comparador con `<input type="range">`; puertas y etiquetas como enlaces o botones reales;
  capas duplicadas de texto con `aria-hidden`; contraste de texto con `#ff8c95`, no con `#e80048`.
- **Limitación de esta investigación:** en algunos sitios con WebGL (Oflyn, Permian, Elina Kustlyvy, Enigma) el
  navegador de trabajo mostró el cargador más que la experiencia completa; sus técnicas se describen a partir del
  DOM y los estilos calculados. Las fechas de premio vienen de la ficha de cada sitio en Awwwards.

### Sitios visitados (20)

Thebe Magugu, Sease Point of View, Oflyn, Permian, Atticus Finch Clothing, Almada Label, Morrow, Davaris Textiles,
Polène, Jacquemus, Aimé Leon Dore, Deadly Ponies, Elina Kustlyvy, Pixelz, Squareshot, Studio Size, Selva del Rey,
Enigma, Becore, Sail Racing. (Además se consultaron los listados de Awwwards de moda y ecommerce para elegirlos;
moreli.xyz, un estudio de foto con modelo remoto listado en Awwwards, ya no está en línea.)
