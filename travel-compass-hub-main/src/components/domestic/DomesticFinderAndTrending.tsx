import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { waHref } from '@/config/contact';
import {
  ALL_DESTINATIONS,
  CATEGORY_COLORS,
  DomesticDestination,
  MONTH_NAMES,
  REGION_LABELS,
  RegionCode,
  SEASON_LABELS,
  SEASON_MONTHS,
  VibeCategory,
} from './domesticData';

const REGION_OPTIONS: ('All' | RegionCode)[] = ['All', 'N', 'S', 'E', 'W', 'C', 'I'];
const VIBE_OPTIONS: ('All' | VibeCategory)[] = [
  'All',
  'beach',
  'adventure',
  'spiritual',
  'nature',
  'heritage',
  'romantic',
  'wildlife',
  'hill',
];

export interface FinderFilters {
  query: string;
  month: number;
  vibe: 'All' | VibeCategory;
  region: 'All' | RegionCode;
  budget: number;
}

interface DomesticFinderAndTrendingProps {
  filters: FinderFilters;
  onChangeFilters: (next: Partial<FinderFilters>) => void;
}

const STORAGE_KEY = 'rs_sv';

const DestinationCard = ({
  dest,
  saved,
  onToggleSave,
}: {
  dest: DomesticDestination;
  saved: boolean;
  onToggleSave: (name: string) => void;
}) => {
  const quoteText = `Hi Rudraksh Safar, I want a quote for ${dest.name} (${dest.state})`;
  return (
    <article className="dom-card">
      <div
        className="h-[130px] grid place-items-center text-[4rem] relative border-b-2 border-[#1d1b3a]"
        style={{ background: CATEGORY_COLORS[dest.category] }}
      >
        <em className="absolute top-3 left-3 not-italic font-bold text-[0.72rem] bg-white border-2 border-[#1d1b3a] rounded-full px-2.5 py-0.5 text-[#1d1b3a]">
          {dest.category}
        </em>
        {dest.trending && (
          <b className="absolute top-3 right-3 bg-[#ffd166] border-2 border-[#1d1b3a] rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold text-[#1d1b3a]">
            🔥 Trending
          </b>
        )}
        <span className="dom-top-icon select-none" aria-hidden="true">
          {dest.emoji}
        </span>
        <button
          type="button"
          onClick={() => onToggleSave(dest.name)}
          aria-label={saved ? `Remove ${dest.name} from saved` : `Save ${dest.name}`}
          aria-pressed={saved}
          className={`absolute right-3 bottom-3 w-10 h-10 rounded-full border-2 border-[#1d1b3a] text-lg transition hover:scale-110 cursor-pointer ${
            saved ? 'bg-[#ff6fae] text-white' : 'bg-white text-[#6b6a85]'
          }`}
        >
          ❤
        </button>
      </div>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="text-xl font-bold text-[#1d1b3a]">{dest.name}</h3>
        <small className="text-[#6b6a85] text-sm">{dest.state}</small>
        <p className="text-sm text-[#3d3b5c]">{dest.tagline}</p>

        <div className="flex flex-wrap gap-1.5 my-1">
          <span className="text-xs bg-[#fff8f1] rounded-full px-2.5 py-1 border border-[#1d1b3a]/20 text-[#1d1b3a]">
            ☀️ {SEASON_LABELS[dest.season]}
          </span>
          {dest.duration && (
            <span className="text-xs bg-[#fff8f1] rounded-full px-2.5 py-1 border border-[#1d1b3a]/20 text-[#1d1b3a]">
              🗓 {dest.duration}
            </span>
          )}
          <span
            className={`text-xs rounded-full px-2.5 py-1 border ${
              dest.price
                ? 'bg-[#d8fbee] border-[#1d1b3a] font-bold text-[#1d1b3a]'
                : 'bg-[#fff8f1] border-[#1d1b3a]/20 text-[#1d1b3a]'
            }`}
          >
            {dest.price ? '✅ Ready package' : '🧩 Custom plan'}
          </span>
        </div>

        <div className="mt-auto flex justify-between items-center pt-2.5">
          {dest.price ? (
            <>
              <div>
                <small className="text-[#6b6a85] text-xs block">Starting from</small>
                <b className="font-bricolage font-extrabold text-xl text-[#1d1b3a]">
                  ₹{dest.price.toLocaleString('en-IN')}
                </b>
              </div>
              <Link
                to={dest.url}
                onClick={() => window.scrollTo(0, 0)}
                className="dom-btn !py-2 !px-4 !text-sm !shadow-[3px_3px_0_#1d1b3a]"
              >
                View trip
              </Link>
            </>
          ) : (
            <>
              <div>
                <small className="text-[#6b6a85] text-xs block">Price</small>
                <b className="font-bricolage font-extrabold text-base text-[#1d1b3a]">On request</b>
              </div>
              <a
                href={waHref(quoteText)}
                target="_blank"
                rel="noopener noreferrer"
                className="dom-btn !py-2 !px-4 !text-sm !shadow-[3px_3px_0_#1d1b3a]"
              >
                Get quote
              </a>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

const DomesticFinderAndTrending = ({
  filters,
  onChangeFilters,
}: DomesticFinderAndTrendingProps) => {
  const [limit, setLimit] = useState(18);
  const [savedNames, setSavedNames] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [sheetOpen, setSheetOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestCity, setGuestCity] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedNames));
    } catch {
      // ignore storage errors
    }
  }, [savedNames]);

  useEffect(() => {
    setLimit(18);
  }, [filters.query, filters.month, filters.vibe, filters.region, filters.budget]);

  const toggleSave = (name: string) => {
    setSavedNames((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const q = filters.query.toLowerCase();
  const filtered = ALL_DESTINATIONS.filter((d) => {
    const matchMonth = !filters.month || SEASON_MONTHS[d.season].includes(filters.month);
    const matchVibe = filters.vibe === 'All' || d.category === filters.vibe;
    const matchRegion = filters.region === 'All' || d.region === filters.region;
    const matchBudget = !d.price || d.price <= filters.budget;
    const matchQuery = !q || `${d.name} ${d.state} ${d.tagline}`.toLowerCase().includes(q);
    return matchMonth && matchVibe && matchRegion && matchBudget && matchQuery;
  }).sort((a, b) => (b.price ? 1 : 0) - (a.price ? 1 : 0) || a.price - b.price);

  const visible = filtered.slice(0, limit);
  const trending = ALL_DESTINATIONS.filter((d) => d.trending);

  const handleSurpriseMe = () => {
    const pick = ALL_DESTINATIONS[Math.floor(Math.random() * ALL_DESTINATIONS.length)];
    onChangeFilters({ query: pick.name, month: 0, vibe: 'All', region: 'All' });
    document.getElementById('dom-grid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const savedQuoteMessage = `Hi Rudraksh Safar, I am ${guestName.trim() || 'a traveller'}${
    guestCity.trim() ? ` from ${guestCity.trim()}` : ''
  }. Please share a custom quote for: ${savedNames.join(', ')}.`;

  return (
    <>
      {/* Trip Finder */}
      <section id="finder" className="dom-section" aria-labelledby="finder-heading">
        <div className="dom-wrap">
          <div
            className="border-2 border-[#1d1b3a] rounded-[36px] p-5 sm:p-11 shadow-[8px_8px_0_#1d1b3a]"
            style={{ background: 'linear-gradient(135deg, #ffe0ef, #e9e0ff 50%, #d9f4ff)' }}
          >
            <span className="dom-eyebrow">Trip finder</span>
            <h2 id="finder-heading" className="text-3xl sm:text-5xl font-extrabold text-[#1d1b3a]">
              Where to go <span className="dom-grad">this month?</span>
            </h2>

            {/* Search */}
            <div className="mt-5">
              <input
                type="search"
                value={filters.query}
                onChange={(e) => onChangeFilters({ query: e.target.value })}
                placeholder="🔍 Search any destination: Goa, Hampi, Varanasi, Kaziranga…"
                aria-label="Search destinations"
                className="w-full py-3.5 px-5 border-2 border-[#1d1b3a] rounded-full font-medium text-base bg-white text-[#1d1b3a] outline-none"
              />
            </div>

            {/* Region */}
            <div className="mt-5">
              <h3 className="text-base font-bold mb-2.5 flex justify-between items-center text-[#1d1b3a]">
                <span>Region</span>
                <button
                  type="button"
                  onClick={handleSurpriseMe}
                  className="border-2 border-[#1d1b3a] bg-white rounded-full px-3.5 py-1 text-sm font-medium text-[#1d1b3a] hover:-translate-y-0.5 transition cursor-pointer"
                >
                  🎲 Surprise me
                </button>
              </h3>
              <div className="flex flex-wrap gap-2">
                {REGION_OPTIONS.map((reg) => {
                  const active = filters.region === reg;
                  return (
                    <button
                      key={reg}
                      type="button"
                      onClick={() => onChangeFilters({ region: reg })}
                      aria-pressed={active}
                      className={`border-2 border-[#1d1b3a] rounded-full px-4 py-1.5 text-sm font-medium transition cursor-pointer ${
                        active
                          ? 'bg-[#1d1b3a] text-white'
                          : 'bg-white text-[#1d1b3a] hover:-translate-y-0.5'
                      }`}
                    >
                      {reg === 'All' ? 'All India' : REGION_LABELS[reg]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Month */}
            <div className="mt-5">
              <h3 className="text-base font-bold mb-2.5 text-[#1d1b3a]">Travel month</h3>
              <div className="flex flex-wrap gap-2">
                {MONTH_NAMES.map((m, idx) => {
                  const monthNum = idx + 1;
                  const active = filters.month === monthNum;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onChangeFilters({ month: active ? 0 : monthNum })}
                      aria-pressed={active}
                      className={`border-2 border-[#1d1b3a] rounded-full px-3.5 py-1.5 text-sm font-medium transition cursor-pointer ${
                        active
                          ? 'bg-[#1d1b3a] text-white'
                          : 'bg-white text-[#1d1b3a] hover:-translate-y-0.5'
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vibe */}
            <div className="mt-5">
              <h3 className="text-base font-bold mb-2.5 text-[#1d1b3a]">Vibe</h3>
              <div className="flex flex-wrap gap-2">
                {VIBE_OPTIONS.map((v) => {
                  const active = filters.vibe === v;
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => onChangeFilters({ vibe: v })}
                      aria-pressed={active}
                      className={`border-2 border-[#1d1b3a] rounded-full px-3.5 py-1.5 text-sm font-medium transition cursor-pointer ${
                        active
                          ? 'bg-[#1d1b3a] text-white'
                          : 'bg-white text-[#1d1b3a] hover:-translate-y-0.5'
                      }`}
                    >
                      {v === 'All' ? 'All vibes' : v.charAt(0).toUpperCase() + v.slice(1)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget */}
            <div className="mt-5">
              <h3 className="text-base font-bold mb-2 flex justify-between text-[#1d1b3a]">
                <span>Budget up to</span>
                <b>₹{filters.budget.toLocaleString('en-IN')}</b>
              </h3>
              <input
                type="range"
                min={9999}
                max={35000}
                step={1000}
                value={filters.budget}
                onChange={(e) => onChangeFilters({ budget: Number(e.target.value) })}
                aria-label="Maximum budget"
                className="w-full accent-[#ff6fae]"
              />
            </div>
          </div>

          <p className="mt-6 mb-2 font-bold text-[#1d1b3a]">
            {filtered.length} of {ALL_DESTINATIONS.length} destinations
            {filters.month ? ` good for ${MONTH_NAMES[filters.month - 1]}` : ''}
          </p>

          <div
            id="dom-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-2.5"
          >
            {visible.length > 0 ? (
              visible.map((dest) => (
                <DestinationCard
                  key={dest.name}
                  dest={dest}
                  saved={savedNames.includes(dest.name)}
                  onToggleSave={toggleSave}
                />
              ))
            ) : (
              <div className="col-span-full text-center p-10 border-2 border-dashed border-[#1d1b3a] rounded-[28px] bg-white">
                <h3 className="text-2xl font-bold mb-2">No exact match 🤔</h3>
                <p className="text-[#6b6a85] mb-4">
                  Try another month or region, or ask us for a custom plan.
                </p>
                <a
                  className="dom-btn"
                  href={waHref('Hi, I want a custom domestic package')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp
                </a>
              </div>
            )}
          </div>

          {filtered.length > limit && (
            <div className="text-center mt-6">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 18)}
                className="dom-btn"
              >
                Show {Math.min(18, filtered.length - limit)} more destinations ↓
              </button>
            </div>
          )}

          <p className="text-[#6b6a85] text-xs sm:text-sm mt-4">
            Prices are “starting from” and change with dates, hotel category and group size. Final quote on
            enquiry. Last updated: December 2026.
          </p>
        </div>
      </section>

      {/* Trending Now Carousel */}
      <section id="trend" className="dom-section pb-3" aria-labelledby="trending-heading">
        <div className="dom-wrap">
          <span className="dom-eyebrow">🔥 Trending now</span>
          <h2 id="trending-heading" className="text-3xl sm:text-5xl font-extrabold mb-2">
            What everyone’s <span className="dom-grad">booking</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-lg mb-4">
            Swipe through the most requested domestic trips this season.
          </p>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pt-2 pb-6">
            {trending.map((dest) => (
              <div key={dest.name} className="min-w-[270px] max-w-[270px] flex-none snap-start">
                <DestinationCard
                  dest={dest}
                  saved={savedNames.includes(dest.name)}
                  onToggleSave={toggleSave}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Saved Trip List Button & Sheet */}
      {savedNames.length > 0 && (
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="fixed left-4 bottom-24 md:bottom-5 z-40 flex items-center gap-2 bg-[#ff6fae] text-white font-bold border-2 border-[#1d1b3a] rounded-full px-5 py-3 shadow-[4px_4px_0_#1d1b3a] cursor-pointer"
        >
          ❤ Trip list <b>{savedNames.length}</b>
        </button>
      )}

      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center"
          onClick={() => setSheetOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Your trip list"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] max-h-[82vh] overflow-auto bg-white border-2 border-[#1d1b3a] rounded-t-[28px] p-6 shadow-[0_-8px_0_#ff6fae]"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-[#1d1b3a]">Your trip list ❤</h3>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="border-2 border-[#1d1b3a] bg-white rounded-full px-3.5 py-1 text-sm font-medium cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            <p className="text-[#6b6a85] text-sm my-2">
              Save places with the heart, then send them all in one message.
            </p>
            <ul className="divide-y divide-[#1d1b3a]/10 my-3">
              {savedNames.length > 0 ? (
                savedNames.map((name) => (
                  <li key={name} className="flex justify-between items-center py-2.5 text-[#1d1b3a]">
                    <span className="font-medium">{name}</span>
                    <button
                      type="button"
                      onClick={() => toggleSave(name)}
                      aria-label={`Remove ${name}`}
                      className="text-lg cursor-pointer px-2"
                    >
                      ✕
                    </button>
                  </li>
                ))
              ) : (
                <li className="py-2.5 text-[#6b6a85]">No places saved yet.</li>
              )}
            </ul>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Your name"
              className="w-full py-3 px-4 border-2 border-[#1d1b3a] rounded-full text-sm bg-white text-[#1d1b3a] mb-2.5"
            />
            <input
              type="text"
              value={guestCity}
              onChange={(e) => setGuestCity(e.target.value)}
              placeholder="Departure city"
              className="w-full py-3 px-4 border-2 border-[#1d1b3a] rounded-full text-sm bg-white text-[#1d1b3a] mb-3"
            />
            <a
              href={waHref(savedQuoteMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="dom-btn w-full justify-center"
            >
              Get my quote on WhatsApp 💬
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default DomesticFinderAndTrending;
