// Demostración de cada carta de «Las cuatro reglas», por marketplace.
// El título y el texto de la regla salen de photoGuides[marketplace].photoRules (mismo orden);
// aquí solo se decide qué foto la demuestra y con qué anotación.
import type { ImageMetadata } from 'astro';
import type { MarketplaceId } from '../../../data/site';
import { img, dress } from './data';
import { tints } from '../lab-tiktok-shop/data';

/** `video`: ruta en /public de un clip que se reproduce encima de la foto (la foto queda de póster).
 *  `live`: dibuja encima la interfaz de un LIVE de TikTok (en lugar del rótulo) con ese producto anclado. */
type Fig = { src: ImageMetadata; alt: string; tag?: string; hex?: string; video?: string; live?: { product: string; thumb: ImageMetadata }; zoom?: { scale: number; origin: string } };
export type RuleCard = { win: ImageMetadata } & (
  | { kind: 'frame'; fig: Fig; ratio: [number, number]; dims?: [string, string]; tag?: string } // foto enmarcada en su proporción
  | { kind: 'focus'; fig: Fig; tag: string } // foto a sangre con esquinas sobre el producto
  | { kind: 'grid'; figs: Fig[] } // 1, 2 o 4 fotos con rótulo
);

const [terracota, vestidoNegro, champan] = dress;
const detalleChampan = img('manglar-vestido-cruzado-detalle-champan');
const labialUso = img('manglar-labial-tiktok-en-uso');
const labialDetalle = img('manglar-labial-tiktok-detalle');
const labialLive = img('manglar-labial-tiktok-live');
const audifonos = img('manglar-audifonos-ml-verde');
const audifonosCompleta = img('manglar-audifonos-ml-completa');
const audifonosAuricular = img('manglar-audifonos-ml-auricular');
const audifonosCalle = img('manglar-audifonos-ml-calle');
const audifonosFondoBlanco = img('manglar-audifonos-ml-fondo-blanco');
const audifonosColores = [
  { name: 'Verde salvia', hex: '#8fa889', src: audifonos },
  { name: 'Negro', hex: '#1d1d20', src: img('manglar-audifonos-ml-negro') },
  { name: 'Crema', hex: '#ece4d4', src: img('manglar-audifonos-ml-crema') },
  { name: 'Azul', hex: '#4a5f86', src: img('manglar-audifonos-ml-azul') },
];


export const ruleCards: Record<MarketplaceId, RuleCard[]> = {
  shein: [
    { kind: 'frame', win: terracota.shein, ratio: [3, 4], dims: ['3', '4'], fig: { src: terracota.shein, alt: 'Mujer con vestido cruzado terracota, foto vertical en proporción 3:4' } },
    { kind: 'focus', win: vestidoNegro.shein, tag: 'Producto', fig: { src: vestidoNegro.shein, alt: 'Mujer con vestido cruzado negro de satín en una calle empedrada' } },
    {
      kind: 'grid',
      win: champan.shein,
      figs: [
        { src: champan.shein, alt: 'Mujer con vestido cruzado color champán, foto con modelo', tag: 'Modelo' },
        { src: detalleChampan, alt: 'Detalle del lazo y la tela de satín del vestido champán', tag: 'Detalle' },
      ],
    },
    {
      kind: 'grid',
      win: dress[3].shein,
      figs: dress.map((v) => ({ src: v.shein, alt: `Vestido cruzado color ${v.name.toLowerCase()} con modelo`, tag: v.name, hex: v.hex })),
    },
  ],
  'mercado-libre': [
    { kind: 'frame', win: audifonos, ratio: [1, 1], tag: 'Fondo blanco', fig: { src: audifonos, alt: 'Audífonos over-ear verde salvia centrados sobre fondo blanco' } },
    {
      kind: 'grid',
      win: audifonosCompleta,
      figs: [
        { src: audifonosCompleta, alt: 'Audífonos verde salvia completos sobre fondo blanco', tag: 'Foto completa' },
        { src: audifonosAuricular, alt: 'Acercamiento al auricular: almohadilla, botones y puerto de carga', tag: 'Con zoom' },
      ],
    },
    {
      kind: 'grid',
      win: audifonosCalle,
      figs: [
        { src: audifonosCalle, alt: 'Mujer caminando por la calle con los audífonos verde salvia', tag: 'En uso' },
        { src: audifonosFondoBlanco, alt: 'La misma mujer con los audífonos negros sobre fondo blanco', tag: 'Fondo blanco' },
      ],
    },
    {
      kind: 'grid',
      win: audifonosColores[3].src,
      figs: audifonosColores.map((v) => ({ src: v.src, alt: `Audífonos over-ear color ${v.name.toLowerCase()} sobre fondo blanco`, tag: v.name, hex: v.hex })),
    },
  ],
  'tiktok-shop': [
    { kind: 'frame', win: tints[0].src, ratio: [1, 1], dims: ['1', '1'], fig: { src: tints[0].src, alt: 'Labial en barra tono cereza completo sobre fondo claro, foto cuadrada' } },
    {
      kind: 'grid',
      win: labialUso,
      figs: [
        { src: labialUso, alt: 'Mujer aplicándose el labial tono cereza frente a su tocador', tag: 'En uso' },
        { src: labialDetalle, alt: 'Muestra del labial tono cereza sobre la piel del antebrazo, con la barra', tag: 'Detalle' },
      ],
    },
    {
      kind: 'grid',
      win: tints[0].src,
      figs: tints.map((v) => ({ src: v.src, alt: `Labial en barra tono ${v.name.toLowerCase()} sobre fondo claro`, tag: v.name, hex: v.hex })),
    },
    // Video sin audio de la presentadora; la foto queda de póster y es lo que se ve con reduced-motion.
    { kind: 'grid', win: labialLive, figs: [{ src: labialLive, video: '/videos/manglar-labial-tiktok-live.mp4', alt: 'Presentadora mostrando el labial tono cereza durante una transmisión en vivo', tag: 'En vivo', live: { product: 'Labial en barra · Cereza', thumb: tints[0].src } }] },
  ],
};
