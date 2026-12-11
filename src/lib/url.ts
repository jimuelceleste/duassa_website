/**
 * Prefix a site path with the base path the site is served from.
 *
 * On duassa.org the base is "/", so paths are unchanged. While the site is served from
 * https://<user>.github.io/<repo>/ the base is "/<repo>", and "/about/" becomes "/<repo>/about/".
 * Content keeps plain paths such as "/uploads/photo.jpg"; they are prefixed when the page is built.
 *
 * External links ("https://…", "mailto:…"), protocol-relative links ("//…") and paths that already
 * start with the base are returned as they are.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase<T extends string | undefined>(path: T): T {
  if (!path || !BASE || !path.startsWith('/') || path.startsWith('//')) return path;
  if (path === BASE || path.startsWith(`${BASE}/`)) return path;
  return `${BASE}${path}` as T;
}
