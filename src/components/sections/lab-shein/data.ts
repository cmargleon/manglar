// Datos de las variantes mobile first de /gestion-shein/ (lab-shein).
// Los textos generales vienen de src/data/site.ts; aquí solo vive lo propio de esta página.
import type { ImageMetadata } from 'astro';
import type { MarketplaceId } from '../../../data/site';

const images = import.meta.glob<{ default: ImageMetadata }>('../../../assets/images/*.webp', { eager: true });
export const img = (name: string): ImageMetadata => images[`../../../assets/images/${name}.webp`].default;

/** Textos del hero. `eyebrow` y los rótulos cortos son texto nuevo para móvil, pendiente de aprobación. */
export const heroCopy = {
  eyebrow: 'Catálogo en SHEIN',
  title: 'Externaliza la operación de tu catálogo en SHEIN.',
  subtitle:
    'Preparamos tus fotografías, organizamos tus fichas y publicamos tus productos nuevos para que tu equipo deje de hacer trabajo repetitivo y se concentre en vender.',
  primaryLabel: 'Solicitar diagnóstico',
  secondaryLabel: 'Ver las cuatro reglas',
  secondaryHref: '#servicios',
} as const;

/** Suéter básico: el único par real «foto que envías → foto para SHEIN», en 4 colores. */
export const sweater = (
  [
    { id: 'azul', name: 'Azul', hex: '#2f5f9e' },
    { id: 'crema', name: 'Crema', hex: '#e9e0cf' },
    { id: 'negro', name: 'Negro', hex: '#1d1d20' },
    { id: 'oliva', name: 'Oliva', hex: '#6d6b3c' },
  ] as const
).map((v) => ({
  ...v,
  prenda: img(`manglar-sueter-basico-prenda-${v.id}`),
  shein: img(`manglar-sueter-basico-shein-${v.id}`),
  shein34: img(`manglar-sueter-basico-shein-${v.id}-34`),
  ml: img(`manglar-sueter-basico-ml-${v.id}`),
  tiktok: img(`manglar-sueter-basico-tiktok-${v.id}`),
}));

/** Vestido cruzado de satín: el par «foto que envías → foto para SHEIN» de /gestion-shein/, en 4 colores
 * (misma modelo y pose; GPT Image 2.6 Sunburst en Runware, aprobado por Claudio el 13-12-2026). */
export const dress = (
  [
    { id: 'terracota', name: 'Terracota', hex: '#b5532f' },
    { id: 'negro', name: 'Negro', hex: '#1d1d20' },
    { id: 'champan', name: 'Champán', hex: '#e3cfa8' },
    { id: 'esmeralda', name: 'Esmeralda', hex: '#1f5e3b' },
  ] as const
).map((v) => ({
  ...v,
  prenda: img(`manglar-vestido-cruzado-prenda-${v.id}`),
  shein: img(`manglar-vestido-cruzado-shein-${v.id}`),
}));

export const aiNote =
  'Cada marketplace actualiza sus lineamientos. Antes de publicar revisamos los requisitos vigentes de tu categoría. Algunas imágenes pueden prepararse con apoyo de IA; siempre se revisan y te lo informamos.';

/** «El problema» por marketplace. Los de Mercado Libre y TikTok Shop son TEXTO NUEVO, pendiente de aprobación. */
/** `accent`: final del titular en color de acento. Sin `lead` no hay párrafo; `compact` reduce el titular largo. */
export const problemCopyBy: Record<MarketplaceId, { title: string; accent?: string; lead?: string; compact?: boolean }> = {
  shein: {
    title: 'Tu equipo no debería pasar el día subiendo productos.',
    lead: 'Cuando el catálogo crece, la operación en SHEIN se vuelve una carga constante: nuevas temporadas, variantes, imágenes y correcciones que siempre compiten con otras prioridades.',
  },
  'mercado-libre': {
    title: 'Publicar es fácil. Mantener cada ficha completa, no.',
    lead: 'En Mercado Libre cada publicación pide foto principal en fondo blanco, ficha técnica, atributos por categoría y variantes bien agrupadas. Con un catálogo grande, completarlas y corregirlas se vuelve trabajo de todos los días.',
  },
  'tiktok-shop': {
    title: 'Publicar y mantener productos en TikTok Shop consume horas de tu equipo cada semana.',
    accent: 'Manglar lo hace por ti.',
    compact: true,
  },
};
export const problemCopy = problemCopyBy.shein;

/** Ficha ilustrativa de «La ficha en cuatro toques». Datos de ejemplo, no de un cliente. */
export const sampleListing = {
  title: 'Suéter básico de punto para mujer, cuello alto y manga larga, estilo casual',
  attributes: [
    ['Tipo', 'Suéter'],
    ['Material', 'Tejido de punto'],
    ['Cuello', 'Alto'],
    ['Manga', 'Larga'],
    ['Estilo', 'Casual'],
  ],
  sizes: [
    ['S', '96', '54'],
    ['M', '100', '56'],
    ['L', '104', '58'],
    ['XL', '108', '60'],
  ],
} as const;

/** Nombre corto de cada pestaña; el texto de la regla sale de photoGuides.shein.listingRules (mismo orden). */
export const listingTabs = ['Título', 'Atributos', 'Tallas', 'Variantes'] as const;

/** «Lookbook en tira»: 6 fotos de moda 3:4 y un video demo. */
export const lookbook = {
  lead: { image: 'manglar-galeria-sueter-navideno-mujer', alt: 'Mujer con suéter rojo de motivos navideños y falda a cuadros frente a un escaparate decorado', tag: 'Campaña de temporada' },
  strip: [
    { image: 'manglar-galeria-sueter-negro-mujer', alt: 'Mujer con suéter de punto negro', tag: 'Con modelo' },
    { image: 'manglar-galeria-tenis-negros-mujer', alt: 'Tenis de lona negros con franja blanca sobre pavimento', tag: 'Detalle', video: '/videos/manglar-galeria-demo-tenis-negros-mujer.mp4' },
    { image: 'manglar-galeria-look-rosa-nina', alt: 'Niña con blusa blanca y falda a rayas rosas en un set de estudio rosa', tag: 'Look completo' },
    { image: 'manglar-galeria-polo-azul-hombre', alt: 'Hombre con playera tipo polo azul marino sobre fondo claro de estudio', tag: 'Fondo de estudio' },
    { image: 'manglar-galeria-bolso-beige-mujer', alt: 'Mujer con bolso beige de hombro', tag: 'Accesorio en contexto' },
  ],
} as const;

/** Imagen de cada paso de `processSteps` en «Cinco tomas». */
export const shotImages = ['manglar-roles-tienda', 'manglar-roles-canales', 'manglar-roles-fichas', 'manglar-roles-publicacion', 'manglar-roles-campanas'] as const;

export const firstMonthNote = 'Puedes comenzar con uno, dos o tres marketplaces al mismo tiempo, según tu plan.';

/** Hoja «¿Qué necesitamos de ti?». Texto nuevo, pendiente de aprobación. */
export const careItems = [
  'Las cuentas siguen a nombre de tu empresa; nos das los accesos necesarios y puedes retirarlos',
  'Una foto simple de cada producto y de cada variante de color',
  'Datos de producto: tallas, medidas, materiales y precios',
] as const;

export const pageFaqQuestions = [
  '¿Puedo contratar el servicio si ya vendo en SHEIN?',
  '¿Quién mantiene el control de mis cuentas?',
  '¿Puedo contratar varios marketplaces?',
  '¿Qué incluye el precio mensual?',
];

export const contactCopy = {
  title: 'Solicita el diagnóstico de tu catálogo en SHEIN.',
  lead: 'Cuéntanos cómo operas hoy tu catálogo y qué te gustaría delegar. Te contactamos para agendar una revisión sin costo.',
} as const;
