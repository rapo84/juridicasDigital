# Jurídicas Digital — web

🌐 **Web en producción: [www.juridicasdigital.com](https://www.juridicasdigital.com/)**

Web de **Jurídicas Digital** (@juridicas_digital): equipo de abogados en Venezuela, atención en línea y en Caracas, 24/7, primera consulta gratuita.

- **Stack:** Astro 7, 100 % **estática** (sin adapter ni SSR), TypeScript. Sin librerías de UI ni de animación.
- **Publicación:** Cloudflare Workers como archivos estáticos (`wrangler.jsonc` → `./dist`).
- **Formulario:** envía al backend de correos (repo `rapo84/backend`) con protección Cloudflare Turnstile.
- **Contenido:** los textos viven en `src/config/site.ts` (datos del sitio) y `src/data/content.ts` (áreas, preguntas frecuentes, publicaciones de Instagram).

## Desarrollo
```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # tipos
npm run build      # genera dist/
npm run preview    # sirve dist/ en local
```
Requiere Node `>=22.23.4` (ver `engines`). Antes de dar un cambio por terminado: `npm run check && npm run build`.

## Estructura
```
src/
├── config/site.ts          ← ÚNICO sitio de configuración (nombre, dominio, contacto, redes, menú, backend de formularios)
├── data/content.ts         ← áreas de práctica, preguntas frecuentes, temas del blog, opciones del formulario
├── layouts/Base.astro      ← SEO técnico (title, canonical, OG, Twitter, JSON-LD), fuentes, cabecera/pie, WhatsApp flotante
├── components/
│   ├── Header / Footer / Social / WhatsAppButton / Icon
│   ├── ContactForm.astro   ← formulario + Turnstile + envío con fetch al backend
│   └── Placeholder.astro   ← imagen de sección: foto real (`src`) o placeholder si no hay foto
├── pages/
│   ├── index.astro         ← portada: hero, quiénes somos, áreas, confianza, equipo, preguntas, contacto
│   ├── temas-juridicos/    ← blog «Temas Jurídicos» (índice y artículos)
│   ├── [area]/index.astro  ← una página por área de práctica
│   ├── aviso-legal/ · privacidad/ ← textos genéricos; conviene que los revise el cliente
│   ├── 404.astro · robots.txt.ts · llms.txt.ts
├── scripts/ui.ts           ← efectos mínimos: cabecera al hacer scroll y aparición suave de bloques
└── styles/                 ← global.css (paleta negro/plateado) y fonts.css (fuentes propias en public/fonts)
public/                     ← logos, favicon, fotos, `_headers` (seguridad y caché en Cloudflare)
docs/
├── CHECKLIST-web.md        ← checklist de revisión antes de entregar una web
└── guias-frontend/         ← guías del backend (copia): formularios.md, turnstile.md, README.md
wrangler.jsonc              ← despliegue como assets estáticos
```

## Formulario de contacto
Contrato con el backend en [`docs/guias-frontend/formularios.md`](docs/guias-frontend/formularios.md) y [`turnstile.md`](docs/guias-frontend/turnstile.md). Puntos clave:
- `POST {apiUrl}/clients/juridicas-digital/forms` con JSON; `email` obligatorio; el **nombre de cada campo es la etiqueta** que ve el propietario en el correo.
- Valores en `site.forms` (`src/config/site.ts`). Opcional: `PUBLIC_FORMS_API_URL` y `PUBLIC_TURNSTILE_SITEKEY` (ver `.env.example`).
- En `npm run dev` se usa la sitekey de **prueba** de Cloudflare; para que el envío funcione en local, el backend de desarrollo debe tener registrado `http://localhost:4321` y usar la clave secreta de prueba.
- Si cambia el contrato del backend, actualizar las guías copiadas en `docs/guias-frontend/` (origen: `rapo84/backend` → `docs/guias-frontend`).
- Orígenes que deben estar registrados en el backend y en el widget de Turnstile: `juridicasdigital.com`, `www.juridicasdigital.com` y la URL `*.workers.dev` del despliegue.

## Despliegue (Cloudflare Workers Builds)
- Build command: `npm run build` · Deploy command: `npx wrangler deploy`.
- Imagen de build: Node 24 por defecto (cumple `engines`). Si hiciera falta fijarla: `.nvmrc` o variable `NODE_VERSION`.
- Dominio: `juridicasdigital.com` y `www.juridicasdigital.com` (Settings → Domains & Routes).

## Pendientes conocidos
- Instagram: las 6 publicaciones de la cuadrícula siguen siendo las antiguas (no hay recientes); cabeceras HSTS y CSP pendientes de decisión.
- Revisión de los textos de aviso legal y privacidad por parte del cliente.
- Perfil de Empresa de Google y enlace de reseñas.
- Seguridad: faltan `Strict-Transport-Security` y `Content-Security-Policy` (ver `public/_headers`).

## Licencias y créditos
- **Código:** licencia [MIT](LICENSE).
- **Marca, logotipos, textos e imágenes de Jurídicas Digital:** propiedad del cliente. Se publican con su permiso y **no** están cubiertos por la licencia MIT: no los reutilices sin autorización.
- **Fotos de las áreas y de la sección "acompañamiento":** generadas con inteligencia artificial.
- **Fondo del hero** (`public/hero*.webp`): foto de columnas de [Pixabay](https://pixabay.com/es/photos/columnas-sal%C3%B3n-con-pilares-roca-8171283/), bajo la [Licencia de Contenido de Pixabay](https://pixabay.com/es/service/license-summary/). Se ha redimensionado y optimizado.
- **Fuentes:** Inter, Montserrat y Playfair Display (SIL Open Font License), servidas desde `public/fonts`.

## Comprobar lo que ve un crawler (sin JavaScript)
Linux, macOS o Git Bash:
```bash
curl -s -A "OAI-SearchBot/1.3" http://localhost:4321/ | grep -o '<h1[^>]*>.*</h1>'
```
Windows PowerShell (`grep` no existe ahí; usa `curl.exe`):
```powershell
curl.exe -s -A "OAI-SearchBot/1.3" http://localhost:4321/ | Select-String -Pattern '<h1[^>]*>.*?</h1>' -AllMatches | ForEach-Object { $_.Matches.Value }
```
Para la web publicada, cambia la URL por `https://www.juridicasdigital.com/`.
