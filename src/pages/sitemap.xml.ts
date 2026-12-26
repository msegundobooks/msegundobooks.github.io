import type { APIRoute } from 'astro'; import { paginas } from '../i18n/rutas';
export const GET: APIRoute = ({ site }) => {
  const a = (u: string) => new URL(u, site).href;
  const x = paginas.flatMap(p => (['es', 'en'] as const).map(l => `<url><loc>${a(p.urls[l])}</loc><xhtml:link rel="alternate" hreflang="es" href="${a(p.urls.es)}"/><xhtml:link rel="alternate" hreflang="en" href="${a(p.urls.en)}"/></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${x.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
