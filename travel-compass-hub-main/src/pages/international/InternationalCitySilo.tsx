import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import {
  ALL_INTL_DESTINATIONS,
  CATEGORY_COLORS,
  InternationalDestination,
  IntlVibeCategory,
  PHONE_E164,
  REGION_LABELS,
  SEASON_LABELS,
  telHref,
  waHref,
} from '@/components/international/internationalData';
import {
  INTL_CITY_SILOS,
  getIntlCityBySlug,
} from '@/components/international/internationalCityData';
import './international-theme.css';

const VIBE_FILTERS: ('All' | IntlVibeCategory)[] = [
  'All',
  'beach',
  'city',
  'luxury',
  'romantic',
  'culture',
  'adventure',
  'nature',
];

const SiloPackageCard = ({
  dest,
  city,
  iata,
}: {
  dest: InternationalDestination;
  city: string;
  iata: string;
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const stayText = dest.duration || (dest.stay ? `${dest.stay} suggested` : '');
  const quoteText = `Hi Rudraksh Safar, I want an international package quote from ${city} for ${dest.name} (${dest.country}).`;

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
              alt={`${dest.name} tour package from ${city}`}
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
            🔥 Popular from {city}
          </b>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="text-xl font-bold text-[#1d1b3a]">
          {dest.name} from {city}
        </h3>
        <small className="text-[#6b6a85] text-sm">
          📍 {dest.country} · {REGION_LABELS[dest.region]} · ✈️ {iata}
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
          <span className="text-xs bg-[#d9f4ff] rounded-full px-2.5 py-1 border border-[#1d1b3a]/25 font-bold text-[#1d1b3a]">
            🛂 {dest.visa ? `Visa: ${dest.visa}` : 'Visa support'}
          </span>
          {dest.price > 0 && (
            <span className="text-xs rounded-full px-2.5 py-1 border bg-[#d8fbee] border-[#1d1b3a] font-bold text-[#1d1b3a]">
              ✅ Ready package
            </span>
          )}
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
                  href={waHref(quoteText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Quick quote from ${city}`}
                  aria-label={`Quick quote for ${dest.name} from ${city}`}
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

const PAGE_SIZE = 30;

const InternationalCitySilo = () => {
  const { citySlug } = useParams<{ citySlug: string }>();
  const normalizedSlug = citySlug?.replace(/^from-/, '') || '';
  const cityInfo = normalizedSlug ? getIntlCityBySlug(normalizedSlug) : undefined;

  const [vibe, setVibe] = useState<'All' | IntlVibeCategory>('All');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [leadName, setLeadName] = useState('');
  const [leadDest, setLeadDest] = useState('Thailand Explorer');

  if (!cityInfo) {
    return <Navigate to="/international-packages" replace />;
  }

  const readyAndPopular = [...ALL_INTL_DESTINATIONS].sort(
    (a, b) => (b.price ? 1 : 0) - (a.price ? 1 : 0) || a.price - b.price
  );

  const q = query.trim().toLowerCase();
  const filteredPackages = readyAndPopular.filter((d) => {
    const vibeMatch = vibe === 'All' || d.category === vibe;
    const queryMatch =
      !q ||
      `${d.name} ${d.country} ${d.tagline} ${d.category} ${d.highlights.join(' ')}`
        .toLowerCase()
        .includes(q);
    return vibeMatch && queryMatch;
  });

  const visiblePackages = filteredPackages.slice(0, limit);
  const remaining = filteredPackages.length - limit;

  const cityFaqs = [
    {
      q: `What is the cheapest international tour package from ${cityInfo.city}?`,
      a: `Thailand Explorer starts from ₹18,999 and Nepal Himalayan Trek from ₹24,999 (excluding dynamic airfare from ${cityInfo.iata}). Final package prices from ${cityInfo.city} depend on travel dates, hotel category, and flight availability.`,
    },
    {
      q: `Which airport do international flights from ${cityInfo.city} depart from?`,
      a: `${cityInfo.airport} (${cityInfo.iata}) is the primary gateway for ${cityInfo.city} travellers. ${cityInfo.flightHubNote}`,
    },
    {
      q: `Do international packages from ${cityInfo.city} include flights and visa?`,
      a: `We quote both land-only and flight-inclusive packages from ${cityInfo.city}. Our team handles visa documentation, e-Visas, VFS appointments, forex guidance, and travel insurance.`,
    },
    {
      q: `Can we get pure vegetarian or Jain food on international trips from ${cityInfo.city}?`,
      a: `Yes. ${cityInfo.localNote}`,
    },
    {
      q: `How do I book an international package from ${cityInfo.city}?`,
      a: `Share your preferred destination, travel month, and group size on WhatsApp or call +91 92036 50311. You receive a custom quote in about 10 minutes with no online payment needed to enquire.`,
    },
  ];

  const canonicalUrl = `https://rudrakshsafar.com/international-packages/from-${cityInfo.slug}`;
  const pageTitle = `International Tour Packages from ${cityInfo.city} 2026 (From ₹18,999) | Rudraksh Safar`;
  const pageDescription = `Book international tour packages from ${cityInfo.city} (${cityInfo.state}) starting ₹18,999. Flights via ${cityInfo.iata}, visa assistance, Thailand, Dubai, Bali, Singapore & Maldives packages.`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': 'https://rudrakshsafar.com/#agency',
        name: 'Rudraksh Safar',
        url: 'https://rudrakshsafar.com/',
        telephone: PHONE_E164,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '154',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bhilai',
          addressRegion: 'Chhattisgarh',
          postalCode: '490021',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Service',
        name: `International Tour Packages from ${cityInfo.city}`,
        serviceType: `International tour packages from ${cityInfo.city}`,
        provider: { '@id': 'https://rudrakshsafar.com/#agency' },
        areaServed: {
          '@type': 'City',
          name: cityInfo.city,
          containedInPlace: { '@type': 'State', name: cityInfo.state },
        },
      },
      {
        '@type': 'ItemList',
        name: `Top International Tour Packages from ${cityInfo.city}`,
        numberOfItems: readyAndPopular.length,
        itemListElement: readyAndPopular.map((dest, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${dest.name} from ${cityInfo.city}`,
          ...(dest.url ? { url: `https://rudrakshsafar.com${dest.url}` } : {}),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: cityFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  const handleLeadSubmit = () => {
    const n = leadName.trim() || 'a traveller';
    const msg = `Hi Rudraksh Safar, I am ${n} from ${cityInfo.city}. Please share a custom international package quote for ${leadDest} with flights from ${cityInfo.iata}.`;
    window.open(waHref(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta
          name="keywords"
          content={`international tour packages from ${cityInfo.city.toLowerCase()}, abroad tour packages from ${cityInfo.city.toLowerCase()}, thailand package from ${cityInfo.city.toLowerCase()}, dubai package from ${cityInfo.city.toLowerCase()}, bali package from ${cityInfo.city.toLowerCase()}, travel agent in ${cityInfo.city.toLowerCase()}`}
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <Navbar />

      <main className="intl-page min-h-screen pt-24 sm:pt-28">
        {/* Hero */}
        <header className="intl-hero pb-12 !pt-6">
          <div
            className="intl-blob"
            style={{ width: 340, height: 340, background: 'var(--sky)', top: -80, left: -80 }}
            aria-hidden="true"
          />
          <div
            className="intl-blob"
            style={{ width: 300, height: 300, background: 'var(--pink)', top: 80, right: -70 }}
            aria-hidden="true"
          />

          <div className="intl-wrap relative z-10 text-center pt-4">
            <div className="flex justify-center mb-3">
              <Breadcrumbs
                items={[
                  { label: 'International Packages', path: '/international-packages' },
                  { label: `From ${cityInfo.city}`, path: `/international-packages/from-${cityInfo.slug}` },
                ]}
              />
            </div>

            <span className="intl-eyebrow">
              ✈️ Departures from {cityInfo.city}, {cityInfo.state}
            </span>

            <h1 className="text-[clamp(2.2rem,6.5vw,4.8rem)] font-extrabold mx-auto mb-4 max-w-[920px]">
              International Tour Packages from{' '}
              <span className="intl-rot intl-grad">{cityInfo.city}</span>
            </h1>

            <p className="text-[#6b6a85] max-w-[700px] text-base sm:text-lg mx-auto mb-6">
              {cityInfo.flightHubNote} Packages start from ₹18,999 with visa assistance, forex
              guidance, and customisable itineraries.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center text-sm font-medium text-[#1d1b3a] mb-6">
              <span>🛫 Gateway: {cityInfo.iata}</span>
              <span>⭐ 4.9 · 154 Google reviews</span>
              <span>🧭 Since 2010</span>
              <span>🛂 Visa + Flights included</span>
              <span>💸 No online payment</span>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={waHref(
                  `Hi Rudraksh Safar, I want an international tour package quote from ${cityInfo.city}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="intl-btn"
              >
                💬 Get {cityInfo.city} Quote
              </a>
              <a href={telHref} className="intl-btn alt">
                📞 Talk to an expert
              </a>
              <Link to="/international-packages" className="intl-btn alt">
                🌍 Explore all 89 destinations
              </Link>
            </div>
          </div>
        </header>

        {/* Ready & Popular Package Cards */}
        <section className="intl-section !pt-4" aria-labelledby="silo-packages-heading">
          <div className="intl-wrap">
            <span className="intl-eyebrow">Top packages from {cityInfo.city}</span>
            <h2 id="silo-packages-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
              Best international trips from <span className="intl-grad">{cityInfo.city}</span>
            </h2>
            <p className="text-[#6b6a85] max-w-[680px] text-base sm:text-lg mb-5">
              {cityInfo.localNote}
            </p>

            {/* Search Bar */}
            <div className="max-w-[680px] mb-5 flex items-center gap-2 bg-white border-2 border-[#1d1b3a] rounded-full p-1.5 shadow-[5px_5px_0_#1d1b3a]">
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(PAGE_SIZE);
                }}
                placeholder={`Search 89 destinations from ${cityInfo.city} (Dubai, Bali, Europe…)`}
                aria-label={`Search international packages from ${cityInfo.city}`}
                className="flex-1 min-w-0 border-0 outline-none font-medium text-sm sm:text-base px-4 py-2 bg-transparent text-[#1d1b3a]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setLimit(PAGE_SIZE);
                  }}
                  className="intl-opt !py-1.5 !px-3 !text-xs"
                >
                  Clear ✕
                </button>
              )}
              <span className="intl-btn !py-2 !px-4 !text-sm !shadow-none pointer-events-none hidden sm:inline-flex">
                🔍
              </span>
            </div>

            {/* Vibe Filter Tabs */}
            <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-2 mb-3">
              {VIBE_FILTERS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setVibe(v);
                    setLimit(PAGE_SIZE);
                  }}
                  className={`intl-opt shrink-0 ${vibe === v ? 'on' : ''}`}
                >
                  {v === 'All' ? 'All packages' : v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>

            <div className="mb-4 font-bold text-[#1d1b3a] text-sm sm:text-base flex flex-wrap items-center gap-2">
              <span>
                Showing {visiblePackages.length} of {filteredPackages.length} international packages
                from {cityInfo.city}
              </span>
              {(query.trim() || vibe !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setVibe('All');
                    setLimit(PAGE_SIZE);
                  }}
                  className="intl-opt !py-1 !px-3 !text-xs"
                >
                  Clear all ✕
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visiblePackages.length > 0 ? (
                visiblePackages.map((dest) => (
                  <SiloPackageCard
                    key={dest.name}
                    dest={dest}
                    city={cityInfo.city}
                    iata={cityInfo.iata}
                  />
                ))
              ) : (
                <div className="col-span-full text-center p-10 border-2 border-dashed border-[#1d1b3a] rounded-[28px] bg-white">
                  <h3 className="text-2xl font-bold mb-2 text-[#1d1b3a]">No exact match 🤔</h3>
                  <p className="text-[#6b6a85] mb-5">
                    Try another destination keyword or ask us for a custom quote from{' '}
                    {cityInfo.city}.
                  </p>
                  <a
                    href={waHref(
                      `Hi Rudraksh Safar, I want a custom international package for ${query} from ${cityInfo.city}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="intl-btn"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              )}

              {remaining > 0 && (
                <div className="col-span-full flex flex-wrap justify-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setLimit((prev) => prev + PAGE_SIZE)}
                    className="intl-btn"
                  >
                    Show {Math.min(PAGE_SIZE, remaining)} more ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => setLimit(filteredPackages.length)}
                    className="intl-btn alt"
                  >
                    Show all {filteredPackages.length}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Flight & Local Support Cards */}
        <section
          className="intl-section bg-white border-y-2 border-[#1d1b3a]"
          aria-labelledby="silo-support-heading"
        >
          <div className="intl-wrap">
            <span className="intl-eyebrow">Planning from {cityInfo.city}</span>
            <h2 id="silo-support-heading" className="text-3xl sm:text-5xl font-extrabold mb-4">
              How we handle your trip from <span className="intl-grad">{cityInfo.city}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div className="bg-[#fff8f1] border-2 border-[#1d1b3a] rounded-[28px] p-5 shadow-[4px_4px_0_#1d1b3a]">
                <b className="font-bricolage text-lg block text-[#1d1b3a] mb-1">
                  🛫 Airport ({cityInfo.iata})
                </b>
                <span className="text-sm text-[#3d3b5c]">{cityInfo.airport}</span>
              </div>
              <div className="bg-[#fff8f1] border-2 border-[#1d1b3a] rounded-[28px] p-5 shadow-[4px_4px_0_#1d1b3a]">
                <b className="font-bricolage text-lg block text-[#1d1b3a] mb-1">
                  🛂 Visa &amp; VFS Help
                </b>
                <span className="text-sm text-[#3d3b5c]">
                  On-arrival, e-Visa, ETA &amp; embassy documentation handled end-to-end.
                </span>
              </div>
              <div className="bg-[#fff8f1] border-2 border-[#1d1b3a] rounded-[28px] p-5 shadow-[4px_4px_0_#1d1b3a]">
                <b className="font-bricolage text-lg block text-[#1d1b3a] mb-1">
                  🍽️ Veg &amp; Jain Meals
                </b>
                <span className="text-sm text-[#3d3b5c]">
                  Indian, pure-vegetarian, and Jain meal options arranged across hotels and tours.
                </span>
              </div>
              <div className="bg-[#fff8f1] border-2 border-[#1d1b3a] rounded-[28px] p-5 shadow-[4px_4px_0_#1d1b3a]">
                <b className="font-bricolage text-lg block text-[#1d1b3a] mb-1">
                  💱 Forex &amp; Insurance
                </b>
                <span className="text-sm text-[#3d3b5c]">
                  Currency exchange guidance, travel insurance, and 24/7 WhatsApp support abroad.
                </span>
              </div>
            </div>

            {/* Quick Price & Visa Comparison Table */}
            <div className="intl-tw mt-8">
              <table>
                <thead>
                  <tr>
                    <th>Destination</th>
                    <th>Best Time</th>
                    <th>Duration</th>
                    <th>Visa</th>
                    <th>Starting Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {readyAndPopular.slice(0, 10).map((d) => (
                    <tr key={d.name}>
                      <td>
                        <b>
                          {d.emoji} {d.name}
                        </b>
                      </td>
                      <td>{SEASON_LABELS[d.season]}</td>
                      <td>{d.duration || `${d.stay} suggested`}</td>
                      <td>{d.visa || 'Guided'}</td>
                      <td>
                        <b>{d.price ? `₹${d.price.toLocaleString('en-IN')}` : 'On request'}</b>
                      </td>
                      <td>
                        <a
                          href={waHref(
                            `Hi Rudraksh Safar, I want a quote for ${d.name} from ${cityInfo.city}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="intl-btn !py-1.5 !px-3.5 !text-xs"
                        >
                          Quote
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Pre-filled Lead Form */}
        <section className="intl-section" aria-labelledby="silo-lead-heading">
          <div className="intl-wrap">
            <div className="bg-[#1d1b3a] text-white rounded-[44px] p-7 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-[8px_8px_0_#6fd3ff]">
              <div>
                <span className="intl-eyebrow">Custom quote from {cityInfo.city}</span>
                <h2
                  id="silo-lead-heading"
                  className="text-3xl sm:text-5xl font-extrabold mb-3 text-white"
                >
                  Fly from {cityInfo.city}. <span className="intl-grad">We plan the rest.</span>
                </h2>
                <p className="text-[#cfcdea] text-base sm:text-lg">
                  Get a complete flight + hotel + visa quote tailored for your dates from{' '}
                  {cityInfo.city} ({cityInfo.iata}) in about 10 minutes.
                </p>
              </div>
              <div>
                <input
                  type="text"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="w-full px-5 py-3 rounded-full border-2 border-white bg-white text-[#1d1b3a] font-medium mb-3"
                />
                <input
                  type="text"
                  value={`${cityInfo.city}, ${cityInfo.state}`}
                  readOnly
                  aria-label="Departure city"
                  className="w-full px-5 py-3 rounded-full border-2 border-white bg-[#fff8f1] text-[#1d1b3a] font-medium mb-3"
                />
                <select
                  value={leadDest}
                  onChange={(e) => setLeadDest(e.target.value)}
                  aria-label="Destination"
                  className="w-full px-5 py-3 rounded-full border-2 border-white bg-white text-[#1d1b3a] font-medium mb-3"
                >
                  {ALL_INTL_DESTINATIONS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleLeadSubmit}
                  className="intl-btn w-full justify-center"
                >
                  Get {cityInfo.city} quote on WhatsApp 💬
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* City FAQs */}
        <section
          className="intl-section intl-faq bg-white border-y-2 border-[#1d1b3a]"
          aria-labelledby="silo-faq-heading"
        >
          <div className="intl-wrap max-w-[820px]">
            <span className="intl-eyebrow">FAQ</span>
            <h2 id="silo-faq-heading" className="text-3xl sm:text-5xl font-extrabold mb-6">
              International travel from {cityInfo.city},{' '}
              <span className="intl-grad">answered</span>
            </h2>
            {cityFaqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p className="mt-2.5 text-[#3d3b5c]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Other Departure Cities Mesh */}
        <section className="intl-section pb-24" aria-labelledby="silo-cities-heading">
          <div className="intl-wrap">
            <span className="intl-eyebrow">Serving all India</span>
            <h2 id="silo-cities-heading" className="text-2xl sm:text-4xl font-extrabold mb-4">
              International packages from <span className="intl-grad">other cities</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {INTL_CITY_SILOS.filter((c) => c.slug !== cityInfo.slug).map((c) => (
                <Link
                  key={c.slug}
                  to={`/international-packages/from-${c.slug}`}
                  onClick={() => window.scrollTo(0, 0)}
                  className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
                >
                  International packages from {c.city}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default InternationalCitySilo;
