import type { APIRoute } from 'astro';
import { source } from '@/lib/source';

export const prerender = true;

/**
 * Generates the XML sitemap for the home page and all documentation pages.
 *
 * @returns An XML sitemap response.
 */
export const GET: APIRoute = ({ site, url }) => {
  const base = (site ?? url.origin).toString().replace(/\/$/, '');
  const paths = ['/', ...source.getPages().map((page) => page.url)];

  const entries = paths
    .map((path) => `  <url>\n    <loc>${new URL(path, base).toString()}</loc>\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
