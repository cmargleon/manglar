import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Artículos publicados, del más reciente al más antiguo.
 * En `npm run dev` también se muestran los borradores para poder revisarlos;
 * en el build de producción (`npm run build`) quedan fuera.
 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postPath = (post: Post) => `/blog/${post.id}/`;

const dateFormatter = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (date: Date) => dateFormatter.format(date);

/** Minutos de lectura aproximados (≈200 palabras por minuto). */
export const readingTime = (body = '') => Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));

/** El blog aún no se enlaza desde el sitio ni va en el sitemap: mientras sea false, sus páginas llevan noindex.
 * Al lanzarlo: poner true, quitar el filtro de /blog/ en astro.config.mjs y enlazarlo. */
export const BLOG_PUBLIC = false;
