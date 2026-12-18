// Genera /robots.txt. Se configura con `blockAiTraining` en src/config/site.ts.
// Tres tipos de bots de IA: ENTRENAMIENTO, BÚSQUEDA y LECTURA BAJO DEMANDA.
// Bloquear los de búsqueda/demanda te hace invisible en las respuestas de IA.
// La lista de bots cambia con el tiempo: revísala de vez en cuando.
import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { absoluteUrl } from '../lib/seo';

const BOTS_ENTRENAMIENTO = ['GPTBot', 'ClaudeBot', 'CCBot', 'Google-Extended', 'Applebot-Extended'];
const BOTS_BUSQUEDA_Y_DEMANDA = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
];

export const GET: APIRoute = () => {
  const lineas = [
    'User-agent: *',
    'Allow: /',
    '',
    ...(site.blockAiTraining
      ? BOTS_ENTRENAMIENTO.flatMap((bot) => [`User-agent: ${bot}`, 'Disallow: /', ''])
      : []),
    ...BOTS_BUSQUEDA_Y_DEMANDA.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${absoluteUrl('/sitemap-index.xml')}`,
    '',
  ];
  return new Response(lineas.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
