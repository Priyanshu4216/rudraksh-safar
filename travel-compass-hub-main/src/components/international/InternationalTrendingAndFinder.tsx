import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ALL_INTL_DESTINATIONS,
  CATEGORY_COLORS,
  InternationalDestination,
  IntlRegionCode,
  IntlVibeCategory,
  MONTH_NAMES,
  REGION_LABELS,
  SEASON_LABELS,
  SEASON_MONTHS,
  TRIP_LENGTH_LABELS,
  TripLengthFilter,
  telHref,
  waHref,
} from './internationalData';

const REGION_OPTIONS: ('All' | IntlRegionCode)[] = [
  'All',
  'SE',
  'SA',
  'EA',
  'ME',
  'IO',
  'EU',
  'AF',
  'OC',
];

const VIBE_OPTIONS: ('All' | IntlVibeCategory)[] = [
  'All',
  'beach',
  'city',
  'culture',
  'luxury',
  'adventure',
  'romantic',
  'nature',
  'wildlife',
];

const LENGTH_OPTIONS: TripLengthFilter[] = ['All', 'short', 'week', 'long'];

export interface IntlFinderFilters {
  query: string;
  month: number;
  vibe: 'All' | IntlVibeCategory;
  region: 'All' | IntlRegionCode;
  length: TripLengthFilter;
  budget: number;
}

interface InternationalTrendingAndFinderProps {
  filters: IntlFinderFilters;
  onChangeFilters: (next: Partial<IntlFinderFilters>) => void;
}

const STORAGE_KEY = 'rs_isv';
const PAGE_SIZE = 30;

const lengthMatches = (dest: InternationalDestination, len: TripLengthFilter) => {
  if (len === 'All') return true;
  if (len === 'short') return dest.nights <= 3;
  if (len === 'week') return dest.nights >= 4 && dest.nights <= 6;
  return dest.nights >= 7;
};

const InternationalCard = ({
  dest,
  saved,
  onToggleSave,
}: {
  dest: InternationalDestination;
  saved: boolean;
  onToggleSave: (name: string) => void;
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const quoteText = `Hi Rudraksh Safar, I want a quote for ${dest.name} (${dest.country})`;
  const quickReadyQuote = `Hi Rudraksh Safar, I want a quote for ${dest.name}`;
  const stayText = dest.duration || (dest.stay ? `${dest.stay} suggested` : '');

  return (
    <article className="intl-card group">
      <div
        className="h-[175px] grid place-items-center text-[4rem] relative border-b-2 border-[#1d1b3a] overflow-hidden"
        style={{ background: CATEGORY_COLORS[dest.category] }}
      >
        {dest.image && !imgFailed ? (
          <>
            <img
              src={dest.image}
              alt={`${dest.name}, ${dest.country}`}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 pointer-events-none"
              aria-hidden="true"
            />
          </>
        ) : (
          <span className="intl-top-icon select-none" aria-hidden="true">
            {dest.emoji}
          </span>
        )}
        <em className="absolute top-3 left-3 z-10 not-italic font-bold text-[0.72rem] bg-white border-2 border-[#1d1b3a] rounded-full px-2.5 py-0.5 text-[#1d1b3a]">
          {dest.category}
        </em>
        {dest.trending && (
          <b className="absolute top-3 right-3 z-10 bg-[#ffd166] border-2 border-[#1d1b3a] rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold text-[#1d1b3a]">
            🔥 Trending
          </b>
        )}
        <button
          type="button"
          onClick={() => onToggleSave(dest.name)}
          aria-label={saved ? `Remove ${dest.name} from saved` : `Save ${dest.name}`}
          aria-pressed={saved}
          className={`absolute right-3 bottom-3 z-10 w-10 h-10 rounded-full border-2 border-[#1d1b3a] text-lg transition hover:scale-110 cursor-pointer ${
            saved ? 'bg-[#ff6fae] text-white' : 'bg-white text-[#6b6a85]'
          }`}
        >
          ❤
        </button>
      </div>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="text-xl font-bold text-[#1d1b3a]">{dest.name}</h3>
        <small className="text-[#6b6a85] text-sm">
          📍 {dest.country} · {REGION_LABELS[dest.region]}
        </small>
        <p className="text-sm text-[#3d3b5c]">{dest.tagline}</p>

        {dest.highlights.length > 0 && (
          <ul className="intl-hl">
            {dest.highlights.map((hl) => (
              <li key={hl}>{hl}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 my-1">
          <span className="text-xs bg-[#fff8f1] rounded-full px-2.5 py-1 border border-[#1d1b3a]/20 text-[#1d1b3a]">
            ☀️ {SEASON_LABELS[dest.season]}
          </span>
          {stayText && (
            <span className="text-xs bg-[#fff8f1] rounded-full px-2.5 py-1 border border-[#1d1b3a]/20 text-[#1d1b3a]">
              🗓 {stayText}
            </span>
          )}
          {dest.currency && (
            <span className="text-xs bg-[#fff8f1] rounded-full px-2.5 py-1 border border-[#1d1b3a]/20 text-[#1d1b3a]">
              💱 {dest.currency}
            </span>
          )}
          <span className="text-xs bg-[#fff8f1] rounded-full px-2.5 py-1 border border-[#1d1b3a]/20 text-[#1d1b3a]">
            👥 {dest.idealFor}
          </span>
          <span className="text-xs bg-[#d9f4ff] rounded-full px-2.5 py-1 border border-[#1d1b3a]/25 font-bold text-[#1d1b3a]">
            🛂 {dest.visa ? `Visa: ${dest.visa}` : 'We guide your visa'}
          </span>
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

        <div className="mt-auto flex justify-between items-center pt-2.5 gap-2">
          {dest.price ? (
            <>
              <div>
                <small className="text-[#6b6a85] text-xs block">Starting from</small>
                <b className="font-bricolage font-extrabold text-xl text-[#1d1b3a]">
                  ₹{dest.price.toLocaleString('en-IN')}
                </b>
              </div>
              <span className="flex items-center gap-1.5">
                <a
                  href={waHref(quickReadyQuote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Quick quote"
                  aria-label={`Quick quote for ${dest.name} on WhatsApp`}
                  className="intl-btn alt !py-2 !px-3 !text-sm !shadow-[3px_3px_0_#1d1b3a]"
                >
                  💬
                </a>
                <Link
                  to={dest.url}
                  onClick={() => window.scrollTo(0, 0)}
                  className="intl-btn !py-2 !px-4 !text-sm !shadow-[3px_3px_0_#1d1b3a]"
                >
                  View trip
                </Link>
              </span>
            </>
          ) : (
            <>
              <div>
                <small className="text-[#6b6a85] text-xs block">Price</small>
                <b className="font-bricolage font-bold text-base text-[#1d1b3a]">On request</b>
              </div>
              <a
                href={waHref(quoteText)}
                target="_blank"
                rel="noopener noreferrer"
                className="intl-btn !py-2 !px-4 !text-sm !shadow-[3px_3px_0_#1d1b3a]"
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

const InternationalTrendingAndFinder = ({
  filters,
  onChangeFilters,
}: InternationalTrendingAndFinderProps) => {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [savedNames, setSavedNames] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [sheetOpen, setSheetOpen] = useState(false);
  const [trayName, setTrayName] = useState('');
  const [trayCity, setTrayCity] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedNames));
    } catch {
      // ignore storage errors
    }
  }, [savedNames]);

  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [filters.query, filters.month, filters.vibe, filters.region, filters.length, filters.budget]);

  const toggleSave = (name: string) => {
    setSavedNames((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const q = filters.query.toLowerCase().trim();
  const matchesWithoutMonth = (d: InternationalDestination) => {
    const vibeMatch = filters.vibe === 'All' || d.category === filters.vibe;
    const regionMatch = filters.region === 'All' || d.region === filters.region;
    const lengthMatch = lengthMatches(d, filters.length);
    const budgetMatch = !d.price || d.price <= filters.budget;
    const queryMatch =
      !q ||
      `${d.name} ${d.country} ${d.tagline} ${d.category} ${d.highlights.join(' ')}`
        .toLowerCase()
        .includes(q);
    return vibeMatch && regionMatch && lengthMatch && budgetMatch && queryMatch;
  };

  let filtered = ALL_INTL_DESTINATIONS.filter((d) => {
    const monthMatch = !filters.month || SEASON_MONTHS[d.season].includes(filters.month);
    return monthMatch && matchesWithoutMonth(d);
  });

  let ignoredMonthFallback = false;
  if (filtered.length === 0 && q && filters.month > 0) {
    const fallback = ALL_INTL_DESTINATIONS.filter(matchesWithoutMonth);
    if (fallback.length > 0) {
      filtered = fallback;
      ignoredMonthFallback = true;
    }
  }

  filtered = [...filtered].sort(
    (a, b) => (b.price ? 1 : 0) - (a.price ? 1 : 0) || a.price - b.price
  );

  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - limit;
  const trendingList = ALL_INTL_DESTINATIONS.filter((d) => d.trending);

  const hasActiveFilters = Boolean(
    filters.query.trim() ||
      filters.month > 0 ||
      filters.vibe !== 'All' ||
      filters.region !== 'All' ||
      filters.length !== 'All' ||
      filters.budget < 100000
  );

  const clearAllFilters = () => {
    onChangeFilters({
      query: '',
      month: 0,
      vibe: 'All',
      region: 'All',
      length: 'All',
      budget: 100000,
    });
  };

  const handleSurpriseMe = () => {
    const pick =
      ALL_INTL_DESTINATIONS[Math.floor(Math.random() * ALL_INTL_DESTINATIONS.length)];
    onChangeFilters({
      query: pick.name,
      month: 0,
      vibe: 'All',
      region: 'All',
      length: 'All',
    });
    document
      .getElementById('intl-results-grid')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleTraySubmit = () => {
    const name = trayName.trim() || 'a traveller';
    const city = trayCity.trim();
    const text = `Hi Rudraksh Safar, I am ${name}${
      city ? ` from ${city}` : ''
    }. Please share a custom quote for: ${savedNames.join(', ')}.`;
    window.open(waHref(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Trending Carousel */}
      <section id="trend" className="intl-section !pb-3" aria-labelledby="intl-trend-heading">
        <div className="intl-wrap">
          <span className="intl-eyebrow">🔥 Trending now</span>
          <h2 id="intl-trend-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            What travellers are <span className="intl-grad">booking</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg mb-5">
            Swipe through the most requested international trips.
          </p>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pt-2 pb-6 px-1">
            {trendingList.map((dest) => (
              <div key={dest.name} className="min-w-[270px] max-w-[295px] flex-none snap-start">
                <InternationalCard
                  dest={dest}
                  saved={savedNames.includes(dest.name)}
                  onToggleSave={toggleSave}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trip Finder Section */}
      <section id="finder" className="intl-section" aria-labelledby="intl-finder-heading">
        <div className="intl-wrap">
          <div className="intl-finder">
            <span className="intl-eyebrow">Trip finder</span>
            <h2 id="intl-finder-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
              Where to <span className="intl-grad">this month?</span>
            </h2>

            {/* Region */}
            <div className="mt-5">
              <h3 className="text-base font-bold text-[#1d1b3a] mb-2.5">Region</h3>
              <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1.5">
                {REGION_OPTIONS.map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => onChangeFilters({ region: reg })}
                    className={`intl-opt shrink-0 ${filters.region === reg ? 'on' : ''}`}
                  >
                    {reg === 'All' ? 'All regions' : REGION_LABELS[reg]}
                  </button>
                ))}
              </div>
            </div>

            {/* Vibe */}
            <div className="mt-5">
              <h3 className="text-base font-bold text-[#1d1b3a] mb-2.5">Vibe</h3>
              <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1.5">
                {VIBE_OPTIONS.map((vibe) => (
                  <button
                    key={vibe}
                    type="button"
                    onClick={() => onChangeFilters({ vibe })}
                    className={`intl-opt shrink-0 ${filters.vibe === vibe ? 'on' : ''}`}
                  >
                    {vibe === 'All'
                      ? 'All vibes'
                      : vibe.charAt(0).toUpperCase() + vibe.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Travel Month */}
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <h3 className="text-base font-bold text-[#1d1b3a]">Travel month</h3>
                <button type="button" onClick={handleSurpriseMe} className="intl-opt">
                  🎲 Surprise me
                </button>
              </div>
              <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1.5">
                {MONTH_NAMES.map((mName, idx) => {
                  const mNum = idx + 1;
                  const active = filters.month === mNum;
                  return (
                    <button
                      key={mName}
                      type="button"
                      onClick={() => onChangeFilters({ month: active ? 0 : mNum })}
                      className={`intl-opt shrink-0 ${active ? 'on' : ''}`}
                    >
                      {mName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trip Length */}
            <div className="mt-5">
              <h3 className="text-base font-bold text-[#1d1b3a] mb-2.5">Trip length</h3>
              <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1.5">
                {LENGTH_OPTIONS.map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => onChangeFilters({ length: len })}
                    className={`intl-opt shrink-0 ${filters.length === len ? 'on' : ''}`}
                  >
                    {TRIP_LENGTH_LABELS[len]}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Slider */}
            <div className="mt-5">
              <h3 className="text-base font-bold text-[#1d1b3a] mb-2.5 flex justify-between items-center">
                <span>Budget up to</span>
                <b>₹{filters.budget.toLocaleString('en-IN')}</b>
              </h3>
              <input
                type="range"
                min={18999}
                max={100000}
                step={1000}
                value={filters.budget}
                onChange={(e) => onChangeFilters({ budget: Number(e.target.value) })}
                aria-label="Maximum budget"
                className="w-full accent-[#ff6fae] cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-7 mb-3 font-bold text-[#1d1b3a] flex flex-wrap items-center gap-2">
            <span>
              {filtered.length} of {ALL_INTL_DESTINATIONS.length} destinations
              {ignoredMonthFallback && filters.month
                ? ` (not in season for ${MONTH_NAMES[filters.month - 1]}, shown anyway)`
                : filters.month
                  ? ` good for ${MONTH_NAMES[filters.month - 1]}`
                  : ''}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="intl-opt !py-1 !px-3 !text-xs"
              >
                Clear all ✕
              </button>
            )}
          </div>

          <div
            id="intl-results-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-2.5"
          >
            {visible.length > 0 ? (
              visible.map((dest) => (
                <InternationalCard
                  key={dest.name}
                  dest={dest}
                  saved={savedNames.includes(dest.name)}
                  onToggleSave={toggleSave}
                />
              ))
            ) : (
              <div className="col-span-full text-center p-10 border-2 border-dashed border-[#1d1b3a] rounded-[28px] bg-white">
                <h3 className="text-2xl font-bold mb-2 text-[#1d1b3a]">No exact match 🤔</h3>
                <p className="text-[#6b6a85] mb-5">
                  Try another month or region, or clear the filters.
                </p>
                <a
                  href={waHref('Hi, I want a custom international package')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="intl-btn"
                >
                  Ask on WhatsApp
                </a>
              </div>
            )}

            {remaining > 0 && (
              <div className="col-span-full flex flex-wrap justify-center gap-3 mt-3">
                <button
                  type="button"
                  onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
                  className="intl-btn"
                >
                  Show {Math.min(PAGE_SIZE, remaining)} more ↓
                </button>
                <button
                  type="button"
                  onClick={() => setLimit(filtered.length)}
                  className="intl-btn alt"
                >
                  Show all {filtered.length}
                </button>
              </div>
            )}
          </div>

          <p className="text-[#6b6a85] text-sm mt-4">
            Prices are “starting from” per listing and change with dates, hotels and group size.
            Visa rules change often, so we confirm the latest before you book. Last updated:
            December 2026.
          </p>
        </div>
      </section>

      {/* Saved Trip List Floating Button */}
      {savedNames.length > 0 && (
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="intl-trayb"
          aria-label="Open your saved trip list"
        >
          ❤ Trip list <b>{savedNames.length}</b>
        </button>
      )}

      {/* Saved Trip List Sheet */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center"
          onClick={() => setSheetOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Your trip list"
        >
          <div
            className="w-full max-w-[560px] max-h-[82vh] overflow-auto bg-white border-2 border-[#1d1b3a] rounded-t-[28px] p-6 shadow-[0_-8px_0_#ff6fae]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-2xl font-bold text-[#1d1b3a]">Your trip list ❤</h3>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="intl-opt !py-1.5 !px-3"
              >
                Close ✕
              </button>
            </div>
            <p className="text-sm text-[#6b6a85] mb-3">
              Save places with the heart, then send them all in one message.
            </p>

            <ul className="divide-y divide-[#1d1b3a]/10 mb-4">
              {savedNames.length > 0 ? (
                savedNames.map((name) => (
                  <li key={name} className="flex justify-between items-center py-2.5">
                    <span className="font-medium text-[#1d1b3a]">{name}</span>
                    <button
                      type="button"
                      onClick={() => toggleSave(name)}
                      aria-label={`Remove ${name}`}
                      className="text-lg text-[#6b6a85] hover:text-[#1d1b3a] px-2 cursor-pointer"
                    >
                      ✕
                    </button>
                  </li>
                ))
              ) : (
                <li className="py-3 text-[#6b6a85]">No places saved yet.</li>
              )}
            </ul>

            <input
              type="text"
              value={trayName}
              onChange={(e) => setTrayName(e.target.value)}
              placeholder="Your name"
              aria-label="Your name"
              className="w-full px-5 py-3 border-2 border-[#1d1b3a] rounded-full mb-2.5 bg-white text-[#1d1b3a]"
            />
            <input
              type="text"
              value={trayCity}
              onChange={(e) => setTrayCity(e.target.value)}
              placeholder="Departure city"
              aria-label="Departure city"
              className="w-full px-5 py-3 border-2 border-[#1d1b3a] rounded-full mb-3 bg-white text-[#1d1b3a]"
            />
            <button
              type="button"
              onClick={handleTraySubmit}
              className="intl-btn w-full justify-center"
            >
              Get my quote on WhatsApp 💬
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sticky CTA Bar */}
      <div className="intl-mbar">
        <a
          href={telHref}
          className="flex-1 text-center font-bold py-2.5 rounded-full border-2 border-[#1d1b3a] bg-white text-[#1d1b3a]"
        >
          📞 Call
        </a>
        <a
          href={waHref('Hi Rudraksh Safar, I want an international package')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center font-bold py-2.5 rounded-full border-2 border-[#1d1b3a] bg-[#25d366] text-white"
        >
          💬 WhatsApp
        </a>
      </div>
    </>
  );
};

export default InternationalTrendingAndFinder;
