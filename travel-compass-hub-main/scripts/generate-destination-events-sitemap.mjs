import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.resolve(projectRoot, 'public');

// Finished Phase 1 + Phase 2 pages only (Rule 9: unfinished pages stay out of sitemap)
const FINISHED_ROUTES = [
  // Phase 1
  { path: '/destination-events', changefreq: 'weekly', priority: '0.95' },
  { path: '/destination-events/destination-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/pre-wedding-shoot', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/goa-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/udaipur-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/chhattisgarh/bhilai', changefreq: 'weekly', priority: '0.85' },
  { path: '/destination-events/destination-wedding-cost-india', changefreq: 'weekly', priority: '0.85' },
  // Phase 2
  { path: '/destination-events/engagement-proposal', changefreq: 'weekly', priority: '0.85' },
  { path: '/destination-events/birthday-party', changefreq: 'weekly', priority: '0.85' },
  { path: '/destination-events/haldi-mehendi-sangeet', changefreq: 'weekly', priority: '0.85' },
  { path: '/destination-events/bachelor-party', changefreq: 'weekly', priority: '0.85' },
  { path: '/destination-events/jaipur-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/rishikesh-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/jim-corbett-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/thailand-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/bali-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/sri-lanka-wedding', changefreq: 'weekly', priority: '0.9' },
  { path: '/destination-events/event-stories', changefreq: 'monthly', priority: '0.75' },
  { path: '/destination-events/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/destination-events/booking-and-cancellation-terms', changefreq: 'monthly', priority: '0.6' },
  { path: '/destination-events/privacy-policy', changefreq: 'monthly', priority: '0.6' },
];

export function generateDestinationEventsSitemapXml() {
  const lastmod = '2026-12-14';
  const urls = FINISHED_ROUTES.map(
    (r) => `  <url>
    <loc>https://rudrakshsafar.com${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  const outPath = path.join(publicDir, 'sitemap-destination-events.xml');
  fs.writeFileSync(outPath, xml, 'utf8');
  console.log(`Generated ${outPath} with ${FINISHED_ROUTES.length} Phase 1+2 URLs.`);
}

generateDestinationEventsSitemapXml();
