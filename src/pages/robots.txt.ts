import type { APIRoute } from 'astro';

export const prerender = true;

const allowedCrawlers = [
  '*',
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

/**
 * Generates crawl rules for search engines and AI crawlers, including the sitemap URL.
 *
 * @returns A plain-text robots.txt response.
 */
export const GET: APIRoute = ({ site, url }) => {
  const base = (site ?? url.origin).toString().replace(/\/$/, '');
  const rules = allowedCrawlers
    .map((agent) => `User-agent: ${agent}\nAllow: /\nDisallow: /api/`)
    .join('\n\n');

  const body = `${rules}\n\nSitemap: ${new URL('/sitemap.xml', base).toString()}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
