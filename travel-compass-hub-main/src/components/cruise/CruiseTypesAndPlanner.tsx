import { useState, MouseEvent } from 'react';
import { waHref } from '@/config/contact';

const WHO_OPTIONS = [
  'Solo / friends 🎒',
  'Couple 💞',
  'Family with kids 👨‍👩‍👧',
  'Parents / seniors 🧓',
];

const WHERE_OPTIONS = [
  'Domestic (Goa / Lakshadweep)',
  'Singapore / Thailand',
  'Dubai / Middle East',
  'Europe / Caribbean',
];

const CABIN_OPTIONS = [
  'Interior (budget)',
  'Ocean view / balcony',
  'Suite (luxury)',
];

const stripEmoji = (val: string) => val.replace(/[^\w\s/()&-]/gu, '').trim();

const BENTO_TILES = [
  {
    span: 'md:col-span-4 bg-[#d9f4ff]',
    emoji: '🇮🇳',
    title: 'Domestic cruises India',
    desc: 'Sail the Indian coastline to Goa, Lakshadweep and Mumbai. Luxury at sea with no passport hassle.',
  },
  {
    span: 'md:col-span-2 bg-[#ffe0ef]',
    emoji: '🌍',
    title: 'International',
    desc: 'Singapore, Thailand, Dubai, Europe and the Caribbean.',
  },
  {
    span: 'md:col-span-2 bg-[#e9e0ff]',
    emoji: '👨‍👩‍👧‍👦',
    title: 'Family cruises',
    desc: 'Water parks, kids’ clubs, big shows and food everyone likes.',
  },
  {
    span: 'md:col-span-4 bg-[#d8fbee]',
    emoji: '💞',
    title: 'Honeymoon & couple cruises',
    desc: 'Private balconies, candlelit dinners, couple spas and sunset decks. Instagram, but real.',
  },
];

const INCLUDED_ITEMS = [
  'Accommodation in your cabin category',
  'Breakfast, lunch and dinner onboard',
  'Shows and live music',
  'Pools, gym and common areas',
  'Port charges and taxes (usually)',
  'Kids’ activities and youth programs',
];

const OPTIONAL_ITEMS = [
  'Shore excursions',
  'Specialty dining',
  'Spa treatments',
  'Flights, trains and port transfers (we can arrange)',
  'Visa fees where required (we guide you)',
];

const CruiseTypesAndPlanner = () => {
  const [who, setWho] = useState(WHO_OPTIONS[0]);
  const [where, setWhere] = useState(WHERE_OPTIONS[0]);
  const [cabin, setCabin] = useState(CABIN_OPTIONS[0]);

  const quoteMessage = `Hi Rudraksh Safar, I want a cruise. Travelling: ${stripEmoji(who)}. Destination: ${stripEmoji(where)}. Cabin: ${stripEmoji(cabin)}. Please share a custom quote.`;

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };

  const handleCardLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <>
      {/* Types of Cruise Holidays (Bento Grid) */}
      <section
        id="types"
        className="cruise-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="cruise-types-heading"
      >
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Pick your vibe</span>
          <h2 id="cruise-types-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Types of <span className="cruise-grad">cruise holidays</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[620px] text-lg">
            Domestic, international, family or romantic. We shortlist the right ship for your group.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5 mt-9">
            {BENTO_TILES.map((tile) => (
              <div key={tile.title} className={`cruise-tile col-span-1 ${tile.span}`}>
                <span className="cruise-em" aria-hidden="true">
                  {tile.emoji}
                </span>
                <h3 className="text-2xl font-bold mb-2 text-[#1d1b3a]">{tile.title}</h3>
                <p className="text-[#3d3b5c]">{tile.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Cruise Vibe Builder */}
      <section id="planner" className="cruise-section" aria-labelledby="cruise-planner-heading">
        <div className="cruise-wrap">
          <div
            className="border-2 border-[#1d1b3a] rounded-[40px] p-6 sm:p-12 shadow-[8px_8px_0_#1d1b3a]"
            style={{ background: 'linear-gradient(135deg, #ffe0ef, #e9e0ff 50%, #d9f4ff)' }}
          >
            <span className="cruise-eyebrow">Interactive</span>
            <h2 id="cruise-planner-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
              Cruise vibe <span className="cruise-grad">builder</span>
            </h2>
            <p className="text-[#6b6a85] max-w-[620px] text-lg">
              Tap your picks. We turn them into a ready WhatsApp message so you get a tailored quote fast.
            </p>

            {/* Q1 */}
            <div className="mt-7">
              <h3 className="text-lg font-bold mb-2.5">1. Who’s coming?</h3>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Who is travelling">
                {WHO_OPTIONS.map((opt) => {
                  const active = who === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setWho(opt)}
                      aria-pressed={active}
                      className={`border-2 border-[#1d1b3a] rounded-full px-4 py-2.5 text-sm sm:text-base font-medium transition cursor-pointer ${
                        active
                          ? 'bg-[#1d1b3a] text-white scale-105'
                          : 'bg-white text-[#1d1b3a] hover:-translate-y-0.5'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q2 */}
            <div className="mt-7">
              <h3 className="text-lg font-bold mb-2.5">2. Where to?</h3>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Cruise destination">
                {WHERE_OPTIONS.map((opt) => {
                  const active = where === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setWhere(opt)}
                      aria-pressed={active}
                      className={`border-2 border-[#1d1b3a] rounded-full px-4 py-2.5 text-sm sm:text-base font-medium transition cursor-pointer ${
                        active
                          ? 'bg-[#1d1b3a] text-white scale-105'
                          : 'bg-white text-[#1d1b3a] hover:-translate-y-0.5'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q3 */}
            <div className="mt-7">
              <h3 className="text-lg font-bold mb-2.5">3. Cabin style?</h3>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Cabin style">
                {CABIN_OPTIONS.map((opt) => {
                  const active = cabin === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setCabin(opt)}
                      aria-pressed={active}
                      className={`border-2 border-[#1d1b3a] rounded-full px-4 py-2.5 text-sm sm:text-base font-medium transition cursor-pointer ${
                        active
                          ? 'bg-[#1d1b3a] text-white scale-105'
                          : 'bg-white text-[#1d1b3a] hover:-translate-y-0.5'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Output */}
            <div className="mt-8 bg-white border-2 border-dashed border-[#1d1b3a] rounded-[22px] p-5 flex flex-wrap gap-4 items-center justify-between">
              <p className="font-medium max-w-[580px] text-[#1d1b3a]">“{quoteMessage}”</p>
              <a
                className="cruise-btn"
                href={waHref(quoteMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send on WhatsApp 💬
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cabins Explained */}
      <section id="cabins" className="cruise-section pt-4" aria-labelledby="cabins-heading">
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Cabins explained</span>
          <h2 id="cabins-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            How much does a <span className="cruise-grad">cruise cost</span>?
          </h2>
          <p className="text-[#6b6a85] max-w-[650px] text-lg">
            Price depends on duration, destination, season and cabin category. Because almost everything is
            bundled, cruises often beat land holidays on value. Ask for a live quote for your dates.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-9">
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className="cruise-card p-7 transition-transform duration-150"
            >
              <span className="inline-block text-xs font-bold rounded-full px-3 py-1 mb-3 border-2 border-[#1d1b3a] bg-[#7be8c4]">
                Budget friendly
              </span>
              <h3 className="text-2xl font-bold text-[#1d1b3a]">Interior cabin</h3>
              <svg viewBox="0 0 200 90" className="w-full h-[90px] my-3" aria-hidden="true">
                <rect x="20" y="20" width="160" height="60" rx="10" fill="#d8fbee" stroke="#1d1b3a" strokeWidth="3" />
                <rect x="40" y="48" width="70" height="22" rx="6" fill="#fff" stroke="#1d1b3a" strokeWidth="3" />
              </svg>
              <p className="text-[#3d3b5c]">Best value if you will be out on deck most of the day.</p>
            </div>

            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className="cruise-card p-7 transition-transform duration-150 md:-translate-y-2.5"
              style={{ background: 'linear-gradient(160deg, #fff3c4, #ffe0ef)' }}
            >
              <span className="inline-block text-xs font-bold rounded-full px-3 py-1 mb-3 border-2 border-[#1d1b3a] bg-[#ffd166]">
                🔥 Most popular
              </span>
              <h3 className="text-2xl font-bold text-[#1d1b3a]">Ocean view / balcony</h3>
              <svg viewBox="0 0 200 90" className="w-full h-[90px] my-3" aria-hidden="true">
                <rect x="20" y="20" width="160" height="60" rx="10" fill="#d9f4ff" stroke="#1d1b3a" strokeWidth="3" />
                <circle cx="130" cy="42" r="14" fill="#ffd166" stroke="#1d1b3a" strokeWidth="3" />
                <path
                  d="M20 60q20-12 40 0t40 0 40 0 40 0v20H20z"
                  fill="#6fd3ff"
                  stroke="#1d1b3a"
                  strokeWidth="3"
                />
              </svg>
              <p className="text-[#3d3b5c]">Wake up to ocean views and fresh sea breeze.</p>
            </div>

            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className="cruise-card p-7 transition-transform duration-150"
            >
              <span className="inline-block text-xs font-bold rounded-full px-3 py-1 mb-3 border-2 border-[#1d1b3a] bg-[#b79cff]">
                Luxury
              </span>
              <h3 className="text-2xl font-bold text-[#1d1b3a]">Suites</h3>
              <svg viewBox="0 0 200 90" className="w-full h-[90px] my-3" aria-hidden="true">
                <rect x="15" y="15" width="170" height="65" rx="10" fill="#e9e0ff" stroke="#1d1b3a" strokeWidth="3" />
                <path
                  d="M100 28l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z"
                  fill="#ffd166"
                  stroke="#1d1b3a"
                  strokeWidth="2"
                />
              </svg>
              <p className="text-[#3d3b5c]">VIP access, butler service and a proper living space.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Included vs Optional */}
      <section
        className="cruise-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="inclusions-heading"
      >
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Fine print, made simple</span>
          <h2 id="inclusions-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            What’s <span className="cruise-grad">included</span> (and what’s not)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">
            <div className="cruise-card p-7">
              <h3 className="text-2xl font-bold text-[#1d1b3a]">Usually included 🎟️</h3>
              <ul className="mt-4 grid gap-2.5">
                {INCLUDED_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[#1d1b3a]">
                    <span
                      className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#7be8c4] font-bold text-xs shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cruise-card p-7">
              <h3 className="text-2xl font-bold text-[#1d1b3a]">Usually optional 💳</h3>
              <ul className="mt-4 grid gap-2.5">
                {OPTIONAL_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[#1d1b3a]">
                    <span
                      className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#ffd166] font-bold text-xs shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CruiseTypesAndPlanner;
