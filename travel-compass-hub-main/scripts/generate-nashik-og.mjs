import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../public/og/nashik');

const OG_PAGES = [
  {
    slug: 'hub',
    kicker: 'NASHIK–TRIMBAKESHWAR SIMHASTHA 2027',
    title: 'Nashik Kumbh Mela 2027 Guide',
    subtitle: 'Amrut Snan Dates, Ramtirth vs Trimbakeshwar, Stay & Packages',
  },
  {
    slug: 'amrut-snan-dates',
    kicker: 'VERIFIED NTKMA CALENDAR',
    title: 'Amrut Snan Dates 2027',
    subtitle: '2 Aug, 31 Aug, 11 Sep (Nashik) & 12 Sep (Trimbakeshwar)',
  },
  {
    slug: 'ramtirth-or-trimbakeshwar',
    kicker: 'PILGRIM DECISION GUIDE',
    title: 'Ramtirth or Trimbakeshwar?',
    subtitle: 'Tradition, Crowd Character, Access & How to Visit Both',
  },
  {
    slug: 'how-to-reach',
    kicker: 'CHHATTISGARH & CENTRAL INDIA',
    title: 'How to Reach Nashik Kumbh 2027',
    subtitle: 'Rail Stations, Road Corridors & Last-Mile Guidance',
  },
  {
    slug: 'stay',
    kicker: 'ACCOMMODATION GUIDE',
    title: 'Where to Stay in Nashik Kumbh 2027',
    subtitle: 'Dharamshala, Hotels & Staying Near Your Snan Ghat',
  },
  {
    slug: 'parking-and-traffic',
    kicker: 'MELA MOBILITY GUIDE',
    title: 'Parking, Shuttles & Traffic Rules',
    subtitle: 'Park-and-Ride Zones, Walking Routes & Snan-Day Advisories',
  },
  {
    slug: 'senior-family-guide',
    kicker: 'SENIOR & FAMILY PLANNING',
    title: 'Senior & Family Kumbh Guide',
    subtitle: 'Pacing, Hydration, Accessibility & Lost-Person Plan',
  },
  {
    slug: 'places',
    kicker: 'SACRED SITES & TEMPLES',
    title: 'Nashik & Trimbakeshwar Places',
    subtitle: 'Ramtirth, Kushavarta, Panchavati, Kalaram & Brahmagiri',
  },
  {
    slug: 'packages',
    kicker: 'RUDRAKSH SAFAR • BHILAI & RAIPUR',
    title: 'Nashik Kumbh 2027 Tour Packages',
    subtitle: '2N/3D & 3N/4D Guided Yatra Plans from Central India',
  },
  {
    slug: 'live-updates',
    kicker: 'VERIFIED CHANGELOG & NOTES',
    title: 'Nashik Kumbh 2027 Live Updates',
    subtitle: 'Official NTKMA Advisories & Verified Date Changelog',
  },
  {
    slug: 'double-yatra',
    kicker: 'HARIDWAR + NASHIK 2027',
    title: '2027 Double Kumbh Yatra Guide',
    subtitle: 'Haridwar (Jan–Apr) & Nashik–Trimbakeshwar (Aug–Sep)',
  },
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSvg({ kicker, title, subtitle }) {
  return `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="godavariDawn" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B1026"/>
      <stop offset="55%" stop-color="#0F766E"/>
      <stop offset="100%" stop-color="#F28C28"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="85%" cy="18%" r="45%">
      <stop offset="0%" stop-color="#FFC857" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#FFC857" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#godavariDawn)"/>
  <rect width="1200" height="630" fill="url(#sunGlow)"/>
  <rect x="48" y="48" width="1104" height="534" rx="28" fill="#0B1026" fill-opacity="0.58" stroke="#FFC857" stroke-opacity="0.35" stroke-width="2"/>
  <rect x="88" y="102" width="460" height="40" rx="20" fill="#0F766E" fill-opacity="0.9"/>
  <text x="112" y="128" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#FFF8EC" letter-spacing="1.5">${escapeXml(kicker)}</text>
  <text x="88" y="252" font-family="Georgia, serif" font-size="58" font-weight="700" fill="#FFF8EC">${escapeXml(title)}</text>
  <text x="88" y="322" font-family="system-ui, -apple-system, sans-serif" font-size="28" fill="#FFC857">${escapeXml(subtitle)}</text>
  <line x1="88" y1="450" x2="1112" y2="450" stroke="#FFF8EC" stroke-opacity="0.2" stroke-width="1.5"/>
  <text x="88" y="510" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#FFF8EC">Rudraksh Safar</text>
  <text x="88" y="542" font-family="system-ui, -apple-system, sans-serif" font-size="18" fill="#FFF8EC" fill-opacity="0.8">Independent Pilgrimage Planning Desk • rudrakshsafar.com</text>
  <text x="1112" y="526" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="600" fill="#FFC857">Source: NTKMA Portal</text>
</svg>`.trim();
}

export async function generateNashikOgImages() {
  fs.mkdirSync(outDir, { recursive: true });
  for (const page of OG_PAGES) {
    const svg = buildSvg(page);
    const outPath = path.join(outDir, `${page.slug}.png`);
    await sharp(Buffer.from(svg)).png({ quality: 90 }).toFile(outPath);
  }
  console.log(`Generated ${OG_PAGES.length} Nashik OG images (1200x630) in public/og/nashik/`);
}

if (process.argv[1] && process.argv[1].endsWith('generate-nashik-og.mjs')) {
  generateNashikOgImages().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
