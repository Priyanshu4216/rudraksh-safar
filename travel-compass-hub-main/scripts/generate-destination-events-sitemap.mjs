import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.resolve(projectRoot, 'public');

async function loadDestinationEventsData() {
  const result = await build({
    entryPoints: [path.join(projectRoot, 'src/data/destinationEventsData.ts')],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  return import(dataUrl);
}

export async function generateDestinationEventsSitemapXml() {
  const { ALL_DESTINATION_EVENT_CITIES } = await loadDestinationEventsData();
  const lastmod = '2026-12-14';

  const routes = [
    { path: '/destination-events', changefreq: 'weekly', priority: '0.95', lastmod },
    ...ALL_DESTINATION_EVENT_CITIES.map((city) => ({
      path: `/destination-events/from-${city.citySlug}`,
      changefreq: 'weekly',
      priority: '0.8',
      lastmod,
    })),
  ];

  const urls = routes
    .map(
      (r) => `  <url>
    <loc>https://rudrakshsafar.com${r.path}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  const outPath = path.join(publicDir, 'sitemap-destination-events.xml');
  fs.writeFileSync(outPath, xml, 'utf8');
  console.log(`Generated ${outPath} with ${routes.length} URLs.`);
}

generateDestinationEventsSitemapXml().catch((err) => {
  console.error(err);
  process.exit(1);
});
