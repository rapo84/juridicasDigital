# Checklist: ¿está bien hecha esta web?

Marca cada punto con `[x]` antes de dar una web por terminada.

Proyecto: ____________________  Dominio: ____________________  Fecha: ____________

**Etiquetas.** Un punto sin etiqueta aplica a todas las webs. El resto solo cuenta si se cumple la condición; los que no apliquen se tachan o se marcan `N/A`, así el checklist siempre se puede completar.

- `[formulario]` la web tiene formulario de contacto o similar
- `[pagos]` la web cobra o vende algo
- `[analítica]` se usa analítica, publicidad o cookies no esenciales
- `[UE]` el cliente o su público está en España/UE
- `[otros países]` el cliente y su público están fuera de la UE

---

## 1. Contenido visible para crawlers y bots de IA
- [ ] El contenido real está en el HTML inicial (SSG o SSR), no solo tras ejecutar JavaScript.
- [ ] Comprobado con `curl -s -A "OAI-SearchBot/1.3" https://tudominio.com/ | grep -o '<h1[^>]*>.*</h1>'` (el `<h1>` y los textos clave aparecen). En Windows PowerShell no existe `grep`: ver el comando equivalente en el README.
- [ ] Comprobado con "Ver código fuente" (Ctrl+U) en el navegador.
- [ ] Nada importante depende de JavaScript para aparecer. Los efectos (por ejemplo, aparición al hacer scroll) ocultan el contenido **solo si JavaScript está activo**; sin JS todo se ve.

## 2. SEO técnico
- [ ] `<title>` único por página (≈ 50-60 caracteres).
- [ ] Meta description única por página (≈ 120-160 caracteres).
- [ ] URL canónica en cada página, igual a la URL que se comparte (dominio con o sin `www`, con `/` final).
- [ ] Un solo `<h1>` por página, con jerarquía de títulos ordenada (`h2`, `h3`...).
- [ ] URLs limpias y legibles, con `/` final consistente.
- [ ] Open Graph y Twitter Card (título, descripción e imagen de 1200×630, de menos de 300 KB).
- [ ] `sitemap.xml` generado y sin páginas `noindex`.
- [ ] `robots.txt` correcto y accesible en `/robots.txt`.
- [ ] Códigos HTTP correctos: 404 real para páginas inexistentes (sin "soft 404").
- [ ] Páginas privadas, de error, de demostración o **sin terminar**: no publicadas, o con `noindex` y fuera del sitemap.
- [ ] Enlaces internos entre páginas relacionadas.
- [ ] Atributo `lang` correcto en `<html>`.
- [ ] Favicon en varios tamaños (32 px, 192 px) y `apple-touch-icon` (180 px).

## 3. Acceso para IA
- [ ] Decidido a propósito qué bots de entrenamiento se bloquean (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended...).
- [ ] Bots de búsqueda y de lectura bajo demanda permitidos (OAI-SearchBot, Claude-SearchBot, PerplexityBot, ChatGPT-User, Claude-User...).
- [ ] El CDN o el firewall (p. ej. Cloudflare) no bloquea por defecto a los bots permitidos.
- [ ] `llms.txt` (opcional y experimental: casi ningún crawler lo lee).

## 4. Datos estructurados (JSON-LD)
- [ ] Tipos adecuados al contenido: Organization, WebSite, Product, Article, LocalBusiness / LegalService, FAQ...
- [ ] Lo que dice el JSON-LD coincide con lo que se ve en la página (teléfono, correo, dirección, horario, preguntas frecuentes).
- [ ] Validado con la herramienta de resultados enriquecidos de Google.

## 5. Rendimiento
- [ ] Lighthouse y PageSpeed Insights revisados (móvil y escritorio).
- [ ] Core Web Vitals en verde: LCP, INP y CLS. **Repetir la medición sobre la URL publicada**: la medición en local no es la misma.
- [ ] Imágenes optimizadas (WebP/AVIF, tamaño adecuado), con ancho y alto definidos, y versiones más pequeñas (`srcset`) para las grandes, sobre todo la del hero.
- [ ] Imágenes bajo el pliegue con carga diferida (`loading="lazy"`).
- [ ] Poco JavaScript: solo en las partes que lo necesitan.
- [ ] Fuentes propias (sin petición bloqueante a Google Fonts), con `font-display: swap` y sin saltos de texto visibles.
- [ ] Sin recursos que bloqueen el renderizado (CSS o fuentes externas).
- [ ] Caché configurada para recursos estáticos y, si hay SSR, para páginas públicas.

## 6. Accesibilidad
- [ ] HTML semántico: `header`, `nav`, `main`, `footer`, `article`, `section`.
- [ ] Texto alternativo (`alt`) en las imágenes con contenido; vacío en las decorativas.
- [ ] Contraste de color suficiente, **también del texto sobre fotos o fondos con imagen** (como el hero).
- [ ] Todo se puede usar con teclado y el foco se ve.
- [ ] "Saltar al contenido" disponible para teclado.
- [ ] Respeta "reducir movimiento" (`prefers-reduced-motion`): animaciones y efectos se desactivan.
- [ ] Formularios con `<label>` asociado a cada campo y errores claros.
- [ ] Botones y enlaces con texto comprensible (nada de "clic aquí").
- [ ] Revisado con Lighthouse y con axe o WAVE.

## 7. Diseño responsive y compatibilidad
- [ ] Se ve y funciona bien en móvil, tablet y escritorio, incluidas pantallas grandes (≥ 1440 px).
- [ ] Probado en un móvil real, no solo en el emulador.
- [ ] Probado en Chrome, Safari y Firefox.
- [ ] Zonas táctiles de tamaño cómodo y sin scroll horizontal inesperado.

## 8. Seguridad
- [ ] HTTPS en todo el sitio y redirección desde HTTP.
- [ ] Redirección coherente entre `www` y el dominio sin `www`.
- [ ] Ninguna clave secreta en el código del cliente ni subida a Git; `.env` en `.gitignore`.
- [ ] Variables de entorno documentadas (`.env.example`).
- [ ] Cabeceras de seguridad básicas configuradas (en Cloudflare, con un archivo `_headers` en `public/`) y revisadas en securityheaders.com.
- [ ] Dependencias actualizadas y sin vulnerabilidades graves (`npm audit`).
- [ ] Formularios y APIs validados también en el servidor.
- [ ] `[formulario]` Protección contra spam (Turnstile/captcha, honeypot o límite de envíos), con la **clave real** (no la de pruebas) y el dominio de producción autorizado.
- [ ] `[pagos]` Cobro mediante la pasarela (p. ej. Stripe Checkout), totales calculados en el servidor y pedidos confirmados por webhook.

## 9. Legal y privacidad
- [ ] Política de privacidad y aviso legal, revisados por el cliente.
- [ ] `[UE]` Cumple RGPD; precios con IVA incluido; información de alérgenos si es restauración o alimentación.
- [ ] `[otros países]` Revisado con el cliente el marco legal de su país (privacidad y protección de datos, comercio electrónico, publicidad de su sector).
- [ ] `[analítica]` Política de cookies y banner (rechazar tan fácil como aceptar). Si se decide **no** usar analítica ni cookies de terceros, queda anotado y no hace falta banner.
- [ ] `[pagos]` Términos y condiciones, política de devoluciones y datos fiscales.

## 10. Calidad y mantenimiento
- [ ] Sin errores ni avisos en la consola del navegador.
- [ ] Sin enlaces rotos.
- [ ] Sin textos de relleno, placeholders ni imágenes de ejemplo visibles. Ortografía revisada.
- [ ] Datos de contacto idénticos en la web, el JSON-LD, las redes sociales y Google Business: teléfono, correo, dirección, horario. Los enlaces de WhatsApp, teléfono y correo se probaron haciendo clic.
- [ ] `[formulario]` Formularios probados de principio a fin **en producción** (incluido el correo que llega al propietario, y que no caiga en spam).
- [ ] Páginas de error (404 y 500) con diseño propio.
- [ ] Imágenes: se sabe su origen y licencia; si son generadas con IA o de stock, el cliente lo sabe.
- [ ] Analítica configurada (o decisión de no usarla anotada).
- [ ] Google Search Console configurado y sitemap enviado.
- [ ] Código en Git, con README y comandos de arranque, compilación y despliegue.
- [ ] `npm run check` y `npm run build` sin errores.

---

## Nuestro stack: Astro + Cloudflare Workers
- [ ] El despliegue usa `npm run build` y `npx wrangler deploy`. El directorio publicado es `dist/` (ver `wrangler.jsonc`).
- [ ] Hay un archivo `public/_headers` con las cabeceras de seguridad y la caché de los recursos estáticos (`/fonts/*`, `/_astro/*`, imágenes).
- [ ] El dominio con `www` y sin `www` redirigen a uno solo (regla de redirección en Cloudflare).
- [ ] El firewall de Cloudflare (bot fight mode, reglas WAF) no bloquea a los bots de búsqueda permitidos ni a los de vista previa de WhatsApp, Facebook y Discord.
- [ ] Las variables públicas (`PUBLIC_...`) y la clave de Turnstile de producción están configuradas en el panel de Cloudflare.
- [ ] Se sabe qué commit está publicado y cómo volver a la versión anterior (`npx wrangler rollback` o la pestaña "Deployments" del panel). Los cambios van en commits separados para poder revertir uno sin tocar el resto.

---

## Después de publicar
Todo lo siguiente se hace sobre la URL real, no en local.

1. [ ] Abrir la web en móvil y escritorio, y recorrer todas las secciones.
2. [ ] Compartir el enlace en WhatsApp, Discord y el depurador de Facebook para ver la vista previa. WhatsApp guarda una copia de cada enlace durante días: si hay que forzar la actualización, compartir `https://tudominio.com/?v=2`.
3. [ ] Repetir Lighthouse y PageSpeed sobre la URL publicada.
4. [ ] Enviar un formulario real y comprobar que llega el correo.
5. [ ] Confirmar en Search Console que el sitemap se leyó y que `/robots.txt` es el esperado.
6. [ ] Pasadas unas semanas, revisar los datos reales de Core Web Vitals.

## Antes de entregar a un cliente
1. [ ] Revisión final con Lighthouse (rendimiento, accesibilidad, buenas prácticas, SEO).
2. [ ] Comprobación con `curl` de lo que ve un bot sin JavaScript.
3. [ ] Prueba en un móvil real.
4. [ ] Dominio, HTTPS y correos asociados verificados (con SPF, DKIM y DMARC si el correo usa el dominio propio).
5. [ ] Copia de seguridad hecha (repositorio y contenidos originales: imágenes, textos, logos).
6. [ ] Accesos y claves entregados de forma segura (gestor de contraseñas, no por chat o email).
7. [ ] Cliente con instrucciones mínimas de uso, de cómo pedir cambios y de a quién acudir si algo falla.

## Herramientas útiles
- **Lighthouse** (en Chrome DevTools) y **PageSpeed Insights**: rendimiento, accesibilidad y SEO.
- **Google Search Console**: indexación, sitemap y errores de rastreo.
- **Prueba de resultados enriquecidos de Google**: validar el JSON-LD.
- **axe DevTools / WAVE**: accesibilidad.
- **curl**: ver el HTML tal como lo recibe un crawler.
- **securityheaders.com**: revisar las cabeceras de seguridad.
- **Depurador de uso compartido de Facebook**: ver y renovar la vista previa de un enlace.

> Nota: las herramientas, los nombres de los bots de IA y las recomendaciones de buscadores cambian con el tiempo. Contrasta con la documentación oficial cuando lo uses en un proyecto real.
