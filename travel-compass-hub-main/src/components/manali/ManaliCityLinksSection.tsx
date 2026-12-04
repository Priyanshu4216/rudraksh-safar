import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ALL_MANALI_CITIES, getManaliCitiesForState } from '@/data/manaliKasolSiloData';
import { ALL_INDIA_STATES } from '@/data/kumbh/allIndiaCities';
import { Search, MapPin, ArrowRight } from 'lucide-react';

interface ManaliCityLinksSectionProps {
  currentCityKey?: string;
  currentStateSlug?: string;
}

export const ManaliCityLinksSection: React.FC<ManaliCityLinksSectionProps> = ({
  currentCityKey,
  currentStateSlug
}) => {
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
      return ALL_MANALI_CITIES.filter(
        c =>
          c.cityName.toLowerCase().includes(q) ||
          (c.stateName && c.stateName.toLowerCase().includes(q))
      ).slice(0, 80);
    }

    if (activeState) {
      return getManaliCitiesForState(activeState.slug, activeState.nameEn);
    }

    const prioritySet = new Set([
      'bhilai', 'raipur', 'durg', 'bilaspur', 'rajnandgaon',
      'delhi', 'chandigarh', 'mumbai', 'pune', 'bangalore', 'bengaluru', 'hyderabad',
      'chennai', 'kolkata', 'jaipur', 'lucknow', 'indore', 'bhopal', 'nagpur',
      'patna', 'agra', 'dehradun', 'ahmedabad', 'surat', 'varanasi'
    ]);
    const priorityCities = ALL_MANALI_CITIES.filter(c => prioritySet.has(c.cityKey));
    const rest = ALL_MANALI_CITIES.filter(c => !prioritySet.has(c.cityKey)).slice(0, 50);
    return [...priorityCities, ...rest];
  }, [searchQuery, activeState]);

  return (
    <section
      className="my-12 max-w-6xl mx-auto px-4"
      aria-label="Manali Kasol Strangers Trip packages by State and City"
    >
      <h2 className="sr-only">
        Manali Kasol Strangers Trip ₹5,999 from 28 States and 690+ Indian Cities
      </h2>

      {/* Collapsible Header Pill */}
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/15 text-amber-700 dark:text-amber-400 font-bold text-xs sm:text-sm transition-colors shadow-xs"
      >
        <span>
          Manali × Kasol Strangers Trip from your city (28 States · {ALL_MANALI_CITIES.length} Cities)
        </span>
        <span className="text-base leading-none font-bold">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {isOpen && (
        <div className="mt-5 space-y-5">
          {/* 1. State-Wise Silo Bar (28 States) */}
          <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>Browse by State (28 States):</span>
              </span>

              {/* Quick Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city or state..."
                  className="w-full h-9 pl-8 pr-3 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => { setSelectedStateSlug('all-top'); setSearchQuery(''); }}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                  selectedStateSlug === 'all-top' && !searchQuery
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                }`}
              >
                Top 75 Cities
              </button>

              {ALL_INDIA_STATES.map((st) => {
                const isSelected = selectedStateSlug === st.slug && !searchQuery;
                const stateUrl = `/manali-kasol-strangers-trip/state/${st.slug}`;

                return (
                  <Link
                    key={st.slug}
                    to={stateUrl}
                    onClick={() => {
                      setSelectedStateSlug(st.slug);
                      setSearchQuery('');
                    }}
                    title={`Manali Kasol Strangers Trip ₹5,999 from ${st.nameEn}`}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-all ${
                      isSelected
                        ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500 hover:text-amber-600'
                    }`}
                  >
                    {st.nameEn}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Active State Direct Banner */}
          {activeState && !searchQuery && (
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Showing all {displayedCities.length} cities in {activeState.nameEn}:
              </span>
              <Link
                to={`/manali-kasol-strangers-trip/state/${activeState.slug}`}
                className="font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                <span>View {activeState.nameEn} State Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* 2. City Pill Links */}
          <div className="flex flex-wrap gap-2.5">
            {displayedCities.map((city) => {
              const isActive = currentCityKey === city.cityKey;

              return (
                <Link
                  key={city.cityKey}
                  to={city.slug}
                  title={`Manali Kasol Strangers Trip ₹5,999 from ${city.cityName}${city.stateName ? `, ${city.stateName}` : ''}`}
                  className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'border-amber-600 bg-amber-600 text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-amber-500 hover:bg-amber-500/5 hover:text-amber-600 dark:hover:text-amber-400 shadow-xs'
                  }`}
                >
                  From {city.cityName}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
