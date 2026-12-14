// Datos compartidos por las variantes de galería en evaluación (gallery-lab).
// Los videos "manglar-galeria-demo-*" son marcadores de posición generados a
// partir de las fotos: reemplazar por videos reales de producto cuando existan.
import type { ImageMetadata } from 'astro';
import poloAzul from '../../../assets/images/manglar-galeria-polo-azul-hombre.webp';
import lookRosa from '../../../assets/images/manglar-galeria-look-rosa-nina.webp';
import prensaCafe from '../../../assets/images/manglar-galeria-prensa-francesa-cafe.webp';
import sueterNavideno from '../../../assets/images/manglar-galeria-sueter-navideno-mujer.webp';
import mancuerna from '../../../assets/images/manglar-galeria-mancuerna-fitness.webp';
import vasosCristal from '../../../assets/images/manglar-galeria-vasos-cristal-rosa.webp';
import carritoOrganizador from '../../../assets/images/manglar-galeria-carrito-organizador.webp';
import sueterNegro from '../../../assets/images/manglar-galeria-sueter-negro-mujer.webp';
import botellaDeportiva from '../../../assets/images/manglar-galeria-botella-deportiva.webp';
import tenisNegros from '../../../assets/images/manglar-galeria-tenis-negros-mujer.webp';
import mochilaSkate from '../../../assets/images/manglar-galeria-mochila-skate-hombre.webp';
import livePresentadora from '../../../assets/images/manglar-live-presentadora.webp';
import sueterPrendaNegro from '../../../assets/images/manglar-sueter-basico-prenda-negro.webp';
import sueterSheinNegro from '../../../assets/images/manglar-sueter-basico-shein-negro.webp';
import sueterTiktokNegro from '../../../assets/images/manglar-sueter-basico-tiktok-negro-34.webp';
import sueterPrendaCrema from '../../../assets/images/manglar-sueter-basico-prenda-crema.webp';
import sueterMlCrema from '../../../assets/images/manglar-sueter-basico-ml-crema-34.webp';
import termoReferencia from '../../../assets/images/manglar-termo-referencia.webp';
import termoShein from '../../../assets/images/manglar-termo-shein-1.webp';
import termoTiktok from '../../../assets/images/manglar-termo-tiktok-1.webp';

export type Filter = 'moda' | 'hogar' | 'deporte' | 'live';

export interface WorkItem {
  id: string;
  src: ImageMetadata;
  alt: string;
  category: string;
  detail: string;
  filter: Filter;
  video?: string;
  videoWebm?: string;
}

export const workItems: WorkItem[] = [
  { id: 'live', src: livePresentadora, alt: 'Presentadora de Manglar transmitiendo un TikTok LIVE de producto', category: 'TikTok LIVE', detail: 'Transmisión con presentador', filter: 'live', video: '/videos/manglar-live-presentadora.mp4', videoWebm: '/videos/manglar-live-presentadora.webm' },
  { id: 'sueter-navideno', src: sueterNavideno, alt: 'Mujer con suéter rojo de motivos navideños y falda a cuadros frente a un escaparate decorado', category: 'Moda femenina', detail: 'Campaña de temporada', filter: 'moda', video: '/videos/manglar-galeria-demo-sueter-navideno-mujer.mp4' },
  { id: 'prensa', src: prensaCafe, alt: 'Manos usando una prensa francesa negra con café sobre una barra de cocina iluminada', category: 'Hogar y cocina', detail: 'Producto en uso', filter: 'hogar', video: '/videos/manglar-galeria-demo-prensa-francesa-cafe.mp4' },
  { id: 'mancuerna', src: mancuerna, alt: 'Mujer entrenando con una mancuerna hexagonal negra en un espacio interior', category: 'Fitness', detail: 'Producto en contexto de uso', filter: 'deporte', video: '/videos/manglar-galeria-demo-mancuerna-fitness.mp4' },
  { id: 'tenis', src: tenisNegros, alt: 'Tenis de lona negros con franja blanca y suela blanca puestos sobre pavimento', category: 'Calzado', detail: 'Detalle en exterior', filter: 'moda', video: '/videos/manglar-galeria-demo-tenis-negros-mujer.mp4' },
  { id: 'polo', src: poloAzul, alt: 'Hombre con playera tipo polo azul marino y pantalón beige sobre fondo claro de estudio', category: 'Moda masculina', detail: 'Fondo de estudio uniforme', filter: 'moda' },
  { id: 'vasos', src: vasosCristal, alt: 'Mujer bebiendo jugo en un vaso de cristal rosa junto a la caja del juego de vasos', category: 'Hogar', detail: 'Producto con empaque', filter: 'hogar' },
  { id: 'botella', src: botellaDeportiva, alt: 'Mujer bebiendo de una botella deportiva azul con toalla al hombro después de entrenar', category: 'Deportes', detail: 'Estilo de vida', filter: 'deporte', video: '/videos/manglar-galeria-demo-botella-deportiva.mp4' },
  { id: 'look-rosa', src: lookRosa, alt: 'Niña con blusa blanca sin mangas y falda a rayas rosas y blancas en un set de estudio rosa', category: 'Moda infantil', detail: 'Look completo en set', filter: 'moda' },
  { id: 'carrito', src: carritoOrganizador, alt: 'Carrito organizador negro de tres niveles con artículos de baño y lavandería en una habitación', category: 'Organización', detail: 'Ambientación de espacio', filter: 'hogar' },
  { id: 'sueter-negro', src: sueterNegro, alt: 'Mujer con suéter negro, jeans claros y bolsa color vino en una calle urbana', category: 'Moda femenina', detail: 'Exterior urbano', filter: 'moda' },
  { id: 'mochila', src: mochilaSkate, alt: 'Joven de espaldas con mochila negra y amarilla con bolsillo a cuadros, sosteniendo una patineta', category: 'Accesorios', detail: 'Estilo de vida urbano', filter: 'moda' },
];


/** Antes / después: la foto que manda el cliente y la pieza que publicamos. */
export interface Pair { id: string; original: WorkItem; final: WorkItem; channel: string }

const ref = (id: string, src: ImageMetadata, alt: string): WorkItem => ({ id, src, alt, category: 'Foto de referencia', detail: 'La que nos mandas', filter: 'moda' });
const fin = (id: string, src: ImageMetadata, alt: string, category: string, detail: string): WorkItem => ({ id, src, alt, category, detail, filter: 'moda' });

export const pairs: Pair[] = [
  { id: 'sueter-negro-shein', channel: 'Portada para SHEIN', original: ref('o-sueter-negro', sueterPrendaNegro, 'Suéter básico negro fotografiado extendido, como lo envía la marca'), final: fin('f-sueter-negro', sueterSheinNegro, 'Modelo con el suéter básico negro en foto de estudio para portada', 'Suéter básico', 'Portada de catálogo') },
  { id: 'sueter-crema-ml', channel: 'Ficha para Mercado Libre', original: ref('o-sueter-crema', sueterPrendaCrema, 'Suéter básico crema fotografiado extendido, como lo envía la marca'), final: fin('f-sueter-crema', sueterMlCrema, 'Modelo con el suéter básico crema en foto de tres cuartos', 'Suéter básico', 'Foto de tres cuartos') },
  { id: 'termo-shein', channel: 'Portada para SHEIN', original: ref('o-termo-1', termoReferencia, 'Botella térmica sola, foto de referencia del producto'), final: fin('f-termo-shein', termoShein, 'Botella térmica en escena de estilo de vida para portada', 'Botella térmica', 'Producto en contexto') },
  { id: 'termo-tiktok', channel: 'Pieza para TikTok Shop', original: ref('o-termo-2', termoReferencia, 'Botella térmica sola, foto de referencia del producto'), final: fin('f-termo-tiktok', termoTiktok, 'Botella térmica en composición cuadrada para tienda en TikTok', 'Botella térmica', 'Formato cuadrado') },
  { id: 'sueter-negro-tiktok', channel: 'Pieza para TikTok Shop', original: ref('o-sueter-negro-2', sueterPrendaNegro, 'Suéter básico negro fotografiado extendido, como lo envía la marca'), final: fin('f-sueter-negro-tt', sueterTiktokNegro, 'Modelo con el suéter básico negro en foto de tres cuartos', 'Suéter básico', 'Foto de tres cuartos') },
];

const byId = (id: string) => workItems.find((i) => i.id === id)!;

/** Historias: cada una es una categoría con varias piezas (foto y video). */
export const stories = [
  { id: 'live', title: 'TikTok LIVE', items: [byId('live')] },
  { id: 'proceso', title: 'De la prenda a la ficha', items: [pairs[0].original, pairs[0].final, pairs[4].final, pairs[1].final] },
  { id: 'moda', title: 'Moda', items: ['sueter-navideno', 'polo', 'look-rosa', 'sueter-negro', 'tenis'].map(byId) },
  { id: 'hogar', title: 'Hogar', items: ['prensa', 'vasos', 'carrito'].map(byId) },
  { id: 'deporte', title: 'Deporte', items: ['mancuerna', 'botella', 'mochila'].map(byId) },
];
