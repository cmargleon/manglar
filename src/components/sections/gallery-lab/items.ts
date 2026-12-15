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
import tapeteYoga from '../../../assets/images/manglar-galeria-tapete-yoga-mujer.webp';
import skincareSerum from '../../../assets/images/manglar-skincare-serum-bano.webp';
import prendaOliva from '../../../assets/images/manglar-sueter-basico-prenda-oliva.webp';
import olivaLifestyle from '../../../assets/images/manglar-sueter-basico-oliva-lifestyle.webp';
import olivaBlanco from '../../../assets/images/manglar-sueter-basico-oliva-fondo-blanco.webp';
import prendaAzul from '../../../assets/images/manglar-sueter-basico-prenda-azul.webp';
import azulLifestyle from '../../../assets/images/manglar-sueter-basico-azul-lifestyle.webp';
import azulBlanco from '../../../assets/images/manglar-sueter-basico-azul-fondo-blanco.webp';

export type Filter = 'moda' | 'hogar' | 'deporte' | 'belleza' | 'live';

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
  { id: 'yoga', src: tapeteYoga, alt: 'Mujer desenrollando un tapete de yoga rosa sobre piso de madera en un estudio con luz natural', category: 'Fitness', detail: 'Producto en uso', filter: 'deporte' },
  { id: 'skincare', src: skincareSerum, alt: 'Mujer en bata frente a la cámara aplicándose sérum facial con gotero y mostrando el frasco', category: 'Cuidado de la piel', detail: 'Reseña frente a cámara', filter: 'belleza', video: '/videos/manglar-skincare-serum-bano.mp4' },
  { id: 'mochila', src: mochilaSkate, alt: 'Joven de espaldas con mochila negra y amarilla con bolsillo a cuadros, sosteniendo una patineta', category: 'Accesorios', detail: 'Estilo de vida urbano', filter: 'moda' },
];


/** De la prenda a la ficha: la foto que manda el cliente y las piezas que publicamos
 * (Nano Banana 2.1 en Runware, con la prenda como referencia; originales en _archivo/imagenes/galeria-runware-2026-12-14). */
const ref = (id: string, src: ImageMetadata, alt: string): WorkItem => ({ id, src, alt, category: 'Foto de referencia', detail: 'La que nos mandas', filter: 'moda' });
const fin = (id: string, src: ImageMetadata, alt: string, detail: string): WorkItem => ({ id, src, alt, category: 'Suéter básico', detail, filter: 'moda' });

export const processItems: WorkItem[] = [
  ref('o-sueter-oliva', prendaOliva, 'Suéter básico oliva fotografiado extendido, como lo envía la marca'),
  fin('f-oliva-lifestyle', olivaLifestyle, 'Modelo caminando por una calle arbolada con el suéter básico oliva, jeans claros y bolsa café', 'Estilo de vida en exterior'),
  fin('f-oliva-blanco', olivaBlanco, 'Modelo de frente con el suéter básico oliva y pantalón crudo sobre fondo blanco', 'Fondo blanco para portada'),
  ref('o-sueter-azul', prendaAzul, 'Suéter básico azul fotografiado extendido, como lo envía la marca'),
  fin('f-azul-lifestyle', azulLifestyle, 'Modelo de pie frente a la terraza de un café con el suéter básico azul y falda blanca plisada', 'Estilo de vida en exterior'),
  fin('f-azul-blanco', azulBlanco, 'Modelo de tres cuartos con el suéter básico azul y jeans claros sobre fondo blanco, toma cercana', 'Fondo blanco, toma cercana'),
];

const byId = (id: string) => workItems.find((i) => i.id === id)!;

/** Historias: cada una es una categoría con varias piezas (foto y video). */
export const stories = [
  { id: 'live', title: 'TikTok LIVE', items: [byId('live')] },
  { id: 'proceso', title: 'De la prenda a la ficha', items: processItems },
  { id: 'moda', title: 'Moda', items: ['sueter-navideno', 'polo', 'look-rosa', 'sueter-negro', 'tenis', 'mochila'].map(byId) },
  { id: 'belleza', title: 'Belleza', items: [byId('skincare')] },
  { id: 'hogar', title: 'Hogar', items: ['prensa', 'vasos', 'carrito'].map(byId) },
  { id: 'deporte', title: 'Deporte', items: ['mancuerna', 'botella', 'yoga'].map(byId) },
];
