import { useEffect, useRef, useState } from 'react';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import {
  ALL_INTL_DESTINATIONS,
  MONTH_NAMES,
  telHref,
  waHref,
} from './internationalData';

const ROTATING_WORDS = ['Thailand', 'Dubai', 'Bali', 'Maldives', 'Europe', 'Japan'];
const QUICK_CHIPS = ['Thailand', 'Dubai', 'Singapore', 'Bali', 'Maldives', 'Europe', 'Japan', 'Vietnam'];

interface InternationalHeroProps {
  query: string;
  month: number;
  onQueryChange: (query: string) => void;
  onMonthChange: (month: number) => void;
  onApplySearch: (query: string, month: number) => void;
}

const InternationalHero = ({
  query,
  month,
  onQueryChange,
  onMonthChange,
  onApplySearch,
}: InternationalHeroProps) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const denom = h.scrollHeight - h.clientHeight;
      setScrollPct(denom > 0 ? Math.min(100, (h.scrollTop / denom) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const cleanQuery = query.replace(/[<>&'"]/g, '').trim();
  const suggestions = cleanQuery
    ? ALL_INTL_DESTINATIONS.filter((d) =>
        `${d.name} ${d.country} ${d.tagline} ${d.highlights.join(' ')}`
          .toLowerCase()
          .includes(cleanQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const triggerSearch = (q: string, m: number = month) => {
    setDropdownOpen(false);
    onApplySearch(q, m);
  };

  const marqueeItems = ALL_INTL_DESTINATIONS.slice(0, 40);

  return (
    <>
      <div className="intl-pgb" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      {/* Sticky Section Sub-Nav */}
      <div className="intl-subnav" aria-label="International page sections">
        <div className="intl-pill">
          <span className="intl-pill-brand">🌍 International Packages</span>
          <a className="intl-pill-link" href="#finder">
            Destinations
          </a>
          <a className="intl-pill-link" href="#visa">
            Visa help
          </a>
          <a className="intl-pill-link" href="#faq">
            FAQ
          </a>
          <a className="intl-btn" href="#finder">
            Find my trip
          </a>
        </div>
      </div>

      <header className="intl-hero">
        <div
          className="intl-blob"
          style={{ width: 360, height: 360, background: 'var(--sky)', top: -90, left: -90 }}
          aria-hidden="true"
        />
        <div
          className="intl-blob"
          style={{
            width: 320,
            height: 320,
            background: 'var(--pink)',
            top: 100,
            right: -80,
            animationDelay: '-3s',
          }}
          aria-hidden="true"
        />

        <span className="intl-stk hidden sm:inline" style={{ top: '12%', left: '6%' }} aria-hidden="true">
          ✈️
        </span>
        <span
          className="intl-stk hidden sm:inline"
          style={{ top: '20%', right: '7%', animationDelay: '-2s' }}
          aria-hidden="true"
        >
          🗼
        </span>
        <span
          className="intl-stk hidden md:inline"
          style={{ top: '62%', left: '9%', animationDelay: '-4s' }}
          aria-hidden="true"
        >
          🏝️
        </span>
        <span
          className="intl-stk hidden md:inline"
          style={{ top: '58%', right: '8%', animationDelay: '-1s' }}
          aria-hidden="true"
        >
          🌋
        </span>

        <div className="intl-wrap relative z-10 text-center">
          <div className="flex justify-center mb-3">
            <Breadcrumbs
              items={[{ label: 'International Packages', path: '/international-packages' }]}
            />
          </div>

          <span className="intl-eyebrow">🌍 International tour packages from India</span>

          <h1 className="text-[clamp(2.5rem,7.8vw,5.8rem)] font-extrabold mx-auto mb-4 max-w-[920px]">
            Your passport to{' '}
            <span className="intl-rot intl-grad" aria-live="polite">
              {ROTATING_WORDS[wordIndex]}
            </span>
          </h1>

          <p className="text-[#6b6a85] max-w-[650px] text-base sm:text-lg mx-auto mb-6">
            80+ destinations across Asia, the Middle East, Europe, Africa and the Americas. 11 ready
            packages from ₹18,999, with visa, forex and flight help from any city in India.
          </p>

          {/* Hero Search Bar */}
          <div
            ref={searchWrapRef}
            className="relative max-w-[780px] mx-auto mb-3.5 flex flex-wrap sm:flex-nowrap gap-2 items-center bg-white border-2 border-[#1d1b3a] rounded-[26px] sm:rounded-full p-2 shadow-[6px_6px_0_#1d1b3a]"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                onQueryChange(val);
                setDropdownOpen(Boolean(val.trim()));
              }}
              onFocus={() => {
                if (cleanQuery) setDropdownOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') triggerSearch(query.trim());
              }}
              placeholder="Where to? Try Dubai, Bali, Paris, Japan…"
              aria-label="Search destinations"
              className="flex-1 min-w-0 w-full sm:w-auto border-0 outline-none font-medium text-base px-3.5 py-2 bg-transparent text-[#1d1b3a]"
            />

            <select
              value={month}
              onChange={(e) => onMonthChange(Number(e.target.value))}
              aria-label="Travel month"
              className="flex-1 sm:flex-none border-0 sm:border-l-2 sm:border-[#1d1b3a]/15 font-medium text-sm sm:text-base bg-transparent text-[#1d1b3a] px-2.5 py-2 outline-none cursor-pointer"
            >
              <option value={0}>Any month</option>
              {MONTH_NAMES.map((mName, idx) => (
                <option key={mName} value={idx + 1}>
                  {mName}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => triggerSearch(query.trim())}
              className="intl-btn flex-1 sm:flex-none justify-center !py-2.5 !px-5 text-sm sm:text-base"
            >
              Search 🔍
            </button>

            {dropdownOpen && cleanQuery && (
              <div
                className="absolute left-0 right-0 top-[calc(100%+10px)] bg-white border-2 border-[#1d1b3a] rounded-[22px] shadow-[5px_5px_0_#1d1b3a] overflow-hidden z-30 text-left"
                role="listbox"
                aria-label="Destination suggestions"
              >
                {suggestions.map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => triggerSearch(d.name)}
                    className="flex gap-3 items-center w-full px-4 py-3 bg-white border-b border-[#1d1b3a]/10 hover:bg-[#fff8f1] text-left cursor-pointer"
                  >
                    <span className="text-2xl" aria-hidden="true">
                      {d.emoji}
                    </span>
                    <span>
                      <b className="block text-[#1d1b3a]">{d.name}</b>
                      <small className="text-[#6b6a85]">
                        {d.country}
                        {d.price
                          ? ` · from ₹${d.price.toLocaleString('en-IN')}`
                          : ' · custom quote'}
                      </small>
                    </span>
                  </button>
                ))}
                <a
                  href={waHref(`Hi Rudraksh Safar, I want a quote for ${cleanQuery}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 items-center w-full px-4 py-3 bg-white hover:bg-[#fff8f1] text-[#1d1b3a] font-medium"
                >
                  ✨ Can’t find it? Ask us about “{cleanQuery}” →
                </a>
              </div>
            )}
          </div>

          {/* Quick Destination Chips */}
          <div className="flex flex-wrap gap-2 justify-center my-3">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => triggerSearch(chip, month)}
                className="intl-opt"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Trust Bar */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center text-sm font-medium text-[#1d1b3a] my-3 mb-5">
            <span>🇮🇳 Serving all India</span>
            <span>⭐ 4.9 · 154 Google reviews</span>
            <span>🧭 Since 2010</span>
            <span>⚡ Quote in about 10 mins</span>
            <span>💸 No online payment</span>
          </div>

          <a className="intl-btn alt" href={telHref}>
            📞 Talk to an expert
          </a>
        </div>

        {/* Tilted Marquee */}
        <div className="intl-marq" aria-hidden="true">
          <div className="intl-track">
            {marqueeItems.concat(marqueeItems).map((item, idx) => (
              <span key={`${item.name}-${idx}`}>{item.name}</span>
            ))}
          </div>
        </div>
      </header>
    </>
  );
};

export default InternationalHero;
