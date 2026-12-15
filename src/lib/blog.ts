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

/** Blog público: se enlaza desde el menú, el footer y llms.txt, y va en el sitemap.
 * Con false, sus páginas llevan noindex (volver a filtrar /blog/ en astro.config.mjs y quitar los enlaces). */
export const BLOG_PUBLIC = true;

/** Artículos relacionados: primero los que comparten más etiquetas; a igualdad, el más reciente. */
export function relatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const tags = new Set(post.data.tags);
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, score: p.data.tags.filter((t) => tags.has(t)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, limit)
    .map(({ p }) => p);
}
