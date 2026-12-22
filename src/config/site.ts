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
    'Abogados especialistas en Derecho Penal, Civil, Funcionarial, Mercantil, Laboral, Administrativo y de Familia. Primera consulta gratuita, en línea o en Caracas.',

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
    email: 'contacto@juridicasdigital.com',
    city: 'Caracas',
    region: 'Distrito Capital',
    country: 'VE',
    hours: '24 horas, los 7 días de la semana (hora de Venezuela)',
    whatsappExteriorUrl: `https://wa.me/${whatsappNumber}?text=Hola,%20vivo%20fuera%20de%20Venezuela%20y%20quiero%20hacer%20una%20consulta%20legal`,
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
    { label: 'Desde el exterior', href: '/#exterior', description: 'Atención en línea a venezolanos en el exterior' },
    { label: 'Temas Jurídicos', href: '/temas-juridicos/', description: 'Artículos de orientación jurídica' },
    { label: 'Preguntas', href: '/#preguntas', description: 'Preguntas frecuentes' },
    { label: 'Contacto', href: '/#contacto', description: 'Formulario, WhatsApp y datos de contacto' },
  ],

  llmsSummary:
    'Jurídicas Digital es un equipo de abogados venezolanos especialistas en Derecho Penal, Civil, Funcionarial, Administrativo, Mercantil, Laboral y de Familia. Atiende en línea en Venezuela y el exterior, y en su oficina de Caracas, 24/7 (hora de Venezuela), con primera consulta gratuita.',

  blockAiTraining: true,
  extraSitemapPaths: [] as string[],
  excludeSitemapPaths: [] as string[],
};
