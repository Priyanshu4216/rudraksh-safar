import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.resolve(projectRoot, 'public');

async function loadNashikData() {
  const result = await build({
    entryPoints: [path.join(projectRoot, 'src/data/nashik/index.ts')],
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

export async function generateNashikSitemapXml() {
  const {
    NASHIK_DATA_VERIFIED_ON,
    NASHIK_PACKAGES,
    NASHIK_PHASE1_CITIES,
    isNashikCityIndexable,
  } = await loadNashikData();

  const routes = [
    { path: '/kumbh-mela-2027/nashik', changefreq: 'daily', priority: '1.0', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/amrut-snan-dates', changefreq: 'weekly', priority: '0.95', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar', changefreq: 'weekly', priority: '0.9', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/how-to-reach', changefreq: 'weekly', priority: '0.85', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/stay', changefreq: 'weekly', priority: '0.85', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/parking-and-traffic', changefreq: 'daily', priority: '0.85', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/senior-family-guide', changefreq: 'weekly', priority: '0.85', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/places', changefreq: 'weekly', priority: '0.85', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/places/ramtirth', changefreq: 'monthly', priority: '0.8', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/places/trimbakeshwar', changefreq: 'monthly', priority: '0.8', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/places/panchavati', changefreq: 'monthly', priority: '0.8', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/packages', changefreq: 'weekly', priority: '0.9', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/nashik/live-updates', changefreq: 'daily', priority: '0.9', lastmod: NASHIK_DATA_VERIFIED_ON },
    { path: '/kumbh-mela-2027/double-yatra', changefreq: 'weekly', priority: '0.85', lastmod: NASHIK_DATA_VERIFIED_ON },
    ...NASHIK_PACKAGES.map((pkg) => ({
      path: `/kumbh-mela-2027/nashik/packages/${pkg.slug}`,
      changefreq: 'weekly',
      priority: '0.85',
      lastmod: pkg.verifiedOn,
    })),
    // Exclude noindex Phase 1 cities until they meet the data threshold
    ...NASHIK_PHASE1_CITIES.filter(isNashikCityIndexable).map((city) => ({
      path: `/kumbh-mela-2027/nashik/packages/from-${city.slug}`,
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: city.verifiedOn || NASHIK_DATA_VERIFIED_ON,
    })),
  ];

  const domain = 'https://rudrakshsafar.com';
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

  for (const route of routes) {
    const enUrl = `${domain}${route.path}`;
    const hiUrl = `${domain}/hi${route.path}`;

    for (const loc of [enUrl, hiUrl]) {
      xml += `  <url>\n`;
      xml += `    <loc>${loc}</loc>\n`;
      xml += `    <lastmod>${route.lastmod}</lastmod>\n`;
      xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
      xml += `    <priority>${route.priority}</priority>\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="hi" href="${hiUrl}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />\n`;
      xml += `  </url>\n`;
    }
  }

  xml += `</urlset>\n`;
  return { xml, count: routes.length * 2 };
}

export async function writeNashikSitemap() {
  const outputPath = path.join(publicDir, 'sitemap-nashik.xml');
  const { xml, count } = await generateNashikSitemapXml();
  fs.writeFileSync(outputPath, xml, 'utf8');
  console.log(`Generated sitemap-nashik.xml with ${count} URL entries (EN + HI alternate pairs).`);
}

if (process.argv[1] && process.argv[1].endsWith('generate-nashik-sitemap.mjs')) {
  writeNashikSitemap().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
