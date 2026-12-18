// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';

// Modo mixto: todas las páginas son ESTÁTICAS salvo las que declaran
// `export const prerender = false` (SSR). Docs: https://docs.astro.build/en/guides/on-demand-rendering/
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',

  // El adapter solo hace falta si usas páginas SSR. Si tu web es 100% estática,
  // puedes quitar el adapter y borrar src/pages/ejemplo-ssr.astro.
  adapter: node({ mode: 'standalone' }),

  integrations: [
    sitemap({
      // Excluye páginas con noindex u otras que no quieras en el sitemap.
      filter: (url) => !site.excludeSitemapPaths.some((ruta) => url.endsWith(ruta)),
      customPages: site.extraSitemapPaths.map((ruta) => new URL(ruta, site.url).href),
    }),
  ],
});
