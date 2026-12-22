import type { APIRoute } from 'astro';
import { generateOGImage } from 'fumadocs-ui/og/takumi';
import { appName, siteDescription } from '@/lib/shared';

export const prerender = true;

/**
 * Generates the default Open Graph image for the home page and fallback pages.
 *
 * @returns The generated WebP image response.
 */
export const GET: APIRoute = () => {
  return generateOGImage({
    title: appName,
    description: siteDescription,
    site: appName,
    format: 'webp',
  });
};
