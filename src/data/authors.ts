// Personas que firman los artículos del blog. Su perfil vive en /nosotros/#id.
import { site } from './site';

export const authors = {
  'Shel Amezcua': {
    id: 'shel-amezcua',
    jobTitle: 'Ingeniera textil',
    bio: 'Trabajó en El Palacio de Hierro y SHEIN. Su formación textil le ayuda a explicar frente a cámara lo que cuesta apreciar en una foto, como la caída de una tela o el ajuste de una prenda.',
    knowsAbout: ['TikTok LIVE', 'Live shopping', 'TikTok Shop México'],
  },
  'Claudio Ramírez': {
    id: 'claudio-guichard',
    jobTitle: 'Programador especializado en IA',
    bio: 'Aplica la inteligencia artificial a la fotografía de producto y a la preparación de catálogos. En sus guías explica cómo adaptar las imágenes y las fichas a los requisitos de cada marketplace.',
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
