// Datos propios del laboratorio de /tiktok-shop/. El contenido de negocio sigue en src/data/site.ts;
// aquí solo viven las fotos, los textos de interfaz simulada y las frases de calendario.
import labialCereza from '../../../assets/images/manglar-labial-tiktok-cereza.webp';
import labialCoral from '../../../assets/images/manglar-labial-tiktok-coral.webp';
import labialMalva from '../../../assets/images/manglar-labial-tiktok-malva.webp';
import labialVino from '../../../assets/images/manglar-labial-tiktok-vino.webp';
import { whatsappLink } from '../../../data/site';

/** Labial en barra: producto propio de /tiktok-shop/ (GPT Image 2.6 Sunburst en Runware, 14-12-2026). */
export const tints = [
  { id: 'cereza', name: 'Cereza', hex: '#b10f1f', src: labialCereza },
  { id: 'malva', name: 'Malva', hex: '#a9687a', src: labialMalva },
  { id: 'coral', name: 'Coral', hex: '#f0593a', src: labialCoral },
  { id: 'vino', name: 'Vino', hex: '#4a0d1c', src: labialVino },
];

export const waShop = whatsappLink('Hola, me interesa la gestión de mi catálogo en TikTok Shop con Agencia Manglar.');

/** Fichas de disponibilidad (texto nuevo a aprobar): LIVE siempre primero y sin precio. */


