// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { markdownBasePlugin } from './src/lib/markdown-base.mjs';

// The public URL of the site. Used for links, canonical URLs, the sitemap and the RSS feed.
// The deploy workflow sets SITE_URL to the address GitHub Pages serves the site at: https://duassa.org/
// once the custom domain is connected, or https://<user>.github.io/<repo>/ before that.
// Locally it defaults to duassa.org. Try a sub-path build with: SITE_URL=https://example.github.io/duassa_website/ npm run build
const siteUrl = new URL(process.env.SITE_URL || 'https://duassa.org/');
const base = siteUrl.pathname.replace(/\/+$/, '') || '/';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: siteUrl.origin,
  base,
  // Announcements are now part of News.
  redirects: { '/announcements/': `${base.replace(/\/$/, '')}/news/` },
  // Keep the CMS admin panel out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  markdown: {
    // Prefix links and images written in Markdown content with the base path.
    processor: satteri({ hastPlugins: [markdownBasePlugin(base)] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
