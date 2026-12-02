import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const sitemapDir = path.resolve(__dirname, '../public');
const sitemaps = ['sitemap-main.xml', 'sitemap-packages.xml', 'sitemap-international-cities.xml', 'sitemap-local.xml', 'sitemap-blog.xml', 'sitemap-kumbh.xml', 'sitemap-hotels.xml', 'sitemap-manali.xml'];

// Priority city slugs to statically prerender (all other 660+ city pages serve cleanly via SPA + Helmet within Cloudflare 20-min build limit)
const PRIORITY_CITY_SLUGS = new Set([
  'from-mumbai', 'from-pune', 'from-bangalore', 'from-bengaluru', 'from-hyderabad',
  'from-chennai', 'from-kolkata', 'from-jaipur', 'from-lucknow', 'from-indore',
  'from-bhopal', 'from-nagpur', 'from-chandigarh', 'from-patna', 'from-agra',
  'from-dehradun', 'from-ahmedabad', 'from-surat', 'from-delhi', 'from-varanasi',
  'from-raipur', 'from-bhilai', 'from-durg', 'from-bilaspur', 'from-rajnandgaon'
]);

function shouldPrerenderRoute(route, sitemapName) {
  // Never overwrite dist/index.html with prerendered '/' HTML, because dist/index.html is the SPA fallback
  // for all non-prerendered dynamic routes (e.g. 660+ city pages). Baking homepage canonical & H1 into
  // dist/index.html causes Googlebot to treat non-prerendered routes as duplicates of '/'.
  if (route === '/') {
    return true;
  }
  if (sitemapName !== 'sitemap-kumbh.xml' && sitemapName !== 'sitemap-manali.xml') {
    return true;
  }
  // Always prerender hubs, guides, all 9 Kumbh packages, and all 28 State Hubs
  if (!route.includes('/from-')) {
    return true;
  }
  // For city pages (/from-*), prerender only top 25 priority metro/regional hubs to keep build under 3 mins
  const lastSeg = route.split('/').pop() || '';
  return PRIORITY_CITY_SLUGS.has(lastSeg);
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
        if (shouldPrerenderRoute(route, s) && !routes.includes(route)) {
            routes.push(route);
        }
    }
}

console.log(`Found ${routes.length} priority routes to prerender.`);

// Add live Nashik Hub & Core Guide routes (Phase 2 + Phase 3)
const nashikLiveBase = [
  '/kumbh-mela-2027/nashik',
  '/kumbh-mela-2027/nashik/amrut-snan-dates',
  '/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar',
  '/kumbh-mela-2027/nashik/how-to-reach',
  '/kumbh-mela-2027/nashik/stay',
  '/kumbh-mela-2027/nashik/parking-and-traffic',
  '/kumbh-mela-2027/nashik/senior-family-guide',
  '/kumbh-mela-2027/nashik/places',
  '/kumbh-mela-2027/nashik/places/ramtirth',
  '/kumbh-mela-2027/nashik/places/trimbakeshwar',
  '/kumbh-mela-2027/nashik/places/panchavati',
  '/kumbh-mela-2027/nashik/live-updates',
  '/kumbh-mela-2027/nashik/packages',
  '/kumbh-mela-2027/nashik/packages/nashik-kumbh-mela-2n-3d',
  '/kumbh-mela-2027/nashik/packages/nashik-trimbakeshwar-twin-3n-4d',
  '/kumbh-mela-2027/nashik/packages/nashik-senior-family-comfort-3n-4d',
  '/kumbh-mela-2027/double-yatra',
];
for (const base of nashikLiveBase) {
  for (const nashikRoute of [base, `/hi${base}`]) {
    if (!routes.includes(nashikRoute)) {
      routes.push(nashikRoute);
    }
  }
}

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
fs.writeFileSync(path.join(distDir, '200.html'), templateHtml);

const app = express();
app.use(express.static(distDir, { index: false }));
app.get(/(.*)/, (req, res) => res.type('html').send(templateHtml));

const server = app.listen(3000, async () => {
    console.log('Static server listening on port 3000');
    try {
        const browser = await puppeteer.launch({ headless: 'new' });
        
        const BATCH_SIZE = 6;
        for (let i = 0; i < routes.length; i += BATCH_SIZE) {
            const batch = routes.slice(i, i + BATCH_SIZE);
            console.log(`Prerendering batch ${Math.floor(i / BATCH_SIZE) + 1} of ${Math.ceil(routes.length / BATCH_SIZE)}...`);
            
            await Promise.all(batch.map(async (route) => {
                const page = await browser.newPage();
                try {
                    await page.setRequestInterception(true);
                    page.on('request', req => {
                        const type = req.resourceType();
                        if (['image', 'font', 'stylesheet', 'media'].includes(type)) {
                            req.abort();
                        } else {
                            req.continue();
                        }
                    });

                    const url = `http://localhost:3000${route}`;
                    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
                    await page.waitForSelector('h1', { timeout: 6000 }).catch(() => {});
                    if (route !== '/') {
                        await page.waitForFunction(
                            () => document.title && !document.title.startsWith('Rudraksh Safar — Travel Agency Serving Bhilai'),
                            { timeout: 2000 }
                        ).catch(() => {});
                    }
                    await new Promise(r => setTimeout(r, 300));
                    
                    let html = await page.content();
                    
                    let filePath = path.join(distDir, route);
                    if (route !== '/') {
                        const parentDir = path.dirname(filePath);
                        if (!fs.existsSync(parentDir)) {
                            fs.mkdirSync(parentDir, { recursive: true });
                        }
                        // Write only <route>.html (not <route>/index.html) so Cloudflare Pages / Vercel
                        // 301-redirects trailing-slash requests (/route/ -> /route) instead of serving 200 OK duplicates.
                        fs.writeFileSync(`${filePath}.html`, html);
                    }
                } catch(e) {
                    console.error(`Failed to prerender ${route}:`, e);
                } finally {
                    await page.close();
                }
            }));
        }
        
        await browser.close();
        console.log('Prerendering complete!');
    } catch (e) {
        console.error('Puppeteer error:', e);
    } finally {
        server.close();
        process.exit(0);
    }
});
