# Investigación — sección de planes de `/mercado-libre/` · MOBILE FIRST

Fecha: 12 dic 2026. Objetivo: rediseñar la sección «¿En qué marketplaces quieres vender?» (`PlanPicker.astro`),
donde el visitante marca marketplaces y el plan sale de cuántos eligió (Esencial 1 · Crecimiento 2 · Expansión 3).

Regla de negocio vigente (manda sobre `CLAUDE.md` y `site.ts`): se eligen uno, dos o los tres marketplaces a la vez,
desde el inicio y en cualquier orden. No hay «SHEIN primero» ni «desde el mes 2».

## 0. Diagnóstico de la sección actual

- **375 px:** funciona: chips de 48 px, tarjeta única debajo, botón de 52 px. Pero la tarjeta repite la elección
  («Tus marketplaces, desde el inicio» + lista) y el botón queda a ~1,4 pantallas del titular.
- **1280 px:** los chips se apilan en una columna estrecha a la izquierda (≈240 px de ancho útil) y la tarjeta queda
  a la derecha con 420 px: entre ambos quedan ~500 px vacíos. La columna izquierda no tiene nada más que tres píldoras.
- No comunica que los otros dos planes existen hasta que el visitante juega con los chips.
- Sin JavaScript se ven las tres tarjetas (bien): conservar esa degradación.

## 1. Referencias (medidas primero en 375×812, luego tres en 1280×800)

Medido con JavaScript en la página: alto total en pantallas de 812 px, elementos `sticky`/`fixed`, contenedores con
desplazamiento horizontal (y si llevan `scroll-snap`), tamaño de controles y botones. No se copió texto ni recursos.

### 1. HubSpot — Marketing Hub pricing · hubspot.com/pricing/marketing
- **Notable:** las tarjetas de plan son un carrusel horizontal con la siguiente asomando; un enlace «Calculate your price» lleva a un configurador aparte.
- **Medido:** 7,4 pantallas. Carrusel con `scroll-snap-type: x mandatory`; 2 tablas; 1 `sticky`. Botón principal del plan 232×40 (bajo el mínimo de 44).
- **Para Manglar:** con solo tres planes, el carrusel esconde los otros dos; preferible verlos todos a la vez. Sí tomar la idea de un «calcula tu plan» como acceso directo.

### 2. Klaviyo — Precios · klaviyo.com/es/pricing
- **Notable:** pestañas «Planes / Todos los productos» y un control deslizante de contactos que recalcula el precio.
- **Medido:** 8,3 pantallas, 20 `<details>`, 2 `sticky`. El deslizador mide **24 px** de alto: incómodo con el pulgar. Botones «Empezar» 100×42.
- **Para Manglar:** la elección es discreta (1, 2, 3), no continua: un deslizador sobra. Tomar el recálculo inmediato del precio junto al control.

### 3. Apple — Comprar iPhone 17 (MX) · apple.com/mx/shop/buy-iphone/iphone-17
- **Notable:** cada paso es una pregunta con titular en dos tonos («Acabado. Elige tu favorito.»), igual que la cabecera de Manglar. Las opciones son renglones completos con el precio dentro.
- **Medido (375):** opciones de **328×84 px** (todo el ancho), 11 radios, resumen «Tu nuevo iPhone te espera» a 3,1 pantallas con botón «Continuar» de 44 px. Sin `sticky` en móvil.
- **Medido (1280):** imagen `sticky` de 792×691 a la izquierda, columna de opciones de 328 px a la derecha.
- **Para Manglar:** renglones grandes por marketplace con una línea de qué hacemos ahí; el `sticky` solo en escritorio.

### 4. Totalplay — Paquetes · totalplay.com.mx/paquetes
- **Notable:** un interruptor segmentado «Internet / Internet + TV» decide qué paquetes aparecen debajo: elegir servicios → ver precio.
- **Medido:** 3,1 pantallas; segmento de 176×65 por opción; tarjetas de 320 px en desplazamiento horizontal **sin** `scroll-snap`.
- **Para Manglar:** el segmento grande como control principal funciona; evitar carruseles sin `snap`.

### 5. Notion — Pricing · notion.com/pricing
- **Notable:** segmento a todo el ancho (mensual / anual) arriba de las tarjetas apiladas; el resto se pliega.
- **Medido:** 7,5 pantallas, 18 `<details>`, sin carrusel. Botones de plan 275×36 (bajo el mínimo).
- **Para Manglar:** el segmento a todo el ancho es el control más claro en 375 px; los botones, en cambio, deben subir a 48–52 px.

### 6. Mailchimp — Precios de marketing · mailchimp.com/es/pricing/marketing
- **Notable:** botón «Encuentra el plan adecuado» (cuestionario) antes de las tarjetas; selector de contactos dentro de la tarjeta; barra de plan `sticky` en la comparación.
- **Medido:** **14,4 pantallas** (advertencia de largo), 4 tablas, barra `sticky` de 59 px. Botones «Comprar ahora» 287×44.
- **Para Manglar:** la pregunta delante del precio ayuda a quien no sabe qué plan; no reproducir la longitud.

### 7. Spotify Premium (MX) · spotify.com/mx/premium
- **Notable:** los planes se distinguen por **cuántas cuentas** incluyen (1, 2, hasta 6): la misma lógica que Manglar (1, 2, 3 marketplaces).
- **Medido:** 19 pantallas; cada plan es una tarjeta apilada de ~700 px; botones 263×48.
- **Para Manglar:** nombrar el plan junto a su número («Crecimiento · 2 marketplaces») y mostrar los tres a la vez, pero mucho más compactos.

### 8. Tesla — Diseña tu Model 3 (MX) · tesla.com/es_mx/model3/design
- **Notable:** barra inferior fija con el precio y «Ordenar»; cada opción actualiza el precio de la barra.
- **Medido (375):** barra `fixed` de **70 px** al pie (zona del pulgar), imagen `sticky` de 210 px, opciones de 327×130. (En 1280 el sitio devolvió 403.)
- **Para Manglar:** una barra de resumen al pie, pero `sticky` **dentro de la sección** (se va al salir de ella) para no fijar nada en toda la página.

### 9. Telcel — Planes de renta · telcel.com/personas/planes-de-renta/tarifas-y-opciones
- **Notable:** la tarjeta termina en un bloque de precio con el botón debajo y un enlace secundario «Comparar».
- **Medido:** 5,5 pantallas; botón de plan a todo el ancho de la tarjeta; banner de cookies `fixed` de 130 px que tapa el pie.
- **Para Manglar:** precio y botón juntos, al final, a todo el ancho. Cuidar que la burbuja de WhatsApp no tape el botón.

### 10. Pipedrive — Precios · pipedrive.com/es/pricing
- **Notable:** después de los planes, un bloque «¿Necesitas ayuda para elegir el plan?».
- **Medido:** 10,1 pantallas; interruptor mensual/anual de **24 px** de alto (objetivo pequeño).
- **Para Manglar:** ofrecer una salida para el indeciso: «¿No sabes cuántos? Lo vemos en el diagnóstico».

### 11. Intercom — Precios · intercom.com/es-la/pricing
- **Notable:** calculadora con «Su configuración» a la izquierda y **«Su presupuesto» como recibo** a la derecha: renglones, total, por qué ese plan y botón dentro del recibo. El total gira con dígitos tipo odómetro.
- **Medido (375):** calculadora de 1 423 px (1,75 pantallas); segmento de 2 opciones de 165×36; deslizadores de 12 px de alto (muy pequeños); interruptor de 20×12.
- **Medido (1280):** configuración en x=120, recibo en x=673, ambos en la misma altura: no queda hueco.
- **Para Manglar:** el **recibo** resuelve el espacio vacío de escritorio: elección a la izquierda, recibo con el plan, el precio y el botón a la derecha, alineados arriba.

### 12. Revolut México — Compara los planes · revolut.com/es-MX/our-pricing-plans
- **Notable:** tema oscuro; pestañas-píldora (Estándar, Plus, Premium, Metal, Ultra) en fila con desplazamiento horizontal; se ve un plan a la vez.
- **Medido:** 12,7 pantallas; pestañas de 62–97×36 (bajo 44); 5 pestañas en 335 px.
- **Para Manglar:** el segmento de pocos valores cabe completo en 375 px sin desplazar; subir a 48 px.

### 13. Linear — Pricing · linear.app/pricing (re-medido, ya estaba en el informe móvil)
- **Medido:** 9,8 pantallas, 1 `sticky`, botones «Get started» 327×40.
- **Para Manglar:** planes apilados simples, sin tablas: la longitud ideal ronda 1–1,5 pantallas para esta sección.

Visitados sin resultado útil: AT&T México (403), BBVA México tarjetas (catálogo sin selector).

## 2. Lo que se repite

1. **Un control principal grande** (segmento o renglones a todo el ancho) y el precio que cambia **al lado o justo debajo**.
2. Los mejores muestran **todas las opciones de plan a la vez** cuando son ≤ 3 (Spotify, Notion); el carrusel esconde (HubSpot).
3. **Recibo / resumen** con el botón dentro (Intercom, Tesla, Apple): en escritorio llena la columna derecha a la misma altura que la elección.
4. Casi todos fallan en objetivos táctiles de los controles secundarios (24, 12, 36 px). Manglar: 48 px mínimo en controles, 52 en el botón.
5. La barra de precio al pie (Tesla) está en la zona del pulgar, pero fijarla en toda la página contradice la regla de este sitio; dentro de la sección sí.

## 3. Conceptos para Manglar (montados en `/mercado-libre/` como B–F)

| | Concepto | Idea | Toma de |
|---|---|---|---|
| **B** | Recibo en vivo | Renglones grandes por marketplace (con lo que hacemos ahí) + recibo con renglones, plan, precio y botón. Escritorio: dos columnas a la misma altura; el recibo `sticky` solo ≥ 960 px. | Intercom, Apple |
| **C** | Tres planes, uno encendido | Píldoras arriba; debajo los tres planes siempre visibles (filas en móvil, tres columnas en escritorio) y se enciende el que corresponde. Cada plan conserva su botón. | Spotify, Notion |
| **D** | Barra al pulgar | Tarjetas de marketplace grandes; barra de resumen `sticky` al pie **dentro de la sección** con plan, precio y botón. En escritorio las tarjetas van en tres columnas y la barra queda debajo. | Tesla, Telcel |
| **E** | Primero cuántos | Flujo inverso: segmento 1 · 2 · 3 a todo el ancho decide el plan; luego se eligen cuáles (exactamente ese número). | Totalplay, Notion, Revolut |
| **F** | Hoja técnica | Una sola tarjeta-ficha: renglones con interruptor por marketplace, cabecera con plan y precio que cambia con dígitos tipo odómetro (sin animación con reduced-motion) y botón al pie. Escritorio: dos columnas dentro de la misma tarjeta. | Intercom, hoja técnica del sitio |

Todas: Mercado Libre marcado por defecto (es la página), al menos un marketplace siempre elegido, botón de WhatsApp con
`data-track="plan_click"` y el mensaje con los marketplaces elegidos, sin precio para 2 y 3 («A medida»), aviso de
alcance y de que no hay garantía de ventas. Sin JavaScript queda un estado legible.
