// Genera /llms.txt (OPCIONAL y experimental: Google indica que no es necesario
// y casi ningún crawler de IA lo lee). Se alimenta de `site.nav`.
// Si no lo quieres, borra este archivo y el enlace del Footer.
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { absoluteUrl } from '../lib/seo';

export const GET: APIRoute = () => {
  const contenido = [
    `# ${site.name}`,
    '',
    `> ${site.llmsSummary}`,
    '',
    '## Páginas',
    ...site.nav.map((p) => `- [${p.label}](${absoluteUrl(p.href)}): ${p.description}`),
    '',
  ].join('\n');
  return new Response(contenido, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
