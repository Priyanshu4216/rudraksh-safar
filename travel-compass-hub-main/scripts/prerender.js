import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const sitemapDir = path.resolve(__dirname, '../public');
const sitemaps = [
  'sitemap-main.xml',
  'sitemap-packages.xml',
  'sitemap-international-cities.xml',
  'sitemap-local.xml',
  'sitemap-blog.xml',
  'sitemap-kumbh.xml',
  'sitemap-nashik.xml',
  'sitemap-hotels.xml',
  'sitemap-manali.xml',
  'sitemap-destination-events.xml',
];


function normalizeSchemasAndInjectFallbacks(html, route) {
  const siteUrl = 'https://rudrakshsafar.com';
  const ldRegex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const blocks = [];
  let m;
  while ((m = ldRegex.exec(html)) !== null) {
    try {
      blocks.push({ raw: m[0], data: JSON.parse(m[1]) });
    } catch {}
  }

  let hasOrg = false, hasWebSite = false, hasBreadcrumb = false, hasFAQ = false;
  const cleanBlocks = [];

  const filterNode = (node) => {
    if (!node || typeof node !== 'object') return node;
    if (Array.isArray(node)) return node.map(filterNode).filter(Boolean);
    const types = Array.isArray(node['@type']) ? node['@type'] : (node['@type'] ? [node['@type']] : []);
    if (types.includes('TravelAgency')) {
      if (hasOrg) return null;
      hasOrg = true;
    }
    if (types.includes('WebSite')) {
      if (hasWebSite) return null;
      hasWebSite = true;
    }
    if (types.includes('BreadcrumbList')) {
      if (hasBreadcrumb) return null;
      hasBreadcrumb = true;
    }
    if (types.includes('FAQPage')) {
      if (hasFAQ) return null;
      hasFAQ = true;
    }
    return node;
  };

  for (const b of blocks) {
    if (b.data && Array.isArray(b.data['@graph'])) {
      const filtered = filterNode(b.data['@graph']);
      if (filtered.length > 0) {
        cleanBlocks.push({ '@context': b.data['@context'] || 'https://schema.org', '@graph': filtered });
      }
    } else {
      const filtered = filterNode(b.data);
      if (filtered) cleanBlocks.push(filtered);
    }
  }

  if (!hasOrg) {
    cleanBlocks.unshift({
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      '@id': `${siteUrl}/#organization`,
      name: 'Rudraksh Safar',
      url: siteUrl,
      logo: `${siteUrl}/logo-dark.png`,
      image: `${siteUrl}/logo-dark.png`,
      telephone: '+919203650311',
      email: 'rudrakshsafar@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Shop No. 106, Satya Shanti Complex, Near Amantran Hotel, Supela',
        addressLocality: 'Bhilai',
        addressRegion: 'Chhattisgarh',
        postalCode: '490023',
        addressCountry: 'IN',
      },
      areaServed: [{ '@type': 'Country', name: 'India' }],
    });
  }

  if (!hasWebSite) {
    cleanBlocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Rudraksh Safar',
      publisher: { '@id': `${siteUrl}/#organization` },
    });
  }

  if (!hasBreadcrumb) {
    const segs = route.split('/').filter(Boolean);
    const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` }];
    let cur = '';
    segs.forEach((s, i) => {
      cur += '/' + s;
      items.push({
        '@type': 'ListItem',
        position: i + 2,
        name: s.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        item: `${siteUrl}${cur}`,
      });
    });
    cleanBlocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items,
    });
  }

  let out = html.replace(ldRegex, '');
  const serialized = cleanBlocks.map(b => `  <script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n');
  out = out.replace('</head>', `${serialized}\n</head>`);
  return out;
}

let routes = [];

for (const s of sitemaps) {
  if (!fs.existsSync(path.join(sitemapDir, s))) continue;
  const content = fs.readFileSync(path.join(sitemapDir, s), 'utf8');
  const regex = /<loc>https:\/\/rudrakshsafar.com(.*?)<\/loc>/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    let route = match[1];
    if (route === '') route = '/';
    if (!routes.includes(route)) {
      routes.push(route);
    }
  }
}

if (!routes.includes('/')) {
  routes.unshift('/');
}

console.log(`Found ${routes.length} routes to prerender.`);

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
fs.writeFileSync(path.join(distDir, '200.html'), templateHtml);

const app = express();
app.use(express.static(distDir, { index: false }));
app.get(/(.*)/, (req, res) => res.type('html').send(templateHtml));

const server = app.listen(3000, async () => {
  console.log('Static server listening on port 3000');
  let failures = 0;
  try {
    const browser = await puppeteer.launch({ headless: 'new' });

    const BATCH_SIZE = 4;
    for (let i = 0; i < routes.length; i += BATCH_SIZE) {
      const batch = routes.slice(i, i + BATCH_SIZE);
      console.log(`Prerendering batch ${Math.floor(i / BATCH_SIZE) + 1} of ${Math.ceil(routes.length / BATCH_SIZE)}...`);

      await Promise.all(batch.map(async (route) => {
        const page = await browser.newPage();
        try {
          await page.setRequestInterception(true);
          page.on('request', req => {
            const type = req.resourceType();
            if (['image', 'font', 'media'].includes(type) || (type === 'stylesheet' && !req.url().startsWith('http://localhost:3000'))) {
              req.abort();
            } else {
              req.continue();
            }
          });

          const url = `http://localhost:3000${route}`;
          try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 }); } catch { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 }); }

          // Wait for React lazy route + Helmet to replace loader shell
          await page.waitForFunction(
            () => {
              const root = document.getElementById('root');
              if (!root) return false;
              const txt = root.innerText || '';
              return !txt.includes('Initializing Experience') && txt.trim().length > 80;
            },
            { timeout: 15000 }
          ).catch(() => {});

          await page.waitForSelector('h1', { timeout: 8000 }).catch(() => {});
          if (route !== '/') {
            await page.waitForFunction(
              () => document.title && !document.title.startsWith('Rudraksh Safar — Travel Agency Serving Bhilai'),
              { timeout: 3000 }
            ).catch(() => {});
          }
          await new Promise(r => setTimeout(r, 350));

          let html = await page.content();
          html = normalizeSchemasAndInjectFallbacks(html, route);

          // Strip static root canonical from index.html on non-home routes so Helmet's canonical (or self-canonical fallback) wins
          if (route !== '/') {
            html = html.replace(/<link(?![^>]*data-rh=)[^>]*rel=["']canonical["'][^>]*href=["']https:\/\/rudrakshsafar\.com\/["'][^>]*>\s*/gi, '');
          }
          // Inject self-referencing canonical if page Helmet did not emit one
          if (!/<link[^>]*rel=["']canonical["']/i.test(html)) {
            const canonicalHref = `https://rudrakshsafar.com${route === '/' ? '/' : route}`;
            html = html.replace('</head>', `  <link rel="canonical" href="${canonicalHref}">\n</head>`);
          }

          if (html.includes('Initializing Experience')) {
            failures++;
            console.error(`WARNING: ${route} still contains Initializing Experience!`);
          }

          if (route === '/') {
            fs.writeFileSync(path.join(distDir, 'index.html'), html);
          } else {
            const filePath = path.join(distDir, route);
            const parentDir = path.dirname(filePath);
            if (!fs.existsSync(parentDir)) {
              fs.mkdirSync(parentDir, { recursive: true });
            }
            fs.writeFileSync(`${filePath}.html`, html);
          }
        } catch (e) {
          failures++;
          console.error(`Failed to prerender ${route}:`, e);
        } finally {
          await page.close();
        }
      }));
    }

    await browser.close();
    console.log(`Prerendering complete! Failures: ${failures}`);
  } catch (e) {
    console.error('Puppeteer error:', e);
    process.exitCode = 1;
  } finally {
    server.close();
    process.exit(failures > 0 ? 1 : 0);
  }
});
