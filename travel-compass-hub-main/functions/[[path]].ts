import { VALID_UNPRERENDERED_PATHS } from './validDynamicPaths';

interface Env {
  ASSETS: {
    fetch: (input: Request | URL | string) => Promise<Response>;
  };
}

export const onRequest = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;
  const url = new URL(request.url);
  const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;

  // 1. Try static/prerendered asset or _redirects rule first
  const assetRes = await env.ASSETS.fetch(request);
  if (assetRes.status !== 404) {
    return assetRes;
  }

  // 2. Exact-match allowlist for valid un-prerendered /from-* SPA city pages
  if (VALID_UNPRERENDERED_PATHS.has(pathname)) {
    const spaRes = await env.ASSETS.fetch(new URL('/200.html', url.origin));
    const headers = new Headers(spaRes.headers);
    headers.set('Content-Type', 'text/html; charset=utf-8');
    headers.set('X-Robots-Tag', 'noindex, follow');
    return new Response(spaRes.body, {
      status: 200,
      headers,
    });
  }

  // 3. True 404 for all unknown paths and removed soft-404 URLs
  const notFoundRes = await env.ASSETS.fetch(new URL('/404.html', url.origin));
  const headers = new Headers(notFoundRes.headers);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(notFoundRes.body, {
    status: 404,
    statusText: 'Not Found',
    headers,
  });
};
