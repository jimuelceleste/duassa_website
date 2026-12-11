import { withBase } from './url';

/** Main navigation, shown in the header and footer. Links include the site's base path. */
export const NAV = [
  { href: '/about/', label: 'About' },
  { href: '/people/', label: 'People' },
  { href: '/news/', label: 'News' },
  { href: '/blog/', label: 'Blog' },
  { href: '/events/', label: 'Events' },
  { href: '/research/', label: 'Research' },
  { href: '/contact/', label: 'Contact Us' },
].map((item) => ({ ...item, href: withBase(item.href) }));
