import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ALL_INDIA_STATES } from '../src/data/kumbh/allIndiaCities.ts';
import { ALL_MANALI_CITIES } from '../src/data/manaliKasolSiloData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.resolve(projectRoot, 'public');

export function writeManaliSitemap() {
  const domain = 'https://rudrakshsafar.com';
  const currentDate = new Date().toISOString().split('T')[0];

  const urls: { loc: string; priority: string; changefreq: string }[] = [
    { loc: `${domain}/manali-kasol-strangers-trip`, priority: '1.0', changefreq: 'weekly' },
    ...ALL_INDIA_STATES.map((st) => ({
      loc: `${domain}/manali-kasol-strangers-trip/state/${st.slug}`,
      priority: '0.9',
      changefreq: 'weekly'
    })),
    ...ALL_MANALI_CITIES.map((city) => ({
      loc: `${domain}${city.slug}`,
      priority: '0.85',
      changefreq: 'weekly'
    }))
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const u of urls) {
    xml += `  <url>\n`;
    xml += `    <loc>${u.loc}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>${u.changefreq}</changefreq>\n`;
    xml += `    <priority>${u.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  const outputPath = path.join(publicDir, 'sitemap-manali.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');
  console.log(`✅ Generated sitemap-manali.xml with ${urls.length} URLs (28 States + ${ALL_MANALI_CITIES.length} Cities).`);
}

writeManaliSitemap();
