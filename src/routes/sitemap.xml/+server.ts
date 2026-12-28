import { type RequestHandler } from '@sveltejs/kit';
import { blocCategories } from '#lib/components/blocs/bloc-metadata.js';
import { SITE_URL } from '#lib/config.js';
import { canonicalDocPath, docEntries } from '#lib/docs-content.js';

export const prerender = true;

const STATIC_PATHS = ['/', '/particles', '/blocs', '/chat', '/ai', '/credits'];

// The origin is SITE_URL, not the request URL: during prerender the latter is
// the `http://sveltekit-prerender` placeholder. No `lastmod`, since the build
// date is not the date a page last changed.
export const GET: RequestHandler = () => {
  const paths = new Set([
    ...STATIC_PATHS,
    ...blocCategories.map(({ slug }) => `/blocs/${slug}`),
    ...docEntries().map(({ slug }) => canonicalDocPath(slug))
  ]);

  const entries = [...paths]
    .map(
      (path) => `
  <url>
    <loc>${SITE_URL}${path}</loc>
  </url>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Cache-Control': 'max-age=3600', // cache for 1 hour
      'Content-Type': 'application/xml'
    }
  });
};
