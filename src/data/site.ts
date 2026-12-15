// Datos de negocio compartidos por todas las páginas.
// Cambia aquí contacto, planes o preguntas frecuentes sin tocar los componentes.

export const site = {
  name: 'Agencia Manglar',
  shortName: 'Manglar',
  url: 'https://agenciamanglar.mx',
  email: 'contacto@agenciamanglar.mx',
  whatsappNumber: '525544636484',
  phoneDisplay: '+52 55 4463 6484',
  social: {
    tiktok: 'https://tiktok.com/@agenciamanglar.mx',
    instagram: 'https://instagram.com/agenciamanglar.mx',
  },
} as const;

export const whatsappLink = (
  message = 'Hola, me gustaría solicitar un diagnóstico con Agencia Manglar para TikTok LIVE o la gestión de mi catálogo.'
) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Mensaje de los enlaces globales (menú, botón flotante y footer) según la página. Sin entrada: mensaje general. */
const liveQuoteMessage = 'Hola, quiero cotizar una transmisión de TikTok LIVE con Agencia Manglar.';

const whatsappMessageByPath: Record<string, string> = {
  '/tiktok-live/': liveQuoteMessage,
  '/tiktok-shop/': 'Hola, me interesa la gestión de mi catálogo en TikTok Shop con Agencia Manglar.',
  '/gestion-shein/': 'Hola, me interesa la gestión de mi catálogo en SHEIN con Agencia Manglar.',
  '/vender-en-shein/': 'Hola, quiero comenzar a vender en SHEIN con Agencia Manglar.',
  '/mercado-libre/': 'Hola, me interesa la gestión de mi catálogo en Mercado Libre con Agencia Manglar.',
};
export const whatsappLinkFor = (pathname: string) => whatsappLink(whatsappMessageByPath[pathname]);

export const marketplaces = [
  {
    id: 'shein',
    name: 'SHEIN',
    desc: 'Preparación de fichas, imágenes y publicación para el marketplace de moda y estilo de vida.',
  },
  {
    id: 'mercado-libre',
    name: 'Mercado Libre',
    desc: 'Organización de atributos, variantes y publicaciones según los requisitos de cada categoría.',
  },
  {
    id: 'tiktok-shop',
    name: 'TikTok Shop',
    desc: 'Catálogo listo para un marketplace de descubrimiento con fichas claras y visuales consistentes.',
  },
] as const;

export type MarketplaceId = (typeof marketplaces)[number]['id'];

const marketplacePaths: Record<MarketplaceId, string> = {
  shein: '/gestion-shein/',
  'mercado-libre': '/mercado-libre/',
  'tiktok-shop': '/tiktok-shop/',
};
export const marketplaceHref = (id: MarketplaceId) => marketplacePaths[id];

export type GuideRule = { title: string; desc: string };
export type PhotoGuide = {
  title: string;
  lead: string;
  photoRules: GuideRule[];
  listingRules: string[];
  examples: { image: string; caption: string; alt: string }[];
};

/**
 * Criterios de fotografía y fichas por marketplace (guía general).
 * Las imágenes se resuelven por nombre de archivo en PhotoGuide.astro.
 */
export const photoGuides: Record<MarketplaceId, PhotoGuide> = {
  shein: {
    title: 'Fotos y fichas hechas con las reglas de SHEIN.',
    lead: 'SHEIN es un marketplace de moda y estilo de vida con criterios visuales muy definidos. Preparamos cada producto para que cumpla con ellos desde la primera carga.',
    photoRules: [
      { title: 'Formato vertical 3:4', desc: 'Todas las imágenes de un producto en proporción vertical, con el mismo encuadre en toda la colección.' },
      { title: 'Producto protagonista', desc: 'Fondos limpios o ambientes sencillos que no compiten con la prenda. Nada de textos, marcas de agua ni collages.' },
      { title: 'Modelo y detalle', desc: 'Fotos con modelo para mostrar caída y talla, y acercamientos de tela, costuras y acabados.' },
      { title: 'Cada variante, su foto', desc: 'Cada color se fotografía por separado para que el cliente vea exactamente lo que compra.' },
    ],
    listingRules: [
      'Títulos descriptivos con tipo de prenda, estilo y material',
      'Atributos completos según la categoría',
      'Tablas de tallas y medidas consistentes',
      'Variantes de color y talla bien organizadas',
    ],
    examples: [
      { image: 'manglar-galeria-sueter-navideno-mujer', caption: 'Foto con modelo', alt: 'Mujer con suéter navideño en exterior decorado' },
      { image: 'manglar-galeria-sueter-negro-mujer', caption: 'Prenda en uso', alt: 'Mujer con suéter de punto negro' },
      { image: 'manglar-galeria-look-rosa-nina', caption: 'Look completo', alt: 'Niña con conjunto rosa' },
      { image: 'manglar-galeria-bolso-beige-mujer', caption: 'Accesorio en contexto', alt: 'Mujer con bolso beige de hombro' },
    ],
  },
  'mercado-libre': {
    title: 'Fotos y fichas hechas con las reglas de Mercado Libre.',
    lead: 'Mercado Libre revisa la calidad de cada publicación: la foto principal, los atributos y la ficha técnica influyen en cómo se muestra tu producto. Preparamos todo para cumplir con sus criterios.',
    photoRules: [
      { title: 'Foto principal en fondo blanco', desc: 'Producto centrado, sobre fondo blanco, sin textos, logotipos, marcas de agua ni bordes.' },
      { title: 'Buena resolución', desc: 'Imágenes nítidas y con el tamaño suficiente para que el comprador pueda hacer zoom.' },
      { title: 'Fotos secundarias que venden', desc: 'Producto en uso, detalles, medidas y contenido del paquete en las imágenes adicionales.' },
      { title: 'Una foto por variante', desc: 'Cada color o modelo con sus propias imágenes, para evitar devoluciones por confusión.' },
    ],
    listingRules: [
      'Títulos con producto, marca, modelo y característica principal',
      'Ficha técnica y atributos obligatorios completos por categoría',
      'Variantes agrupadas en una sola publicación',
      'Descripciones claras, sin datos de contacto ni enlaces',
    ],
    examples: [
      { image: 'manglar-galeria-carrito-organizador', caption: 'Producto en su espacio', alt: 'Carrito organizador negro con productos de baño' },
      { image: 'manglar-galeria-prensa-francesa-cafe', caption: 'Producto en uso', alt: 'Persona preparando café en prensa francesa' },
      { image: 'manglar-galeria-mancuerna-fitness', caption: 'Escala y uso', alt: 'Mujer entrenando con mancuerna hexagonal' },
      { image: 'manglar-galeria-botella-deportiva', caption: 'Estilo de vida', alt: 'Mujer bebiendo de una botella deportiva azul' },
    ],
  },
  'tiktok-shop': {
    title: 'Fotos y fichas hechas con las reglas de TikTok Shop.',
    lead: 'En TikTok Shop el producto se descubre mientras la gente navega. Las fotos tienen que cumplir las reglas de la plataforma y además detener el scroll.',
    photoRules: [
      { title: 'Foto principal cuadrada y limpia', desc: 'Producto completo sobre fondo claro, sin textos promocionales, marcas de agua ni bordes.' },
      { title: 'Fotos lifestyle', desc: 'Imágenes del producto en uso, con personas y ambientes reales, para generar deseo.' },
      { title: 'Consistencia de tienda', desc: 'Una misma identidad visual en todo el catálogo, para que tu tienda se reconozca.' },
      { title: 'Listo para el LIVE', desc: 'Productos con fotos y fichas completas para anclarlos durante tus transmisiones.' },
    ],
    listingRules: [
      'Títulos claros, sin emojis ni promesas exageradas',
      'Atributos y variantes completos según la categoría',
      'Descripciones fáciles de leer en el celular',
      'Una publicación de producto al día para mantener tu cuenta activa',
    ],
    examples: [
      { image: 'manglar-galeria-vasos-cristal-rosa', caption: 'Producto y empaque', alt: 'Mujer bebiendo de un vaso de cristal rosa junto a su caja' },
      { image: 'manglar-galeria-tenis-negros-mujer', caption: 'Producto en uso', alt: 'Tenis negros con franja blanca' },
      { image: 'manglar-galeria-top-deportivo-mujer', caption: 'Moda deportiva', alt: 'Mujer con top deportivo' },
      { image: 'manglar-galeria-mochila-skate-hombre', caption: 'Estilo de vida', alt: 'Hombre con mochila y patineta' },
    ],
  },
};

type BenefitIcon = 'video' | 'camera' | 'layers' | 'upload' | 'refresh' | 'clock' | 'store' | 'rocket' | 'file' | 'shield';

/** Contenido de /mercado-libre/ y /tiktok-shop/ ([marketplace].astro); `shein` solo lo usa el borrador de src/drafts. */
export const marketplacePages: Record<
  MarketplaceId,
  {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    availability: string;
    benefitsTitle: string;
    benefitsLead: string;
    benefits: { icon: BenefitIcon; title: string; desc: string }[];
    contactTitle: string;
    contactLead: string;
  }
> = {
  shein: {
    seoTitle: 'Gestión de catálogo para vendedores SHEIN México | Manglar',
    seoDescription:
      'Fotografía comercial, fichas de producto, publicación y mantenimiento de tu catálogo en SHEIN México. Servicio gestionado para fabricantes, distribuidores y marcas.',
    eyebrow: 'Marketplace · SHEIN',
    title: 'Tu catálogo en SHEIN, preparado y operado por nuestro equipo.',
    subtitle:
      'Preparamos imágenes comerciales, organizamos tus fichas y publicamos y mantenemos tus productos en SHEIN México, ya sea que estés comenzando o que ya vendas en el marketplace.',
    cta: 'Solicitar diagnóstico para SHEIN',
    availability:
      'Puedes comenzar con SHEIN desde el inicio del servicio, solo o junto con Mercado Libre y TikTok Shop, según el plan que elijas.',
    benefitsTitle: 'Lo que hacemos por tu catálogo en SHEIN.',
    benefitsLead:
      'Nos encargamos de las tareas repetitivas de catálogo para que tu equipo se concentre en producto, inventario y ventas.',
    benefits: [
      { icon: 'camera', title: 'Imágenes con criterios del marketplace', desc: 'Fotografías comerciales con fondos, encuadres y formatos consistentes para moda y estilo de vida.' },
      { icon: 'file', title: 'Fichas completas', desc: 'Títulos, atributos, tallas y variantes organizados según la categoría de cada producto.' },
      { icon: 'refresh', title: 'Publicación y mantenimiento', desc: 'Cargamos productos, corregimos incidencias y mantenemos el catálogo actualizado.' },
    ],
    contactTitle: 'Hablemos de tu catálogo en SHEIN.',
    contactLead:
      'Cuéntanos qué vendes y en qué punto estás con SHEIN. Te contactamos para revisar contigo qué haría falta para operar tu catálogo.',
  },
  'mercado-libre': {
    seoTitle: 'Vender en Mercado Libre México: fotos y fichas | Manglar',
    seoDescription:
      'Vende en Mercado Libre México sin cargar a tu equipo: organizamos atributos, variantes, imágenes y publicaciones de tu catálogo. Diagnóstico sin costo.',
    eyebrow: 'Marketplace · Mercado Libre',
    title: 'Tu catálogo en Mercado Libre, ordenado categoría por categoría.',
    subtitle:
      'Adaptamos tus fichas, imágenes y variantes a los requisitos de cada categoría de Mercado Libre y nos encargamos de su publicación y mantenimiento.',
    cta: 'Solicitar diagnóstico para Mercado Libre',
    availability:
      'Puedes comenzar con Mercado Libre desde el inicio del servicio, solo o junto con SHEIN y TikTok Shop, según el plan que elijas.',
    benefitsTitle: 'Lo que hacemos por tu catálogo en Mercado Libre.',
    benefitsLead:
      'Cada categoría pide atributos y criterios propios. Nosotros adaptamos tu información para que tus publicaciones estén completas y consistentes.',
    benefits: [
      { icon: 'layers', title: 'Atributos y variantes', desc: 'Capturamos medidas, colores, tallas y atributos obligatorios según cada categoría.' },
      { icon: 'camera', title: 'Imágenes adaptadas', desc: 'Ajustamos fotografías a los formatos y criterios visuales que pide el marketplace.' },
      { icon: 'upload', title: 'Publicación y seguimiento', desc: 'Publicamos, revisamos incidencias y mantenemos tus fichas actualizadas.' },
    ],
    contactTitle: 'Hablemos de tu catálogo en Mercado Libre.',
    contactLead:
      'Cuéntanos qué vendes y cómo está organizado tu catálogo. Te contactamos para revisar contigo cómo sumar Mercado Libre a tu operación.',
  },
  'tiktok-shop': {
    seoTitle: 'Vender en TikTok Shop México: catálogo y tienda | Manglar',
    seoDescription:
      'Vende en TikTok Shop México sin cargar a tu equipo: preparamos fichas claras, imágenes consistentes y la publicación de tu catálogo. Diagnóstico sin costo.',
    eyebrow: 'Marketplace · TikTok Shop',
    title: 'Tu catálogo listo para TikTok Shop.',
    subtitle:
      'Preparamos fichas claras y visuales consistentes para un marketplace de descubrimiento, y nos encargamos de publicar y mantener tus productos en TikTok Shop México.',
    cta: 'Solicitar diagnóstico para TikTok Shop',
    availability:
      'Puedes comenzar con TikTok Shop desde el inicio del servicio, solo o junto con SHEIN y Mercado Libre, según el plan que elijas.',
    benefitsTitle: 'Lo que hacemos por tu catálogo en TikTok Shop.',
    benefitsLead:
      'En un marketplace de descubrimiento, la presentación del producto importa. Preparamos tu catálogo para que se vea claro y consistente.',
    benefits: [
      { icon: 'camera', title: 'Visuales consistentes', desc: 'Imágenes comerciales con una identidad visual coherente en todo tu catálogo.' },
      { icon: 'file', title: 'Fichas claras', desc: 'Títulos, descripciones y variantes fáciles de entender para quien descubre tu producto.' },
      { icon: 'store', title: 'Tienda y mantenimiento', desc: 'Publicamos, organizamos tu tienda y mantenemos tus productos al día.' },
      { icon: 'video', title: 'TikTok LIVE', desc: 'Planeamos y conducimos tus transmisiones en vivo con presentador de nuestro equipo.' },
    ],
    contactTitle: 'Hablemos de tu catálogo en TikTok Shop.',
    contactLead:
      'Cuéntanos qué vendes y cómo está organizado tu catálogo. Te contactamos para revisar contigo cómo sumar TikTok Shop a tu operación.',
  },
};

export const problems = [
  {
    title: 'Fotografías preparadas a mano',
    desc: 'Recortes, fondos y formatos distintos para cada marketplace consumen horas de tu equipo.',
  },
  {
    title: 'Catálogos incompletos',
    desc: 'Fichas sin atributos, descripciones genéricas o datos dispersos en hojas de cálculo.',
  },
  {
    title: 'Variantes inconsistentes',
    desc: 'Tallas, colores y medidas que se capturan diferente en cada marketplace.',
  },
  {
    title: 'Publicación repetitiva',
    desc: 'Cargar el mismo producto varias veces, con reglas distintas en cada plataforma.',
  },
  {
    title: 'Requisitos que cambian por marketplace',
    desc: 'Cada marketplace pide categorías, campos e imágenes con criterios propios.',
  },
  {
    title: 'Nuevos marketplaces que no arrancan',
    desc: 'Abrir un marketplace adicional se pospone porque nadie tiene tiempo para prepararlo.',
  },
] as const;

export const services = [
  {
    icon: 'camera',
    title: 'Fotografía comercial y optimización de catálogos',
    desc: 'Creamos imágenes comerciales y optimizamos fichas de producto para mejorar su presentación, visibilidad y calidad en cada marketplace.',
    points: ['Fotografías con IA y títulos comerciales', 'Fichas completas y categorización correcta', 'Carga masiva y multipublicación'],
  },
  {
    icon: 'store',
    title: 'Operación y diseño de tienda',
    desc: 'Gestionamos el mantenimiento de tu catálogo y desarrollamos una identidad visual consistente que fortalezca la presencia de tu marca.',
    points: ['Actualización y mantenimiento de productos', 'Diseño de tienda y banners comerciales', 'Corrección de incidencias y seguimiento'],
  },
  {
    icon: 'tag',
    title: 'Gestión de campañas y promociones',
    desc: 'Planificamos y administramos acciones comerciales para impulsar la visibilidad de tus productos y aprovechar oportunidades de venta.',
    points: ['Gestión de campañas por marketplace', 'Configuración de cupones y promociones', 'Seguimiento de resultados comerciales'],
  },
  {
    icon: 'upload',
    title: 'Expansión a nuevos marketplaces',
    desc: 'Adaptamos y publicamos tu catálogo en nuevos marketplaces, respetando los requisitos y criterios de cada plataforma.',
    points: ['Adaptación de fichas a cada plataforma', 'Publicación y categorización por marketplace', 'Revisión de requisitos y publicaciones'],
  },
] as const;

/** Sección TikTok LIVE del home (servicio principal, sin precio publicado). */
export const liveService = {
  eyebrow: 'Live shopping en TikTok LIVE',
  title: 'Live shopping con guion y estructura comercial.',
  lead: 'Planeamos, producimos y conducimos tus sesiones de TikTok LIVE. Nuestro equipo pone al presentador, prepara los productos y opera la transmisión de principio a fin.',
  cta: 'Cotizar mi transmisión',
  whatsappMessage: liveQuoteMessage,
  note: 'Disponible desde el inicio del servicio. El alcance y la frecuencia de las transmisiones se definen durante el diagnóstico.',
  highlights: [
    'Presentador de nuestro equipo incluido',
    'Disponible desde el inicio del servicio',
    'Estrategia, operación y análisis a nuestro cargo',
  ],
  phases: [
    {
      label: 'Antes',
      title: 'Estrategia y preparación',
      desc: 'Definimos el objetivo de la sesión, el guion y los productos que se van a presentar.',
      points: ['Guion y orden de productos', 'Productos anclados y ofertas listas', 'Presentador asignado de nuestro equipo'],
    },
    {
      label: 'Durante',
      title: 'Transmisión en vivo',
      desc: 'Nuestro presentador conduce la sesión mientras el equipo opera la transmisión detrás de cámara.',
      points: ['Conducción a cargo de nuestro presentador', 'Promociones activadas en el momento indicado', 'Interacción con la audiencia'],
    },
    {
      label: 'Después',
      title: 'Análisis y mejora',
      desc: 'Revisamos cómo funcionó la sesión y documentamos lo aprendido para sostener el canal.',
      points: ['Ventas por producto', 'Comportamiento de la audiencia', 'Ajustes para la siguiente sesión'],
    },
  ],
} as const;

/** Plan de TikTok LIVE: se cobra por hora. El precio no se publica; depende del horario. */
export const livePlan = {
  name: 'Plan de TikTok LIVE',
  billing: 'Se cobra por hora',
  rate: 'El valor de la hora depende del horario.',
  includes: 'Incluye presentador, guion, operación y análisis.',
  hours: [
    { value: 2, note: 'Mínimo' },
    { value: 4, note: 'Ideal' },
  ],
  defaultHours: 4,
} as const;

export const liveHoursMessage = (hours: number) =>
  `Hola, me interesa TikTok LIVE con Agencia Manglar. Quiero cotizar ${hours} horas.`;

export const processSteps = [
  {
    title: 'Diagnóstico inicial',
    desc: 'Conocemos tu catálogo, tu operación actual y lo que necesitas resolver.',
  },
  {
    title: 'Alcance y marketplaces',
    desc: 'Definimos juntos los marketplaces, el volumen de trabajo y las prioridades.',
  },
  {
    title: 'Fotografías y fichas',
    desc: 'Preparamos imágenes e información de producto con criterios consistentes.',
  },
  {
    title: 'Publicación y revisión',
    desc: 'Cargamos los productos y revisamos que se publiquen como se planeó.',
  },
  {
    title: 'Seguimiento y evolución',
    desc: 'Corregimos incidencias, actualizamos fichas y sumamos marketplaces según tu plan.',
  },
] as const;

export const plans = [
  {
    id: 'esencial',
    name: 'Esencial',
    marketplaces: 1,
    marketsLabel: '1 marketplace a elegir',
    price: 10000,
    summary: 'Ordena y opera tu catálogo en el marketplace que elijas.',
    entry: true,
  },
  {
    id: 'crecimiento',
    name: 'Crecimiento',
    marketplaces: 2,
    marketsLabel: '2 marketplaces',
    price: null,
    summary: 'Amplía tu presencia comercial.',
  },
  {
    id: 'expansion',
    name: 'Expansión',
    marketplaces: 3,
    marketsLabel: '3 marketplaces',
    price: null,
    summary: 'Centraliza tu estrategia multicanal.',
  },
] as const;

export const planIncludes = [
  'Fotografía comercial con IA y optimización de catálogos',
  'Operación y diseño de tienda',
  'Gestión de campañas y promociones',
  'Publicación en los marketplaces de tu plan',
] as const;

export type FaqItem = {
  question: string;
  /** Respuesta corta: una o dos frases. */
  answer: string;
  /** Detalles opcionales que se muestran como lista. */
  points?: string[];
  /** Cierre opcional, en texto pequeño. */
  note?: string;
};

/** Texto plano de la respuesta completa (para JSON-LD). */
export const faqText = (f: FaqItem) => [f.answer, ...(f.points ?? []), f.note].filter(Boolean).join(' ');

const liveStartFaq: FaqItem = {
  question: '¿Qué necesito para empezar con TikTok LIVE?',
  answer: 'Envíanos el producto e indícanos cuánto quieres recibir como mínimo por cada pieza.',
  note: 'Estudio, presentador, guion, operación y reporte corren por nuestra cuenta.',
};

const liveStandaloneFaq: FaqItem = {
  question: '¿Necesito contratar la gestión de catálogo para tener TikTok LIVE?',
  answer: 'No. Puedes contratar solo las transmisiones de TikTok LIVE y seguir gestionando tu catálogo por tu cuenta.',
};

const liveCostFaq: FaqItem = {
  question: '¿Cuánto cuesta la gestión de TikTok LIVE?',
  answer: 'Se cobra por hora y el valor de la hora depende del horario. El mínimo son 2 horas y lo ideal son 4. Te damos la propuesta en el diagnóstico, que no tiene costo.',
};

const accountAccessFaq: FaqItem = {
  question: '¿Quién mantiene el control de mis cuentas?',
  answer: 'Tú. Las cuentas siguen a nombre de tu empresa.',
  points: ['Nos das solo los accesos necesarios para operar.', 'Puedes retirarlos cuando quieras.'],
};

export const faqs: FaqItem[] = [
  liveStartFaq,
  liveStandaloneFaq,
  liveCostFaq,
  {
    question: '¿Qué incluye la gestión de catálogo?',
    answer: 'Fotografía comercial, fichas, publicación y mantenimiento de productos, diseño de tienda, campañas y promociones.',
    note: 'La gestión de inventario, la atención a clientes finales y la logística solo se incluyen si se acuerdan expresamente.',
  },
  {
    question: '¿Puedo combinar varios marketplaces?',
    answer: 'Sí. Puedes elegir uno, dos o los tres entre SHEIN, Mercado Libre y TikTok Shop.',
  },
  accountAccessFaq,
];

export const liveFaqs: FaqItem[] = [
  liveStartFaq,
  {
    question: '¿Tengo que enviar mis productos?',
    answer: 'Sí. El presentador necesita tenerlos en mano para mostrarlos y resolver dudas en vivo. En el diagnóstico acordamos qué piezas enviar.',
  },
  {
    question: '¿Para qué tipo de productos funciona el LIVE?',
    answer: 'Para productos que se entienden al verlos en uso: tallas, colores, texturas.',
    points: ['Moda y calzado.', 'Accesorios.', 'Belleza.', 'Hogar.'],
    note: 'En el diagnóstico te decimos con franqueza si tu producto es buen candidato.',
  },
  {
    question: '¿Qué incluye la gestión de TikTok LIVE?',
    answer: 'Todo lo necesario para salir al aire:',
    points: [
      'Estrategia comercial de cada transmisión.',
      'Productos anclados y promociones.',
      'Presentador de nuestro equipo.',
      'Operación de la sesión en vivo.',
      'Revisión de resultados para ajustar la siguiente.',
    ],
    note: 'Disponible desde el inicio; el alcance se define en el diagnóstico. No garantizamos un volumen de ventas.',
  },
  {
    question: '¿Quién conduce las transmisiones de TikTok LIVE?',
    answer: 'Un presentador de nuestro equipo. Tu empresa no necesita poner a nadie frente a la cámara.',
  },
  liveStandaloneFaq,
  liveCostFaq,
  {
    question: '¿Cuánto debe durar una transmisión de TikTok LIVE?',
    answer: 'La sesión estándar dura 4 horas: los lives cortos no le dan tiempo al algoritmo de encontrar a tu público.',
    points: [
      'Sesiones personalizadas, con la duración y frecuencia que pida tu producto.',
      'Maratones para lanzamientos y fechas de alta demanda.',
    ],
  },
  {
    question: '¿En qué horario conviene transmitir?',
    answer: 'Depende de tu categoría y de cuándo compra tu público. Lo definimos contigo en el diagnóstico.',
    points: ['Transmitimos en cualquier franja del día.', 'Podemos operar varios turnos para llegar a audiencias distintas.'],
  },
  accountAccessFaq,
];

export const sheinFaqs: FaqItem[] = [
  {
    question: '¿Puedo contratar el servicio si ya vendo en SHEIN?',
    answer: 'Sí. Podemos mantener tu catálogo, corregir incidencias y publicar nuevos productos en tu cuenta.',
  },
  {
    question: '¿Cómo preparan las fotos y fichas para SHEIN?',
    answer: 'Preparamos fotos verticales en formato 3:4 que muestran la prenda, sus detalles y cada color. Organizamos los títulos, atributos, tablas de medidas y variantes según la categoría.',
  },
];

export const liveProcess = [
  { title: 'Diagnóstico', desc: 'Revisamos tu categoría y tu catálogo, y en menos de 48 horas te entregamos el diagnóstico con el formato que recomendamos.' },
  { title: 'Preparación', desc: 'Recibimos tu producto, acordamos el mínimo por prenda y preparamos guion, productos anclados y calendario.' },
  { title: 'Primer LIVE', desc: 'Nuestro presentador sale al aire desde nuestro estudio, con el equipo operando la transmisión detrás de cámara.' },
  { title: 'Ajuste continuo', desc: 'Después de cada sesión revisamos qué se vendió y ajustamos productos, horarios y guion para la siguiente.' },
] as const;

export const liveStructure = [
  { title: 'Gancho', desc: 'Los primeros minutos presentan la sesión y lo que viene, para que quien entra se quede.' },
  { title: 'Demostración', desc: 'El presentador muestra cada prenda en uso: tallas, colores, tela y cómo combinarla.' },
  { title: 'Oferta', desc: 'Se ancla el producto y se activa la promoción acordada mientras se responden las dudas del chat.' },
  { title: 'Cierre', desc: 'Se repasan los productos de la sesión y se invita a comprar antes de pasar al siguiente bloque.' },
] as const;

export const formatMXN = (value: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(value);

export const mailtoLink = (
  subject = 'Solicitud de diagnóstico — Agencia Manglar',
) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
