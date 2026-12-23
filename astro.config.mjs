import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import fumadocs from '@fumadocs/astro';

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : undefined);

export default defineConfig({
  site: siteUrl,
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    fumadocs({
      components: './src/components/mdx.tsx',
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
