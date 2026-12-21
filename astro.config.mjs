// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';

// Web 100% ESTÁTICA (se publica como archivos en Cloudflare Workers, ver wrangler.jsonc).
// Si algún día hacen falta páginas SSR, añade un adapter y `export const prerender = false`.
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',

  // El CSS (pocos KB) va dentro del HTML: se evita una petición que bloquea el renderizado.
  build: { inlineStylesheets: 'always' },

  integrations: [
    sitemap({
      // Excluye páginas con noindex u otras que no quieras en el sitemap.
      filter: (url) => !site.excludeSitemapPaths.some((ruta) => url.endsWith(ruta)),
      customPages: site.extraSitemapPaths.map((ruta) => new URL(ruta, site.url).href),
    }),
  ],
});
