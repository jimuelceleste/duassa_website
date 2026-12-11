/**
 * Markdown plugin (Sätteri, Astro's Markdown processor): prefix root-relative links and images in
 * Markdown content, such as "/contact/" or "/uploads/photo.jpg", with the site's base path.
 * Does nothing when the base is "/". Used from astro.config.mjs.
 */
const ATTRIBUTES = { a: 'href', img: 'src', video: 'src', source: 'src', audio: 'src' };

export function markdownBasePlugin(base = '/') {
  const prefix = base.replace(/\/+$/, '');
  return {
    name: 'base-path',
    element: {
      filter: Object.keys(ATTRIBUTES),
      visit(node, ctx) {
        if (!prefix) return;
        const name = ATTRIBUTES[node.tagName];
        const value = node.properties?.[name];
        if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return;
        if (value === prefix || value.startsWith(`${prefix}/`)) return;
        ctx.setProperty(node, name, `${prefix}${value}`);
      },
    },
  };
}
