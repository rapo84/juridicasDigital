// Helpers de SEO: construyen URLs absolutas y datos estructurados (JSON-LD).
import { site } from '../config/site';

type JsonLd = Record<string, unknown>;

/** Convierte una ruta ("/x/") en URL absoluta usando el dominio del sitio. */
export const absoluteUrl = (ruta: string): string => new URL(ruta, site.url).href;

/** Datos estructurados de la organización (úsalo en la home). */
export const organizationJsonLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: absoluteUrl('/'),
  logo: absoluteUrl(site.logo),
});

/** Datos estructurados del sitio web (úsalo en la home). */
export const websiteJsonLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: absoluteUrl('/'),
  inLanguage: site.lang,
});
