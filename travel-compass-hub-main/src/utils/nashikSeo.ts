import { CONTACT } from '@/config/contact';

/**
 * Normalizes a route path to a consistent no-trailing-slash canonical URL
 * (matching prerender.js and Cloudflare Pages redirect rules).
 */
export function normalizePath(routePath: string): string {
  if (!routePath || routePath === '/') return '/';
  const cleaned = routePath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function buildCanonicalUrl(routePath: string): string {
  const norm = normalizePath(routePath);
  return norm === '/' ? CONTACT.domain : `${CONTACT.domain}${norm}`;
}

export interface HreflangPair {
  enUrl: string;
  hiUrl: string;
  xDefaultUrl: string;
}

/**
 * Builds reciprocal EN / HI / x-default hreflang URLs for any Nashik or Kumbh route.
 */
export function buildHreflangUrls(routePath: string): HreflangPair {
  const norm = normalizePath(routePath);
  const enPath = norm.startsWith('/hi/') ? norm.slice(3) : norm === '/hi' ? '/' : norm;
  const hiPath = enPath === '/' ? '/hi' : `/hi${enPath}`;

  const enUrl = buildCanonicalUrl(enPath);
  const hiUrl = buildCanonicalUrl(hiPath);

  return {
    enUrl,
    hiUrl,
    xDefaultUrl: enUrl,
  };
}

/**
 * Maps a Nashik route path to its generated 1200x630 OG image path under /og/nashik/.
 */
export function getNashikOgImageUrl(slugKey: string): string {
  const safeKey = slugKey.replace(/[^a-z0-9-]/gi, '-').toLowerCase() || 'hub';
  return `${CONTACT.domain}/og/nashik/${safeKey}.png`;
}

export function localizeKumbhPath(routePath: string, isHi: boolean): string {
  if (!isHi || !routePath.startsWith('/kumbh-mela-2027')) return routePath;
  return `/hi${routePath}`;
}
