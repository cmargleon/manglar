# Investigación de rediseño · `/gestion-shein/` · MOBILE FIRST

Segunda ronda. La primera (`investigacion-shein.md`) se pensó en escritorio y se adaptó al teléfono; el usuario la
rechazó por eso. Esta parte del teléfono: 375×812, una mano, tráfico que llega desde un correo de prospección.

Fecha: 10 de diciembre de 2026. No se tocó código del sitio. Todo se revisó en viewport móvil de 375×812 con
recarga, tanto la página en evaluación (`http://localhost:4322/gestion-shein/`) como 16 sitios de referencia.

---

## 0. Qué cambia al pensar primero en el teléfono

Quien abre el correo en el teléfono llega con el pulgar, sin cursor, con poca paciencia y con una pantalla
vertical. De ahí salen seis reglas que ordenan todo el informe:

1. **La primera pantalla tiene que decir qué es y dejar tocar el CTA.** En 812px de alto caben, debajo de la
   cabecera de 64px, unos 750px. Titular, una frase y el botón deben vivir ahí, junto con la imagen.
2. **La foto vertical es el formato nativo.** 3:4 a todo el ancho mide 375×500: llena el 62% de la pantalla. El
   formato que pide SHEIN y el formato del teléfono coinciden; en escritorio era una columna, aquí es la pantalla.
3. **Los gestos son deslizar y tocar.** No hay hover. Lo que en escritorio se descubría con el cursor aquí se
   desliza (carrusel con `scroll-snap`), se toca (pestañas, pasos) o se arrastra (comparador).
4. **El CTA vive abajo.** La zona cómoda del pulgar es el tercio inferior. Un botón al final de una sección de tres
   pantallas no existe para quien no llegó hasta ahí.
5. **Nada por debajo de 12px ni objetivos táctiles por debajo de 44px** (mejor 48px).
6. **El peso es diseño.** Con datos móviles, la primera pantalla debe pintar con una sola imagen.

---

## 1. Referencias, vistas en el teléfono

Método: cada sitio se abrió a 375×812 con agente de usuario móvil y recarga. Se midió con un script en la página:
qué medio ocupa la primera pantalla y con qué proporción, tamaño y posición del titular, elementos fijos al borde
inferior, carruseles (tipo de `scroll-snap` y ancho de tarjeta respecto al viewport), escenas `sticky`, tamaño
mínimo y máximo de texto, proporción de enlaces y botones de menos de 44px de alto, videos con reproducción
automática y peso transferido. El peso es un **piso**: el navegador no reporta el tamaño de recursos de otros
dominios que no lo permiten, así que el real suele ser mayor.

### 1.1 Marcas de moda

**1. Thebe Magugu** — https://thebemagugu.com/
- *En móvil:* la mejor primera pantalla de la muestra. Video vertical que ocupa el 100% (proporción 0,46, es decir,
  la pantalla completa), y en el tercio inferior, centrado: título de 22px en mayúsculas, dos líneas de texto y un
  enlace subrayado. Todo lo tocable queda donde cae el pulgar. Cada capítulo siguiente repite el esquema con el
  texto abajo a la izquierda.
- *Técnica:* las mismas cartas apiladas que en escritorio (`section` `sticky` de 100vh dentro de un contenedor de
  24 pantallas): sobreviven intactas al teléfono porque el gesto es el scroll vertical normal. 158 de 195 imágenes
  con `loading="lazy"`. Piso de 0,5 MB.
- *Lo que quita:* nada de retícula; un solo medio por pantalla. *Lo que falla:* 111 de 285 objetivos táctiles
  miden menos de 44px.

**2. Sease · Point of View** — https://ski.sease.it/
- *En móvil:* entra con una intro de marca que trae un botón "Omitir" arriba a la derecha. Después, una **barra
  fija inferior de 88px** con dos acciones, visible durante todo el recorrido. Las piezas de cada look van en un
  carrusel con tarjetas al 68% del ancho, de modo que la siguiente siempre asoma.
- *Técnica:* la puerta partida Hombre/Mujer de escritorio aquí no existe: se entra directo a una de las dos. Barra
  `position: fixed; bottom: 0`. Carruseles con desborde nativo, sin `scroll-snap`. Sin librerías de animación.
- *Para Manglar:* confirma que "Dos puertas" es una idea de escritorio (ellos mismos la retiran en móvil) y da el
  modelo de barra inferior persistente. Texto mínimo de 9px: demasiado pequeño, no copiar.

**3. Almada Label** — https://almadalabel.com/
- *En móvil:* foto vertical 2:3 que ocupa el 69% de la pantalla, con el rótulo en cursiva y un enlace subrayado
  **sobre la foto**, a media altura a la izquierda. Más abajo, una retícula de 2×2 de prendas en plano sobre fondos
  alternos claro/oscuro, con el texto dentro de una de las celdas.
- *Técnica:* la página móvil mide solo 3,9 pantallas (la de escritorio, 10). Recorta sin miedo. Piso de 0,65 MB.
- *Para Manglar:* la retícula 2×2 con celdas alternas es la forma más compacta de enseñar cuatro variantes de color
  en una sola pantalla.

**4. Morrow** — https://morrow.valerian.studio/
- *En móvil:* hero de video vertical al 95% con solo "Menu" y "Cart" encima. Los bloques interiores ponen el
  **titular en serif arriba de la foto**, alineado a la izquierda, y el párrafo y el enlace **dentro de la foto**,
  abajo, sobre un degradado oscuro.
- *Técnica:* degradado `linear-gradient` sobre la imagen para dar contraste al texto; Lenis; todas las imágenes
  diferidas. Piso de 2,7 MB (el video).
- *Para Manglar:* la fórmula "título fuera, texto y enlace dentro de la foto abajo" es el bloque editorial móvil
  más limpio de la muestra.

**5. Atticus Finch Clothing** — https://atticusfinchclothing.com.au/
- *En móvil:* video vertical al 100% y una sola línea de texto con flecha en la base de la pantalla. Después,
  retícula de producto de dos columnas con nombre y precio bajo cada foto.
- *Técnica:* es el que mejor cumple objetivos táctiles (solo 19 de 85 por debajo de 44px). View Transitions. Pero
  el piso es de 11,4 MB: el video del hero se paga.
- *Para Manglar:* una línea y una flecha pueden ser todo el texto del hero si la imagen explica el resto; y la
  advertencia de peso: no abrir con video.

**6. SKIMS México** — https://skims.com/ (redirige a la tienda mexicana)
- *En móvil:* foto vertical casi a pantalla completa, titular en mayúsculas gruesas abajo a la izquierda, dos
  líneas y un enlace subrayado. Un botón flotante de chat abajo a la derecha tapa parte del contenido.
- *Para Manglar:* es exactamente el choque que hoy produce el botón flotante de WhatsApp: hay que integrarlo en
  una barra en lugar de dejarlo flotando sobre el contenido.

**7. Oflyn** — https://oflyn.fr/
- *En móvil:* video vertical, marquesina de aviso arriba y, abajo, una **píldora flotante con miniatura** ("Última
  colección") que funciona como CTA al alcance del pulgar. Cada tarjeta de producto ocupa casi toda la pantalla y
  lleva un botón cuadrado de 48px con flecha.
- *Técnica:* el "añadido rápido" que en escritorio aparecía al pasar el cursor aquí es un botón siempre visible:
  buen ejemplo de qué hacer en vez de hover. Texto mínimo de 14px. Piso de 36,7 MB: inaceptable para tráfico de
  correo.

**8. Gymshark** — https://www.gymshark.com/
- *En móvil:* hero de video en 3:4 que ocupa el 52% de la pantalla, con botón de pausa visible. Tres carruseles
  con `scroll-snap-type: x mandatory` y tarjetas al 60% (una y media visibles). Un **control segmentado**
  Mujer/Hombre cambia el contenido de la sección sin navegar.
- *Para Manglar:* 3:4 es también su proporción de hero; el control segmentado es la forma táctil de las "Dos
  puertas"; y el botón de pausa es obligatorio si algo se mueve solo.

**9. Rhode** — https://www.rhodeskin.com/
- *En móvil:* el hero es una tarjeta con esquinas redondeadas y margen, no a sangre; los avisos (región, cookies)
  salen como **hojas inferiores** que suben desde abajo.
- *Técnica:* 239 de 253 imágenes diferidas. Piso de 7,8 MB.
- *Para Manglar:* la hoja inferior como contenedor de lo secundario (detalle de planes, condiciones).

**10. Seed Jewelry** — https://seedjewelry.com/
- *En móvil:* paneles a pantalla completa con texto centrado y **botones píldora a todo el ancho** (dos apilados en
  el hero). Carrusel con `scroll-snap` y tarjetas al 42% (dos y un asomo), con un botón redondo de flecha para
  avanzar sin deslizar.
- *Para Manglar:* el botón de flecha además del gesto: no todo el mundo descubre que se desliza.

**11. Davaris Textiles** — https://davaris.gr/
- *En móvil:* la tela ondulando llena la pantalla y no hay ni una palabra ni un botón en la primera pantalla.
- *Para Manglar:* contraejemplo. Precioso, pero para quien llega de un correo sin conocer la marca es una pantalla
  perdida.

**12. Selva del Rey** — https://selvafragrances.com/
- *En móvil:* fondo casi negro, video vertical al 100%. Conserva sus escenas fijadas (una de 3,3 pantallas) y un
  carrusel con tarjetas al 75%. El titular principal aparece hasta la segunda pantalla.
- *Técnica:* todo CSS, sin librerías; aun así 4,7 MB de piso por el video.
- *Para Manglar:* el tema oscuro con fotos fundidas funciona igual de bien en 375px; el hero sin titular, no.

### 1.2 Servicios de fotografía y agencias de ecommerce

**13. Soona** — https://soona.co/
- *En móvil:* el único de la muestra que abre con **texto primero**: titular condensado de 68px en tres líneas,
  una frase y **dos botones a todo el ancho** que quedan entre el 40% y el 50% de la altura. Debajo, un muro de
  fotos a dos columnas donde cada foto lleva una **etiqueta** ("Studio", "AI", "UGC").
- *Técnica:* carrusel con `scroll-snap` y tarjetas al 84%; una escena `sticky` de tres pantallas. Es un servicio
  B2B parecido al de Manglar y es el más ligero al cargar.
- *Para Manglar:* dos cosas. La etiqueta sobre cada foto resuelve con elegancia la regla de transparencia sobre
  IA (decir cuáles imágenes llevan apoyo de IA, en la foto misma). Y el orden texto → botones → fotos es el más
  seguro para tráfico frío.

**14. Made in Evolve** — https://madeinevolve.com/
- *En móvil:* agencia de ecommerce con hero de video vertical y un carrusel de casos con `scroll-snap` y tarjetas
  al 77%. El aviso de cookies es una tarjeta inferior con tres botones grandes.
- *Para Manglar:* 77% es un buen ancho de tarjeta para pasos de proceso: se lee entera y asoma la siguiente.

### 1.3 Experiencias con intro o WebGL

**15. Infinity Socks** — https://theinfinitysocks.com/
- *En móvil:* cargador con un contador gigante (tipografía condensada de más de 100px) cuyos números funcionan
  como ventana a una foto, barra de progreso de 1px abajo y botón "Skip". Luego escenas fijadas cortas (1,7 y 2,1
  pantallas).
- *Técnica:* `background-clip: text` para el número ventana; 8 `canvas`; piso de 7,2 MB.
- *Para Manglar:* el número como ventana a una foto es un recurso barato (CSS puro) para rotular pasos o reglas.
  La intro con contador, no: retrasa el mensaje.

**16. Patike** — https://www.patike.ch/
- *En móvil:* todo el sitio es WebGL (30 `canvas`) y la página mide una sola pantalla; lo primero que se ve es un
  cargador con monograma.
- *Para Manglar:* contraejemplo para una landing de correo. Lo mismo vale para llevar el hero 3D del home a las
  páginas interiores en el teléfono.

### 1.4 Lo que se repite en los que funcionan en el teléfono

| Patrón | Dónde | Dato medido |
|---|---|---|
| Medio vertical que llena la primera pantalla | Thebe Magugu, Atticus Finch, Selva, Morrow, Evolve, Oflyn, SKIMS | 9 de 16 abren con medio al 93–100% del viewport |
| Texto y CTA en el tercio inferior, sobre la foto | Thebe Magugu, SKIMS, Morrow, Atticus Finch | Titulares de 22–48px; enlace o botón entre el 85% y el 92% de la altura |
| Alternativa: texto primero y botones a todo el ancho | Soona, Seed | Botones entre el 40% y el 90% de la altura, siempre a ancho completo |
| Carrusel con asomo | Sease, Selva, Evolve, Soona, Gymshark, Seed | Tarjetas al 42%, 60%, 68%, 75–77% u 84% del ancho; nunca al 100% |
| `scroll-snap-type: x mandatory` | Seed, Evolve, Soona, Gymshark | 4 de los 6 con carrusel |
| Cartas apiladas con `sticky` | Thebe Magugu, Selva, Infinity Socks | Sobreviven al móvil sin cambios |
| Barra o píldora fija abajo | Sease (88px), Oflyn | Minoría: son tiendas; en una landing de contacto es más necesaria |
| En vez de hover: botón visible, pestañas, flecha | Oflyn, Gymshark, Seed | — |
| Quitar respecto a escritorio | Almada (10 → 3,9 pantallas), Sease (sin puerta partida) | — |
| Botón para saltar o pausar lo que se mueve solo | Sease, Infinity Socks, Gymshark | — |

Tres advertencias que también salen de la muestra:

- **Casi todos fallan en objetivos táctiles:** entre el 40% y el 90% de sus enlaces miden menos de 44px. No es un
  modelo; es una oportunidad de hacerlo mejor.
- **El video en el hero se paga:** Oflyn 36,7 MB, Atticus Finch 11,4 MB, Rhode 7,8 MB, Infinity 7,2 MB, Selva
  4,7 MB, contra 0,5–0,65 MB de Thebe Magugu y Almada.
- **Texto de 7–10px** aparece en varios (Almada, Infinity, Sease). Ilegible a la luz del día.

**Lo que no pude verificar.** El listado "Mobile Excellence" de Awwwards no cargó resultados en el navegador de
trabajo y las fichas individuales no declaran ese premio de forma legible, así que no afirmo que ninguno de estos
sitios lo tenga. No visité FWA, Godly ni Mobbin en esta ronda; los patrones de arriba salen de medir los sitios
reales, no de esos catálogos.

---

## 2. Diagnóstico de las variantes actuales en 375px

Página revisada: `http://localhost:4322/gestion-shein/` (componentes en `src/components/sections/lab-shein/`).
Mide 27 pantallas con todas las variantes apiladas. Peso transferido al recorrerla entera: 516 KB en 98 recursos,
de los cuales 280 KB son imágenes: **el peso está bien; el problema es de composición.**

| | Variante | Alto | Qué pasa en el teléfono | Veredicto |
|---|---|---|---|---|
| A | Hero · De tu foto a la ficha | 1,4 pantallas | La foto del comparador abre arriba y ocupa media pantalla; siguen las muestras de color, un rótulo y **el aviso legal de IA**; el titular empieza al 87% de la altura y se corta; **el CTA queda al 122%: fuera de la primera pantalla.** 4 de 7 objetivos táctiles miden menos de 44px (las muestras de color). El gesto de arrastrar sí es táctil. | **Se salva la idea, no la composición.** Hay que recomponerla desde cero (concepto 1) |
| B | Hero · Portada | 1,1 pantallas | La palabra SHEIN queda tapada por la foto: solo se leen la S y la N. El `h1` real mide 16px. Metadatos de 10px en las esquinas. CTA al 92%: apenas fuera. | **No se salva.** Es una composición de portada apaisada encogida. La intención la recoge el concepto 3 |
| C | Hero · Dos puertas | 1,4 pantallas | Sin cursor, las puertas son dos banners apilados que empujan el titular al 84% y el CTA al 119%. La puerta "Estás aquí" enlaza a la página en la que ya estás. | **No se salva como hero.** La elección entre las dos landings cabe en un control segmentado de 48px (ver concepto 3) |
| D | Hero · Hoja de contactos | 1,1 pantallas | La mejor primera pantalla de las cuatro: titular al 11% y CTA al 46%. Pero la hoja de contactos, que es la idea, empieza al 83% con celdas de unos 85px y texto de 9px; la pila con contador se pierde. | **A medias.** El orden texto → CTA es correcto; la hoja 4×2 debe ser un carrusel (concepto 2) |
| E | Texto que se enciende | 2,3 pantallas | El efecto funciona porque el gesto es el scroll. Después vienen seis problemas y tres beneficios en lista: más de dos pantallas de solo texto, sin una foto ni un botón. | **Se salva recortada** a una pantalla (ver extra) |
| F | Las cuatro reglas | 3,8 pantallas | Funciona de verdad: cuatro cartas `sticky` de 81vh, foto arriba con su anotación y texto abajo; se apilan con el scroll normal. Anotaciones a 10px. | **Se salva.** Es la que mejor nace en móvil. Ajustes en el concepto 5 |
| G | La ficha, pieza por pieza | 2,3 pantallas | En móvil no hay escena fijada: queda una ficha larga y estática con una tabla de tallas a 9px. La idea (armarla campo por campo) desaparece. | **No se salva.** Se rehace como pestañas deslizables (concepto 6) |
| H | Lookbook | 3,1 pantallas | Las fotos 3:4 se ven bien porque son verticales. Es largo (10 fotos y 2 videos), con pies de 10px, y la retícula asimétrica de escritorio aquí es simplemente una columna. | **Se salva recortada** (concepto 7) |
| I | Cinco tomas | 1,1 pantallas | Funciona: tira con `scroll-snap-type: x mandatory` y tarjetas de 277px (73% del ancho) con asomo. Falta indicar que se desliza y cuántas son. | **Se salva.** Ajustes en el concepto 8 |
| J | Etiqueta | 2,4 pantallas | La etiqueta principal ocupa pantalla y media: el precio se ve, el botón queda una pantalla después. Las otras dos etiquetas suman otra pantalla. 2 de 3 objetivos táctiles miden menos de 44px. | **Se salva la etiqueta principal**; lo demás pasa a una hoja inferior (concepto 9) |
| K | Preguntas + cierre a sangre | 1,2 + 0,9 pantallas | El acordeón funciona y sus filas cumplen 44px. El contador gigante "01 / 04" ocupa espacio sin aportar. El cierre es una pantalla entera cuyo botón solo baja al formulario que está justo debajo. | **Se salvan las preguntas**; el cierre sobra en móvil (concepto 10) |

Problemas transversales:

- **No hay CTA persistente.** En 27 pantallas el botón de diagnóstico aparece pocas veces y siempre al final de
  bloques largos.
- **El botón flotante de WhatsApp** ocupa la esquina inferior derecha y pisa texto y botones en varias variantes.
- **Texto de 9–11px** en rótulos, metadatos y tablas de casi todas las variantes.
- **El folio superior** ("N.º 02 · 01 02 03 04") tiene sus cuatro enlaces por debajo de 44px.
- **Tres de los cuatro heroes dejan el CTA fuera de la primera pantalla.**

**Resumen:** nacen bien en móvil **F** e **I**; se salvan con recorte **E**, **H**, la etiqueta principal de **J**
y el acordeón de **K**; **A** y **D** aportan media idea cada una; **B**, **C** y **G** son ideas de escritorio
reducidas.

---

## 3. Conceptos diseñados primero para 375px

### Base común (vale para todos)

```
Lienzo de diseño: 375 × 812. Cabecera 64px. Margen lateral 20px. Columna útil 335px.
Unidades de alto: svh (no vh) para que la barra del navegador no corte nada.
```

- **CSS mobile first:** los estilos base son los de 375px; todo lo demás entra con `@media (min-width: 640px)`,
  `(min-width: 900px)` y `(min-width: 1024px)`, que son breakpoints que el sitio ya usa. Ningún `max-width`.
- **Escala tipográfica a 375px:** titular de hero 32px/36px (`clamp(2rem, 8.5vw, 4.5rem)`), titular de sección
  26px/30px, cuerpo 16px/26px, etiquetas 12px en mayúsculas con tracking. **Nada por debajo de 12px.**
- **Táctil:** objetivos de 48px (mínimo 44px), separados al menos 8px. Botón primario a todo el ancho de la
  columna, 52px de alto.
- **Gestos:** solo deslizamiento horizontal nativo (`overflow-x: auto` + `scroll-snap`), toque y arrastre de un
  `<input type="range">`. Nada de bibliotecas de gestos ni de secuestrar el scroll vertical. Todo carrusel lleva
  `touch-action: pan-x pan-y`, asomo de la tarjeta siguiente e indicador de posición.
- **En vez de hover:** estado visible por defecto, o toque que alterna.
- **Peso objetivo** (meta de diseño, no medición): primera pantalla con una sola imagen de 750px de ancho en AVIF
  (≈40–70 KB), `fetchpriority="high"`, sin video ni fuentes extra; JavaScript propio de la página por debajo de
  15 KB; todo lo demás con `loading="lazy"`. `<Picture>` de `astro:assets` con `widths={[375, 750, 1100]}` y
  `sizes` reales.
- **`prefers-reduced-motion`:** sin avance automático, sin cortinas ni balanceos; el contenido aparece ya en su
  estado final. Los carruseles siguen deslizándose porque es un gesto del usuario.
- **Contenido:** las reglas de `CLAUDE.md` no cambian (sin testimonios, métricas, logos ni garantías; ficha
  simulada con "Ejemplo ilustrativo"; primer mes SHEIN; aviso de IA).

### Héroes (tres alternativas)

#### Concepto 1 · Hero «Desliza y compara»

*Rescata la idea de A (comparador antes/después) recompuesta desde 375px.*

- **Contenido:** par real `manglar-sueter-basico-prenda-*` → `-shein-*` en 4 colores; eyebrow corto ("Catálogo en
  SHEIN"); H1 "Externaliza la operación de tu catálogo en SHEIN."; CTA "Solicitar diagnóstico".
- **Composición a 375×812:**

  ```
  0–64     cabecera
  64–516   foto a sangre, 375 × 452 (recorte 5:6 de la 3:4, object-fit: cover)
           · rótulos "Lo que nos envías" / "Lo que publicamos" arriba, 12px
           · asa del comparador: círculo de 48px sobre una línea carmesí de 1px
           · 4 muestras de color de 44px en columna, pegadas al borde derecho
           · degradado inferior de 120px hacia #0e0e10
  480–610  H1 de 32px, tres líneas, montado sobre el degradado
  626–678  CTA primario, 335 × 52
  694–730  enlace "Ver cómo trabajamos ↓" de 44px de alto
  ```

  Todo cabe en la primera pantalla y el CTA queda al 77–83% de la altura: zona del pulgar.
- **Gesto:** arrastrar el asa de lado; tocar cualquier punto de la foto lleva la cortina ahí. Al cargar, la cortina
  hace un solo recorrido de 1,2 s para enseñar que se mueve. Tocar una muestra cambia el color en las dos capas.
- **Qué se quita respecto a la variante A:** el aviso de IA sale de la primera pantalla (baja al pie de la sección
  siguiente) y el subtítulo largo pasa debajo del pliegue.
- **Escala:** a 640px la foto vuelve a 3:4 completa y las muestras pasan a fila debajo. A 900px, dos columnas:
  texto a la izquierda y foto 3:4 a la derecha con alto `min(78svh, 720px)`. El comparador no cambia.
- **Implementación:** dos `<Picture>` superpuestas; la superior con `clip-path: inset(0 calc(100% - var(--x)) 0
  0)`. Un `<input type="range">` transparente cubre la foto (`aria-label="Comparar la foto original con la foto
  para SHEIN"`), con `touch-action: pan-y` para no bloquear el scroll vertical. Muestras: `<button>` con
  `aria-pressed`. Unas 30 líneas de JS; se puede partir de `HeroCurtain.astro`.
- **Movimiento reducido:** sin recorrido inicial; cortina al 50%.
- **Peso:** la imagen "después" con prioridad alta; la "antes" y los otros tres colores, diferidos y cargados al
  tocar su muestra.

#### Concepto 2 · Hero «Historia»

*El formato de historias del teléfono, que el público de TikTok y SHEIN ya sabe usar. Rescata de D la idea de
enseñar las tomas una por una.*

- **Contenido:** cuatro cuadros verticales con material real: (1) la foto simple que envía el cliente, (2) la foto
  lista para SHEIN, (3) la misma prenda en sus cuatro colores en retícula 2×2, (4) la ficha ilustrativa armada. El
  H1 y el CTA no cambian de cuadro.
- **Composición a 375×812:**

  ```
  0–64     cabecera
  72–76    4 segmentos de progreso de 3px, con 4px de separación
  64–812   cuadro a sangre (375 × 748, la foto 3:4 con cover)
           · rótulo del cuadro arriba a la izquierda, 12px: "1 / 4 · Lo que nos envías"
           · botón de pausa de 44px arriba a la derecha
  560–690  H1 de 32px sobre degradado
  706–758  CTA primario, 335 × 52
  ```

  Es la composición de Thebe Magugu y SKIMS (texto y acción en el tercio inferior) con cuadros que cambian detrás.
- **Gesto:** tocar la mitad derecha avanza, la izquierda retrocede, mantener pulsado pausa. Avanza solo cada 4 s y
  se detiene al terminar el cuarto cuadro (no entra en bucle).
- **Escala:** a 900px deja de ser historia: dos columnas con el texto a la izquierda y los cuatro cuadros como una
  tira 3:4 a la derecha, con los segmentos convertidos en cuatro pestañas con nombre. A 1024px los cuatro cuadros
  caben lado a lado como hoja de contactos (aquí reaparece la variante D, donde sí tiene espacio).
- **Implementación:** cuatro `<figure>` apiladas con `opacity`; dos `<button>` invisibles de media pantalla cada
  uno con `aria-label` ("Siguiente", "Anterior"); progreso con una `@keyframes` de `scaleX` sobre el segmento
  activo, pausada con `animation-play-state`. Estado en un `data-frame` en el contenedor. Unas 40 líneas de JS.
  `aria-live="polite"` en el rótulo del cuadro.
- **Movimiento reducido:** sin avance automático; se navega solo tocando, y los segmentos muestran la posición.
- **Peso:** solo el primer cuadro con prioridad; los otros tres se precargan cuando el primero terminó de pintar.
- **Cuidado:** los botones de avance no deben cubrir el CTA ni el H1 (terminan en el 68% de la altura).

#### Concepto 3 · Hero «Portada vertical»

*La versión que sí nace en el teléfono de lo que intentaba B, con la elección de C reducida a un control.*

- **Contenido:** una sola foto real con modelo en 3:4 (`manglar-galeria-sueter-negro-mujer`), eyebrow, H1, CTA y
  un control segmentado "Ya vendo en SHEIN · Quiero empezar".
- **Composición a 375×812:**

  ```
  0–64     cabecera
  64–812   foto a sangre con cover; degradado inferior del 45% de la altura
  452–500  control segmentado de 2 opciones, 335 × 48 (la activa con filete carmesí)
  516–646  H1 de 32px, tres líneas
  662–714  CTA primario, 335 × 52
  730–774  "Desliza: mira el antes y después ↓" como enlace de 44px
  ```

- **Gesto:** tocar. El control segmentado lleva a `/vender-en-shein/` (enlace real, no pestaña falsa): resuelve en
  48px lo que "Dos puertas" resolvía en una pantalla entera.
- **Por qué este:** una sola imagen, cero JavaScript, el LCP más rápido de los tres. Es el más seguro para correo.
- **Escala:** a 900px, mitad y mitad: foto 3:4 a la derecha y bloque de texto centrado en vertical a la
  izquierda. A partir de 1024px puede recuperar la palabra SHEIN gigante en Anton detrás de la foto, que ahí sí
  tiene ancho para leerse.
- **Implementación:** una `<section>` con `display: grid` de una celda; foto y contenido superpuestos con
  `grid-area: 1 / 1`; contenido con `align-self: end`. Degradado con `mask-image` o un pseudo-elemento.
- **Movimiento reducido:** no hay movimiento que quitar.

### Secciones

#### Concepto 4 · «Barra del pulgar» (CTA fijo inferior)

- **Contenido:** el botón "Solicitar diagnóstico" y el acceso a WhatsApp, siempre a mano.
- **Composición:** barra fija de 64px más `env(safe-area-inset-bottom)`, fondo `#151518` con filete superior de
  1px. Dentro: botón primario de 52px que ocupa el ancho restante y, a su derecha, un botón cuadrado de 52px con
  el ícono de WhatsApp. **Sustituye al botón flotante**, que hoy tapa contenido.
- **Comportamiento:** aparece cuando el CTA del hero sale de la pantalla y se oculta cuando el formulario de
  contacto entra, para no duplicar. El `main` lleva `padding-bottom` igual al alto de la barra.
- **Escala:** a 900px desaparece; el CTA vuelve a la cabecera, donde ya está en escritorio.
- **Implementación:** `position: fixed; inset-inline: 0; bottom: 0`. Dos IntersectionObserver (CTA del hero y
  formulario) alternan `hidden`. Entrada con `translate` de 100% a 0 en 200 ms. Conservar los `data-track`
  existentes.
- **Movimiento reducido:** aparece sin deslizamiento.
- **Referencia:** barra de Sease, píldora de Oflyn; el choque del botón flotante se ve en SKIMS.
- **Alcance:** conviene hacerla en `Layout` para las cuatro páginas interiores, no solo en esta.

#### Concepto 5 · «Las cuatro reglas» (cartas apiladas, ajustadas)

*Variante F, que ya funciona. Ajustes para el teléfono.*

- **Contenido:** `photoGuides.shein.photoRules`, una foto real por regla.
- **Composición:** cada carta mide 78svh y se pega a 72px del borde superior, de modo que siempre asoman 8svh de la
  siguiente. Dentro: foto 3:4 recortada a 335×360 arriba con su anotación, número de regla como ventana a la foto
  (estilo Infinity Socks) en 56px, título de 22px y dos líneas de texto de 16px. Un indicador "2 / 4" fijo en la
  esquina de la carta.
- **Gesto:** scroll vertical normal. Tocar la foto alterna "con anotación / foto limpia".
- **Cambios frente a F:** anotaciones de 10px a 12px; quitar el elemento que desborda el ancho; bajar de 81vh a
  78svh; reducir el encabezado de la sección para que la primera carta entre antes.
- **Escala:** a 900px cada carta pasa a dos columnas (foto a la izquierda, texto a la derecha) a 100svh.
- **Implementación:** `position: sticky` en cada `<article>`; cero JS para apilar. Anotaciones en SVG en línea.
- **Movimiento reducido:** lista vertical sin apilado, anotaciones dibujadas.

#### Concepto 6 · «La ficha en cuatro toques»

*Rehace G: en lugar de una escena fijada que no existe en móvil, pestañas que se tocan o se deslizan.*

- **Contenido:** `photoGuides.shein.listingRules` (título, atributos, tallas, variantes) sobre la ficha ilustrativa.
- **Composición:**

  ```
  fila de 4 fichas-pestaña de 48px, deslizable, pegada bajo la cabecera mientras dura la sección:
     [ Título ] [ Atributos ] [ Tallas ] [ Variantes ]
  panel de 335 × ~440 con la ficha: solo se muestra el campo de la pestaña activa, a tamaño legible
     · Tallas: tabla de 3 columnas a 16px (hoy está a 9px)
     · Variantes: 4 muestras de 56px con su foto
  una línea de 16px que explica la regla, bajo el panel
  etiqueta "Ejemplo ilustrativo" en la esquina del panel
  ```

- **Gesto:** tocar una pestaña o deslizar el panel de lado; ambos quedan sincronizados.
- **Escala:** a 900px se despliegan los cuatro campos a la vez en una ficha completa con la lista de reglas al
  lado; a 1024px puede recuperar la escena fijada que se arma con el scroll.
- **Implementación:** los paneles son hijos de un contenedor con `scroll-snap-type: x mandatory`, cada uno al
  100%; las pestañas son `<a href="#panel-n">` (funciona sin JS) y un IntersectionObserver marca la activa con
  `aria-current`. Fila de pestañas con `position: sticky; top: var(--header-h)`.
- **Movimiento reducido:** el salto entre paneles es instantáneo (`scroll-behavior: auto`).

#### Concepto 7 · «Lookbook en tira»

*Variante H recortada a lo que el teléfono aguanta.*

- **Contenido:** 6 de las 9 fotos de moda en 3:4 y un video demo. Cada foto con una etiqueta de 12px en la esquina:
  "Con modelo", "Detalle", "Look completo", y **"Con apoyo de IA"** donde aplique.
- **Composición:** una foto a sangre de 375×500 con el titular de la sección encima (fórmula de Morrow: título
  fuera, pie dentro de la foto). Debajo, una tira horizontal con tarjetas al 72% del ancho (270×360) y asomo, con
  indicador de puntos y un botón redondo de flecha de 48px. Total: algo menos de dos pantallas, contra las 3,1
  de hoy.
- **Gesto:** deslizar la tira; tocar el video lo reproduce (nunca solo).
- **Escala:** a 640px la tira muestra dos tarjetas y media; a 900px se convierte en la retícula asimétrica de 12
  columnas de la variante H actual, que en escritorio sí se luce.
- **Implementación:** `overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 20px`. Video con
  `preload="none"` y póster, reutilizando `gallery-lab/lab-video.ts`.
- **Movimiento reducido:** sin persianas de entrada.
- **Referencia:** etiquetas sobre foto de Soona; asomo de Gymshark y Evolve.

#### Concepto 8 · «Cinco tomas»

*Variante I, que ya funciona. Ajustes.*

- **Contenido:** `processSteps` con la nota "El primer mes nos enfocamos en SHEIN" como ficha visible en el paso 2.
- **Composición:** tarjetas al 77% del ancho (289px) para que se lea entera y asome la siguiente. Encima, una fila
  de cinco puntos numerados de 44px que sirve de índice y de indicador. Texto de 16px.
- **Gesto:** deslizar, o tocar un número para saltar a ese paso.
- **Escala:** a 900px las cinco tarjetas caben en fila, sin deslizamiento, con la línea de progreso continua.
- **Implementación:** la tira actual ya usa `scroll-snap-type: x mandatory`; falta el índice (enlaces a `#paso-n`)
  y `aria-current` vía IntersectionObserver.
- **Movimiento reducido:** igual, sin transición suave.

#### Concepto 9 · «Etiqueta y hoja»

*Conserva la etiqueta principal de J; lo demás sube desde abajo.*

- **Contenido:** plan Esencial (1 marketplace: SHEIN, $10,000 MXN al mes) con `planIncludes`; Crecimiento y
  Expansión; lo que Manglar necesita del cliente.
- **Composición a 375×812, todo en una pantalla:**

  ```
  etiqueta colgante de 335 × ~500
     · "Esencial" y "1 marketplace: SHEIN"
     · $10,000 en 48px, "MXN al mes" en 12px
     · 4 líneas de lo que incluye, a 16px
     · CTA primario dentro de la etiqueta, 295 × 52
  debajo, dos filas de 56px con flecha:
     "¿Qué necesitamos de ti?"        → hoja inferior
     "Planes para más marketplaces"   → hoja inferior
  ```

- **Gesto:** tocar una fila abre una **hoja inferior** que sube desde abajo, ocupa hasta el 85% de la altura, se
  cierra con un botón de 48px o tocando fuera. Dentro van las "instrucciones de cuidado" o los otros dos planes
  (sin precio: "se cotiza en el diagnóstico").
- **Escala:** a 900px no hay hojas: las tres etiquetas van en fila y el contenido de las hojas queda desplegado
  debajo, como en la variante J actual.
- **Implementación:** `<dialog>` nativo abierto con `showModal()`, estilado con `margin: auto 0 0; width: 100%;
  border-radius: 6px 6px 0 0` y `::backdrop`. Foco atrapado y cierre con Escape vienen dados. Entrada con
  `translate` desde 100%. Sin JS, el contenido es un `<details>` normal.
- **Movimiento reducido:** la hoja aparece sin deslizar; la etiqueta no se balancea.
- **Referencia:** hojas inferiores de Rhode y Evolve.

#### Concepto 10 · «Preguntas y formulario al alcance»

*Conserva el acordeón de K; elimina el cierre a sangre.*

- **Contenido:** las 4 preguntas filtradas y el formulario de `Contact`.
- **Composición:** título de 26px; cuatro filas de acordeón a todo el ancho, de 64px de alto mínimo, pregunta a
  18px y signo "+" de 24px dentro de un área de 48px. Sin contador gigante. Inmediatamente después, el formulario:
  campos de 52px de alto, etiquetas visibles encima a 14px, botón de envío a todo el ancho y, debajo, un botón
  secundario "Mejor por WhatsApp". La barra del pulgar se oculta al llegar aquí.
- **Gesto:** tocar. En el formulario, el teclado correcto para cada campo.
- **Escala:** a 900px vuelve la columna izquierda fija con título y CTA de la variante K, y el formulario pasa a
  dos columnas.
- **Implementación:** `<details name="faq">` (acordeón exclusivo nativo); altura animada con `interpolate-size:
  allow-keywords` donde haya soporte. En el formulario: `autocomplete`, `inputmode="tel"`/`"email"`,
  `enterkeyhint="next"` y `font-size: 16px` en los campos para que iOS no haga zoom. Mantener el JSON-LD de FAQ.
- **Movimiento reducido:** apertura instantánea.

#### Extra · «Texto que se enciende», en una pantalla

Variante E recortada: la frase "Tu equipo no debería pasar el día subiendo productos." en 30px que se enciende con
el scroll, seguida de **tres** problemas (no seis) que se tachan, y un `<details>` "Ver los seis". Los tres
beneficios pasan a ser tres fichas de una línea. Una pantalla en lugar de 2,3.

### Recorridos sugeridos para la fase 2

| Recorrido | Hero | Cuerpo | Pantallas aprox. |
|---|---|---|---|
| **A · Seguro** (recomendado para correo) | 3 «Portada vertical» | Extra → 1 como sección (comparador) → 5 → 8 → 9 → 10, con 4 en toda la página | 9–10 |
| **B · Demostrativo** | 1 «Desliza y compara» | Extra → 5 → 6 → 7 → 8 → 9 → 10, con 4 | 11–12 |
| **C · Nativo** | 2 «Historia» | 5 → 6 → 8 → 9 → 10, con 4 | 9 |

La página actual, con una variante por bloque, mediría unas 17 pantallas; estos recorridos la dejan en 9–12.

---

## 4. Dos direcciones de estilo mobile first para las cuatro páginas interiores

Ambas mantienen el sistema: `#0e0e10`, paneles `#151518`/`#1c1c21`, acento `#e80048` (tinte `#ff8c95` en texto),
Plus Jakarta Sans 500 y Manrope, filetes de 1px, sin sombras, radios de 2–6px, botones píldora.

### Dirección 1 · «Carrete» (todo es un cuadro vertical)

- **Idea:** el teléfono es una pantalla vertical y el negocio de Manglar es contenido vertical (LIVE en 9:16, fotos
  de SHEIN en 3:4). Cada sección es un cuadro que llena la pantalla, con la imagen a sangre y el texto y la acción
  en el tercio inferior. Se avanza como en un carrete: deslizando hacia arriba, y de lado dentro de un cuadro.
- **Reglas en 375px:**
  - Un medio por pantalla, a sangre, fundido al fondo con degradado.
  - Texto siempre abajo: etiqueta de 12px, titular de 26–32px, una o dos líneas de 16px, y la acción.
  - Indicadores de carrete: segmentos de progreso arriba cuando hay varios cuadros; "2 / 4" en la esquina.
  - Barra del pulgar fija (concepto 4) en las cuatro páginas.
  - Una proporción por canal, como propuso la sesión de Mercado Libre: LIVE 9:16, SHEIN 3:4, Mercado Libre 1:1,
    TikTok Shop 1:1 más tira vertical. En el teléfono esa proporción **es** el alto del cuadro.
- **Cómo escala:** a 900px el cuadro se parte en dos columnas (imagen en su proporción a un lado, texto al otro);
  a 1024px entran los efectos de escritorio de la primera ronda (retículas asimétricas, palabra gigante).
- **Vínculo con el home:** el hero 3D del home tiene un teléfono con una ficha y una pantalla de LIVE en el set;
  las páginas interiores son lo que se ve **dentro** de ese teléfono. En móvil el home ya cae a un hero estático,
  así que la continuidad es de formato vertical y paleta, no de 3D.
- **Conceptos que encajan:** 1, 2, 3, 5, 7.
- **Riesgo:** depende de tener una buena foto vertical por sección; si se abusa, la página se siente larga.

### Dirección 2 · «Ficha» (superficies y controles de aplicación)

- **Idea:** el producto de Manglar es una ficha bien hecha. La página usa el lenguaje de una ficha en el teléfono:
  paneles con filete, fichas-pestaña, controles segmentados, filas que abren hojas inferiores, barra de acción
  abajo. Más densa y más utilitaria; se lee rápido y se opera con el pulgar.
- **Reglas en 375px:**
  - Paneles `#151518` con filete de 1px y radio de 6px, a 335px de ancho; fotos dentro del panel en la proporción
    del canal.
  - Navegación dentro de la sección con fichas-pestaña de 48px, deslizables y pegadas bajo la cabecera.
  - Lo secundario vive en hojas inferiores (`<dialog>`), no en más scroll.
  - Filas de 56–64px con flecha como patrón único para "ver más".
  - Barra del pulgar fija.
- **Cómo escala:** a 900px las pestañas se despliegan en columnas, las hojas quedan abiertas en línea y los paneles
  forman retícula de dos o tres columnas.
- **Vínculo con el home:** continúa `ChannelPhone` (ropa → ficha por canal), que ya es este lenguaje.
- **Conceptos que encajan:** 4, 6, 8, 9, 10.
- **Riesgo:** puede parecer una aplicación o un software, que `CLAUDE.md` pide evitar. Se controla con fotografía
  real dentro de los paneles y sin iconografía de interfaz gratuita.

### Recomendación

**«Carrete» arriba, «Ficha» abajo.** Las tres primeras pantallas (hero, problema, demostración) en «Carrete»,
porque ahí se decide si la persona sigue; el resto (ficha, proceso, planes, preguntas, formulario) en «Ficha»,
porque ahí se decide si escribe. La barra del pulgar une las dos mitades y las cuatro páginas.

---

## 5. Notas para la fase 2

- **Orden de trabajo:** maquetar a 375px primero y no abrir el escritorio hasta que la primera pantalla y la barra
  del pulgar estén bien. Revisar también a 360×640 (Android pequeño), donde el alto disponible baja a unos 576px:
  el concepto 1 necesita reducir la foto a `min(52svh, 120vw)` para que el CTA siga dentro.
- **Reutilizable de `lab-shein/`:** `FourRules.astro` y `FiveShots.astro` casi como están; `HeroCurtain.astro`
  (lógica del comparador), `PriceTag.astro` (la etiqueta principal), `FaqColumns.astro` (el acordeón),
  `IgniteText.astro` (el efecto) y `progress.ts`. `HeroCover`, `HeroDoors`, `ListingBuild` y `ClosingBleed` no
  tienen versión móvil rescatable; en escritorio pueden volver como mejora a partir de 1024px.
- **Botón flotante de WhatsApp:** decidir con el usuario si la barra del pulgar lo sustituye en todo el sitio o
  solo en las páginas interiores.
- **Folio numerado:** en móvil sus enlaces miden menos de 44px; o se convierte en una fila de fichas de 44px o se
  oculta por debajo de 900px.
- **Aviso de IA:** fuera de la primera pantalla, pero visible: como etiqueta sobre las fotos que aplique (concepto
  7) y como línea al pie de la guía de fotos.
- **Límites de esta ronda:** las mediciones de peso son un piso (ver sección 1). No se probaron gestos con un
  dedo real: el navegador de trabajo emula el toque con clics, así que la sensación de arrastre del comparador y
  de las hojas inferiores hay que comprobarla en un teléfono. Al saltar con scroll instantáneo, algunas fotos de
  la página en evaluación tardaron en pintarse; con scroll normal cargaron bien.

### Sitios visitados en móvil (16)

Thebe Magugu, Sease Point of View, Almada Label, Morrow, Atticus Finch Clothing, SKIMS México, Oflyn, Gymshark,
Rhode, Seed Jewelry, Davaris Textiles, Selva del Rey, Soona, Made in Evolve, Infinity Socks, Patike. Ocho son
revisitas de la primera ronda, ahora en 375px (Thebe Magugu, Sease, Almada, Morrow, Atticus Finch, Oflyn, Davaris,
Selva del Rey); ocho son nuevos (SKIMS, Gymshark, Rhode, Seed, Soona, Made in Evolve, Infinity Socks, Patike).
