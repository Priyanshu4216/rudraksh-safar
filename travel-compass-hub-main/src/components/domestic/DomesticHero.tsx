import { useEffect, useRef, useState } from 'react';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { telHref, waHref } from '@/config/contact';
import { ALL_DESTINATIONS, MONTH_NAMES } from './domesticData';

const ROTATING_WORDS = ['Beaches', 'Mountains', 'Temples', 'Palaces', 'Backwaters'];
const QUICK_CHIPS = ['Goa', 'Manali', 'Kashmir', 'Char Dham', 'Ladakh', 'Andaman', 'Kerala', 'Rajasthan'];

interface DomesticHeroProps {
  onApplySearch: (query: string, month: number) => void;
}

const DomesticHero = ({ onApplySearch }: DomesticHeroProps) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [searchInput, setSearchInput] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<number>(() => new Date().getMonth() + 1);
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

  const cleanQuery = searchInput.replace(/[<>&'"]/g, '').trim();
  const suggestions = cleanQuery
    ? ALL_DESTINATIONS.filter((d) =>
        `${d.name} ${d.state} ${d.tagline}`.toLowerCase().includes(cleanQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const triggerSearch = (q: string, m: number = selectedMonth) => {
    setDropdownOpen(false);
    onApplySearch(q, m);
  };

  const marqueeItems = ALL_DESTINATIONS.slice(0, 30);

  return (
    <>
      <div className="dom-pgb" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      {/* Sticky Section Sub-Nav */}
      <div className="dom-subnav" aria-label="Domestic page sections">
        <div className="dom-pill">
          <span className="dom-pill-brand">🇮🇳 India Packages</span>
          <a className="dom-pill-link" href="#finder">
            Trip finder
          </a>
          <a className="dom-pill-link" href="#compare">
            Compare
          </a>
          <a className="dom-pill-link" href="#faq">
            FAQ
          </a>
          <a className="dom-btn" href="#finder">
            Find my trip
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <header className="dom-hero">
        <div
          className="dom-blob"
          style={{ width: 360, height: 360, background: 'var(--pink)', top: -90, left: -90 }}
          aria-hidden="true"
        />
        <div
          className="dom-blob"
          style={{
            width: 320,
            height: 320,
            background: 'var(--sky)',
            top: 100,
            right: -80,
            animationDelay: '-3s',
          }}
          aria-hidden="true"
        />
        <span className="dom-stk" style={{ top: '12%', left: '7%' }} aria-hidden="true">
          🏖️
        </span>
        <span className="dom-stk" style={{ top: '20%', right: '8%', animationDelay: '-2s' }} aria-hidden="true">
          🏔️
        </span>
        <span className="dom-stk" style={{ top: '62%', left: '10%', animationDelay: '-4s' }} aria-hidden="true">
          🛕
        </span>
        <span className="dom-stk" style={{ top: '58%', right: '9%', animationDelay: '-1s' }} aria-hidden="true">
          🛶
        </span>

        <div className="dom-wrap relative z-10 text-center">
          <div className="flex justify-center mb-3">
            <Breadcrumbs
              items={[
                { label: 'Home', path: '/' },
                { label: 'Domestic Packages', path: '/domestic-packages' },
              ]}
            />
          </div>

          <span className="dom-eyebrow">🇮🇳 Domestic tour packages India</span>

          <h1 className="text-4xl sm:text-6xl lg:text-[5.2rem] font-extrabold mx-auto my-4 max-w-[900px] text-[#1d1b3a]">
            Pick your India:{' '}
            <span className="dom-rot dom-grad">{ROTATING_WORDS[wordIndex]}</span>
          </h1>

          <p className="text-[#6b6a85] max-w-[660px] mx-auto mb-6 text-lg leading-relaxed">
            100+ destinations across India, from Goa and Manali to Kedarnath, Hampi and Kaziranga. 14 ready
            packages from ₹9,999, and a custom quote for everything else in about 10 minutes. No online
            payment needed.
          </p>

          {/* Hero Search Bar */}
          <div
            ref={searchWrapRef}
            className="relative max-w-[780px] mx-auto mb-3.5 flex flex-wrap md:flex-nowrap gap-2 items-center bg-white border-2 border-[#1d1b3a] rounded-[26px] md:rounded-full p-2 shadow-[6px_6px_0_#1d1b3a]"
          >
            <input
              type="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setDropdownOpen(Boolean(e.target.value.trim()));
              }}
              onFocus={() => {
                if (searchInput.trim()) setDropdownOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') triggerSearch(searchInput.trim());
              }}
              placeholder="Where to? Try Goa, Kedarnath, Hampi…"
              aria-label="Search destinations"
              className="flex-1 min-w-0 basis-full md:basis-auto border-0 outline-none font-medium text-base px-3.5 py-2 bg-transparent text-[#1d1b3a]"
            />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              aria-label="Travel month"
              className="flex-1 md:flex-none md:border-l-2 md:border-[#1d1b3a]/15 font-medium text-sm sm:text-base bg-transparent text-[#1d1b3a] px-2.5 py-2 outline-none"
            >
              <option value={0}>Any month</option>
              {MONTH_NAMES.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => triggerSearch(searchInput.trim())}
              className="dom-btn flex-1 md:flex-none"
            >
              Search 🔍
            </button>

            {/* Autocomplete Dropdown */}
            {dropdownOpen && cleanQuery && (
              <div className="absolute left-0 right-0 top-[calc(100%+10px)] bg-white border-2 border-[#1d1b3a] rounded-[22px] shadow-[5px_5px_0_#1d1b3a] overflow-hidden z-30 text-left">
                {suggestions.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setSearchInput(item.name);
                      triggerSearch(item.name);
                    }}
                    className="flex gap-3 items-center w-full px-4 py-3 bg-white hover:bg-[#fff8f1] border-b border-[#1d1b3a]/10 text-[#1d1b3a] cursor-pointer text-left"
                  >
                    <span className="text-2xl" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span>
                      <b className="block">{item.name}</b>
                      <small className="text-[#6b6a85]">
                        {item.state}
                        {item.price ? ` · from ₹${item.price.toLocaleString('en-IN')}` : ' · custom quote'}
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

          {/* Quick Chips */}
          <div className="flex flex-wrap gap-2 justify-center my-3">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setSearchInput(chip);
                  triggerSearch(chip);
                }}
                className="border-2 border-[#1d1b3a] bg-white rounded-full px-3.5 py-1.5 text-sm font-medium text-[#1d1b3a] hover:-translate-y-0.5 transition cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Trust Bar */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm font-medium my-4 text-[#1d1b3a]">
            <span>⭐ 4.9 · 154 Google reviews</span>
            <span>🧭 Since 2010</span>
            <span>⚡ Quote in about 10 mins</span>
            <span>💸 No online payment</span>
          </div>

          <a className="dom-btn alt" href={telHref()}>
            📞 Talk to an expert
          </a>

          {/* 30-Destination Marquee */}
          <div className="dom-marq" aria-label="Featured Indian destinations">
            <div className="dom-track">
              {[...marqueeItems, ...marqueeItems].map((dest, idx) => (
                <span key={`${dest.name}-${idx}`}>{dest.name}</span>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default DomesticHero;
