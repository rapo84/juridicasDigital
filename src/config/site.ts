// =============================================================================
// src/config/site.ts — ÚNICO sitio donde se configura la web
// =============================================================================
// Lo usan: el layout (SEO), la cabecera/pie, robots.txt, llms.txt y el sitemap.

const whatsappNumber = '584262292862';

export const site = {
  name: 'Jurídicas Digital',

  /** Dominio público final, sin "/" al final. */
  url: 'https://www.juridicasdigital.com',

  tagline: 'La solución jurídica a tu problema.',
  subtitle: 'Asistencia legal inmediata.',

  description:
    'Equipo de abogados especialistas en Derecho Penal, Civil, Funcionarial, Mercantil, Laboral, Administrativo y de Familia. Primera consulta gratuita, en línea o en Caracas.',

  lang: 'es',
  ogLocale: 'es_VE',
  defaultImage: '/og-default.png',
  logo: '/logo.png',
  twitter: '',

  /** Fondo del hero a pantalla completa. Rutas de /public (ej. '/hero.webp', '/hero.mp4'). Vacío = degradado. */
  hero: { image: '/hero.webp', video: '' },

  contact: {
    phoneDisplay: '+58 426-229-2862',
    phoneTel: '+584262292862',
    whatsappUrl: `https://wa.me/${whatsappNumber}?text=Hola,%20quiero%20hacer%20una%20consulta%20legal`,
    email: 'juridicasdigital@gmail.com',
    city: 'Caracas',
    region: 'Distrito Capital',
    country: 'VE',
    hours: '24 horas, los 7 días de la semana',
  },

  /** Backend de formularios (repo `backend`). Ver docs en rapo84/backend → docs/guias-frontend. */
  forms: {
    apiUrl: 'https://backend.mv-robertoalvarado.workers.dev',
    slug: 'juridicas-digital',
    /** Clave PÚBLICA de Turnstile (la secreta vive solo en el backend). En desarrollo se usa la de prueba. */
    turnstileSiteKey: '0x4AAAAAAG4EV4zPgh7Qq5Fy',
  },

  social: [
    { id: 'instagram', label: 'Instagram', handle: '@juridicas_digital', href: 'https://instagram.com/juridicas_digital' },
    { id: 'telegram', label: 'Telegram', handle: 't.me/JuridicasDigital', href: 'https://t.me/JuridicasDigital' },
    { id: 'threads', label: 'Threads', handle: '@juridicas_digital', href: 'https://www.threads.net/@juridicas_digital' },
  ],

  nav: [
    { label: 'Inicio', href: '/', description: 'Portada: quiénes somos y cómo ayudamos' },
    { label: 'Áreas', href: '/#areas', description: 'Áreas de práctica' },
    // BLOG OCULTO hasta tener contenido. Para reactivarlo: renombra src/pages/_blog → src/pages/blog y descomenta esta línea.
    // { label: 'Temas Jurídicos', href: '/blog/', description: 'Blog con artículos de orientación jurídica' },
    { label: 'Preguntas', href: '/#preguntas', description: 'Preguntas frecuentes' },
    { label: 'Contacto', href: '/#contacto', description: 'Formulario, WhatsApp y datos de contacto' },
  ],

  llmsSummary:
    'Jurídicas Digital es un equipo de abogados venezolanos especialistas en Derecho Penal, Civil, Funcionarial, Administrativo, Mercantil, Laboral y de Familia. Atiende en línea en toda Venezuela y en Caracas, 24/7, con primera consulta gratuita.',

  blockAiTraining: true,
  extraSitemapPaths: [] as string[],
  excludeSitemapPaths: [] as string[],
};
