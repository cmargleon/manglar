import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Artículos del blog: un archivo .md por artículo en src/content/blog/.
// El nombre del archivo es la URL: como-vender-en-shein-mexico.md → /blog/como-vender-en-shein-mexico/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      /** Título del artículo (H1). Ideal: 50–65 caracteres con la palabra clave principal. */
      title: z.string().max(80),
      /** Título SEO para <title> (máx. 60 caracteres con «| Manglar»). Si falta, se usa «title | Manglar». */
      seoTitle: z.string().max(60).optional(),
      /** Meta description: 120–160 caracteres. */
      description: z.string().min(70).max(170),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      /** Portada en WebP dentro de src/assets/images/blog/ (1200×630 recomendado). */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      /** Autor del artículo: una persona del equipo (va como Person en el JSON-LD). */
      author: z.enum(['Shel Amezcua', 'Claudio Guichard']),
      /** Borradores: no se publican ni aparecen en el sitemap/RSS. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
