// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';

// lastmod del sitemap: fecha del último commit que tocó los archivos de cada página
// (no la fecha del build, que cambiaría en cada publicación aunque la página no cambie).
const shared = ['src/layouts', 'src/components/Header.astro', 'src/components/Footer.astro', 'src/data/site.ts'];
const pageSources = {
  '/': ['src/pages/index.astro', 'src/components/sections'],
  '/tiktok-live/': ['src/pages/tiktok-live.astro', 'src/components/sections/lab-tiktok-live'],
  '/gestion-shein/': ['src/pages/gestion-shein.astro', 'src/components/sections/lab-shein'],
  '/vender-en-shein/': ['src/pages/vender-en-shein.astro', 'src/components/sections/gallery-lab', 'src/components/sections/Gallery.astro'],
  '/mercado-libre/': ['src/pages/mercado-libre.astro', 'src/components/sections/lab-mercado-libre'],
  '/tiktok-shop/': ['src/pages/tiktok-shop.astro', 'src/components/sections/lab-tiktok-shop'],
};
const lastCommitDate = (paths) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], { encoding: 'utf8' }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
};

// https://astro.build/config
export default defineConfig({
  site: 'https://agenciamanglar.mx/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // El aviso de privacidad se excluye mientras tenga datos legales pendientes (es noindex).
      // El blog se excluye mientras no se enlace desde el sitio.
      // Sin changefreq/priority (Google los ignora). lastmod sale del historial de git, ver arriba.
      filter: (page) => !page.includes('/aviso-de-privacidad') && !page.includes('/blog/'),
      serialize(item) {
        const sources = pageSources[new URL(item.url).pathname];
        const lastmod = sources && lastCommitDate([...sources, ...shared]);
        return lastmod ? { ...item, lastmod } : item;
      },
      namespaces: { news: false, xhtml: false, image: false, video: false },
    }),
  ],
  // Fuentes autoalojadas: Astro las descarga en el build y las sirve desde el propio dominio
  // (sin petición bloqueante a Google Fonts) con fallbacks métricos para reducir CLS.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-jakarta',
      weights: [500, 600, 700, 800],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: [400, 500, 600, 700],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      // Titular condensado, solo para el hero 3D del home
      provider: fontProviders.google(),
      name: 'Anton',
      cssVariable: '--font-anton',
      weights: [400],
      subsets: ['latin'],
      fallbacks: ['Impact', 'sans-serif'],
    },
    {
      // Solo para la palabra LIVE del hero
      provider: fontProviders.google(),
      name: 'TikTok Sans',
      cssVariable: '--font-tiktok',
      weights: [800],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
