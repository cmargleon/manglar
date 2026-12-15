// Personas que firman los artículos del blog. Su perfil vive en /nosotros/#id.
// Pendiente de que el equipo los comparta: foto, trayectoria y perfiles públicos (sameAs).
import { site } from './site';

export const authors = {
  'Shel Amezcua': {
    id: 'shel-amezcua',
    topics: 'TikTok LIVE y TikTok Shop',
    bio: 'Escribe las guías de TikTok LIVE y TikTok Shop: cómo se prepara una transmisión, qué productos funcionan en vivo y cuánto cuesta vender en la plataforma.',
    knowsAbout: ['TikTok LIVE', 'Live shopping', 'TikTok Shop México'],
  },
  'Claudio Guichard': {
    id: 'claudio-guichard',
    topics: 'SHEIN, Mercado Libre y fotografía de producto',
    bio: 'Escribe las guías de SHEIN, Mercado Libre y fotografía de producto: requisitos para vender, reglas de imagen y cómo ordenar un catálogo antes de publicarlo.',
    knowsAbout: ['SHEIN México', 'Mercado Libre México', 'Fotografía de producto', 'Catálogos ecommerce'],
  },
} as const;

export type AuthorName = keyof typeof authors;
export const authorNames = Object.keys(authors) as AuthorName[];
export const authorPath = (name: AuthorName) => `/nosotros/#${authors[name].id}`;

/** Referencia Person compartida por Organization (founder), BlogPosting (author) y /nosotros/. */
export const authorRef = (name: AuthorName) => ({
  '@type': 'Person',
  '@id': `${site.url}${authorPath(name)}`,
  name,
  url: `${site.url}${authorPath(name)}`,
});
