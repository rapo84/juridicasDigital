// =============================================================================
// src/config/site.ts — ÚNICO sitio donde se configura la web
// =============================================================================
// Al crear una web nueva a partir de esta plantilla, edita SOLO este archivo
// (más los textos de las páginas y las imágenes de /public).
// Lo usan: el layout (SEO), la cabecera/pie, robots.txt, llms.txt y el sitemap.

export const site = {
  /** Nombre del sitio: aparece en <title>, Open Graph y JSON-LD. */
  name: 'Nombre del sitio',

  /** Dominio público FINAL, sin "/" al final. Necesario para canonical, sitemap y OG. */
  url: 'https://www.ejemplo.com',

  /** Descripción por defecto (las páginas pueden sobrescribirla). 120-160 caracteres. */
  description: 'Descripción breve y única de lo que ofrece este sitio web.',

  /** Idioma del sitio (atributo lang) y locale de Open Graph. */
  lang: 'es',
  ogLocale: 'es_ES',

  /** Imagen por defecto al compartir en redes (1200x630 px, en /public). */
  defaultImage: '/og-default.png',

  /** Logo para JSON-LD (en /public). */
  logo: '/favicon.svg',

  /** Usuario de X/Twitter, p. ej. '@miusuario'. Vacío = no se añade. */
  twitter: '',

  /** Menú principal: lo usan la cabecera y llms.txt. */
  nav: [
    { label: 'Inicio', href: '/', description: 'Página principal' },
    { label: 'Ejemplo SSR', href: '/ejemplo-ssr/', description: 'Página renderizada en servidor' },
  ],

  /** Resumen del sitio para /llms.txt (opcional, experimental). */
  llmsSummary: 'Resumen de una o dos frases sobre qué es este sitio y para quién.',

  /** true = pedir a los bots de ENTRENAMIENTO de IA que no usen tu contenido. */
  blockAiTraining: true,

  /**
   * Rutas DINÁMICAS con parámetros (p. ej. /producto/[slug]) que quieres en el
   * sitemap: Astro no las conoce en el build, así que se listan a mano.
   * (Las páginas SSR sin parámetros sí entran solas en el sitemap.)
   * Ej.: ['/producto/zapatillas/', '/producto/mochila/']
   */
  extraSitemapPaths: [] as string[],

  /** Rutas que NO deben salir en el sitemap (páginas con noindex, demos, privadas). */
  excludeSitemapPaths: ['/ejemplo-ssr/'] as string[],
};
