import { createGetUrl } from 'fumadocs-core/source';

/** Display name of the site. */
export const appName = 'Belajar CPNS';

/** Default meta description used when a page does not provide one. */
export const siteDescription =
  'Belajar CPNS dengan materi bacaan SKD dan SKB Prakom yang tersusun untuk membantu persiapan seleksi CPNS.';

/** Default Open Graph image path. */
export const defaultOgImage = '/og/home.webp';

/** Open Graph locale for Indonesian content. */
export const siteLocale = 'id_ID';

/** Browser theme color in light mode. */
export const themeColorLight = '#ffffff';

/** Browser theme color in dark mode. */
export const themeColorDark = '#0a0a0a';

/** Base URL of the documentation pages. */
export const docsRoute = '/docs';

/** Landing URL for SKB Prakom materials. */
export const skbPrakomRoute = '/docs/skb-prakom';

/** Landing URL for SKD materials. */
export const skdRoute = '/docs/skd';

/** Route used to generate Open Graph images for docs pages. */
export const docsImageRoute = '/og/docs';

const getImageUrl = createGetUrl(docsImageRoute);

/**
 * Builds the Open Graph image URL for a docs page.
 *
 * @param page - Page slug and optional locale.
 * @returns The image URL segments and absolute path.
 */
export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.webp'];

  return { segments, url: getImageUrl(segments, page.locale) };
}

/**
 * Resolves a root-relative path or external URL against the configured site URL.
 *
 * @param path - Root-relative path or absolute URL.
 * @param site - Optional configured Astro site URL.
 * @returns An absolute URL when a site is configured, otherwise the original path.
 */
export function toAbsoluteUrl(path: string, site?: URL | string) {
  if (/^https?:\/\//.test(path) || !site) return path;

  return new URL(path, site.toString()).toString();
}
