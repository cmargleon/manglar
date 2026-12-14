// Textos de ejemplo de /mercado-libre/ (laboratorio de variantes).
// Todo lo que sale de aquí se muestra con la etiqueta «Ejemplo ilustrativo»:
// no son datos de un cliente ni de una publicación real.
import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('../../../assets/images/*.webp', { eager: true });
export const img = (name: string) => images[`../../../assets/images/${name}.webp`].default;

export const EXAMPLE_LABEL = 'Ejemplo ilustrativo';

/** Textos de plan propios de esta página. Los de site.ts dicen «1 marketplace: SHEIN» y que se
 *  empieza siempre por SHEIN; el usuario lo corrigió: se elige cualquier marketplace, uno, dos o
 *  los tres a la vez. (site.ts no se edita desde esta sesión.) */
export const planCopy: Record<string, { markets: string; summary: string }> = {
  esencial: { markets: '1 marketplace a elegir', summary: 'Ordena y opera tu catálogo en un marketplace.' },
  crecimiento: { markets: '2 marketplaces a elegir', summary: 'Amplía tu presencia comercial.' },
  expansion: { markets: 'Los 3 marketplaces', summary: 'Centraliza tu estrategia multicanal.' },
};

/** Ficha de ejemplo de la botella deportiva (heroes A y C, secciones 5 y 6). */
export const sampleListing = {
  titleParts: [
    { label: 'Producto', value: 'Botella deportiva' },
    { label: 'Marca', value: 'Tu marca' },
    { label: 'Modelo', value: 'Grip' },
    { label: 'Característica', value: '750 ml con asa' },
  ],
  title: 'Botella deportiva Tu marca Grip 750 ml con asa',
  category: ['Deportes y fitness', 'Hidratación', 'Botellas'],
  specs: [
    { label: 'Capacidad', value: '750 ml', required: true },
    { label: 'Material', value: 'Plástico libre de BPA', required: true },
    { label: 'Color', value: 'Azul', required: true },
    { label: 'Tipo de tapa', value: 'Abatible con asa', required: true },
    { label: 'Incluye', value: '1 botella', required: false },
  ],
  loose: ['750 ml', 'Azul', 'Con asa'],
  description: {
    before: 'Botella deportiva de 750 ml con agarre antiderrapante y tapa abatible. ',
    removed: ['Pedidos al 55 0000 0000', 'www.ejemplo.mx'],
    after: 'Cabe en portavasos y mochilas.',
  },
} as const;

/** Ficha de ejemplo de los audífonos (hero de /mercado-libre/, 13-12-2026). La de la botella sigue en los laboratorios. */
export const headphonesListing = {
  title: 'Audífonos inalámbricos Tu marca Aura Bluetooth over-ear verde salvia',
  category: ['Electrónica, audio y video', 'Audio', 'Audífonos'],
  specs: [
    { label: 'Formato', value: 'Over-ear', required: true },
    { label: 'Conectividad', value: 'Bluetooth', required: true },
    { label: 'Color', value: 'Verde salvia', required: true },
  ],
} as const;

/** Titular corto para móvil. TEXTO NUEVO, pendiente de aprobación (el de site.ts ocupa 4 líneas en 375 px). */
export const titleShort = ['Tu catálogo en Mercado Libre,', 'en orden.'] as const;
