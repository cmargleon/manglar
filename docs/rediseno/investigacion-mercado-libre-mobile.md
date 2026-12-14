# Investigación de rediseño — `/mercado-libre/` · MOBILE FIRST

Segunda ronda. La primera (`investigacion-mercado-libre.md`) se pensó en escritorio y se adaptó después; el usuario la rechazó por eso. Aquí todo nace en **375 px** y después escala. El tráfico llega desde correos de prospección que se abren sobre todo en el teléfono.

Fecha de las visitas: 10 de diciembre de 2026. Todas las mediciones se hicieron con el navegador emulando 375×812 (agente de usuario de Chrome en Android, táctil), recargando después de cambiar el tamaño. No se copió texto ni assets de ningún sitio.

**Nota sobre la altura real.** 812 px es la altura del dispositivo, no la del área visible: con las barras del navegador quedan unos 640–700 px. Todo lo que este informe llama "primera pantalla" se calcula para **≈ 640 px** (usar `svh`, no `vh`).

---

## 1. Diagnóstico de las variantes actuales en 375 px

Medido en `http://localhost:4322/mercado-libre/` con una sonda que, por sección, cuenta: alto en pantallas, posición vertical del primer botón y de la primera imagen, elementos `sticky`, objetivos táctiles menores de 44 px y textos de menos de 12 px.

| Var. | Sección | Alto (pantallas) | Qué se ve en la primera pantalla | Problemas medidos | Veredicto |
|---|---|---|---|---|---|
| **A** | Hero · La ficha que se arma | 1,7 | Solo texto: etiqueta, titular de 4 líneas, párrafo de 4 líneas, dos botones y la nota del mes 2. La ficha empieza en y = 830 (fuera de pantalla). | La animación de piezas que convergen (la idea entera) no existe en móvil: queda una tarjeta estática ya armada. 6 textos < 12 px. | **Idea de escritorio reducida.** |
| **B** | Hero · Fondo blanco | 1,6 | La foto en recuadro blanco y la ruta de categoría arriba; el titular entra a medias. | El botón principal queda en y = 882: **fuera de la primera pantalla**. Los tres indicadores de producto miden 32×32 px. | **Se salva.** Es la única que pone el producto primero; hay que reordenar para que el botón entre. |
| **C** | Hero · De tu foto a la portada | 1,5 | Solo texto (igual que A). La cortina empieza en y = 692. | La cortina es un gesto táctil natural, pero está bajo el pliegue. Pestañas Objeto/Ropa de 36 px de alto. La etiqueta "Como nos llega" se corta. | **Se salva a medias:** el gesto sí, la composición no. |
| **D** | Índice fijo de lo que hacemos | 2,5 | Barra fija de tres pestañas con texto de ~11 px y el primer panel. | El índice lateral de escritorio se convirtió en una barra de anclas; los tres paneles siguen apilados a lo largo de 2,5 pantallas. 6 textos < 12 px. | **Idea de escritorio reducida.** |
| **E** | Inspector de la foto principal | 3,1 | La publicación esquemática fija y, debajo, una regla. | El bloque fijo mide 748 px: ocupa el 92 % de la pantalla y deja un hueco vacío bajo cada regla. Son 3 pantallas de scroll para leer 4 reglas de una línea. Miniaturas laterales diminutas. | **Idea de escritorio reducida.** El contenido es bueno; el mecanismo (scroll fijado) no es el del teléfono. |
| **F** | La ficha, campo por campo | 2,1 | Encabezado y la zona Título. | Funciona como lectura vertical, pero es larga y con 7 textos < 12 px. | **Se salva comprimida** (acordeón). |
| **G** | Línea de trabajo | 2,2 | Encabezado y el primer paso. | Cinco tarjetas `sticky` de 276 px que se enciman: a media lectura la tarjeta siguiente tapa el texto de la anterior. Mucho espacio vacío dentro de cada tarjeta. | **Idea de escritorio reducida.** |
| **H** | Mes 1, mes 2 | 1,7 | Encabezado y el carril de SHEIN. | El calendario se partió en tres tarjetas, una por canal; el botón queda en y = 1 296. Legible, pero el doble de largo de lo necesario. | **Se salva comprimida.** |
| **I** | ¿Cuántos canales? | 1,7 | Control 1·2·3 y las primeras filas. | Mostrar un solo plan a la vez es correcto. Pero el control fijo mide 132 px (16 % de la pantalla), el precio está al final de todas las filas y hay 17 textos de menos de 14 px. | **Se salva** con el precio arriba y el control compacto. |
| **J** | Preguntas + diagnóstico | 1,9 | Las preguntas. | El diagnóstico de tres toques es lo más nativo de teléfono de toda la página, pero queda al final, tras ~17 pantallas. 19 objetivos táctiles de 41 px de alto. | **Se salva** y debe subir de jerarquía (hoja inferior accesible desde cualquier punto). |

**Problemas que atraviesan toda la página**

1. **Largo.** La página elegida (un hero + D a J + formulario) sumaría unas 18 pantallas. Referencias medidas en el mismo viewport: Kavak 4, Airbnb anfitriones 9, Linear precios 10, Nu 11.
2. **El botón flotante de WhatsApp** (círculo verde abajo a la derecha) tapa texto en casi todas las capturas, incluida la última línea de la nota del mes 2 y la letra pequeña del diagnóstico. Además duplica el botón principal.
3. **Texto de menos de 12 px** en casi todas las secciones (etiquetas en mayúsculas).
4. **Tres de los cuatro mecanismos fuertes dependen del scroll fijado**, que en el teléfono cuesta pantallas y no añade control. Los sitios medidos resuelven lo mismo con deslizamiento horizontal.
5. **Titular y párrafo largos:** a 32 px, el titular actual ocupa 4 líneas y el párrafo otras 4; juntos se comen la primera pantalla.

---

## 2. Referencias (visitadas en 375×812)

"Carrusel" = contenedor con `scroll-snap-type: x mandatory`; anoto el ancho medido de la tarjeta, porque el ancho es lo que deja asomar la siguiente.

### 2.1 Precios y comparadores en el teléfono

**1. Linear — Pricing** · https://linear.app/pricing
- *En móvil:* los planes se apilan como bloques simples (nombre, precio, lista, botón). La tabla comparativa muestra **una sola columna**: arriba queda fijo un selector desplegable con el nombre del plan, y las filas son "característica → palomita o cruz".
- *Técnica (medido):* selector `sticky` de 6 % del alto, pegado bajo el encabezado, dentro de un contenedor de 4,9 pantallas. Sin tablas, sin carrusel, sin `canvas` ni video. 10 pantallas en total.
- *Para Manglar:* es el patrón correcto para la variante I, con el selector mucho más bajo que el actual (132 px → ~52 px).

**2. Shopify México — Precios** · https://www.shopify.com/mx/precios
- *En móvil:* titular de dos líneas, interruptor mensual/anual, y los planes como carrusel con la siguiente tarjeta asomando; el botón del plan mide 271×44 y queda en la primera pantalla. Más abajo, una barra fija con pestañas de plan acompaña la comparación.
- *Técnica (medido):* carrusel de 5 tarjetas de 316 px (84 % del ancho), 5 pestañas, barra `sticky` bajo el encabezado, 9 `<details>`, barra fija inferior. 17 pantallas.
- *Para Manglar:* plan como tarjeta deslizable + pestañas sincronizadas. Con tres planes cabe perfecto.

**3. Vercel — Pricing** · https://vercel.com/pricing
- *En móvil:* igual que Linear, la comparación se reduce a una columna, agrupada en 16 secciones plegables.
- *Técnica (medido):* 16 `<details>`, sin tablas, sin carrusel. 22 pantallas: demasiado largo, es la advertencia.
- *Para Manglar:* plegar "todo lo que incluye" en un `<details>`; no desplegar filas que son iguales en los tres planes.

### 2.2 Producto B2B que explica un proceso

**4. Attio** · https://attio.com/
- *En móvil:* el índice lateral de capítulos se convierte en una **barra horizontal deslizable** fija bajo el encabezado (el capítulo activo resaltado). Hero centrado: titular de dos líneas, una frase, dos botones lado a lado de 46 px de alto a media pantalla, y el producto asomando por abajo.
- *Técnica (medido):* barra `sticky` de 7 % del alto con `scroll-snap` horizontal; el visual de cada capítulo queda fijo solo dentro de su propio capítulo (contenedor de 2,5 pantallas). 20 pantallas.
- *Para Manglar:* la barra de capítulos deslizable como navegación de página; el visual que asoma bajo el botón como invitación a seguir.

**5. Ramp** · https://ramp.com/
- *En móvil:* titular de dos líneas cortas, una frase, campo de correo y botón a todo el ancho (343×42) terminando en y ≈ 490; debajo asoma el visual. Una barra fija inferior de 65 px recorre toda la página. La escena fijada de escritorio se acorta de 3 a 2 pantallas.
- *Técnica (medido):* un solo `sticky` (84 % del alto, contenedor de 2 pantallas), 18 pantallas.
- *Para Manglar:* la proporción de la primera pantalla: texto y acción en los primeros ~500 px, imagen asomando después.

**6. Stripe Payments (México)** · https://stripe.com/mx/payments
- *En móvil:* subnavegación de secciones deslizable y fija; casi todo grupo de tarjetas es un carrusel a una tarjeta por vista con puntos.
- *Técnica (medido):* 6 carruseles; tarjetas de 343 px (91 % del ancho), 9 contenedores con scroll horizontal, barra fija inferior de 75 px. 34 pantallas.
- *Advertencia observada:* el titular en español se parte en medio de una palabra ("internacionale-s"). Con Plus Jakarta Sans a 32 px, "categoría por categoría" y "Mercado Libre" hay que probarlos en 320–375 px y usar `text-wrap: balance`.

**7. Mercury** · https://mercury.com/
- *En móvil:* hero centrado y vacío: tres palabras grandes, dos líneas de apoyo, campo de correo y dos botones lado a lado. Barra de acción `sticky` al pie.
- *Técnica (medido):* `sticky bottom: 0` de 11 % del alto, 6 pestañas, 19 pantallas.
- *Para Manglar:* la acción siempre en la zona del pulgar.

**8. Terminal Industries** · https://terminal-industries.com/
- *En móvil:* conserva su escena fijada del tráiler a pantalla completa (3 pantallas) con la indicación "desliza para explorar": la primera pantalla no tiene ni titular ni botón. Lo demás sí está rehecho: tres carruseles y la calculadora con un deslizador nativo.
- *Técnica (medido):* 3 carruseles con tarjetas de 286 y 337 px, 1 `input type="range"`, 5 `<details>`. 21 pantallas.
- *Para Manglar:* ejemplo de lo que **no** conviene arriba (un hero sin mensaje ni acción en un correo de prospección), y de lo que sí conviene después (grupos de 3–4 tarjetas como carrusel con la siguiente asomando).

**9. Flexport** · https://www.flexport.com/
- *En móvil:* titular de 4 líneas, frase, correo y botón a todo el ancho de 48 px (y = 626: justo al límite de la primera pantalla real). El producto incrustado asoma debajo.
- *Técnica (medido):* 2 carruseles (tarjetas de 295 px, 79 % del ancho), 4 diálogos, 2 `<details>`, sin `sticky`. 17 pantallas.
- *Para Manglar:* mismo problema que nuestras variantes A y C (el botón llega tarde por un titular largo); sirve como cota: 4 líneas de titular es el máximo.

**10. Zipline** · https://www.zipline.com/
- *En móvil:* mantiene dos escenas fijadas a pantalla completa (contenedores de 4,4 y 6,2 pantallas) donde aparece una palabra enorme por vez.
- *Técnica (medido):* 2 `sticky` de 100 % del alto, 22 pantallas, 3 videos.
- *Para Manglar:* funciona en una marca de consumo con tiempo; para un lector de correo B2B es demasiado scroll por idea. Lo rescatable es la escala tipográfica: una palabra o frase corta por pantalla.

**11. Shopify Editions Winter '26** · https://www.shopify.com/editions/winter2026
- *En móvil:* telón fijo a pantalla completa y un menú de capítulos con renglones de 63 px de alto (muy cómodos al pulgar). Dentro de cada capítulo, carruseles.
- *Técnica (medido):* 2 carruseles (tarjetas de 351 y 259 px), 3 diálogos, 12 videos, 35 pantallas.
- *Para Manglar:* el alto de renglón de 56–64 px para listas tocables (preguntas, pasos, capítulos).

### 2.3 Comercio y servicios pensados para el teléfono

**12. Apple — AirPods Pro 3 (México)** · https://www.apple.com/mx/airpods-pro/
- *En móvil:* **producto arriba, texto debajo.** Primera pantalla: la imagen ocupa la mitad superior, luego nombre, titular de 4 líneas y, abajo a la derecha, el botón "Comprar" en una barra fija (y = 746). Las galerías son carruseles a pantalla completa; el detalle de cada función se abre en una hoja modal en lugar de ocupar página.
- *Técnica (medido):* 5 carruseles a 375 px, barra `sticky` inferior (`bottom: 20px`), 9 diálogos, 4 pestañas, 13 videos. 41 pantallas.
- *Para Manglar:* el orden imagen → texto → acción fija abajo es el de la variante B corregida. Las hojas modales sustituyen al hover y al scroll fijado.

**13. Nu México** · https://nubank.com.mx/
- *En móvil:* hero de foto a sangre completa, titular de 3 líneas arriba y, **anclada al fondo de la primera pantalla, una tarjeta blanca** con "Empezar registro", el campo y un botón redondo. La acción vive exactamente donde descansa el pulgar.
- *Técnica (medido):* sin carruseles ni `sticky` de contenido; 11 pantallas; 2 pestañas.
- *Para Manglar:* es una empresa mexicana que diseña para el mismo público y el mismo teléfono. La tarjeta de acción al pie del hero es directamente aplicable (con WhatsApp en lugar de correo).

**14. Kavak México** · https://www.kavak.com/mx
- *En móvil:* **4 pantallas en total.** Hero con una frase, un buscador y tres píldoras de intención (Compra / Vende / Cambia) que bifurcan al visitante desde el primer toque.
- *Técnica (medido):* sin `sticky`, sin carruseles, 1 video.
- *Para Manglar:* las píldoras de intención en el hero son nuestro diagnóstico de tres toques (variante J) subido a la primera pantalla. Y la longitud: se puede decir todo en muy poco.

**15. Airbnb — Anfitriones (México)** · https://www.airbnb.mx/host/homes
- *En móvil:* 9 pantallas. Titular con un resultado que cambia al mover un deslizador nativo; una barra fija inferior de 81 px con un solo botón ("Empezar") acompaña toda la página; los grupos de contenido son carruseles.
- *Técnica (medido):* barra fija inferior 375×81, 1 `input type="range"`, 3 carruseles con tarjetas de 321 px (86 % del ancho).
- *Para Manglar:* la barra inferior de un solo botón es el modelo para sustituir al círculo flotante de WhatsApp. (El cálculo de ingresos no aplica: son cifras de resultado.)

*Intenté también Square (página de punto de venta para tiendas); no cargó a tiempo y no la cuento.*

### 2.4 Lo que se repite en los que funcionan en el teléfono

| Patrón | Dónde se midió | Valor de referencia |
|---|---|---|
| Carrusel con la tarjeta siguiente asomando | Stripe, Shopify, Airbnb, Flexport, Terminal | tarjeta de 79–91 % del ancho (295–343 px en 375) |
| Acción fija abajo, un solo botón | Airbnb (81 px), Ramp (65 px), Stripe (75 px), Mercury, Apple | 56–81 px de alto |
| Comparación de planes a una columna + selector fijo | Linear, Vercel, Shopify | selector de ~6 % del alto |
| Índice lateral → barra horizontal deslizable | Attio, Stripe | ~7 % del alto |
| Detalle en hoja modal o plegable, no en página | Apple (9 diálogos), Vercel (16 `<details>`), Flexport | — |
| Producto arriba, texto debajo | Apple, Nu | imagen en la mitad superior |
| Botón principal dentro de la primera pantalla | Attio (y 413), Ramp (y 450), Shopify (y 494), Flexport (y 626) | antes de y ≈ 600 |
| Controles nativos en vez de hover | Airbnb y Terminal (`range`), Shopify (interruptor), Kavak (píldoras) | — |
| Páginas cortas | Kavak 4, Airbnb 9, Linear 10, Nu 11 | ≤ 10 pantallas |

Lo que quitan respecto a escritorio: índices laterales, tablas de varias columnas, el segundo botón del hero (o lo ponen lado a lado), y casi todo scroll fijado salvo una escena. Los que conservan escenas fijadas largas en móvil (Terminal, Zipline) son los menos útiles para un lector con prisa.

---

## 3. Reglas de diseño para esta página (375 px primero)

1. **Presupuesto de primera pantalla: 640 px.** Dentro deben caber producto, titular y botón principal.
2. **Página completa ≤ 9–10 pantallas** (hoy ~18).
3. **Un gesto, repetido:** deslizar horizontalmente tarjetas de ~86 % del ancho con la siguiente asomando. Es el gesto de casi todas las referencias; el visitante lo aprende una vez.
4. **Cero scroll fijado en móvil.** El fijado se reserva para ≥ 900 px.
5. **Tocar en vez de hover:** todo estado alterno se alcanza con un toque (pestañas, píldoras, tocar la foto) y tiene un indicador visible de que es tocable.
6. **Acción en la zona del pulgar:** barra inferior fija con un solo botón; sustituye al círculo flotante de WhatsApp en esta página.
7. **Objetivos táctiles ≥ 44×44 px** (48 px para píldoras y pestañas; 56 px para renglones de lista). Separación mínima de 8 px.
8. **Texto:** cuerpo 16 px; mínimo absoluto 12 px (solo etiquetas en mayúsculas); titulares con `text-wrap: balance`; nada de cortar palabras.
9. **CSS mobile first:** los estilos base son los de 375 px; las mejoras entran con `@media (min-width: 640px)`, `768px`, `960px`. Ningún `max-width` para "arreglar" el móvil.
10. **Peso (objetivos propios, no medidos):** imagen del hero ≤ 40 KB en AVIF a 480 px de ancho, con `fetchpriority="high"`; sin video en la primera pantalla; JavaScript propio de la página ≤ 10 KB; sin Three.js; imágenes de carruseles con `loading="lazy"` y `sizes="86vw"`.
11. **`prefers-reduced-motion`:** sin avance automático, sin transiciones de desplazamiento; todo estado se alcanza con toque.
12. **Bordes seguros:** la barra inferior usa `padding-bottom: env(safe-area-inset-bottom)`; ningún gesto horizontal empieza a menos de 24 px del borde (ahí vive el gesto "atrás" del sistema).

Mismas restricciones de contenido de `CLAUDE.md`: sin logotipos ni interfaz de Mercado Libre, sin cifras de resultado, etiqueta "Ejemplo ilustrativo", IA solo como apoyo de imagen con aviso, y Mercado Libre desde el mes 2, no garantizado.

---

## 4. Conceptos de sección diseñados para 375 px

Fotos disponibles: `manglar-termo-referencia` (como llega), `manglar-termo-ml-1` (portada blanca), `manglar-termo-ml-3` (escala en la mano), `manglar-galeria-botella-deportiva` (en uso), `manglar-sueter-basico-prenda-*` / `-ml-*` (4 colores), `manglar-galeria-{carrito-organizador,prensa-francesa-cafe,mancuerna-fitness}`.

Titular móvil propuesto para todos los héroes (el actual ocupa 4 líneas): mantener el `title` de `site.ts` pero permitir un `titleShort` de dos líneas para < 640 px, por ejemplo "Tu catálogo en Mercado Libre, en orden." El `subtitle` baja de la primera pantalla o se reduce a una línea. *(Es texto nuevo: requiere aprobación del usuario.)*

### Héroes (tres alternativas)

#### M1 · "Portada primero" — rescate de la variante B

- **Contenido real:** `eyebrow`, titular, `cta`, nota de disponibilidad, y los productos de ejemplo de `photoGuides['mercado-libre']`.
- **Composición en 375×640:**

  | y (px) | Alto | Elemento |
  |---|---|---|
  | 0 | 64 | Encabezado del sitio |
  | 76 | 20 | Ruta de categoría ("Deportes › Hidratación › Botellas"), 13 px |
  | 104 | 248 | Carrusel de portadas: recuadro blanco de 248×248 con el producto; la siguiente portada asoma 40 px a la derecha |
  | 360 | 20 | Paginador "1 / 4" + "Ejemplo ilustrativo" |
  | 392 | 76 | Titular, 2 líneas a 32 px |
  | 480 | 44 | Una línea de apoyo, 16 px |
  | 536 | 52 | Botón principal a todo el ancho ("Solicitar diagnóstico") |
  | 600 | 28 | Píldora: "Desde el mes 2 · en planes de 2+ canales" (toca para ir a disponibilidad) |

  El botón termina en y = 588: dentro de la primera pantalla real.
- **Gesto:** deslizar el carrusel cambia de producto (termo → prensa → mancuerna → carrito) y con él la ruta de categoría. Sin avance automático.
- **Qué se quita:** el segundo botón ("Ver cómo preparamos tus fotos") pasa a ser un enlace de texto bajo el pliegue; las cotas y marcas de registro se reducen a las cuatro esquinas.
- **Cómo escala:** ≥ 768 px, dos columnas (texto a la izquierda, recuadro a la derecha de 420 px) y el carrusel pasa a rotación con indicadores; ≥ 960 px, vuelven las cotas, la ruta que se escribe nivel por nivel y el segundo botón.
- **Implementación:** `HeroTile.astro` reescrito mobile first. Carrusel = `<ul>` con `display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none`; cada `<li>` con `flex: 0 0 248px; scroll-snap-align: start`. La ruta se actualiza con un `IntersectionObserver` cuyo `root` es el carrusel (umbral 0,6). Primera imagen `loading="eager" fetchpriority="high"`, las demás `lazy`. ~25 líneas de script.
- **Táctil:** botón 52 px; píldora 44 px de área (28 visibles + relleno); el carrusel es navegable con teclado (`tabindex="0"`, flechas).
- **Reduced motion:** sin cambios (no hay animación automática); `scroll-behavior: auto`.
- **Peso:** 1 imagen crítica (~25–35 KB) + 3 diferidas.

#### M2 · "Historia de una ficha" — la idea de A, nacida en el teléfono

- **Contenido real:** el recorrido completo en cuatro láminas: (1) la foto como la manda el cliente, (2) la portada en fondo blanco, (3) la ficha con título, categoría y ficha técnica, (4) "Lista para publicar".
- **Por qué:** el formato de historias (barras de progreso arriba, tocar para avanzar) es el lenguaje nativo del público de Manglar y del propio home (TikTok). Cuenta lo mismo que la variante A sin scroll fijado y sin perder el efecto en móvil.
- **Composición en 375×640:**

  | y (px) | Alto | Elemento |
  |---|---|---|
  | 0 | 64 | Encabezado |
  | 76 | 40 | Titular compacto, 1–2 líneas a 26 px |
  | 128 | 388 | Tarjeta-historia (343×388, radio 6 px, filete de 1 px): arriba 4 barras de progreso de 2 px; dentro, la lámina; abajo a la izquierda, rótulo de la lámina ("Así nos llega", "Portada en fondo blanco"…) |
  | 528 | 52 | Botón principal a todo el ancho |
  | 592 | 28 | Píldora de disponibilidad |

- **Gesto:** tocar la mitad derecha avanza, la izquierda retrocede; mantener presionado pausa. Avance automático cada 4 s, que se detiene al primer toque y al salir de pantalla. También hay dos botones visibles "‹ ›" de 44 px en las esquinas inferiores de la tarjeta, para que el gesto no sea secreto.
- **Cómo escala:** ≥ 768 px la tarjeta conserva proporción de teléfono (360×480) a la derecha del texto, igual que el celular de `ChannelPhone` en el home; ≥ 960 px puede activarse el modo de escritorio de la variante A (piezas que convergen con el scroll), usando las mismas cuatro láminas como estados.
- **Implementación:** `HeroStory.astro`. Las cuatro láminas son `<li>` superpuestos; el activo se controla con `data-step` en el contenedor. Barras de progreso con una animación CSS de `transform: scaleX()` cuya duración es el intervalo; `animationend` avanza de lámina (sin temporizadores). Zonas de toque = dos `<button>` transparentes con `aria-label` "Anterior" / "Siguiente". La lámina 3 es HTML (la ficha), no una imagen: pesa nada y es legible por lectores de pantalla.
- **Táctil:** zonas de toque de media tarjeta; botones "‹ ›" de 44 px.
- **Reduced motion:** sin avance automático; las barras muestran posición, no tiempo.
- **Peso:** 2 imágenes (referencia y portada); las láminas 3 y 4 son HTML.
- **Riesgo:** el titular queda más pequeño que en M1. Es el hero con más carácter y el más emparentado con el home.

#### M3 · "Toca para ver la diferencia" — rescate de la variante C

- **Contenido real:** antes/después con `manglar-termo-referencia` → `manglar-termo-ml-1`, y el par de ropa.
- **Composición en 375×640:**

  | y (px) | Alto | Elemento |
  |---|---|---|
  | 0 | 64 | Encabezado |
  | 76 | 300 | Marco de 343×300 con la comparación; línea divisoria vertical con manija de 48 px |
  | 388 | 48 | Control de dos posiciones a todo el ancho: "Como nos llega" · "Como se publica" |
  | 452 | 76 | Titular, 2 líneas |
  | 540 | 52 | Botón principal |
  | 600 | 28 | Píldora de disponibilidad |

- **Gesto:** el control de dos posiciones (en la zona del pulgar) lleva la cortina a un extremo u otro con una transición de 400 ms: es el gesto principal y no compite con el scroll. Arrastrar la manija es el gesto secundario. Al entrar, la cortina hace un único vaivén de demostración.
- **Por qué cambia respecto a C:** en C la cortina está bajo el pliegue y depende del arrastre horizontal, que en el teléfono pelea con el scroll y con el gesto "atrás". Aquí la comparación es lo primero que se ve y se maneja con un toque.
- **Cómo escala:** ≥ 768 px, dos columnas; ≥ 960 px, el marco crece, aparecen la tira de secundarias y las pestañas Objeto / Ropa, y la cortina puede ligarse al scroll como en la variante C actual.
- **Implementación:** `HeroWipe.astro` mobile first. Dos `<Image>` apiladas; la superior con `clip-path: inset(0 0 0 var(--cut))`. El control son dos `radio` (`:has(#antes:checked)` fija `--cut` por CSS, sin JavaScript). El arrastre añade ~20 líneas con `pointermove`, `touch-action: pan-y` y la manija a ≥ 24 px de los bordes. Alternativa accesible ya incluida: los propios `radio`.
- **Reduced motion:** sin vaivén ni transición; el control cambia de estado al instante.
- **Peso:** 2 imágenes críticas (~60 KB); es el hero más pesado de los tres.

### Secciones interiores

#### M4 · "Qué hacemos, en tres tarjetas" — sustituye a D

- **Contenido real:** `benefitsTitle` y los tres `benefits`.
- **Composición:** encabezado de 2 líneas y un carrusel de tres tarjetas de 295×340 (79 % del ancho; la siguiente asoma 48 px). Cada tarjeta: arriba una maqueta de 295×180 (tabla de atributos con 3 renglones / recortes de imagen / lista de estados), luego el título y una línea. Paginador "1 / 3". Total ≈ 0,8 pantallas (D ocupa 2,5).
- **Gesto:** deslizar. Las maquetas son estáticas en su estado final; la que entra en vista completa su último renglón (un detalle, 300 ms).
- **Qué se quita:** la barra fija de pestañas, las frases en dos tonos por panel y el índice.
- **Cómo escala:** ≥ 768 px, rejilla de 3 columnas sin carrusel (`overflow: visible; display: grid`); ≥ 960 px puede volver el índice lateral fijo de la variante D.
- **Implementación:** `BenefitsCards.astro`. Mismo carrusel CSS que M1 (se extrae a una clase `.snap-row` compartida). Sin JavaScript salvo el paginador (un `IntersectionObserver`).
- **Reduced motion:** maquetas completas.

#### M5 · "Cuatro reglas, una foto" — rescate de E

- **Contenido real:** las cuatro `photoRules` y las fotos del termo y del suéter.
- **Composición (≈ 1 pantalla, E ocupa 3,1):**

  | Alto | Elemento |
  |---|---|
  | 72 | Encabezado, 2 líneas |
  | 48 | Cuatro pestañas numeradas "01 02 03 04" a todo el ancho (cada una 80×48) |
  | 300 | La foto en recuadro (343×300), que cambia de estado con la regla |
  | 96 | Tarjeta de la regla activa: título + una línea |
  | 24 | "Ejemplo ilustrativo" |

- **Gesto:** tocar una pestaña o deslizar la foto horizontalmente cambia de regla. Dentro de cada regla, **tocar la foto** alterna el estado (sustituye al hover y a la lupa):
  1. Fondo blanco: tocar alterna "incorrecta" (con texto y borde, tachada) / "correcta". Un rótulo bajo la foto dice "Toca la foto para comparar".
  2. Buena resolución: tocar acerca al detalle de la tapa (zoom ×2 con `transform`), tocar otra vez regresa.
  3. Secundarias: la foto es un minicarrusel de tres (en uso, escala, portada).
  4. Una foto por variante: cuatro muestras de color de 48 px bajo la foto cambian el suéter.
- **Cómo escala:** ≥ 768 px, foto a la izquierda y las cuatro reglas visibles a la derecha como lista tocable; ≥ 960 px, el inspector fijado con líneas guía de la variante E actual.
- **Implementación:** `PhotoRules.astro`. Pestañas = cuatro `radio`; los estados se resuelven con `:has()`. El zoom y el alternado son `<button>` que cubren la foto con `aria-pressed`. Deslizar entre reglas: la foto vive en un carrusel `scroll-snap` de cuatro paneles sincronizado con los `radio` (~20 líneas).
- **Táctil:** pestañas 80×48; muestras 48×48; la foto completa es el objetivo.
- **Reduced motion:** sin transición de zoom.
- **Nota:** conservar el aviso de lineamientos e IA al pie.

#### M6 · "La ficha, en cuatro renglones" — rescate de F

- **Contenido real:** las cuatro `listingRules`.
- **Composición:** un acordeón de cuatro renglones de 56 px (Título · Ficha técnica · Variantes · Descripción), cada uno con su número, un punto de estado y la flecha. El primero abre por defecto y muestra su maqueta (≈ 220 px). Total ≈ 0,9 pantallas (F ocupa 2,1).
- **Gesto:** tocar un renglón lo abre y cierra el anterior. Al abrir, la maqueta se completa (las cuatro casillas del título se funden en un renglón; los campos obligatorios pasan de punto carmesí a completo).
- **Cómo escala:** ≥ 768 px, dos columnas (renglones a la izquierda, maqueta activa a la derecha); ≥ 960 px, la ficha completa abierta de la variante F.
- **Implementación:** `ListingAccordion.astro`. `<details name="ficha">` nativo (acordeón exclusivo sin JavaScript); `interpolate-size: allow-keywords` para la altura donde exista. Animaciones internas con `details[open]` como disparador.
- **Reduced motion:** maquetas en estado final al abrir.

#### M7 · "Cinco pasos en una pantalla" — sustituye a G

- **Contenido real:** los cinco `processSteps`.
- **Composición:** línea vertical de 1 px a 20 px del borde izquierdo y cinco renglones de ~92 px: número, título (18 px) y una línea de descripción. Los cinco caben en una pantalla (≈ 520 px con encabezado). Junto al paso 2, una píldora: "Aquí definimos cuándo entra Mercado Libre".
- **Gesto:** ninguno obligatorio; solo scroll normal. La línea se va rellenando en carmesí y el punto de cada paso se enciende al pasar por el centro de la pantalla.
- **Por qué cambia respecto a G:** las tarjetas `sticky` de 276 px se tapan entre sí y gastan 2,2 pantallas; una lista con línea se lee de una mirada.
- **Cómo escala:** ≥ 768 px, los renglones ganan una segunda columna para la descripción; ≥ 960 px, la línea horizontal con el recuadro viajero de la variante G.
- **Implementación:** `ProcessList.astro`. `<ol>` real; relleno de la línea con `scaleY(var(--p))` (la variable `--p` que ya escribe `progress.ts`) o `animation-timeline: view()` donde exista. Sin `sticky`.
- **Reduced motion:** línea completa y todos los puntos encendidos.

#### M8 · "Mes 1 → mes 2" — rescate de H

- **Contenido real:** `page.availability` y la regla de incorporación.
- **Composición (≈ 0,7 pantallas, H ocupa 1,7):** una sola rejilla compacta de 3 filas × 2 columnas, con la etiqueta del canal a la izquierda:

  | | Mes 1 | Desde el mes 2 |
  |---|---|---|
  | **SHEIN** | lleno | lleno |
  | **Mercado Libre** | vacío punteado | rayado diagonal |
  | **TikTok Shop** | vacío punteado | rayado, atenuado |

  Columnas de 110 / 112 / 112 px; filas de 56 px. Debajo: leyenda de una línea ("Lleno: incluido · Rayado: previsto, fecha según tu catálogo"), la frase de disponibilidad en 16 px y el botón.
- **Gesto:** ninguno. Tocar la fila de Mercado Libre despliega la explicación de por qué se empieza con SHEIN (texto de la FAQ correspondiente).
- **Cómo escala:** ≥ 768 px se añade la tercera columna "Después" y el texto pasa al costado; ≥ 960 px, el calendario de tres carriles de la variante H con dibujado.
- **Implementación:** `AvailabilityGrid.astro`. `<table>` real con `<caption>` y el estado también en texto oculto visualmente ("Incluido", "Se incorpora"). Rayado con `repeating-linear-gradient`. Sin JavaScript.
- **Reduced motion:** sin dibujado de entrada.

#### M9 · "Un plan a la vez" — rescate de I

- **Contenido real:** `plans`, `planIncludes`, enlaces de WhatsApp por plan.
- **Composición (≈ 1 pantalla):**

  | Alto | Elemento |
  |---|---|
  | 72 | Encabezado |
  | 52 | Control de tres posiciones a todo el ancho: "1 canal · 2 canales · 3 canales" (cada una 114×52). Abre en **2** |
  | 380 | Tarjeta del plan (carrusel de 3, tarjetas de 316 px; la siguiente asoma): nombre, **precio arriba** ("Desde $10,000 MXN / mes" o "A medida"), resumen, tres renglones de canal de 48 px (SHEIN ✓ · **Mercado Libre** ✓ o — · TikTok Shop ✓ o —) con el de Mercado Libre resaltado, `<details>` "Todo lo que incluye (4)" y el botón del plan |

- **Gesto:** tocar el control o deslizar la tarjeta; ambos quedan sincronizados. En "1 canal", el renglón de Mercado Libre muestra el guion y una nota: "El plan Esencial cubre SHEIN. Para Mercado Libre, elige 2 o 3 canales."
- **Qué cambia respecto a I:** el control deja de ser una barra fija de 132 px (queda en flujo normal, 52 px); el precio sube al inicio; las cuatro filas de servicio, idénticas en los tres planes, se pliegan.
- **Cómo escala:** ≥ 768 px, las tres tarjetas visibles lado a lado con la elegida resaltada; ≥ 960 px, la tabla de filas con cabecera fija de la variante I.
- **Implementación:** `PricingCards.astro`. Control = tres `radio`; resaltado por `:has()`. Sincronía control ↔ carrusel: `scrollIntoView({ inline: 'center' })` al cambiar y `IntersectionObserver` al deslizar (~20 líneas). Se conserva `data-track="plan_click"`.
- **Táctil:** control 52 px; renglones 48 px; botón 52 px.
- **Reduced motion:** `scroll-behavior: auto`.

#### M10 · "Barra de acción + hoja de diagnóstico" — rescate de J

- **Contenido real:** las preguntas filtradas, `contactTitle`, `contactLead`, el diagnóstico de tres toques y el formulario actual.
- **Composición:**
  - **Barra inferior fija** (64 px + área segura) con un solo botón a todo el ancho: "Solicitar diagnóstico". Aparece cuando el botón del hero sale de pantalla y se oculta cuando el formulario final está visible. **Sustituye al círculo flotante de WhatsApp en esta página.**
  - Al tocarla se abre una **hoja inferior** (≈ 70 % del alto, esquinas superiores de 6 px, asa visible, botón de cerrar de 44 px): tres preguntas con píldoras de 48 px de alto —"¿Qué vendes?", "¿Ya publicas en Mercado Libre?", "¿Cuántos productos?"—, la vista previa del mensaje y el botón "Enviar por WhatsApp". Enlace "Prefiero el formulario" que cierra la hoja y baja al formulario.
  - **Preguntas frecuentes:** acordeón nativo con renglones de 56 px mínimo, en flujo normal.
- **Gesto:** tocar para abrir; cerrar con el botón, con la tecla Escape, tocando fuera o deslizando la hoja hacia abajo.
- **Por qué:** el diagnóstico de tres toques es lo más nativo de teléfono que ya existe en la página, y hoy está al final de ~17 pantallas. Así queda a un toque desde cualquier punto.
- **Cómo escala:** ≥ 768 px la barra inferior desaparece (el encabezado ya tiene el botón) y el diagnóstico vuelve a ser un bloque en página; ≥ 960 px, las dos columnas de la variante J (preguntas a la izquierda, diagnóstico fijo a la derecha).
- **Implementación:** `ActionBar.astro` + `DiagnosticSheet.astro`. Hoja = `<dialog>` nativo abierto con `showModal()` (foco atrapado, Escape y fondo incluidos), posicionado con `margin: auto 0 0; max-height: 70svh`. Entrada con `@starting-style` + `translate`. Aparición de la barra con un `IntersectionObserver` sobre el botón del hero. El deslizar-para-cerrar son ~25 líneas de `pointer events` y es opcional. Las respuestas no salen del navegador hasta que se toca el botón.
- **Táctil:** píldoras 48 px con 8 px de separación (hoy 41 px); cerrar 44 px.
- **Reduced motion:** la hoja aparece sin deslizarse.
- **Pendiente de decidir:** el círculo flotante es global (`Layout`). Hay que ocultarlo en las páginas que usen la barra, o sustituirlo en todo el sitio.

### Página resultante (móvil)

| Orden | Sección | Pantallas |
|---|---|---|
| 1 | Hero (M1, M2 o M3) | 1,0 |
| 2 | M4 Qué hacemos | 0,8 |
| 3 | M5 Reglas de foto | 1,0 |
| 4 | M6 La ficha | 0,9 |
| 5 | M7 Proceso | 0,9 |
| 6 | M8 Mes 1 → mes 2 | 0,7 |
| 7 | M9 Planes | 1,0 |
| 8 | Preguntas | 0,8 |
| 9 | Formulario | 1,2 |
| | **Total** | **≈ 8,3** (hoy ≈ 18) |

Barra de acción (M10) presente de la sección 2 a la 8.

**Recomendación de hero:** M1 si se prioriza claridad y velocidad; M2 si se quiere un momento memorable y continuidad con el home. M3 es el más visual pero el más pesado.

---

## 5. Dos direcciones de estilo mobile first para las cuatro páginas interiores

Ambas mantienen el sistema: fondo `#0e0e10`, paneles `#151518` / `#1c1c21`, acento `#e80048` (tinte `#ff8c95` en texto), Plus Jakarta Sans 500, Manrope, filetes de 1 px, sin sombras, radios de 2–6 px, botones píldora.

### Dirección 1 · "Hoja técnica de bolsillo"

**Idea.** La dirección "Hoja técnica" de la primera ronda, reconstruida desde el teléfono: una sola columna de 343 px, un gesto, una acción fija.

- **Esqueleto común a las cuatro páginas:** portada del canal arriba (la *forma* del canal: 9:16 en LIVE, 3:4 en SHEIN, cuadrado blanco en Mercado Libre, cuadrado + tira en TikTok Shop) → titular de 2 líneas → botón. Después, secciones de ≤ 1 pantalla.
- **Un gesto:** carrusel horizontal con tarjetas de ~86 % y la siguiente asomando, con paginador "1 / 3". Mismo componente (`.snap-row`) en las cuatro páginas.
- **Una acción:** barra inferior fija de un botón que abre la hoja de diagnóstico.
- **Tipografía móvil:** titular 30–32 px / 1,08; título de sección 26 px; cuerpo 16 px / 1,6; etiquetas 12 px en mayúsculas con tracking 0,14 em (hoy hay etiquetas de 10–11 px).
- **Retícula:** los filetes verticales de fondo se quitan en < 768 px (son ruido en una columna); quedan los horizontales entre secciones y las marcas de esquina en las portadas.
- **Estados:** todo lo interactivo muestra su estado activo con el filete o punto carmesí; nada depende de hover.
- **Escala:** 640 px → carruseles de 2 tarjetas visibles; 768 px → rejillas y dos columnas, desaparece la barra inferior; 960 px → se activan los mecanismos de escritorio ya implementados (índice fijo, inspector, línea horizontal, tabla).
- **Relación con el home:** el celular con ficha del hero 3D y de `ChannelPhone` es el mismo objeto; en las interiores, la página entera *es* ese celular.
- **A favor:** rápida de construir (reutiliza casi todo lo implementado como capa ≥ 960 px), ligera, clara para un lector de correo. **En contra:** sobria; depende de que las fotos reales luzcan.

### Dirección 2 · "Formato historia"

**Idea.** Las interiores hablan el idioma de la plataforma que Manglar vende: láminas verticales, barras de progreso, tocar para avanzar. El home es el set de TikTok LIVE; las interiores son sus historias.

- **Hero común:** la tarjeta-historia de M2, con cuatro láminas por canal (LIVE: antes / durante / después / reporte; SHEIN: foto / 3:4 / ficha / publicada; Mercado Libre: foto / fondo blanco / ficha / publicada; TikTok Shop: foto / portada / ficha / anclada al LIVE).
- **Secciones como láminas:** cada sección es una tarjeta a sangre casi completa (343 px, alto ≤ 85 % de la pantalla) con una sola idea y un rótulo grande; entre secciones, un filete y un número.
- **Medios:** fotos reales a sangre y los videos de `public/videos/` en bucle silencioso, solo cuando están en pantalla y nunca en la primera.
- **Luz:** degradado radial vino muy tenue detrás de las tarjetas, heredado del set del home (degradado CSS, no sombra).
- **Detalle en hojas inferiores:** lo secundario (qué incluye, por qué SHEIN primero) se abre en hoja, no ocupa página.
- **Escala:** ≥ 768 px, las tarjetas conservan proporción de teléfono y se acomodan de dos en dos o junto al texto; ≥ 960 px, el celular fijo a un lado con el contenido corriendo al otro (patrón de `ChannelPhone`).
- **A favor:** memorable, coherente con el negocio y con el home, muy natural para LIVE y TikTok Shop. **En contra:** más peso (video), el avance automático exige cuidado de accesibilidad, y el contenido denso de Mercado Libre (planes, ficha técnica) encaja peor en láminas; no usar `scroll-snap` vertical obligatorio en la página (atrapa el scroll).

### Recomendación

**Dirección 1 como base de las cuatro páginas, con el hero-historia (M2) como único momento de la Dirección 2 en cada una.** Da páginas de ~8 pantallas, un solo gesto que aprender y una acción siempre al alcance del pulgar, y deja en cada página una pieza con el carácter del home.

---

## 6. Notas para la fase 2

- **Qué se conserva del código actual:** casi todo, como capa de escritorio. Los componentes de `lab-mercado-libre/` pasan a ser el comportamiento `@media (min-width: 960px)` de los nuevos; lo que hay que escribir es la base de 375 px.
- **Piezas compartidas nuevas:** `.snap-row` (carrusel CSS), `ActionBar`, `DiagnosticSheet`, y el paginador. Sirven a las cuatro páginas.
- **Orden del CSS:** base móvil sin media queries; después `min-width: 640px`, `768px`, `960px`. Hoy los componentes del laboratorio mezclan ambos sentidos: hay 10 consultas `max-width` (en 8 archivos, incluidos `lab.css`, los tres héroes, `ProcessLine` y `PricingTable`) junto a 11 `min-width`; las `max-width` son los parches de móvil que hay que eliminar.
- **Probar en:** 320 px (iPhone SE), 375 px y 412 px, con la barra del navegador visible; y con texto ampliado al 120 %.
- **Pendientes que requieren decisión del usuario:** (1) titular corto para móvil (texto nuevo); (2) quitar o sustituir el círculo flotante de WhatsApp; (3) hero M1 o M2.
- **Compatibilidad:** `:has()`, `<details name>`, `<dialog>`, `@starting-style`, `interpolate-size` y `animation-timeline` como mejora progresiva; cada concepto tiene un estado base utilizable sin ellos.

### Sitios visitados en móvil (15)

linear.app/pricing · shopify.com/mx/precios · vercel.com/pricing · attio.com · ramp.com · stripe.com/mx/payments · mercury.com · terminal-industries.com · flexport.com · zipline.com · shopify.com/editions/winter2026 · apple.com/mx/airpods-pro · nubank.com.mx · kavak.com/mx · airbnb.mx/host/homes
