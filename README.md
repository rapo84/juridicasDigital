# Jurídicas Digital — web

Web de **Jurídicas Digital** (@juridicas_digital): equipo de abogados en Venezuela, atención en línea y en Caracas, 24/7, primera consulta gratuita.

- **Stack:** Astro 7, 100 % **estática** (sin adapter ni SSR), TypeScript. Sin librerías de UI ni de animación.
- **Publicación:** Cloudflare Workers como archivos estáticos (`wrangler.jsonc` → `./dist`).
- **Formulario:** envía al backend de correos (repo `rapo84/backend`) con protección Cloudflare Turnstile.
- **Contenido fuente:** [`docs/Contenido pagina web Juridicas Digital.md`](docs/Contenido%20pagina%20web%20Juridicas%20Digital.md).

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
│   ├── HeroSculpture.astro ← hero decorativo: imagen de respaldo + balanza de partículas WebGL (mejora progresiva)
│   ├── ContactForm.astro   ← formulario + Turnstile + envío con fetch al backend
│   └── Placeholder.astro   ← imágenes PLACEHOLDER (sustituir por las reales)
├── scripts/sculpture.ts    ← WebGL puro de la balanza; se carga con import() dinámico solo si el dispositivo puede
├── pages/
│   ├── index.astro         ← portada: quiénes somos, áreas, confianza, equipo, preguntas, contacto
│   ├── blog/index.astro    ← "Temas Jurídicos" (listado; artículos "Próximamente")
│   ├── aviso-legal/ · privacidad/ ← BORRADORES pendientes de revisión jurídica
│   ├── 404.astro · robots.txt.ts · llms.txt.ts
└── styles/global.css       ← paleta negro/plateado, tipografías (Montserrat, Playfair Display, Inter)
docs/
├── Contenido pagina web Juridicas Digital.md ← textos, datos de contacto, paleta, imágenes por sección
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
- Logos oficiales (balanza, medalla, monograma JD → favicon y `og-default.png`) y fotos por sección: hoy son placeholders.
- Artículos del blog (11 temas) por migrar desde Instagram; aviso legal y privacidad por revisar.
- Perfil de Empresa de Google y enlace de reseñas; publicaciones reales de Instagram en el bloque de confianza.
- Enlaces de Telegram y Threads construidos a partir de los usuarios del documento: verificar.

## Comprobar lo que ve un crawler (sin JavaScript)
```bash
curl -s -A "OAI-SearchBot/1.3" http://localhost:4321/ | grep -o '<h1[^>]*>.*</h1>'
```
