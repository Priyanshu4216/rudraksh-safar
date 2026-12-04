import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ALL_KUMBH_CITIES } from '@/data/kumbh/cities';
import { ALL_INDIA_STATES, getCitiesForState } from '@/data/kumbh/allIndiaCities';
import { NASHIK_PHASE1_CITIES, isNashikCityIndexable } from '@/data/nashik';
import { waHref } from '@/config/contact';
import type { KumbhHub } from '@/data/nashik/types';
import { Search, MapPin, ArrowRight } from 'lucide-react';

interface KumbhCityLinksSectionProps {
  hub?: KumbhHub;
  lang?: 'en' | 'hi';
  currentCitySlug?: string;
  currentStateSlug?: string;
}

export const KumbhCityLinksSection: React.FC<KumbhCityLinksSectionProps> = ({
  hub = 'haridwar',
  lang = 'en',
  currentCitySlug,
  currentStateSlug
}) => {
  const isHi = lang === 'hi';
  const isNashik = hub === 'nashik';
  const [isOpen, setIsOpen] = useState(true);
  const [selectedStateSlug, setSelectedStateSlug] = useState<string>(currentStateSlug || 'all-top');
  const [searchQuery, setSearchQuery] = useState('');

  const activeState = useMemo(
    () => ALL_INDIA_STATES.find(s => s.slug === selectedStateSlug),
    [selectedStateSlug]
  );

  const displayedCities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return ALL_KUMBH_CITIES.filter(
        c =>
          c.nameEn.toLowerCase().includes(q) ||
          c.nameHi.toLowerCase().includes(q) ||
          c.stateParent.toLowerCase().includes(q)
      ).slice(0, 80);
    }

    if (activeState) {
      return getCitiesForState(activeState, ALL_KUMBH_CITIES);
    }

    const prioritySlugs = new Set([
      'from-raipur', 'from-bhilai', 'from-durg', 'from-bilaspur', 'from-rajnandgaon',
      'from-delhi', 'from-chandigarh', 'from-mumbai', 'from-pune', 'from-bangalore', 'from-bengaluru',
      'from-hyderabad', 'from-chennai', 'from-kolkata', 'from-jaipur', 'from-lucknow', 'from-indore',
      'from-bhopal', 'from-nagpur', 'from-patna', 'from-agra', 'from-dehradun', 'from-ahmedabad',
      'from-surat', 'from-varanasi'
    ]);
    const priorityCities = ALL_KUMBH_CITIES.filter(c => prioritySlugs.has(c.slug));
    const rest = ALL_KUMBH_CITIES.filter(c => !prioritySlugs.has(c.slug)).slice(0, 50);
    return [...priorityCities, ...rest];
  }, [searchQuery, activeState]);

  if (isNashik) {
    return (
      <section
        className="my-10"
        aria-label={isHi ? 'छत्तीसगढ़ और मध्य भारत से नासिक कुंभ 2027 प्रस्थान' : 'Nashik Simhastha Kumbh 2027 departures from Chhattisgarh & Central India'}
      >
        <div className="p-5 rounded-2xl border border-teal-600/30 bg-teal-600/5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-3">
            <MapPin className="w-4 h-4" />
            <span>
              {isHi
                ? 'छत्तीसगढ़ एवं मध्य भारत प्रस्थान शहर (Phase 1)'
                : 'Chhattisgarh & Central India Departure Cities (Phase 1)'}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            {isHi
              ? 'अपने शहर से ट्रेन, बस और ठहरने की योजना के लिए नीचे शहर चुनें।'
              : 'Select your departure city to enquire about verified train, road, and stay options for Nashik-Trimbakeshwar Simhastha 2027.'}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {NASHIK_PHASE1_CITIES.map((city) => {
              const indexable = isNashikCityIndexable(city);
              const cityUrl = isHi
                ? `/hi/kumbh-mela-2027/nashik/packages/from-${city.slug}`
                : `/kumbh-mela-2027/nashik/packages/from-${city.slug}`;

              if (indexable) {
                return (
                  <Link
                    key={city.slug}
                    to={cityUrl}
                    className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-all ${
                      currentCitySlug === city.slug
                        ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                        : 'border-border/90 bg-card text-foreground/90 hover:border-teal-600 hover:bg-teal-600/5 hover:text-teal-700 dark:hover:text-teal-400'
                    }`}
                  >
                    {isHi ? `${city.nameHi} से` : `From ${city.nameEn}`}
                  </Link>
                );
              }

              const enquiryText = isHi
                ? `नमस्ते रुद्राक्ष सफ़र, मुझे ${city.nameHi} से नासिक-त्र्यंबकेश्वर सिंहस्थ कुंभ 2027 की यात्रा जानकारी चाहिए।`
                : `Hi Rudraksh Safar, I want Nashik-Trimbakeshwar Simhastha Kumbh 2027 travel details from ${city.nameEn}.`;

              return (
                <a
                  key={city.slug}
                  href={waHref(enquiryText)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="px-4 py-2 rounded-full border border-border/90 bg-card text-foreground/90 hover:border-teal-600 hover:bg-teal-600/5 hover:text-teal-700 dark:hover:text-teal-400 text-xs sm:text-sm font-medium transition-all"
                >
                  {isHi ? `${city.nameHi} से (पूछताछ)` : `From ${city.nameEn} (Enquire)`}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="my-10"
      aria-label={isHi ? "आपके राज्य और शहर से कुंभ मेला 2027 पैकेज" : "Kumbh Mela 2027 packages by State & City"}
    >
      <h2 className="sr-only">
        {isHi
          ? "भारत के 28 राज्यों और 690+ शहरों से हरिद्वार कुंभ मेला 2027 टूर पैकेज"
          : "Haridwar Kumbh Mela 2027 Tour Packages across 28 States & 690+ Indian Cities"}
      </h2>

      {/* Collapsible Header Pill */}
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-orange-500/40 bg-orange-500/10 hover:bg-orange-500/15 text-orange-700 dark:text-orange-400 font-bold text-xs sm:text-sm transition-colors shadow-xs"
      >
        <span>
          {isHi
            ? `आपके शहर व राज्य से कुंभ मेला 2027 पैकेज (28 राज्य · ${ALL_KUMBH_CITIES.length} शहर)`
            : `Kumbh Mela 2027 packages from your city (28 States · ${ALL_KUMBH_CITIES.length} Cities)`}
        </span>
        <span className="text-base leading-none font-bold">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {isOpen && (
        <div className="mt-5 space-y-5">
          {/* 1. State-Wise Silo Bar (28 States) */}
          <div className="p-4 rounded-2xl border border-border/70 bg-muted/20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-600" />
                <span>{isHi ? "राज्य के अनुसार चुनें (State Silos):" : "Browse by State (28 States):"}</span>
              </span>

              {/* Quick Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isHi ? "शहर या राज्य खोजें..." : "Search city or state..."}
                  className="w-full h-9 pl-8 pr-3 rounded-full border border-border bg-background text-xs focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => { setSelectedStateSlug('all-top'); setSearchQuery(''); }}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                  selectedStateSlug === 'all-top' && !searchQuery
                    ? 'bg-orange-600 text-white border-orange-600'
                    : 'bg-card text-foreground/80 border-border hover:border-orange-500'
                }`}
              >
                {isHi ? "प्रमुख 75 शहर" : "Top 75 Cities"}
              </button>

              {ALL_INDIA_STATES.map((st) => {
                const isSelected = selectedStateSlug === st.slug && !searchQuery;
                const stateUrl = isHi
                  ? `/hi/kumbh-mela-2027/packages/state/${st.slug}`
                  : `/kumbh-mela-2027/packages/state/${st.slug}`;

                return (
                  <Link
                    key={st.slug}
                    to={stateUrl}
                    onClick={() => {
                      setSelectedStateSlug(st.slug);
                      setSearchQuery('');
                    }}
                    title={`Kumbh Mela 2027 Packages from ${st.nameEn}`}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-all ${
                      isSelected
                        ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                        : 'bg-card text-foreground/80 border-border hover:border-orange-500 hover:text-orange-600'
                    }`}
                  >
                    {isHi ? st.nameHi : st.nameEn}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Active State Direct Banner */}
          {activeState && !searchQuery && (
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-xs">
              <span className="font-semibold text-foreground">
                {isHi
                  ? `${activeState.nameHi} के ${displayedCities.length} शहर:`
                  : `Showing all ${displayedCities.length} cities in ${activeState.nameEn}:`}
              </span>
              <Link
                to={isHi ? `/hi/kumbh-mela-2027/packages/state/${activeState.slug}` : `/kumbh-mela-2027/packages/state/${activeState.slug}`}
                className="font-bold text-orange-600 hover:underline inline-flex items-center gap-1"
              >
                <span>{isHi ? `${activeState.nameHi} पेज देखें` : `View ${activeState.nameEn} State Hub`}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* 2. City Pill Links */}
          <div className="flex flex-wrap gap-2.5">
            {displayedCities.map((city) => {
              const toUrl = isHi
                ? `/hi/kumbh-mela-2027/packages/${city.slug}`
                : `/kumbh-mela-2027/packages/${city.slug}`;
              const isActive = currentCitySlug === city.slug;

              return (
                <Link
                  key={city.slug}
                  to={toUrl}
                  title={
                    isHi
                      ? `${city.nameHi} (${city.stateParent}) से हरिद्वार कुंभ मेला 2027 टूर पैकेज - ₹4,199 से शुरू`
                      : `Kumbh Mela 2027 Tour Package from ${city.nameEn}, ${city.stateParent} - Starting ₹4,199`
                  }
                  className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'border-orange-600 bg-orange-600 text-white shadow-sm'
                      : 'border-border/90 bg-card text-foreground/90 hover:border-orange-500 hover:bg-orange-500/5 hover:text-orange-600 dark:hover:text-orange-400 shadow-xs'
                  }`}
                >
                  {isHi ? `${city.nameHi} से` : `From ${city.nameEn}`}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
