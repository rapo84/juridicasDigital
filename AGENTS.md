# Guía para asistentes de IA (y para ti dentro de 6 meses)

- Config del sitio (nombre, dominio, contacto, redes, menú, backend de formularios, bots): `src/config/site.ts`. No dupliques esos datos en otros sitios. Textos repetibles (áreas, FAQ, blog): `src/data/content.ts`. Fuente de contenido: `docs/Contenido pagina web Juridicas Digital.md`.
- Todo el SEO técnico vive en `src/layouts/Base.astro`. Las páginas solo pasan `title`, `description`, `jsonLd`...
- La web es **100 % estática** y se publica como assets en Cloudflare Workers (`wrangler.jsonc`). No hay adapter: si hiciera falta SSR, habría que añadirlo (y revisar el despliegue).
- Sitemap: las dinámicas (`[slug]`) van en `extraSitemapPaths`; las `noindex` en `excludeSitemapPaths`.
- Un solo `<h1>` por página, HTML semántico, JSON-LD que coincida con el contenido visible.
- Formulario de contacto: `src/components/ContactForm.astro`. Sigue el contrato de `docs/guias-frontend/` (JSON por `fetch`, campo `email`, Turnstile obligatorio). Nunca pongas claves secretas en el frontend. Si el backend cambia, actualiza esas guías.
- Hero con WebGL (`HeroSculpture.astro` + `src/scripts/sculpture.ts`): decorativo y con mejora progresiva. El `<h1>` y los CTA deben seguir en el HTML estático; respeta `prefers-reduced-motion`.
- Estilo: sobrio, negro/plateado (ver `docs/Contenido...md`, sección 9). Ningún texto promete resultados. No mostrar nombres de abogados.
- Las imágenes son placeholders (`Placeholder.astro`) hasta recibir las originales.
- Antes de dar por terminado un cambio: `npm run check && npm run build`.
- Documentación: https://docs.astro.build
