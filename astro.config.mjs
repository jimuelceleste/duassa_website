// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // The public URL of the site. Used for canonical URLs, the sitemap and the RSS feed.
  site: 'https://duassa.org',
  // Keep the CMS admin panel out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
