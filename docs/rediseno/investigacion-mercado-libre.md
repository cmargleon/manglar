# Investigación de rediseño — `/mercado-libre/`

Fase 1 (solo investigación). Territorio: comercio, logística, operaciones y servicios B2B con narrativa visual; páginas que explican un proceso con scroll; agencias premiadas; tablas de precios y comparadores.

Fecha de las visitas: 10 de diciembre de 2026. No se copió texto ni assets de ningún sitio: aquí solo se describen ideas y técnicas.

---

## 0. Punto de partida

**Qué es hoy la página.** `src/pages/[marketplace].astro` apila ocho bloques genéricos: `Hero` (ficha de suéter navideño con muestras de color) → `Benefits` (3 tarjetas con ícono) → `PhotoGuide` (4 reglas + 4 fotos + lista de ficha) → `Process` (5 pasos + línea Mes 1 / Mes 2) → `CtaBand` (disponibilidad) → `Pricing` (3 planes) → `Faq` → `Contact`.

**Problemas que el rediseño debe resolver.**

1. El hero no habla de Mercado Libre: muestra un suéter navideño con categoría de moda, que es el producto de SHEIN. La página de Mercado Libre debería abrir con *objetos* (termo, prensa francesa, carrito, mancuerna), que es lo que hay en `photoGuides['mercado-libre'].examples`.
2. Toda la página es "título + rejilla de tarjetas". No hay ningún momento con la densidad visual del home (hero 3D, `ChannelPhone`).
3. El mensaje central de la página ("ordenado categoría por categoría", atributos, variantes, ficha técnica) es texto; nunca se *ve* una ficha ordenándose.
4. La condición más delicada (Mercado Libre entra desde el mes 2, en planes de 2+ marketplaces, no garantizado) está repartida entre `Process`, `CtaBand` y la FAQ. Debería tener un lugar único y claro.
5. En `Pricing` nada indica qué planes incluyen Mercado Libre (Esencial es solo SHEIN).

**Material real disponible para esta página** (`src/assets/images/`):

| Uso | Archivos |
|---|---|
| Foto del cliente (antes) | `manglar-termo-referencia`, `manglar-sueter-basico-prenda-{oliva,negro,azul,crema}` |
| Portada fondo blanco para Mercado Libre | `manglar-termo-ml-1`, `manglar-sueter-basico-ml-{color}` |
| Secundarias Mercado Libre | `manglar-termo-ml-3` (escala en la mano), `manglar-galeria-botella-deportiva` (en uso), `manglar-sueter-basico-ml-{color}-34` |
| Ejemplos de categoría hogar/deporte | `manglar-galeria-carrito-organizador`, `-prensa-francesa-cafe`, `-mancuerna-fitness`, `-botella-deportiva` |
| Video | `public/videos/manglar-galeria-demo-{botella-deportiva,mancuerna-fitness,prensa-francesa-cafe}.mp4` |

Hay un par antes/después completo (termo: referencia → portada blanca → en uso → escala) y cuatro variantes de color de un suéter con su foto de Mercado Libre. Con eso alcanzan todos los conceptos de abajo sin producir fotos nuevas.

**Restricciones de contenido que condicionan el diseño** (de `CLAUDE.md`):

- Sin logotipos ni colores de marca de Mercado Libre, sin imitar su interfaz. Las fichas de ejemplo son esquemáticas, con la etiqueta "Ejemplo ilustrativo" (ya se usa en `Hero.astro`).
- Sin contadores, porcentajes ni cifras de resultado. Varias referencias usan números animados; aquí se sustituyen por *estado* (campo completo / pendiente), nunca por rendimiento.
- La IA solo aparece como apoyo para imágenes, con el aviso que ya trae `PhotoGuide`.
- Mes 1 = SHEIN. Mercado Libre desde el mes 2, no garantizado; la fecha depende del catálogo.

---

## 1. Referencias

Cómo se midió: en cada sitio se ejecutó una sonda en el navegador que cuenta elementos `position: sticky` (y la altura de su contenedor en múltiplos de pantalla), `canvas`, `video`, `svg`, usos de `clip-path`, reglas CSS con `animation-timeline` y presencia de scroll suavizado (clase `.lenis`). "Alto" = altura total del documento en pantallas. Donde digo "medido" es un dato de la sonda; el resto es descripción de lo observado.

### 1.1 Comercio, logística y operaciones

**1. Terminal Industries** — https://terminal-industries.com/ (Awwwards SOTD, 29 may 2025, categoría Business & Services)
- *Notable:* un sistema operativo para patios de carga contado como cine industrial. Abre con un tráiler a contraluz que avanza con el scroll mientras el titular se va completando en tres frases.
- *Técnica (medido):* hero fijado de 3 pantallas (`sticky` de 1 pantalla dentro de un contenedor de 2 304 px) con una capa `sequence-background-wrapper`: secuencia de imágenes pintada en un `canvas` según el progreso. Más abajo, una foto cenital `sticky` con una máscara SVG (`svg-mask`, esquina recortada con muesca) que permanece mientras los beneficios pasan al lado; cada beneficio se atenúa al salir. Rejilla de logos con filetes de 1 px. Alto 20 pantallas, scroll suavizado.
- *Para Manglar:* (a) el selector de tres caminos numerados ("un problema / pocos sitios / toda la red") es el mismo esquema que nuestros tres planes; (b) la foto fija con máscara y texto que corre al lado es la forma correcta de la guía de fotos; (c) la calculadora se descarta (son cifras de resultado).

**2. Flexport** — https://www.flexport.com/
- *Notable:* el hero no es una ilustración: es el producto real incrustado, con la invitación a hacer clic para explorarlo. Servicios explicados como capítulos (marítimo, aéreo, aduanas).
- *Técnica (medido):* **el sitio está hecho en Astro** (scripts `*.astro_astro_type_script`). Sin `sticky`; 70 elementos con `clip-path` (marcos biselados, revelados), 3 `canvas` (mapa/globo), 450 SVG, 1 regla `animation-timeline`. Alto 16 pantallas.
- *Para Manglar:* prueba de que este nivel de acabado sale de Astro sin framework de UI. La idea de "hero = el entregable real, manipulable" se traduce en un hero donde el visitante manipula una ficha.

**3. Zipline** — https://www.zipline.com/
- *Notable:* logística contada con casi nada: un objeto pequeño sobre un fondo enorme y titulares en mayúsculas de dos o tres palabras.
- *Técnica (medido):* 32 pantallas, scroll suavizado, 3 videos, cero `sticky` (el fijado se hace con transformaciones). Los titulares están duplicados en el DOM (versión accesible + versión partida por líneas para animar cada renglón).
- *Para Manglar:* el objeto aislado sobre un campo vacío es exactamente la "foto principal en fondo blanco". Y el patrón de titular partido por líneas ya existe en `Hero.astro` (`hero__title-line`).

**4. ShipBob** — https://www.shipbob.com/ (contraejemplo)
- *Notable:* es el estándar del sector: hero con formulario, pestañas por categoría de producto, rejilla de servicios.
- *Técnica (medido):* 12 pantallas, sin `sticky` útil, sin `canvas`, 1 video, 6 SVG.
- *Para Manglar:* es casi la estructura actual de nuestra página. Sirve para ver qué hay que dejar atrás, y deja una idea rescatable: las pestañas por tipo de producto (ropa / hogar / deporte) para cambiar el ejemplo mostrado.

**5. Shopify Editions Winter '26** — https://www.shopify.com/editions/winter2026
- *Notable:* más de cien novedades de comercio organizadas como un libro por capítulos (Online, Retail, Checkout, Operations, B2B, Shipping…), con un fondo vivo continuo detrás de todo.
- *Técnica (medido):* 44 pantallas. Un `canvas` `sticky` ocupa toda la página como telón (contenedor de 44,4 pantallas); encima, cada capítulo tiene su propia escena fijada (contenedores de 1,6 pantallas, `sticky top`). 12 videos, scroll suavizado.
- *Para Manglar:* un telón fijo + capítulos fijados cortos (1,5–2 pantallas, no más) es el ritmo correcto para una landing: se siente guiado sin secuestrar el scroll.

### 1.2 Producto B2B que explica un proceso con scroll

**6. Attio** — https://attio.com/
- *Notable:* la mejor referencia estructural para esta página. Un índice de cinco capítulos queda fijo a la izquierda; a la derecha, cada capítulo abre con una frase en dos tonos (afirmación en color pleno + continuación en gris) y debajo una maqueta que se arma: tabla que se llena, diagrama de nodos conectados por líneas, gráficas.
- *Técnica (medido):* `nav` `sticky` dentro de un contenedor de 6 836 px (≈ 9 pantallas), con el capítulo activo marcado por un filete vertical. Todo el bloque vive dentro de un marco de filetes de 1 px con fondo de puntos. Hero con tres capas `sticky` superpuestas. 393 SVG, 2 `canvas`, 1 regla `animation-timeline`.
- *Para Manglar:* coincide casi literalmente con nuestro sistema (filetes de 1 px, sin sombras). Se adapta a "Qué hacemos": Atributos y variantes / Imágenes adaptadas / Publicación y seguimiento.

**7. Ramp** — https://ramp.com/
- *Notable:* una sola escena fijada cuenta el argumento de venta: primero cinco sistemas sueltos y desordenados; al avanzar, las piezas se acomodan en una sola interfaz y el titular cambia.
- *Técnica (medido):* `sticky` de 0,9 pantallas en contenedor de 3 pantallas; fragmentos de interfaz posicionados en absoluto que interpolan posición y opacidad con el progreso. 9 `canvas` (fondos de partículas), 44 `clip-path`, 1 regla `animation-timeline`. También tiene un recomendador ("ver recomendaciones para tu negocio").
- *Para Manglar:* es el concepto "la ficha que se arma": datos dispersos del cliente (hoja de cálculo, fotos sueltas, medidas) que convergen en una publicación ordenada.

**8. Stripe Payments** — https://stripe.com/payments
- *Notable:* el hero es una pantalla de cobro compuesta en vivo; debajo, una subnavegación por secciones acompaña toda la página.
- *Técnica (medido):* 26 pantallas, 488 SVG, subnavegación `sticky` con anclas, rejilla de precios con cabecera fija, 1 `canvas`, 17 `clip-path`.
- *Para Manglar:* la subnavegación fija de sección (Fotos · Ficha · Proceso · Planes · Preguntas) es barata y da orientación en una página larga.

**9. Linear** — https://linear.app/
- *Notable:* tema oscuro casi idéntico al nuestro. Cada sección abre con un titular en dos tonos y una maqueta grande con rejilla tenue.
- *Técnica (medido):* 11 pantallas, **sin `canvas`, sin video, sin `sticky`**: todo son 155 SVG y 5 reglas `animation-timeline` (animación nativa ligada al scroll).
- *Para Manglar:* demuestra que el acabado premium en oscuro no necesita WebGL. Es el techo de complejidad razonable para las páginas interiores.

**10. Mercury** — https://mercury.com/
- *Notable:* banca para empresas con un botón "abrir demo" en el hero y secciones de producto recortadas con formas.
- *Técnica (medido):* 15 pantallas, 31 `clip-path`, 2 reglas `animation-timeline`, 2 `canvas`, barra de acción `sticky` al pie.
- *Para Manglar:* la barra inferior fija con la llamada a la acción es útil en móvil (WhatsApp siempre a un toque).

**11. Apple — AirPods Pro 3** — https://www.apple.com/mx/airpods-pro/
- *Notable:* el patrón de referencia de "objeto que se transforma": el producto gira, se abre, se acerca, y cada estado explica una función.
- *Técnica (medido):* 47 pantallas, 13 videos, 66 `clip-path`, 3 reglas `animation-timeline`, navegación local `sticky`. Los cambios de estado son videos cortos y recortes animados, no 3D en vivo.
- *Para Manglar:* el home ya usa este lenguaje en la variante A de la galería ("marco que se expande"). Aquí: el recuadro blanco de la foto principal que crece o se recorta.

### 1.3 Agencias y estudios premiados

**12. Malvah** — https://www.malvah.co/ (Studio of the Year 2025 en Awwwards)
- *Notable:* el estudio se presenta con muy pocos elementos y mucha tipografía; la lista "qué hacemos" queda fija mientras pasan los trabajos.
- *Técnica (medido):* 10 pantallas, scroll suavizado, seis `sticky` simultáneos (título en contenedor de 2,9 pantallas, tira de miniaturas, lista de servicios), 8 videos, 1 `canvas`, precarga con porcentaje. (Solo alcancé a ver la pantalla de carga en captura; la estructura sale de la sonda.)
- *Para Manglar:* varias piezas pequeñas fijadas a la vez (título + lista + miniaturas) dan sensación de "tablero" sin animaciones pesadas.

**13. Basement Studio** — https://basement.studio/
- *Notable:* "Capacidades" como cuatro columnas que se van apilando.
- *Técnica (medido):* cuatro bloques `sticky` con el mismo `top` (6,7 rem) dentro de un contenedor de 2 pantallas: cada tarjeta cubre a la anterior. 3 `canvas`, 8 pantallas.
- *Para Manglar:* tarjetas apiladas con `sticky` = cero JavaScript. Sirve para los 5 pasos del proceso en móvil.

**14. Locomotive** — https://locomotive.ca/en
- *Notable:* el titular del hero se construye palabra por palabra; el resto es un listado de trabajos muy sobrio.
- *Técnica (medido):* 7 pantallas, scroll suavizado, 2 `canvas`, 1 video; el texto del hero existe en estados incrementales en el DOM.
- *Para Manglar:* la ruta de categoría que se escribe nivel por nivel ("Hogar › Cocina › Cafeteras › Prensas francesas") usa este mismo recurso.

**15. Cuberto** — https://cuberto.com/
- *Notable:* servicios como acordeón tipográfico grande; videos que acompañan al cursor.
- *Técnica (medido):* 12 pantallas, 11 videos, 8 `<details>` nativos para servicios, scroll suavizado.
- *Para Manglar:* `<details>` nativo con buena tipografía es suficiente para FAQ y para la lista de reglas en móvil.

**16. Obys** — https://obys.agency/
- *Notable:* el inicio es un índice: solo nombres de proyecto en lista, la imagen aparece al señalar.
- *Técnica (medido):* 40 `clip-path` (revelados de imagen), 1 `canvas`, página de una pantalla con scroll virtual. (Cargó parcialmente en mi sesión.)
- *Para Manglar:* índice tipográfico + vista previa: ya está en la variante B de la galería del home; se reutiliza para las reglas de foto.

**17. Lusion** — https://lusion.co/
- *Notable:* todo el sitio es una escena WebGL continua.
- *Técnica (medido):* 3 `canvas`, altura de documento de 1 pantalla (scroll virtual).
- *Para Manglar:* referencia del extremo que **no** conviene en páginas interiores: el home ya gasta ese presupuesto en `HeroWorld`.

**18. Igloo Inc** — https://www.igloo.inc/ (Site of the Year 2024 en Awwwards)
- La visité pero no se renderizó en mi navegador (documento vacío sin WebGL activo: 0 `canvas`, 0 texto). Lo anoto como advertencia práctica: un sitio que depende por completo de WebGL puede quedar en blanco. Refuerza la regla del proyecto de tener siempre un hero estático de respaldo.

### 1.4 Precios y comparadores

**19. Linear — Pricing** — https://linear.app/pricing
- *Notable:* cuatro planes arriba y, debajo, una comparación por filas agrupadas ("Core", "Features"…) donde solo hay nombre de fila, palomita o guion. Nada de cajas.
- *Técnica (medido):* cabecera de planes `sticky` dentro de un contenedor de 5,1 pantallas; filas separadas por filetes; 3 reglas `animation-timeline`.
- *Para Manglar:* tabla de filas con filetes, tema oscuro: encaja sin tocar el sistema visual.

**20. Vercel — Pricing** — https://vercel.com/pricing
- *Notable:* tres tarjetas resumidas y después el detalle por categorías plegables, con la cabecera de planes siempre visible.
- *Técnica (medido):* 16 `<details>`, cabecera `sticky` en un contenedor de 16,4 pantallas, índice lateral `sticky`. 21 pantallas.
- *Para Manglar:* nuestro detalle es corto (4 incluidos + 3 canales), así que basta una sola tabla, pero la cabecera fija y el plegado por grupo son el patrón correcto para móvil.

### 1.5 Lo que se repite en los mejores

- **Fijados cortos.** Las escenas fijadas útiles duran de 1,5 a 3 pantallas (Terminal 3, Ramp 3, Shopify 1,6, Basement 2). Solo las páginas de producto de consumo se permiten 40+.
- **`position: sticky` hace casi todo el trabajo.** La animación ligada al scroll nativa (`animation-timeline`) ya está en producción en Linear, Apple, Mercury, Ramp, Attio, Vercel y Flexport.
- **SVG y filetes por encima de WebGL** en B2B (Linear: cero `canvas`; Attio y Stripe: cientos de SVG).
- **Titular en dos tonos:** afirmación en color pleno + continuación en gris, en un mismo párrafo (Linear, Attio).
- **El entregable real como imagen del hero** (Flexport, Stripe, Mercury), no una ilustración.

---

## 2. Conceptos de sección para `/mercado-libre/`

Convenciones técnicas comunes a todos (para no repetirlas):

- **Progreso de scroll.** Un único script compartido (`src/scripts/scroll-progress.ts`, ~30 líneas) que, para cada `[data-progress]`, escribe una variable CSS `--p` (0 a 1) con `IntersectionObserver` + `requestAnimationFrame`. Todo lo demás es CSS: `transform`, `opacity` y `clip-path` calculados con `calc()` sobre `--p`. Donde exista soporte, se puede sustituir por `animation-timeline: view()` dentro de `@supports`, pero la variable `--p` es la base porque funciona en todos los navegadores.
- **Fijado.** Contenedor alto (`min-height: 200–300svh`) con un hijo `position: sticky; top: var(--header-h); height: calc(100svh - var(--header-h))`.
- **Reduced motion.** Con `prefers-reduced-motion: reduce` el contenedor pierde la altura extra y el `sticky`, `--p` se fija en 1 (estado final) y los pasos se muestran apilados. Es el mismo criterio que ya sigue `data-reveal`.
- **Móvil.** Ningún fijado supera 2 pantallas; por debajo de 768 px los diseños de dos columnas pasan a una, con el visual fijo arriba (40–45 svh) y el texto corriendo debajo.
- **Imágenes.** `astro:assets` (`<Picture>` AVIF/WebP) como en `PhotoGuide.astro`; nada de fuentes nuevas ni dependencias.
- **Motivo propio de la página:** el **recuadro blanco**. En un sitio de fondo `#0e0e10`, la foto principal de Mercado Libre (producto centrado sobre blanco puro) es el único blanco pleno de la página. Se usa como firma visual, con moderación: uno por pantalla.

### Héroes (tres alternativas)

#### H1 · "La ficha que se arma"

- **Contenido real:** hero (`eyebrow`, `title`, `subtitle`, `cta`) + adelanto de los tres beneficios.
- **Cómo se ve y se mueve:** a la izquierda, el titular. A la derecha, al cargar, las piezas de un producto están dispersas y ligeramente giradas: la foto del termo tal como la manda el cliente (`manglar-termo-referencia`), un renglón de hoja de cálculo con medidas, etiquetas sueltas ("1 L", "Azul", "Acero"). Con el primer tramo de scroll (hero fijado 1,6 pantallas) cada pieza viaja a su sitio dentro de una ficha esquemática delimitada por filetes: la foto pasa a ser la portada en fondo blanco (fundido cruzado a `manglar-termo-ml-1`), el renglón se parte en campos (Título, Categoría, Atributos, Variantes), las etiquetas caen en "Ficha técnica". Al terminar, la barra superior de la ficha cambia de "Borrador" a "Lista para publicar" y aparece la etiqueta "Ejemplo ilustrativo".
- **Inspiración:** Ramp (piezas dispersas que convergen en una sola interfaz), Stripe y Flexport (el entregable como hero).
- **Implementación:** nuevo `HeroAssemble.astro`. Cada pieza es un elemento con `--from-x`, `--from-y`, `--from-r` en `style`; su `transform` es `translate(calc(var(--from-x) * (1 - var(--p))), …) rotate(calc(var(--from-r) * (1 - var(--p))))`. El fundido referencia → portada son dos `<Image>` superpuestas con `opacity` ligada a `--p`. Sin `canvas`. La ficha reutiliza las clases `.sheet` existentes.
- **Móvil:** sin fijado. La ficha ya armada aparece bajo el titular y las piezas hacen una única entrada escalonada (animación CSS de 600 ms al cargar).
- **Reduced motion:** ficha armada, estática, sin estado disperso.
- **Riesgo:** es el más laborioso de afinar (posiciones de origen por breakpoint). Es también el que mejor cuenta "ordenado categoría por categoría".

#### H2 · "Fondo blanco" (el recuadro como protagonista)

- **Contenido real:** hero + primera regla de la guía ("Foto principal en fondo blanco").
- **Cómo se ve y se mueve:** composición tipográfica y sobria. El titular ocupa el ancho en dos líneas, en dos tonos (la segunda parte en `--text-muted`). Debajo o al lado, un recuadro blanco cuadrado con el termo centrado (`manglar-termo-ml-1`), rodeado de marcas de registro y cotas hechas con filetes (indicando centrado y margen, sin números). Sobre el recuadro corre una ruta de categoría que se escribe nivel por nivel ("Deportes › Hidratación › Termos") y después rota entre los objetos disponibles: termo → prensa francesa → mancuerna → carrito, cambiando foto y ruta a la vez. Al hacer scroll, el recuadro se encoge y viaja a su lugar en la sección siguiente (la guía de fotos), enlazando hero y contenido.
- **Inspiración:** Zipline (objeto pequeño en campo vacío, titular mínimo), Locomotive (texto que se construye por niveles), Apple (el objeto que cambia de estado).
- **Implementación:** `HeroTile.astro`. Rotación de producto con el mismo patrón de temporizador + `IntersectionObserver` que ya tiene `Hero.astro` (pausa al interactuar o al salir de pantalla). La ruta se escribe con `clip-path: inset(0 calc(100% - var(--w)) 0 0)` por nivel, sin partir el texto en letras (accesible: el texto completo está en el DOM). El viaje del recuadro hacia la sección siguiente es opcional y se resuelve con `view-transition-name` solo si se quiere; la versión base es un simple desvanecido.
- **Móvil:** recuadro primero (ancho completo menos márgenes), titular después; la rotación de productos responde también al deslizamiento horizontal, como el hero actual.
- **Reduced motion:** un solo producto fijo (termo), ruta escrita completa.
- **Riesgo:** bajo. Es el más rápido de construir y el más distinto de las otras tres páginas interiores.

#### H3 · "De tu foto a la portada" (cortina antes/después)

- **Contenido real:** hero + promesa del servicio de imagen.
- **Cómo se ve y se mueve:** un marco grande a sangre parcial muestra una sola escena partida por una línea vertical carmesí con manija: a la izquierda, la foto tal como llega del cliente (`manglar-termo-referencia`); a la derecha, la misma pieza ya como portada en fondo blanco (`manglar-termo-ml-1`). La cortina arranca al 85 % y, con el scroll (fijado 1,5 pantallas), se desliza hasta el 15 %. El visitante también puede arrastrarla. En cada lado, una etiqueta en mayúsculas: "Como nos llega" / "Como se publica". Debajo, una tira de miniaturas con las secundarias (en uso, escala en la mano) que se encienden cuando la cortina termina. Pestañas "Objeto / Ropa" cambian el par (suéter: `sueter-basico-prenda-*` → `sueter-basico-ml-*`).
- **Inspiración:** Apple (recortes animados que cambian el estado del producto), Terminal (imagen fija con máscara), ShipBob (pestañas por tipo de producto).
- **Implementación:** `HeroWipe.astro`. Dos imágenes apiladas; la superior con `clip-path: inset(0 0 0 calc(var(--cut) * 1%))`. `--cut` lo mueve el scroll y, si el usuario interviene, un `<input type="range">` invisible superpuesto (accesible por teclado, con `aria-label`), que a partir de ese momento manda sobre el scroll. Sin librerías.
- **Móvil:** sin fijado; la cortina hace un vaivén automático una sola vez al entrar en pantalla y después queda en manos del dedo. `touch-action: pan-y` para no bloquear el scroll vertical.
- **Reduced motion:** las dos fotos lado a lado, sin cortina.
- **Riesgo:** medio. Coherente con `ChannelPhone` del home (misma historia: la foto que envías → cómo queda), así que hay que cuidar que no parezca repetición; aquí es a pantalla grande y sin marco de celular.

### Secciones interiores

#### 4 · "Índice fijo de lo que hacemos" (beneficios)

- **Contenido real:** `benefitsTitle`, `benefitsLead` y los tres `benefits` (Atributos y variantes / Imágenes adaptadas / Publicación y seguimiento).
- **Cómo se ve y se mueve:** bloque enmarcado por filetes. Columna izquierda fija con los tres nombres; el activo lleva un filete vertical carmesí. A la derecha, cada beneficio es un panel de una pantalla con su frase en dos tonos y una maqueta esquemática que se completa al entrar:
  - *Atributos y variantes:* una tabla de ficha técnica cuyos renglones pasan de "—" a su valor, uno por uno; debajo, cuatro muestras de color que se agrupan en una sola publicación.
  - *Imágenes adaptadas:* la misma foto con tres marcos de recorte que se ajustan (cuadrado para portada, detalle, escala).
  - *Publicación y seguimiento:* una lista corta de estados (Preparada → Publicada → Revisada) con un punto que avanza. Sin cifras.
- **Inspiración:** Attio (índice fijo + marco de filetes + maquetas que se arman), Linear (titular en dos tonos).
- **Implementación:** `BenefitsIndex.astro`. `nav` con `position: sticky`; el activo se marca con `IntersectionObserver` sobre los paneles (`rootMargin: -45% 0px -45% 0px`). Las maquetas son HTML + SVG en línea; su animación se dispara con la clase `is-in` (transiciones con `transition-delay` por renglón). Enlaces del índice con ancla real, navegables por teclado.
- **Móvil:** el índice se convierte en una barra de tres pestañas fija bajo el encabezado; los paneles van uno debajo de otro.
- **Reduced motion:** maquetas en estado final; el índice sigue marcando la posición (no es movimiento).

#### 5 · "Inspector de la foto principal" (guía de fotos)

- **Contenido real:** `photoGuides['mercado-libre']`: título, texto, las cuatro `photoRules` y las cuatro fotos de `examples`.
- **Cómo se ve y se mueve:** sección fijada de unas 2,5 pantallas. Al centro-izquierda queda fija una publicación esquemática: portada grande en recuadro blanco y, a un lado, la columna de miniaturas. A la derecha corren las cuatro reglas numeradas. Cada regla activa cambia lo que se resalta, con una línea guía de 1 px que une el texto con la zona señalada:
  1. *Fondo blanco:* el recuadro se ilumina y aparecen las marcas de centrado; un instante antes se ve la versión "incorrecta" (con texto y borde) tachada.
  2. *Buena resolución:* una lupa circular amplía un detalle del producto (tapa del termo).
  3. *Secundarias que venden:* se encienden las miniaturas una a una (en uso, escala en la mano, contenido) y la portada cede su lugar a cada una.
  4. *Una foto por variante:* aparecen las cuatro muestras de color y la portada cambia con ellas (suéter básico en oliva, negro, azul, crema).
  Al salir del fijado, las cuatro fotos de `examples` forman una tira horizontal con su pie ("Producto en su espacio", "Producto en uso"…).
- **Inspiración:** Terminal (imagen fija con máscara + texto que corre y se atenúa), Apple (lupa y cambio de estado), Obys (lista que controla la imagen).
- **Implementación:** `PhotoInspector.astro` sustituye la mitad superior de `PhotoGuide.astro`. Paso activo con `IntersectionObserver`; el contenedor recibe `data-step="1..4"` y el CSS decide qué capa se ve. Lupa: segundo `<Image>` a mayor escala dentro de un círculo con `clip-path: circle()`. Líneas guía: un SVG absoluto con `stroke-dashoffset` animado. La versión "incorrecta" se construye con CSS sobre la foto real (texto y borde superpuestos), no requiere otra imagen.
- **Móvil:** la publicación esquemática queda fija arriba (45 svh) y las reglas pasan por debajo como tarjetas; sin líneas guía (el resaltado basta). La tira de ejemplos usa desplazamiento horizontal nativo con `scroll-snap`.
- **Reduced motion:** las cuatro reglas en rejilla 2×2, cada una con su recorte estático de la misma publicación.
- **Nota de contenido:** mantener al pie el aviso actual (lineamientos que cambian, apoyo de IA con revisión).

#### 6 · "La ficha, campo por campo" (reglas de ficha)

- **Contenido real:** las cuatro `listingRules` de Mercado Libre.
- **Cómo se ve y se mueve:** una ficha larga dibujada solo con filetes, con cuatro zonas: Título, Ficha técnica, Variantes, Descripción. Al entrar cada zona, su contenido se "escribe" y a la izquierda se marca la regla correspondiente:
  - *Título:* cuatro casillas etiquetadas (Producto · Marca · Modelo · Característica) que se llenan y se funden en un renglón.
  - *Ficha técnica:* renglones obligatorios marcados con un punto carmesí que se apaga al completarse.
  - *Variantes:* cuatro publicaciones separadas que se pliegan en una con selector de color.
  - *Descripción:* un párrafo donde un teléfono y un enlace aparecen tachados y se retiran.
  No hay barra de porcentaje ni "puntaje de calidad": solo campos completos o pendientes.
- **Inspiración:** Attio (tabla que se llena), Stripe (formulario compuesto como ilustración), Ramp (varias piezas que se pliegan en una).
- **Implementación:** `ListingSheet.astro`. HTML semántico (`<dl>` para la ficha técnica). Animaciones por clase `is-in` con retardos escalonados; el plegado de variantes es una transición de `grid-template-columns`. Sin fijado: es una sección de lectura normal, lo que da descanso entre el concepto 5 y el 7.
- **Móvil:** misma ficha a una columna; las reglas pasan a ser el encabezado de cada zona.
- **Reduced motion:** ficha completa desde el inicio.
- **Alternativa compacta:** si se elige H1 como hero, este concepto se reduce a una lista de cuatro renglones con filetes, porque H1 ya muestra la ficha armándose.

#### 7 · "Línea de trabajo" (proceso)

- **Contenido real:** los cinco `processSteps` + el encabezado actual de `Process`.
- **Cómo se ve y se mueve:** una línea horizontal de 1 px cruza la sección con cinco estaciones. Con el scroll (fijado de 2 pantallas) la línea se dibuja de izquierda a derecha en carmesí y un objeto pequeño —el recuadro blanco con el producto— se desplaza por ella, cambiando de estado en cada estación: foto suelta (Diagnóstico) → con etiquetas de alcance (Alcance) → foto en blanco + campos (Fotografías y fichas) → publicación (Publicación y revisión) → con una marca de actualización (Seguimiento). Bajo la línea, el texto de la estación activa a tamaño grande; las demás quedan en gris. La estación 2 se marca con una nota discreta: "Aquí definimos cuándo entra Mercado Libre".
- **Inspiración:** Shopify Editions (capítulos fijados cortos sobre un telón continuo), Flexport (el envío como recorrido), Zipline (un objeto pequeño que viaja).
- **Implementación:** `ProcessLine.astro`. Línea = SVG con `pathLength="1"` y `stroke-dashoffset: calc(1 - var(--p))`. El objeto viajero usa `offset-path` sobre el mismo trazado con `offset-distance: calc(var(--p) * 100%)` (con `translateX` como respaldo). Estación activa = `Math.round(--p × 4)` escrito como `data-step`. Los cinco pasos son una `<ol>` real.
- **Móvil:** la línea se vuelve vertical a la izquierda y los pasos son tarjetas `sticky` apiladas (patrón Basement: mismo `top`, cada una cubre a la anterior). Sin JavaScript para el apilado.
- **Reduced motion:** lista numerada estática con la línea completa.

#### 8 · "Mes 1, mes 2" (banda de disponibilidad)

- **Contenido real:** `page.availability` + los dos bloques de la línea de tiempo que hoy viven en `Process` + el botón de `CtaBand`.
- **Cómo se ve y se mueve:** un calendario horizontal de tres columnas hecho con filetes: **Mes 1**, **Desde el mes 2**, **Después**. Tres carriles, uno por canal. El carril de SHEIN está lleno desde el mes 1. El de Mercado Libre aparece como contorno punteado que comienza en la frontera del mes 2 y se rellena con un rayado diagonal (no un color pleno), con la leyenda "La fecha exacta se define según tu catálogo". El de TikTok Shop, igual pero atenuado. Al entrar en pantalla, los carriles se dibujan de izquierda a derecha; la frontera del mes 2 es una línea carmesí. A la derecha, el texto de disponibilidad y el botón "Solicitar diagnóstico".
- **Por qué importa:** convierte la condición más delicada de la página en algo que se entiende de un vistazo, y el rayado/punteado comunica "previsto, no garantizado" sin letra chica.
- **Inspiración:** Terminal ("empieza con un problema, crece a tu ritmo"), tablas de hoja de ruta de producto de Stripe y Linear.
- **Implementación:** `AvailabilityBand.astro`, sustituye a `CtaBand` en esta plantilla y permite quitar el bloque `.timeline` de `Process`. CSS Grid 3×3; rayado con `repeating-linear-gradient`; dibujado con `clip-path: inset(0 calc((1 - var(--p)) * 100%) 0 0)`. Accesible como tabla real (`<table>` con `<caption>`), con el estado de cada celda también en texto ("Incluido", "Se incorpora", "Según tu plan").
- **Móvil:** los carriles se apilan como tres renglones con dos estados cada uno (Mes 1 / Desde el mes 2); la leyenda queda bajo el renglón de Mercado Libre.
- **Reduced motion:** tabla completa sin dibujado.

#### 9 · "¿Cuántos canales?" (planes y precios)

- **Contenido real:** `plans`, `planIncludes`, `formatMXN`, enlaces de WhatsApp por plan.
- **Cómo se ve y se mueve:** arriba, un control de tres posiciones "1 · 2 · 3 marketplaces". En esta página abre en **2**, porque Mercado Libre requiere un plan con dos o más canales. Debajo, una tabla de filas con filetes y tres columnas (Esencial, Crecimiento, Expansión) cuya cabecera queda fija al hacer scroll:
  - Fila *Canales:* SHEIN ✓ ✓ ✓ · **Mercado Libre — ✓* ✓** · TikTok Shop — ✓* ✓ (el asterisco: "a elegir entre los canales de tu plan, desde el mes 2").
  - Filas de `planIncludes`: ✓ en las tres.
  - Fila *Precio:* "Desde $10,000 MXN / mes" · "A medida" · "A medida".
  - Fila de acción: botón por plan.
  La fila de Mercado Libre va resaltada con un fondo `--bg-soft` y un filete carmesí a la izquierda. Al mover el control, la columna correspondiente se ilumina y las otras bajan a 55 % de opacidad; si se elige 1, aparece una nota: "El plan Esencial cubre SHEIN. Para Mercado Libre, elige dos o más canales."
- **Inspiración:** Linear Pricing (filas con palomita o guion, cabecera fija, sin cajas), Vercel Pricing (resumen + detalle plegable), Terminal (tres caminos numerados según el tamaño de tu operación).
- **Implementación:** `PricingTable.astro`. `<table>` real con `<thead>` `sticky`. El control es un `<fieldset>` de tres `<input type="radio">`; el resaltado se resuelve en CSS puro con `:has()` (`.pricing:has(#canales-2:checked) [data-col="crecimiento"]`), sin JavaScript. Se elimina la foto de fondo (`PhotoBg`) para que la tabla respire.
- **Móvil:** la tabla pasa a tarjetas por plan; el control de canales queda fijo arriba y actúa como pestañas (solo se ve el plan elegido), con la fila de Mercado Libre siempre visible dentro de la tarjeta.
- **Reduced motion:** sin cambios (son cambios de estado, no animaciones); se quitan las transiciones de opacidad.
- **Nota:** conservar los eventos `data-track="plan_click"` existentes.

#### 10 · "Preguntas a un lado, diagnóstico al otro" (FAQ + contacto)

- **Contenido real:** las cuatro FAQ filtradas en la plantilla + `contactTitle`, `contactLead` y el formulario/WhatsApp de `Contact`.
- **Cómo se ve y se mueve:** una sola sección de cierre en dos columnas. Izquierda: las preguntas como lista tipográfica grande, numeradas, separadas por filetes; al abrir una, la respuesta se despliega debajo y el número pasa a carmesí. Derecha, fija mientras se recorren las preguntas: el bloque de diagnóstico, que empieza con tres preguntas de un toque en forma de píldoras —"¿Qué vendes?" (Hogar / Deporte / Moda / Otro), "¿Ya publicas en Mercado Libre?" (Sí / No), "¿Cuántos productos?" (rangos)— y arma con ellas el mensaje de WhatsApp. Debajo, el formulario actual como alternativa.
- **Inspiración:** Cuberto (acordeón tipográfico con `<details>`), Vercel (índice lateral fijo), Mercury (acción siempre visible), Ramp (recomendador de pocas preguntas).
- **Implementación:** `<details name="faq">` nativo (acordeón exclusivo sin JavaScript), con `interpolate-size: allow-keywords` para animar la altura donde exista soporte. Columna derecha con `position: sticky`. Las píldoras son `radio` dentro de un `<form>`; un script de ~15 líneas compone el texto y actualiza el `href` de `whatsappLink()`. Las respuestas no salen del navegador hasta que el visitante toca el botón, y el mensaje armado se muestra antes para que lo vea.
- **Móvil:** una columna: preguntas primero, diagnóstico después; barra inferior fija con el botón de WhatsApp desde que termina el hero (patrón Mercury).
- **Reduced motion:** el acordeón abre sin transición.
- **Nota:** el JSON-LD de FAQ que genera `Layout` no cambia (`faqItems` sigue igual).

### Combinaciones recomendadas

| Variante | Hero | Cuerpo | Carácter |
|---|---|---|---|
| **A · Técnica** (recomendada) | H2 "Fondo blanco" | 4 → 5 → 6 → 7 → 8 → 9 → 10 | Sobria, la más propia de Mercado Libre, la más rápida de construir |
| **B · Narrativa** | H1 "La ficha que se arma" | 5 → 7 → 8 → 9 → 10 (4 y 6 compactos) | Más espectáculo; un fijado fuerte arriba y otro en la guía |
| **C · Antes/después** | H3 "De tu foto a la portada" | 4 → 5 → 8 → 9 → 10 | La más visual; continuidad directa con `ChannelPhone` del home |

Presupuesto de fijado para cualquier variante: como máximo tres escenas fijadas en toda la página (hero, guía de fotos, proceso) y nunca dos seguidas.

---

## 3. Dos direcciones de estilo para unificar las cuatro páginas interiores

Las dos respetan el sistema actual: fondo `#0e0e10`, paneles `#151518` / `#1c1c21`, acento `#e80048` (tinte `#ff8c95` para texto), Plus Jakarta Sans 500 en titulares, Manrope en texto, filetes de 1 px, sin sombras, radios de 2–6 px y botones píldora.

### Dirección 1 · "Hoja técnica" (una proporción por canal)

**Idea.** Cada página interior es la hoja técnica de un canal, y cada canal tiene una **forma propia**, que es la proporción de su imagen principal:

| Página | Forma | De dónde sale |
|---|---|---|
| TikTok LIVE | Vertical 9:16 con esquinas redondeadas | La pantalla de la transmisión |
| SHEIN | Vertical 3:4 | La regla de foto de SHEIN |
| Mercado Libre | Cuadrado blanco | La foto principal en fondo blanco |
| TikTok Shop | Cuadrado limpio + tira vertical | Portada cuadrada + descubrimiento en feed |

Esa forma se repite en toda la página: es el marco del hero, la silueta de las viñetas numeradas, la máscara de las fotos y el indicador de progreso. Las cuatro páginas comparten esqueleto y solo cambia la forma.

**Lenguaje.**
- Retícula visible: columnas marcadas con filetes verticales muy tenues (`--line`), marcas de registro en las esquinas de los bloques, cotas sin números.
- Etiquetas en mayúsculas con tracking amplio (las `.eyebrow` actuales) numerando cada bloque: "02 — Fotos", "03 — Ficha".
- Titulares en dos tonos (`--ink` + `--text-muted`).
- Maquetas en SVG y HTML; cero WebGL en interiores. El carmesí solo aparece en el estado activo (filete, punto, palomita).
- Movimiento: dibujado de líneas, campos que se completan, recortes con `clip-path`. Corto y funcional.

**Relación con el home.** El home es el set de estudio donde se produce; las interiores son el expediente técnico de lo producido. El puente es explícito: el teléfono con ficha del hero 3D y de `ChannelPhone` es el mismo objeto que aquí se despliega en plano.

**A favor:** la más barata de construir y mantener, la más rápida de cargar, la más coherente con "filetes de 1 px, sin sombras". Da identidad distinta a cada página con una sola variable. **En contra:** menos espectacular que el home; hay que cuidar que no se sienta fría (se compensa con las fotos reales a buen tamaño).

**Conceptos de este informe que le corresponden:** H2, 4, 5, 6, 8, 9, 10.

### Dirección 2 · "El set continúa" (cinematográfica)

**Idea.** Las interiores son otras tomas del mismo estudio del home. Cada página abre con una escena fijada a pantalla casi completa, iluminada con la misma luz vino/carmesí del hero 3D, y el contenido avanza como una secuencia de planos.

**Lenguaje.**
- Fotografía real a sangre y a gran tamaño, con un degradado radial vino (`#e80048` muy atenuado sobre `#0e0e10`) que imita el aro de luz del set. Es un degradado de CSS, no una sombra.
- **El portal como transición:** el círculo que en el home revela el muro de fotos se reutiliza como transición entre secciones (`clip-path: circle()` que se abre con el scroll). En Mercado Libre, el portal se abre al blanco de la foto principal.
- Titulares más grandes y apretados en Plus Jakarta Sans. Anton sigue reservada al hero del home, como marca `CLAUDE.md`; si se quisiera llevar a las interiores habría que cambiar esa regla, y no lo recomiendo: perdería su carácter de firma del home.
- Videos reales en bucle (`public/videos/manglar-galeria-demo-*.mp4`) como planos de apoyo.
- Movimiento: escenas fijadas de 2–3 pantallas, cortinas, portales, objetos que viajan.
- Sin Three.js en interiores: las escenas se resuelven con capas, `sticky`, `clip-path` y video.

**Relación con el home.** Continuidad directa de atmósfera, paleta y gesto (portal). El visitante siente que sigue dentro del mismo recorrido.

**A favor:** más memorable; aprovecha fotos y videos que ya existen; LIVE y TikTok Shop lucen mucho así. **En contra:** más peso de página y más trabajo de afinado por breakpoint; el riesgo de fatiga de scroll es real en una landing que llega desde correo de prospección; Mercado Libre, cuyo tema es orden y ficha técnica, encaja peor en un tono cinematográfico que LIVE.

**Conceptos de este informe que le corresponden:** H1, H3, 5, 7.

### Recomendación

Dirección 1 como base de las cuatro páginas, con **un** momento de la Dirección 2 por página (en Mercado Libre: el inspector de foto, concepto 5, o el hero H3). Así las interiores cargan rápido y se leen bien para un comprador B2B, y conservan un punto de espectáculo que las emparenta con el home. Esta mezcla es exactamente lo que hacen Attio y Linear (estructura sobria) cuando insertan una sola escena fuerte, como Ramp.

---

## 4. Notas para la fase 2

- **Componentes nuevos sugeridos** (en `src/components/sections/`, uno por variante, apilables como en `gallery-lab`): `HeroAssemble`, `HeroTile`, `HeroWipe`, `BenefitsIndex`, `PhotoInspector`, `ListingSheet`, `ProcessLine`, `AvailabilityBand`, `PricingTable`, `FaqContact`.
- **Script compartido:** `scroll-progress.ts` (variable `--p`) sirve a H1, H3, 5, 7 y 8, y probablemente a las otras tres páginas.
- **La plantilla es compartida** con `/tiktok-shop/`. Los componentes deben recibir `marketplace` y leer de `photoGuides` / `marketplacePages`, como hace hoy `PhotoGuide`. El recuadro blanco es específico de Mercado Libre: la forma debe ser un parámetro.
- **Datos que faltan en `site.ts`** para algunos conceptos: ruta de categoría de ejemplo por producto (H2), campos de ficha de ejemplo para el termo (H1, 6) y opciones de las píldoras de diagnóstico (10). Son textos de ejemplo, todos bajo la etiqueta "Ejemplo ilustrativo".
- **Compatibilidad:** `animation-timeline`, `:has()`, `offset-path`, `<details name>` e `interpolate-size` se usan como mejora progresiva; todo concepto tiene un estado base legible sin ellos.
- **Rendimiento:** ninguna propuesta añade dependencias. El hero debe seguir entregando su imagen principal con `loading="eager"` y `fetchpriority="high"`.

### Sitios visitados (20)

terminal-industries.com · flexport.com · zipline.com · shipbob.com · shopify.com/editions/winter2026 · attio.com · ramp.com · stripe.com/payments · linear.app · mercury.com · apple.com/mx/airpods-pro · malvah.co · basement.studio · locomotive.ca · cuberto.com · obys.agency · lusion.co · igloo.inc (no se renderizó) · linear.app/pricing · vercel.com/pricing
