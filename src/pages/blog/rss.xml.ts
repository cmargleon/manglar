import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../../data/site';
import { getPublishedPosts, postPath } from '../../lib/blog';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: `Blog de ${site.name}`,
    description: 'Guías para operar catálogos en SHEIN, Mercado Libre y TikTok Shop.',
    site: context.site ?? site.url,
    trailingSlash: true,
    customData: '<language>es-MX</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postPath(post),
      categories: post.data.tags,
    })),
  });
}
