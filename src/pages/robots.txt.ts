import type { APIContext } from 'astro';
import { withBase } from '../lib/url';

/** robots.txt, generated so the admin path and sitemap URL follow the site's address. */
export function GET(context: APIContext) {
  const sitemap = new URL(withBase('/sitemap-index.xml'), context.site);
  return new Response(`User-agent: *\nDisallow: ${withBase('/admin/')}\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
