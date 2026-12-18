# Plantilla Astro: SEO + lectura por IA + modo mixto (estático + SSR)

Plantilla limpia para empezar webs nuevas. Todo se configura en **`src/config/site.ts`**.

## Crear una web nueva a partir de esta plantilla
```bash
# 1) Copia la carpeta (o usa "Use this template" si la subes a GitHub)
cp -r astro-template mi-web-nueva && cd mi-web-nueva
# 2) Cambia "name" en package.json, instala y arranca
npm install
npm run dev            # http://localhost:4321
```

## Checklist al empezar una web
- [ ] `src/config/site.ts`: nombre, dominio real (`url`), descripción, idioma, menú, `blockAiTraining`.
- [ ] `package.json`: cambiar `name`.
- [ ] `public/`: sustituir `favicon.svg` y `og-default.png` (1200x630).
- [ ] `src/pages/index.astro`: título, descripción y contenido propios.
- [ ] ¿Web 100% estática? Quita el adapter de `astro.config.mjs` y borra `ejemplo-ssr.astro`.
- [ ] ¿Páginas SSR indexables? Quita `noindex` y la ruta de `excludeSitemapPaths`. Si son dinámicas con parámetros (`[slug]`), añade sus URLs a `extraSitemapPaths`.
- [ ] ¿No quieres `llms.txt`? Borra `src/pages/llms.txt.ts` y el enlace en `Footer.astro`.
- [ ] Revisar `Base.astro` (aquí está todo el SEO) y los estilos de `src/styles/global.css`.

## Estructura
```
src/
├── config/site.ts      ← ÚNICO sitio de configuración
├── layouts/Base.astro  ← SEO técnico (title, canonical, OG, Twitter, JSON-LD)
├── components/         ← Header, Footer, JsonLd
├── lib/seo.ts          ← helpers: URLs absolutas y JSON-LD de organización/sitio
├── pages/
│   ├── index.astro         ← estática (SSG)
│   ├── ejemplo-ssr.astro   ← SSR (export const prerender = false)
│   ├── 404.astro
│   ├── robots.txt.ts       ← reglas de bots (entrenamiento / búsqueda IA)
│   └── llms.txt.ts         ← opcional
└── styles/global.css
```

## Comandos
| Comando | Acción |
|---|---|
| `npm run dev` | Desarrollo con recarga en vivo |
| `npm run build` | Genera `dist/` |
| `npm run start` | Sirve el build (estático + SSR) |
| `npm run check` | Comprobación de tipos |
| `npm run astro add react` | Añadir integraciones (React, Tailwind...) |

## Comprobar lo que ve un crawler (sin JavaScript)
```bash
curl -s -A "OAI-SearchBot/1.3" http://localhost:4321/ | grep -o '<h1>[^<]*</h1>'
```

## Siguientes pasos típicos
Blog con content collections, Tailwind, imágenes optimizadas (`astro:assets`), formulario de contacto, analítica. Contrasta con https://docs.astro.build: las opciones cambian entre versiones.
