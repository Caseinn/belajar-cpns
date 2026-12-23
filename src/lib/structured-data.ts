import { appName, siteDescription, siteLocale } from './shared';

type JsonLd = Record<string, unknown>;

/**
 * Builds the WebSite structured data for the landing page.
 *
 * @param url - Absolute canonical URL of the page.
 * @returns A schema.org WebSite JSON-LD object.
 */
export function buildWebSiteSchema(url: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: appName,
    url,
    description: siteDescription,
    inLanguage: siteLocale.replace('_', '-'),
  };
}

/**
 * Builds Article structured data for a documentation page.
 *
 * @param input - Page metadata used for the schema.
 * @returns A schema.org Article JSON-LD object.
 */
export function buildArticleSchema(input: {
  title: string;
  description: string;
  url: string;
  image?: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: input.url,
    image: input.image,
    inLanguage: siteLocale.replace('_', '-'),
    isPartOf: {
      '@type': 'WebSite',
      name: appName,
      url: new URL('/', input.url).toString(),
    },
  };
}

/**
 * Builds BreadcrumbList structured data.
 *
 * @param items - Ordered breadcrumb entries with name and absolute URL.
 * @returns A schema.org BreadcrumbList JSON-LD object.
 */
export function buildBreadcrumbSchema(items: { name: string; url: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Serializes one or more JSON-LD objects for embedding in a script tag.
 *
 * @param schemas - JSON-LD objects to serialize.
 * @returns A JSON string safe to inline inside HTML.
 */
export function serializeJsonLd(schemas: JsonLd | JsonLd[]) {
  return JSON.stringify(schemas).replace(/</g, '\\u003c');
}
