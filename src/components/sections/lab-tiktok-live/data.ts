// Contenido de /tiktok-live/ que no vive en site.ts (textos de la página anterior, sin cambios de fondo).
// liveService, liveFaqs, liveProcess y liveStructure se siguen leyendo de src/data/site.ts.

export const heroCopy = {
  eyebrow: 'Live shopping para marcas · TikTok Shop',
  title: 'Vendemos tus productos en vivo en TikTok Shop, con presentador incluido.',
  trackLabel: 'live_landing',
  // Versión corta del titular (es el H1 de /tiktok-live/) y del lead para la primera pantalla del teléfono.
  shortTitle: 'Live shopping en TikTok: vendemos tus productos en vivo.',
  shortLead: 'En TikTok Shop, con estudio y presentador de nuestro equipo. Tú solo envías el producto.',
} as const;

// Línea de contexto de la barra de acción según la sección visible.
export const dockLabels = {
  base: 'Diagnóstico sin costo en 48 horas',
  host: 'Presentador incluido',
  scope: 'Sin precio publicado: lo definimos contigo',
  start: 'Disponible desde el inicio del servicio',
} as const;

// Fichas de respuesta rápida: texto corto → pregunta completa de la FAQ.
export const faqChips = [
  { label: '¿Cuánto cuesta?', question: '¿Cuánto cuesta la gestión de TikTok LIVE?' },
  { label: '¿Qué necesito?', question: '¿Qué necesito para empezar con TikTok LIVE?' },
  { label: '¿Quién conduce?', question: '¿Quién conduce las transmisiones de TikTok LIVE?' },
  { label: '¿Envío mis productos?', question: '¿Tengo que enviar mis productos?' },
] as const;

export const clientNeeds = {
  eyebrow: 'Qué necesitamos de ti',
  title: 'Tú pones el producto. Nosotros, todo lo demás.',
  lead: 'Trabajamos para marcas, fabricantes y distribuidores que quieren vender producto en vivo. Para empezar solo necesitamos dos cosas de tu parte.',
  items: [
    { title: 'Tu producto', desc: 'Nos envías las prendas o productos que quieres vender. El presentador los muestra y los prueba en cámara.' },
    { title: 'Tu mínimo por prenda', desc: 'Nos dices cuánto es lo mínimo que quieres recibir por cada pieza. Con eso planeamos precios y promociones del LIVE.' },
  ],
  rest: 'Estudio, presentador, guion, producción, operación de la transmisión y reporte. No necesitas equipo ni espacio propio.',
} as const;

export const includes = [
  'Set ambientado para la transmisión',
  'Equipo completo de producción',
  'Presentador y operación detrás de cámara (back-office)',
  'Guion de cada sesión',
  'Reporte de resultados después de cada transmisión',
] as const;

// Renglones de los «Créditos»: lo que incluye cada sesión y lo que hace el equipo antes, durante y después.
// Detalle de «Manglar pone» (hoja inferior en el teléfono, lista abierta en escritorio).
export const credits = [
  { role: 'Set ambientado para la transmisión', group: 'Estudio' },
  { role: 'Equipo completo de producción', group: 'Estudio' },
  { role: 'Presentador', group: 'Al aire' },
  { role: 'Operación detrás de cámara (back-office)', group: 'Al aire' },
  { role: 'Guion y orden de productos', group: 'Antes' },
  { role: 'Productos anclados y ofertas listas', group: 'Antes' },
  { role: 'Promociones activadas en el momento indicado', group: 'Durante' },
  { role: 'Interacción con la audiencia', group: 'Durante' },
  { role: 'Reporte de resultados de cada transmisión', group: 'Después' },
  { role: 'Ajustes para la siguiente sesión', group: 'Después' },
] as const;

export const gains = {
  eyebrow: 'Qué ganas',
  title: 'Un canal de venta en vivo sin armar un equipo propio.',
  items: [
    { title: 'Sin contratar presentadores', desc: 'Nuestro equipo conduce las sesiones; tu empresa no necesita poner a nadie frente a la cámara.' },
    { title: 'Disponible desde el inicio', desc: 'Puedes comenzar con TikTok LIVE desde el primer mes del servicio.' },
    { title: 'Mejora sesión a sesión', desc: 'Revisamos cada transmisión y ajustamos guion, productos y promociones para la siguiente.' },
  ],
} as const;

export const schedule = {
  eyebrow: 'Horarios y formatos',
  title: 'El mejor horario depende de lo que vendes.',
  lead: 'Cada categoría tiene su público y sus momentos de compra. Armamos el calendario de transmisiones según tu producto, en cualquier franja del día, y elegimos el formato y la frecuencia según tus objetivos.',
  points: [
    { title: 'Según tu categoría', desc: 'Hogar, moda, belleza o fitness no se compran a la misma hora. Ubicamos tus transmisiones en los momentos en que tu comprador está activo, de mañana, tarde o noche.' },
    { title: 'Tiempo suficiente al aire', desc: 'En los primeros minutos el algoritmo apenas está encontrando a tu público. Por eso nuestra sesión base dura 4 horas, y la alargamos o la convertimos en maratón cuando la fecha lo pide.' },
    { title: 'Uno o varios turnos al día', desc: 'Podemos cubrir distintas franjas para llegar a audiencias diferentes y ajustar el calendario conforme vemos cómo responde tu producto. Lo definimos contigo en el diagnóstico.' },
  ],
  note: 'Ejemplo ilustrativo; el calendario se define en el diagnóstico.',
} as const;

export const formats = [
  { id: 'base', label: 'Sesión de 4 horas', title: 'Nuestro formato base', desc: 'Un bloque continuo con tiempo suficiente para que el algoritmo encuentre a tu público y el presentador muestre todo tu producto.' },
  { id: 'custom', label: 'Personalizable', title: 'A la medida de tu producto', desc: 'Ajustamos duración, frecuencia y turnos según tu categoría, tu inventario y tus objetivos.' },
  { id: 'maraton', label: 'Maratón', title: 'Para fechas clave', desc: 'Transmisiones de varias horas continuas para lanzamientos, liquidaciones y temporadas de alta demanda.' },
] as const;

export const categories = ['Hogar', 'Moda', 'Belleza', 'Fitness'] as const;

export const shopIndex = {
  eyebrow: 'Más que el LIVE',
  title: 'El mismo equipo que prepara tu catálogo lo presenta en vivo.',
  lead: 'No somos solo un estudio de transmisiones. Fotografiamos tus productos, publicamos tu tienda en TikTok Shop y, si lo necesitas, operamos también tu catálogo en SHEIN y Mercado Libre.',
  services: [
    { id: 'fichas', title: 'Catálogo listo para vender', desc: 'Carga y optimización de tus productos en TikTok Shop para anclarlos durante el LIVE.' },
    { id: 'campanas', title: 'Campañas y promociones', desc: 'Registro y gestión de las campañas de la plataforma en las que participa tu tienda.' },
    { id: 'fotografia', title: 'Fotos lifestyle', desc: 'Producción de fotografías de tus productos en contexto de uso.', note: 'Cuando usamos IA como apoyo para una imagen, la revisamos antes de publicarla y te lo informamos.' },
    { id: 'publicacion', title: 'Publicación diaria', desc: 'Una publicación de producto al día en formato foto para mantener tu cuenta activa entre transmisiones.' },
  ],
} as const;

export const liveCategories = ['Moda', 'Calzado', 'Accesorios', 'Belleza', 'Hogar'] as const;

export const casting = {
  title: '¿Sabes vender frente a cámara?',
  desc: 'Buscamos presentadores con energía, facilidad de palabra y ganas de crecer en la venta en vivo. Escríbenos y envíanos un video de un minuto presentándote.',
  cta: 'Quiero ser presentador',
  message: 'Hola, me interesa ser presentador de TikTok LIVE en Agencia Manglar.',
} as const;

// Preguntas de ejemplo para los chats simulados (sin cifras ni nombres reales de clientes).
export const chatFeed: [string, string][] = [
  ['Ana', '¿Tienen talla M?'],
  ['Luis R.', '¿Hacen envíos a Monterrey?'],
  ['Carlos M.', '¿De qué material es?'],
  ['Lucía M.', 'Muéstralo de espalda porfa'],
  ['Sofi G.', '¿Qué otros colores tienen?'],
  ['Dani', '¿Viene amplio o justo?'],
  ['Rocío', '¿Cuánto tarda el envío?'],
  ['Karla S.', '¡Qué bonito se ve!'],
];

// ——— «Qué hacemos» (laboratorio, tres opciones). TEXTO NUEVO, pendiente de aprobación. ———
// Se apoya en `credits`, `includes`, `clientNeeds` y liveFaqs: no agrega servicios ni promesas.

/** Opción A — «Créditos»: quién hace cada cosa en una sesión. */
export const whatCredits = {
  title: ['Tú envías el producto.', 'Lo demás sale en los créditos.'],
  client: { role: 'Producto y mínimo por prenda', who: 'Tu marca' },
  groups: ['Estudio', 'Antes', 'Al aire', 'Durante', 'Después'],
} as const;

/** Opción B — «El set»: lo que hay en el estudio durante una sesión. x/y en % sobre la foto. */
export const whatSet = [
  { x: 52, y: 17, title: 'Presentador de nuestro equipo', desc: 'Conduce la sesión, muestra cada producto en uso y responde las dudas del chat.' },
  { x: 76, y: 60, title: 'Tu producto en mano', desc: 'Nos envías las piezas. El presentador las tiene en el estudio para mostrarlas y probarlas en cámara.' },
  { x: 13, y: 12, title: 'Equipo completo de producción', desc: 'Iluminación, cámara y audio listos en nuestro estudio. No necesitas equipo propio.' },
  { x: 88, y: 12, title: 'Set ambientado', desc: 'Un espacio preparado para la transmisión. No necesitas un lugar donde grabar.' },
  { x: 10, y: 48, title: 'Operación detrás de cámara', desc: 'El equipo ancla productos, activa promociones en el momento indicado y cuida la transmisión.' },
] as const;

/** Opción C — «La lista»: pendientes de vender en vivo; los nuestros ya vienen tachados. */
export const whatList = {
  ours: [
    'Conseguir un estudio y ambientar el set',
    'Tener iluminación, cámara y audio',
    'Encontrar a un presentador que sepa vender',
    'Escribir el guion de cada sesión',
    'Anclar productos y dejar las ofertas listas',
    'Activar promociones mientras se transmite',
    'Atender a la audiencia en el chat',
    'Revisar los resultados y ajustar la siguiente sesión',
  ],
  yours: ['Enviarnos tu producto', 'Decirnos tu mínimo por prenda'],
} as const;
