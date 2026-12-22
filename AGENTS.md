# Guía para asistentes de IA (y para ti dentro de 6 meses)

- Config del sitio (nombre, dominio, contacto, redes, menú, backend de formularios, bots): `src/config/site.ts`. No dupliques esos datos en otros sitios. Textos repetibles (áreas, FAQ, blog): `src/data/content.ts`.
- Todo el SEO técnico vive en `src/layouts/Base.astro`. Las páginas solo pasan `title`, `description`, `jsonLd`...
- La web es **100 % estática** y se publica como assets en Cloudflare Workers (`wrangler.jsonc`). No hay adapter: si hiciera falta SSR, habría que añadirlo (y revisar el despliegue).
- Sitemap: las dinámicas (`[slug]`) van en `extraSitemapPaths`; las `noindex` en `excludeSitemapPaths`.
- Un solo `<h1>` por página, HTML semántico, JSON-LD que coincida con el contenido visible.
- Formulario de contacto: `src/components/ContactForm.astro`. Sigue el contrato de `docs/guias-frontend/` (JSON por `fetch`, campo `email`, Turnstile obligatorio). Nunca pongas claves secretas en el frontend. Si el backend cambia, actualiza esas guías.
- Hero a pantalla completa con fondo (`site.hero` en `src/config/site.ts`: imagen `/hero.webp` o vídeo). El `<h1>` y los CTA deben seguir en el HTML estático; el fondo es decorativo.
- Estilo: sobrio, negro/plateado (paleta y tipografías en `src/styles/global.css`). Ningún texto promete resultados. No mostrar nombres de abogados.
- Las imágenes son placeholders (`Placeholder.astro`) hasta recibir las originales.
- Antes de dar por terminado un cambio: `npm run check && npm run build`.
- Documentación: https://docs.astro.build
- **Blog «Temas Jurídicos»** (`/temas-juridicos/`) y **páginas de área** (`/derecho-penal/`, etc.): se generan desde `articles` y `areas` en `src/data/content.ts` (rutas `src/pages/temas-juridicos/` y `src/pages/[area]/`). Cada artículo lleva su `area` para enlazar área ↔ artículos. El sitemap las incluye solo.
