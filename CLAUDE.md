# Agencia Manglar — sitio web

## Project Overview

Sitio B2B de **Agencia Manglar**, empresa mexicana cuyo servicio primario es la gestión de **TikTok LIVE**
(transmisiones con presentador de Manglar: estrategia, guion, operación y análisis); abre el home (hero, cinta,
primera sección), el título y las descripciones. El segundo servicio es la operación externalizada de catálogos
ecommerce (fotografía comercial, organización de fichas, publicación y mantenimiento) en **SHEIN, Mercado Libre y
TikTok Shop**. En todo texto que nombre ambos servicios, LIVE va primero. Público: fabricantes, distribuidores, importadores y marcas. El tráfico principal llega desde campañas de
prospección por correo. Sitio en español (`lang="es-MX"`), estático, servido con nginx.

Reglas de contenido:
- No mencionar herramientas internas, proveedores ni arquitectura tecnológica. No posicionar como software/SaaS.
- La IA solo se menciona como apoyo para imágenes, con aviso de revisión y transparencia hacia el cliente.
- Nada de testimonios, métricas, logos de clientes, garantías de ventas ni afiliación con marketplaces.
- El cliente puede comenzar con cualquier marketplace (SHEIN, Mercado Libre o TikTok Shop) y con 1, 2 o 3 al mismo tiempo. No decir «SHEIN primero» ni «desde el mes 2».
- El blog es público (`BLOG_PUBLIC = true` en `src/lib/blog.ts`): se enlaza desde el menú (excepto en las landings de campaña), el footer, el sitemap y `llms.txt`. Cada artículo nuevo publicado (`draft: false`) se agrega a la sección «Guías» de `llms.txt`. Los artículos solo enlazan a otros artículos publicados. Cada artículo lleva `author` (obligatorio): Shel Amezcua (TikTok LIVE y TikTok Shop) o Claudio Guichard (SHEIN, Mercado Libre y fotografía).
- Títulos de página (`<title>`) de máximo 60 caracteres, con sufijo «| Manglar». Las páginas de servicio pasan `breadcrumb` al Layout. El `lastmod` del sitemap sale del historial de git (`astro.config.mjs`).
- No hay páginas de laboratorio en `src/pages/`; los componentes `lab-*` que quedan son los que usan las páginas reales.
- La gestión de **TikTok LIVE**, servicio primario (sección `Live.astro`, página `/tiktok-live/`, contenido en `liveService` de `site.ts`) está disponible desde el inicio del servicio. Se cobra por hora: mínimo 2 horas, ideal 4, y el valor de la hora depende del horario (`livePlan` en `site.ts`). No se publica precio de LIVE; el alcance se define en el diagnóstico. Manglar pone al presentador.

## Tech Stack

- Astro 6, Tailwind CSS 4 (solo como base/preflight; el diseño vive en `src/styles/global.css`), TypeScript estricto.
- Sin dependencias de UI ni fuentes de íconos: íconos SVG en `src/components/Icon.astro`.
- Three.js solo en el hero del home (`HeroWorld.astro` + `hero-world-scene.ts`): set de estudio 3D construido con geometría (aro de luz, teléfono con ficha, pantalla de LIVE, portal de neón). La cámara lo recorre con el scroll y al cruzar el portal se revela un muro de fotos reales. Paleta vino/carmesí propia y titular en Anton (solo ahí). Carga diferida; sin WebGL o con reduced-motion queda un hero estático.

## Commands

```bash
npm run dev      # localhost:4321
npm run build    # ./dist/
npm run preview
```

## Structure

```
src/
├── content/blog/*.md          # artículos del blog (frontmatter validado en src/content.config.ts)
├── lib/blog.ts                # helpers: artículos publicados, rutas, fecha, tiempo de lectura
├── data/site.ts               # contacto, marketplaces, servicios, planes, FAQs (editar contenido aquí)
├── layouts/Layout.astro       # <head>, SEO, JSON-LD, analítica opcional, header/footer
├── components/
│   ├── Header.astro, Footer.astro, Logo.astro, Icon.astro, SectionHeader.astro
│   └── sections/              # HeroWorld, Hero, Marketplaces, Problems, Services, ChannelPhone, ObjectChannelStudio, Live, LivePlan (plan por hora, ancla #planes del home), Paths, Process, Gallery, Pricing, Faq, Contact, Benefits, CtaBand
│                              # ChannelPhone (#como-funciona-visual): ropa → ficha en SHEIN/TikTok Shop/Mercado Libre, fotos manglar-sueter-basico-*
├── pages/
│   ├── index.astro
│   ├── gestion-shein.astro    # landing A (ya venden en SHEIN)
│   ├── vender-en-shein.astro  # landing B (quieren comenzar en SHEIN)
│   ├── blog/                  # index.astro (listado), [slug].astro (artículo), rss.xml.ts
│   └── aviso-de-privacidad.astro  # datos legales pendientes en el objeto `legal`
├── scripts/analytics.ts       # eventos de conversión
└── styles/global.css          # tokens y estilos de todo el sitio
```

## Design System

- Tema oscuro en todo el sitio: fondo `#0e0e10` (paneles `#151518` / `#1c1c21`), texto `#f5f5f6`, filetes blancos translúcidos.
- Acento de marca `#e80048` (hover `#c9003e`), tinte `#ff8c95` para texto de acento (el rojo puro no da contraste suficiente como texto). Usar con moderación.
- Estilo minimal premium: mucho aire, filetes de 1px en lugar de tarjetas rellenas, sin sombras, radios pequeños (2–6px) y botones tipo píldora.
- Tipografía: Plus Jakarta Sans (titulares, peso 500), Manrope (texto). Etiquetas en mayúsculas con tracking amplio.
- Breakpoints: 640px, 768/900px, 960px (nav de escritorio), 1024px.
- Imágenes: toda imagen de contenido (PNG o JPG) se convierte a WebP antes de usarla (excepto og-image.jpg, logo.png y apple-touch-icon.png, por compatibilidad). Las de la galería van en proporción 3:4 (1200×1600) para que todas midan lo mismo.
- Animaciones: `data-reveal` + `prefers-reduced-motion` respetado.
- Configuración de entorno: ver `.env.example` y README.
