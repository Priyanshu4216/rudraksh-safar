import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NotFound from '@/pages/NotFound';
import {
  PLACES,
  EVENT_OPTIONS,
  getDestinationEventCityBySlug,
  getCitiesByStateSlug,
} from '@/data/destinationEventsData';

const WHATSAPP = '919203650311';

const DestinationEventsCitySilo: React.FC = () => {
  const { citySlug } = useParams<{ citySlug: string }>();
  const city = getDestinationEventCityBySlug(citySlug);

  const [region, setRegion] = useState<'all' | 'in' | 'world'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dreamPlace, setDreamPlace] = useState('');
  const [quoteOpen, setQuoteOpen] = useState(false);

  if (!city) {
    return <NotFound />;
  }

  const siblingCities = getCitiesByStateSlug(city.stateSlug);
  const filteredPlaces = PLACES.filter((p) => {
    const matchesRegion = region === 'all' || p.region === region;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const canonicalUrl = `https://rudrakshsafar.com/destination-events/from-${city.citySlug}`;
  const pageTitle = `Destination Wedding & Event Planner from ${city.cityName}, ${city.stateName} | Rudraksh Safar`;
  const pageDesc = `Plan a destination wedding, pre-wedding shoot, engagement or birthday from ${city.cityName}, ${city.stateName}. Group travel, stays, décor & full event management in India and abroad by Rudraksh Safar.`;

  const handlePlanSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Hi Rudraksh Safar! I'm ${d.get('n')} from ${city.cityName} (${city.stateName}). Event: ${d.get('e')}. Dream place: ${d.get('p') || 'not decided'}. Guests: ${d.get('g')}.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const handleQuickQuoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Hi Rudraksh Safar! Quick quote from ${city.cityName}. Event: ${d.get('e')}. Place: ${d.get('p')}. When: ${d.get('d')}.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        serviceType: 'Destination Wedding & Event Planning',
        name: `Destination Wedding & Event Planner from ${city.cityName}`,
        description: pageDesc,
        provider: {
          '@type': 'TravelAgency',
          name: 'Rudraksh Safar',
          url: 'https://rudrakshsafar.com/',
          telephone: '+91-92036-50311',
        },
        areaServed: [
          { '@type': 'City', name: city.cityName },
          { '@type': 'State', name: city.stateName },
          'India',
          'Thailand',
          'Indonesia',
          'United Arab Emirates',
          'Maldives',
          'Sri Lanka',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rudrakshsafar.com/' },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: 'https://rudrakshsafar.com/destination-events' },
          { '@type': 'ListItem', position: 3, name: `From ${city.cityName}`, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `How does Rudraksh Safar plan a destination wedding from ${city.cityName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `We handle venue shortlisting, guest flights/trains from ${city.cityName}, airport transfers, hotel room blocks, décor, catering, entertainment and on-site coordination in India and abroad.`,
            },
          },
          {
            '@type': 'Question',
            name: `Which destinations are most popular for weddings from ${city.cityName}, ${city.stateName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Couples and families from ${city.cityName} frequently choose Udaipur, Jaipur, Goa, Rishikesh, Jim Corbett and Mussoorie in India, as well as Bali, Phuket, Dubai and Sri Lanka abroad.`,
            },
          },
          {
            '@type': 'Question',
            name: `Can we book only a pre-wedding shoot, engagement or birthday trip from ${city.cityName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. You can book a standalone pre-wedding shoot, proposal setup, engagement, milestone birthday or corporate offsite from ${city.cityName} without a full wedding package.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={PLACES[0].image} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@700&family=DM+Sans:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <Navbar />

      <div className="dest-silo-page pt-[88px] sm:pt-[104px]">
        <style>{`
          .dest-silo-page {
            --bg: #fffcf8;
            --ink: #2a0f3d;
            --pink: #d4146f;
            --violet: #6a2c91;
            --sun: #d9a441;
            --mint: #bff5df;
            background: var(--bg);
            color: var(--ink);
            font: 16px/1.6 "DM Sans", system-ui, sans-serif;
            overflow-x: hidden;
          }
          .dest-silo-page * { box-sizing: border-box; }
          .dest-silo-page h1,
          .dest-silo-page h2,
          .dest-silo-page h3 {
            font-family: "Bricolage Grotesque", system-ui, sans-serif;
            font-weight: 800;
            line-height: 1.08;
            color: var(--ink);
          }
          .dest-silo-page h1 { font-size: clamp(2.2rem, 6vw, 4.4rem); letter-spacing: -0.03em; }
          .dest-silo-page h2 { font-size: clamp(1.8rem, 4vw, 2.8rem); margin-bottom: 16px; }
          .dest-silo-page h2::after {
            content: "";
            display: block;
            width: 84px;
            height: 3px;
            margin-top: 10px;
            background: linear-gradient(90deg, var(--sun), var(--pink));
          }
          .dest-silo-page h3 { font-size: 1.25rem; }
          .dest-silo-page .script { font-family: Caveat, cursive; color: var(--pink); font-size: 1.2em; }
          .dest-silo-page section,
          .dest-silo-page .de-header {
            padding: 48px max(20px, calc(50% - 540px));
          }
          .dest-silo-page .crumb {
            padding: 10px max(20px, calc(50% - 540px));
            font-size: 0.95rem;
          }
          .dest-silo-page .crumb a { color: var(--violet); text-decoration: underline; }
          .dest-silo-page .de-header {
            text-align: center;
            background:
              radial-gradient(circle at 10% 20%, #ffd1e4, transparent 40%),
              radial-gradient(circle at 90% 30%, #dcd0ff, transparent 45%),
              radial-gradient(circle at 50% 100%, #ffe8b5, transparent 45%);
          }
          .dest-silo-page .de-header p { max-width: 660px; margin: 16px auto 26px; }
          .dest-silo-page .arch { width: min(220px, 65%); margin: 0 auto 12px; fill: none; stroke: var(--sun); stroke-width: 2; }
          .dest-silo-page .btn {
            display: inline-block;
            background: linear-gradient(100deg, var(--ink), var(--violet));
            color: #fff;
            border: 0;
            border-radius: 99px;
            padding: 12px 22px;
            font: 600 1rem "DM Sans", sans-serif;
            text-decoration: none;
            cursor: pointer;
            box-shadow: 0 8px 20px #d4146f40;
          }
          .dest-silo-page .grid {
            display: grid;
            gap: 18px;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          }
          .dest-silo-page .event {
            border: 1px solid var(--sun);
            border-radius: 60px 60px 14px 14px;
            padding: 28px 20px 20px;
            text-align: center;
            background: #fff;
            box-shadow: 0 14px 30px #6a2c9114;
          }
          .dest-silo-page .event:nth-child(2) { background: #ffe3ef; }
          .dest-silo-page .event:nth-child(3) { background: #ebe4ff; }
          .dest-silo-page .event:nth-child(4) { background: var(--mint); }
          .dest-silo-page .tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
          .dest-silo-page .find { max-width: 360px; margin-bottom: 14px; }
          .dest-silo-page .tabs button {
            border: 2px solid var(--ink);
            background: #fff;
            color: var(--ink);
            border-radius: 99px;
            padding: 8px 18px;
            font: 600 0.95rem "DM Sans", sans-serif;
            cursor: pointer;
          }
          .dest-silo-page .tabs button[aria-pressed="true"] { background: var(--violet); color: #fff; }
          .dest-silo-page .place {
            border-radius: 24px;
            overflow: hidden;
            background: #fff;
            border: 1px solid #ded5f5;
          }
          .dest-silo-page .pic {
            height: 170px;
            position: relative;
            background: linear-gradient(135deg, var(--sun), var(--pink), var(--violet));
            display: grid;
            place-items: center;
            font-size: 3.5rem;
          }
          .dest-silo-page .pic img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .dest-silo-page .place div + div { padding: 14px; }
          .dest-silo-page .place a { color: var(--violet); font-weight: 600; text-decoration: underline; }
          .dest-silo-page #plan { background: #fff0d1; }
          .dest-silo-page form { display: grid; gap: 14px; max-width: 560px; }
          .dest-silo-page label { font-weight: 600; display: grid; gap: 4px; color: var(--ink); }
          .dest-silo-page input,
          .dest-silo-page select {
            font: inherit;
            padding: 12px;
            border: 2px solid var(--ink);
            border-radius: 14px;
            background: #fff;
            color: var(--ink);
            width: 100%;
          }
          .dest-silo-page details { border-bottom: 2px solid #ded5f5; padding: 14px 0; max-width: 760px; }
          .dest-silo-page summary { font-weight: 600; cursor: pointer; }
          .dest-silo-page .city-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
          .dest-silo-page .city-chip {
            display: inline-block;
            padding: 5px 14px;
            border-radius: 99px;
            border: 1px solid #ded5f5;
            background: #fff;
            color: var(--ink);
            font-size: 0.9rem;
            text-decoration: none;
          }
          .dest-silo-page .city-chip.active,
          .dest-silo-page .city-chip:hover {
            background: var(--violet);
            color: #fff;
            border-color: var(--violet);
          }
          .dest-silo-page #wa {
            position: fixed;
            right: 16px;
            bottom: 16px;
            z-index: 40;
            display: grid;
            justify-items: end;
            gap: 10px;
          }
          .dest-silo-page #wa > .btn { background: #0b7a53; }
          .dest-silo-page #q {
            background: #fff;
            border: 2px solid var(--ink);
            border-radius: 20px;
            padding: 16px;
            width: min(300px, calc(100vw - 32px));
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
          }
          .dest-silo-page .q-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
          .dest-silo-page .q-close {
            width: 30px;
            height: 30px;
            border-radius: 99px;
            border: 1.5px solid var(--ink);
            background: #fff;
            color: var(--ink);
            font-size: 1.2rem;
            line-height: 1;
            display: grid;
            place-items: center;
            cursor: pointer;
          }
          .dest-silo-page .q-close:hover { background: #ffe3ef; }
        `}</style>

        <div aria-label="Breadcrumb" role="navigation" className="crumb">
          <Link to="/">Home</Link> › <Link to="/destination-events">Destination events</Link> ›{' '}
          <span aria-current="page">From {city.cityName}</span>
        </div>

        <main>
          <header className="de-header">
            <svg className="arch" viewBox="0 0 200 90" aria-hidden="true">
              <path d="M10 88V52C10 38 30 38 34 30 46 12 76 24 100 4c24 20 54 8 66 26 4 8 24 8 24 22v36M24 88V55c14-4 16-18 30-22 16-4 30-4 46-16 16 12 30 12 46 16 14 4 16 18 30 22v33" />
            </svg>
            <h1>
              Destination weddings &amp; events from <span className="script">{city.cityName}</span>
            </h1>
            <p>
              Planning a <strong>destination wedding, pre-wedding shoot, engagement or birthday</strong> from{' '}
              <strong>
                {city.cityName}, {city.stateName}
              </strong>
              ? Rudraksh Safar manages guest travel, hotel stays, décor, catering and on-site execution across India and
              abroad.
            </p>
            <a className="btn" href="#plan">Get free plan from {city.cityName}</a>{' '}
            <Link className="btn" to="/destination-events">View all 63 destinations</Link>
          </header>

          <section>
            <h2>Seamless guest travel &amp; event planning from {city.cityName}</h2>
            <div className="grid">
              <article className="event">
                <h3>✈️ Group Travel from {city.cityName}</h3>
                <p>
                  Flight blocks, IRCTC group train bookings, airport transfers and luxury coaches coordinated for guests
                  departing from {city.cityName} &amp; {city.stateName}.
                </p>
              </article>
              <article className="event">
                <h3>🏨 Curated Stays &amp; Venues</h3>
                <p>
                  Palace hotels, beach resorts and private villas matched to your budget, with full room-list
                  management.
                </p>
              </article>
              <article className="event">
                <h3>🎭 In-House Event Crew</h3>
                <p>
                  Dedicated event managers, anchors, DJs, decorators and hospitality staff handling Haldi, Mehendi,
                  Sangeet and Reception.
                </p>
              </article>
              <article className="event">
                <h3>🛡️ GST &amp; MSME Registered</h3>
                <p>Itemised transparent quotes, written agreements and backup weather plans before you book.</p>
              </article>
            </div>
          </section>

          <section>
            <h2>
              All destinations for celebrations from <span className="script">{city.cityName}</span>
            </h2>
            <label className="find">
              Search destinations
              <input
                type="search"
                placeholder="Try Goa or Bali"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </label>
            <div className="tabs">
              <button type="button" aria-pressed={region === 'all'} onClick={() => setRegion('all')}>
                All places
              </button>
              <button type="button" aria-pressed={region === 'in'} onClick={() => setRegion('in')}>
                India
              </button>
              <button type="button" aria-pressed={region === 'world'} onClick={() => setRegion('world')}>
                International
              </button>
            </div>
            <div className="grid">
              {filteredPlaces.map((place) => (
                <article className="place" key={place.name}>
                  <div className="pic">
                    <span>{place.emoji}</span>
                    <img
                      src={place.image}
                      alt={`${place.name} destination event from ${city.cityName}`}
                      loading="lazy"
                      width={600}
                      height={400}
                      onLoad={(e) => { e.currentTarget.style.display = 'block'; }}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </div>
                  <div>
                    <h3>{place.name}</h3>
                    <p>{place.description}</p>
                    <a href="#plan" onClick={() => setDreamPlace(place.name)}>
                      Plan {place.name} from {city.cityName}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            {filteredPlaces.length === 0 && (
              <p role="status" style={{ marginTop: 16 }}>
                Destination not found? No problem.{' '}
                <a
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                    `Hi Rudraksh Safar! I'm from ${city.cityName} and could not find my destination: ${searchTerm.trim()}. Please help me plan an event there.`
                  )}`}
                >
                  Message us on WhatsApp
                </a>
              </p>
            )}
          </section>

          <section id="plan">
            <h2>Get your free event plan from {city.cityName}</h2>
            <form onSubmit={handlePlanSubmit}>
              <label>
                Your name
                <input name="n" required autoComplete="name" />
              </label>
              <label>
                Event
                <select name="e">
                  {EVENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Dream place
                <input
                  name="p"
                  placeholder="Udaipur, Goa, Bali, not sure yet"
                  value={dreamPlace}
                  onChange={(e) => setDreamPlace(e.target.value)}
                />
              </label>
              <label>
                Guests
                <input name="g" type="number" min={1} required />
              </label>
              <button className="btn" type="submit">
                Send on WhatsApp
              </button>
            </form>
          </section>

          <section>
            <h2>FAQs for {city.cityName} clients</h2>
            <details>
              <summary>How does Rudraksh Safar plan a destination wedding from {city.cityName}?</summary>
              <p>
                We handle venue shortlisting, guest flights/trains from {city.cityName}, airport transfers, hotel room
                blocks, décor, catering, entertainment and on-site coordination in India and abroad.
              </p>
            </details>
            <details>
              <summary>Which destinations are most popular from {city.cityName}, {city.stateName}?</summary>
              <p>
                Udaipur, Jaipur, Goa, Rishikesh, Jim Corbett and Mussoorie are top picks in India; Bali, Phuket, Dubai
                and Sri Lanka are popular overseas.
              </p>
            </details>
            <details>
              <summary>Can we book only a pre-wedding shoot, engagement or birthday trip?</summary>
              <p>
                Yes. You can book a standalone pre-wedding shoot, proposal setup, engagement, birthday or corporate
                offsite from {city.cityName}.
              </p>
            </details>
          </section>

          <section>
            <h2>Other cities we serve in {city.stateName}</h2>
            <div className="city-chips">
              {siblingCities.map((c) => (
                <Link
                  key={c.citySlug}
                  to={`/destination-events/from-${c.citySlug}`}
                  className={`city-chip${c.citySlug === city.citySlug ? ' active' : ''}`}
                >
                  {c.cityName}
                </Link>
              ))}
            </div>
            <p style={{ marginTop: 18 }}>
              <Link to="/destination-events" style={{ color: 'var(--violet)', textDecoration: 'underline', fontWeight: 600 }}>
                ← Explore all 28 states &amp; 63 destinations
              </Link>
            </p>
          </section>
        </main>

        <div id="wa">
          {quoteOpen && (
            <form id="q" onSubmit={handleQuickQuoteSubmit}>
              <div className="q-head">
                <b>Quick quote on WhatsApp</b>
                <button
                  type="button"
                  className="q-close"
                  aria-label="Close quick quote"
                  onClick={() => setQuoteOpen(false)}
                >
                  ×
                </button>
              </div>
              <label>
                Event
                <select name="e">
                  {EVENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Place
                <input name="p" required />
              </label>
              <label>
                Date or month
                <input name="d" required />
              </label>
              <button className="btn" type="submit">
                Get my quote
              </button>
            </form>
          )}
          <button
            type="button"
            className="btn"
            aria-expanded={quoteOpen}
            aria-controls="q"
            onClick={() => setQuoteOpen((prev) => !prev)}
          >
            💬 WhatsApp quote
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default DestinationEventsCitySilo;
