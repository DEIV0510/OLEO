import type { APIRoute } from 'astro';
import { COMUNICADOS } from '../data/contenido.ts';
import { SITE } from '../lib/site.ts';

export const GET: APIRoute = () => {
  const pages: [string, string][] = [
    ['/', '1.0'],
    ['/productos/', '0.9'],
    ['/servicios/', '0.9'],
    ['/departamentos/', '0.7'],
    ['/politicas/', '0.7'],
    ['/sostenibilidad/', '0.8'],
    ['/blog/', '0.6'],
    ['/pqrs/', '0.6'],
    ['/contacto/', '0.8'],
    ...COMUNICADOS.map((c) => [`/${c.slug}/`, '0.4'] as [string, string]),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(([p, pr]) => `  <url><loc>${SITE.url}${p}</loc><priority>${pr}</priority></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
