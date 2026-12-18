# Guía para asistentes de IA (y para ti dentro de 6 meses)

- Config del sitio (nombre, dominio, menú, bots): `src/config/site.ts`. No dupliques esos datos en otros sitios.
- Todo el SEO técnico vive en `src/layouts/Base.astro`. Las páginas solo pasan `title`, `description`, `jsonLd`...
- Páginas estáticas por defecto; SSR solo con `export const prerender = false`.
- Sitemap: las páginas SSR sin parámetros entran solas; las dinámicas (`[slug]`) van en `extraSitemapPaths`; las `noindex` en `excludeSitemapPaths`.
- Un solo `<h1>` por página, HTML semántico, JSON-LD que coincida con el contenido visible.
- Antes de dar por terminado un cambio: `npm run check && npm run build`.
- Documentación: https://docs.astro.build
