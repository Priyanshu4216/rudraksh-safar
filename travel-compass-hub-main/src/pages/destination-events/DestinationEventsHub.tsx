import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import {
  DestinationEventsShell,
  SITE_URL,
  WHATSAPP_NUMBER,
} from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';
import { HERO_WORDS, PLACES } from '@/data/destinationEventsData';
import { trackDestinationEvent } from '@/lib/analytics';

const DestinationEventsHub: React.FC = () => {
  const { pathname } = useLocation();
  const [region, setRegion] = useState<'all' | 'in' | 'world'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dreamPlace, setDreamPlace] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [showAllPlaces, setShowAllPlaces] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showSeason, setShowSeason] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const extrasGridRef = useRef<HTMLDivElement>(null);
  const whyGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (carouselPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups: (() => void)[] = [];
    [extrasGridRef.current, whyGridRef.current].forEach((g) => {
      if (!g) return;
      let hold = 0;
      let seen = false;

      const pause = () => {
        hold = Date.now() + 6000;
      };
      const events = ['pointerdown', 'touchstart', 'touchmove', 'wheel', 'focusin'];
      events.forEach((ev) => g.addEventListener(ev, pause, { passive: true }));

      const observer = new IntersectionObserver(
        (entries) => {
          seen = entries[0]?.isIntersecting ?? false;
        },
        { threshold: 0.5 }
      );
      observer.observe(g);

      const timer = setInterval(() => {
        if (!seen || Date.now() < hold || !window.matchMedia('(max-width:640px)').matches) return;
        const children = Array.from(g.children) as HTMLElement[];
        if (!children.length) return;
        const x = g.scrollLeft;
        const base = children[0].offsetLeft;
        const next =
          x + g.clientWidth >= g.scrollWidth - 5
            ? null
            : children.find((k) => k.offsetLeft - base > x + 10);
        g.scrollTo({ left: next ? next.offsetLeft - base : 0, behavior: 'smooth' });
      }, 3000);

      cleanups.push(() => {
        events.forEach((ev) => g.removeEventListener(ev, pause));
        observer.disconnect();
        clearInterval(timer);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [carouselPaused]);

  const filteredPlaces = PLACES.filter((p) => {
    const matchesRegion = region === 'all' || p.region === region;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const isFiltered = searchTerm.trim() !== '' || region !== 'all';

  const handleAskSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get('n') || '').trim();
    const msg = String(d.get('m') || '').trim();
    if (!name || !msg) return;

    trackDestinationEvent('de_form_submit', pathname, { form: 'ask_question' });
    const text = `Hi Rudraksh Safar! I'm ${name}. My question: ${msg}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const canonical = `${SITE_URL}/destination-events`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        name: 'Rudraksh Safar',
        url: `${SITE_URL}/`,
        telephone: '+91-92036-50311',
        taxID: '22AGBPC7350G1ZZ',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Shop No. 106, Satya Shanti Complex, near Amantran Hotel, Supela',
          addressLocality: 'Bhilai',
          addressRegion: 'Chhattisgarh',
          postalCode: '490023',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Service',
        serviceType: 'Destination event planning',
        name: 'Destination wedding, pre-wedding, engagement and birthday planning',
        provider: {
          '@type': 'TravelAgency',
          name: 'Rudraksh Safar',
          url: `${SITE_URL}/`,
        },
        areaServed: [
          'India', 'Thailand', 'Indonesia', 'United Arab Emirates', 'Maldives',
          'Sri Lanka', 'Italy', 'Vietnam', 'Turkey', 'Singapore', 'Malaysia',
          'Mauritius', 'Seychelles', 'Oman', 'Qatar', 'Nepal', 'France',
          'Switzerland', 'Spain', 'Greece',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination events', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How early should we book a destination wedding?',
            acceptedAnswer: { '@type': 'Answer', text: 'Aim for 8 to 12 months ahead, especially for winter and auspicious dates. Smaller parties usually need less notice.' },
          },
          {
            '@type': 'Question',
            name: 'What does a destination wedding cost?',
            acceptedAnswer: { '@type': 'Answer', text: 'It depends on place, season, guest count, number of functions and hotel category. We send an itemised quote so you can see each cost.' },
          },
          {
            '@type': 'Question',
            name: 'Can we consult in person in Chhattisgarh?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. Visit our Bhilai office at Shop No. 106, Satya Shanti Complex, near Amantran Hotel, Supela, Bhilai.' },
          },
          {
            '@type': 'Question',
            name: 'Can you plan only a pre-wedding shoot or a single function?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can book a standalone pre-wedding shoot, haldi, sangeet, engagement or birthday celebration.' },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Wedding &amp; Event Planner India | Rudraksh Safar</title>
        <meta
          name="description"
          content="Rudraksh Safar plans destination weddings, pre-wedding shoots, engagements and birthdays in India and abroad. Pick your place and get a free custom plan."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Weddings & Parties by Rudraksh Safar" />
        <meta property="og:description" content="Weddings, pre-weddings, engagements and birthdays in India and abroad." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${SITE_URL}/images/destinations/udaipur.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@700&family=DM+Sans:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <DestinationEventsShell breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Destination events' }]}>
        <style>{`
          .de-ticker {
            overflow: hidden;
            background: var(--ink);
            color: var(--mint);
            padding: 12px 0;
            white-space: nowrap;
            font: 700 1.7rem Caveat, cursive;
            transform: rotate(-1.2deg) scale(1.02);
            display: flex;
            justify-content: flex-start;
          }
          .de-ticker-track {
            display: flex;
            flex-shrink: 0;
            width: max-content;
            animation: de-run 28s linear infinite;
          }
          .de-ticker-track span {
            padding-right: 1.5rem;
          }
          @keyframes de-run {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .de-word { display: inline-block; color: var(--violet); animation: de-pop 0.5s; }
          @keyframes de-pop { from { transform: translateY(0.4em) rotate(6deg); opacity: 0; } }
          .de-tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 22px; }
          .de-tabs button {
            border: 2px solid var(--ink);
            background: #fff;
            color: var(--ink);
            border-radius: 99px;
            padding: 8px 18px;
            min-height: 44px;
            font: 600 1rem "DM Sans", sans-serif;
            cursor: pointer;
          }
          .de-tabs button[aria-pressed="true"] { background: var(--violet); color: #fff; }
          .de-place {
            border-radius: 24px;
            overflow: hidden;
            background: #fff;
            border: 1px solid #ded5f5;
          }
          .de-pic {
            height: 190px;
            position: relative;
            background: linear-gradient(135deg, var(--sun), var(--pink), var(--violet));
            display: grid;
            place-items: center;
            font-size: 3.5rem;
          }
          .de-pic img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s;
          }
          .de-place:hover img { transform: scale(1.07); }
          .de-place-body { padding: 16px; }
          .de-find { max-width: 360px; margin-bottom: 14px; }
          .de-more { display: none; }
          .de-carousel-bar { display: none; }
          @media (max-width: 640px) {
            .de-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 12px !important; }
            .de-cards .de-pic { height: 110px; font-size: 2.5rem; }
            .de-cards .de-place-body { padding: 10px; font-size: 0.85rem; }
            .de-cards h3 { font-size: 1rem; overflow-wrap: anywhere; }
            .de-cards:not(.all) .de-place:nth-child(n+7) { display: none; }
            .de-fold:not(.all) > :not(h2):not(.de-more) { display: none; }
            .de-more { display: block; margin: 14px auto 0; }
            .de-swipe {
              display: flex !important;
              overflow-x: auto;
              scroll-snap-type: x mandatory;
              padding-bottom: 10px;
            }
            .de-swipe > * { flex: 0 0 82%; scroll-snap-align: start; }
            .de-carousel-bar { display: flex; justify-content: flex-end; margin-bottom: 10px; }
          }
        `}</style>

        <header className="de-hero">
          <svg className="de-arch" viewBox="0 0 200 90" aria-hidden="true">
            <path
              pathLength={1}
              d="M10 88V52C10 38 30 38 34 30 46 12 76 24 100 4c24 20 54 8 66 26 4 8 24 8 24 22v36M24 88V55c14-4 16-18 30-22 16-4 30-4 46-16 16 12 30 12 46 16 14 4 16 18 30 22v33"
            />
          </svg>
          <h1>
            Destination weddings &amp; parties,{' '}
            <span key={wordIndex} className="de-word">
              {HERO_WORDS[wordIndex]}
            </span>
          </h1>
          <p>
            Your <strong>destination wedding, pre-wedding shoot, engagement or birthday</strong>, tailor-made by
            Rudraksh Safar in India and abroad. One team handles it all.
          </p>
          <a className="de-btn" href="#plan">
            Plan my event
          </a>{' '}
          <a className="de-btn de-btn-secondary" href="#places">
            Explore places
          </a>
        </header>

        <div className="de-ticker" aria-hidden="true">
          <div className="de-ticker-track">
            <span>Shaadi szn ✦ Birthday glow-up ✦ She said yes ✦ Pre-wedding reels ✦</span>
            <span>Shaadi szn ✦ Birthday glow-up ✦ She said yes ✦ Pre-wedding reels ✦</span>
            <span>Shaadi szn ✦ Birthday glow-up ✦ She said yes ✦ Pre-wedding reels ✦</span>
            <span>Shaadi szn ✦ Birthday glow-up ✦ She said yes ✦ Pre-wedding reels ✦</span>
            <span>Shaadi szn ✦ Birthday glow-up ✦ She said yes ✦ Pre-wedding reels ✦</span>
            <span>Shaadi szn ✦ Birthday glow-up ✦ She said yes ✦ Pre-wedding reels ✦</span>
          </div>
        </div>

        <section id="answer">
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              <strong>What is a destination event planner?</strong> A team that organises your wedding, pre-wedding
              shoot, engagement or birthday away from your home city, including venue, stay, travel, décor, food and
              vendors. Rudraksh Safar plans these in India and abroad.
            </p>
          </div>
          <p className="de-note">
            Last updated: <time dateTime="2026-12-14">14 December 2026</time>
          </p>
        </section>

        <section id="guides">
          <h2>Explore our guides, services &amp; destinations</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>💍 Destination Wedding</h3>
              <p>End-to-end wedding planning, venues, guest rooms, décor and vendor coordination.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/destination-wedding">
                  Explore destination weddings
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>📸 Pre-Wedding Shoot</h3>
              <p>Location scouting, permits, crew, styling and local transport in India &amp; abroad.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/pre-wedding-shoot">
                  Explore pre-wedding shoots
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>✨ Engagement &amp; Proposal</h3>
              <p>Surprise proposal setups, ring ceremony décor, stage, music and photography.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/engagement-proposal">
                  Plan engagement or proposal
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>🎂 Birthday Parties</h3>
              <p>Milestone birthday villas, theme décor, custom cake, DJ and group travel.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/birthday-party">
                  Plan birthday party
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>🌼 Haldi, Mehendi &amp; Sangeet</h3>
              <p>Marigold décor, mehendi artists, choreographer, anchor, dhol and DJ.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/haldi-mehendi-sangeet">
                  Plan pre-wedding functions
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>🥂 Bachelor &amp; Bachelorette</h3>
              <p>Private villas, yacht/club plans, games and safe late-night transfers.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/bachelor-party">
                  Plan bachelor trip
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>📍 From Bhilai, CG</h3>
              <p>Local consultations at Supela, Bhilai, plus group travel for Chhattisgarh guests.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/chhattisgarh/bhilai">
                  Plan from Bhilai
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>📊 Wedding Cost Guide</h3>
              <p>Understand every cost factor—venue, rooms, F&amp;B, décor and travel—before booking.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/destination-wedding-cost-india">
                  Read India cost guide
                </Link>
              </p>
            </article>
          </div>
          <p className="de-note" style={{ marginTop: 18 }}>
            Destination guides:{' '}
            <Link className="de-link" to="/destination-events/goa-wedding">Goa</Link> ·{' '}
            <Link className="de-link" to="/destination-events/udaipur-wedding">Udaipur</Link> ·{' '}
            <Link className="de-link" to="/destination-events/jaipur-wedding">Jaipur</Link> ·{' '}
            <Link className="de-link" to="/destination-events/rishikesh-wedding">Rishikesh</Link> ·{' '}
            <Link className="de-link" to="/destination-events/jim-corbett-wedding">Jim Corbett</Link> ·{' '}
            <Link className="de-link" to="/destination-events/thailand-wedding">Thailand</Link> ·{' '}
            <Link className="de-link" to="/destination-events/bali-wedding">Bali</Link> ·{' '}
            <Link className="de-link" to="/destination-events/sri-lanka-wedding">Sri Lanka</Link>
          </p>
          <p className="de-note">
            Trust &amp; policies:{' '}
            <Link className="de-link" to="/destination-events/event-stories">Event stories</Link> ·{' '}
            <Link className="de-link" to="/destination-events/about">About Rudraksh Safar</Link> ·{' '}
            <Link className="de-link" to="/destination-events/booking-and-cancellation-terms">Booking &amp; cancellation terms</Link> ·{' '}
            <Link className="de-link" to="/destination-events/privacy-policy">Privacy policy</Link>
          </p>
        </section>

        <section id="tailor">
          <h2>Tailor-made, from first call to last dance</h2>
          <p>
            Every event is designed around you: destination, hotel, meals, transfer vehicles, décor and more. We offer
            stays and services for every budget, from smart and simple to full luxury.
          </p>
          <div className="de-grid" style={{ marginTop: 18 }}>
            <article className="de-card">
              <h3>Our in-house crew</h3>
              <p>Event managers, anchors, DJs and support staff who run your celebration from start to finish.</p>
            </article>
            <article className="de-card">
              <h3>Hotel tie-ups</h3>
              <p>Multiple hotel partners across different regions, with options for every budget.</p>
            </article>
            <article className="de-card">
              <h3>Registered business</h3>
              <p>Rudraksh Safar is GST registered (22AGBPC7350G1ZZ) and MSME registered.</p>
            </article>
          </div>
        </section>

        <section id="events">
          <h2>
            What are we celebrating, <span className="script">bestie?</span>
          </h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>💍 Destination wedding</h3>
              <p>
                Venue shortlist, guest travel and rooms, mehendi to vidaai schedule, décor, catering, pandit and vendor
                coordination.
              </p>
            </article>
            <article className="de-card">
              <h3>📸 Pre-wedding shoot</h3>
              <p>Location scouting, permits, photographer and reel creator, outfit plan, makeup and local transport.</p>
            </article>
            <article className="de-card">
              <h3>✨ Engagement</h3>
              <p>Proposal setups, ring ceremony décor, stage, music, dinner and a surprise reveal if you want one.</p>
            </article>
            <article className="de-card">
              <h3>🎂 Birthday</h3>
              <p>Theme parties, milestone trips, villa or beach bookings, cake, DJ, games and group travel.</p>
            </article>
          </div>
        </section>

        <section id="places">
          <h2>
            Pick your <span className="script">dream backdrop</span>
          </h2>
          <label className="de-find">
            Search destinations
            <input
              id="find"
              type="search"
              placeholder="Try Goa or Udaipur"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
          <div className="de-tabs">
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
          <div className={`de-grid de-cards${showAllPlaces || isFiltered ? ' all' : ''}`} id="cards">
            {filteredPlaces.map((place) => (
              <article className="de-place" key={place.name}>
                <div className="de-pic">
                  <span aria-hidden="true">{place.emoji}</span>
                  <img
                    src={place.image}
                    alt={`${place.name} destination event backdrop`}
                    loading="lazy"
                    width={600}
                    height={400}
                    onLoad={(e) => {
                      e.currentTarget.style.display = 'block';
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div className="de-place-body">
                  <h3>{place.name}</h3>
                  <p>{place.description}</p>
                  <p style={{ marginTop: 8 }}>
                    {(() => {
                      const guideMap: Record<string, { to: string; label: string }> = {
                        Goa: { to: '/destination-events/goa-wedding', label: 'Goa wedding guide' },
                        Udaipur: { to: '/destination-events/udaipur-wedding', label: 'Udaipur wedding guide' },
                        Jaipur: { to: '/destination-events/jaipur-wedding', label: 'Jaipur wedding guide' },
                        Rishikesh: { to: '/destination-events/rishikesh-wedding', label: 'Rishikesh wedding guide' },
                        'Jim Corbett': { to: '/destination-events/jim-corbett-wedding', label: 'Jim Corbett guide' },
                        Bali: { to: '/destination-events/bali-wedding', label: 'Bali wedding guide' },
                        Phuket: { to: '/destination-events/thailand-wedding', label: 'Thailand wedding guide' },
                        'Sri Lanka': { to: '/destination-events/sri-lanka-wedding', label: 'Sri Lanka wedding guide' },
                      };
                      const guide = guideMap[place.name];
                      return guide ? (
                        <Link className="de-link" to={guide.to}>
                          {guide.label}
                        </Link>
                      ) : (
                        <a className="de-link" href="#plan" onClick={() => setDreamPlace(place.name)}>
                          Plan in {place.name}
                        </a>
                      );
                    })()}
                  </p>
                </div>
              </article>
            ))}
          </div>
          {!isFiltered && (
            <button
              type="button"
              className="de-btn de-more"
              aria-expanded={showAllPlaces}
              onClick={() => setShowAllPlaces((prev) => !prev)}
            >
              {showAllPlaces ? 'Show less' : 'Show all destinations'}
            </button>
          )}
          {filteredPlaces.length === 0 && (
            <p role="status" style={{ marginTop: 18 }}>
              Destination not found? No problem.{' '}
              <a
                className="de-btn"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDestinationEvent('de_whatsapp_click', pathname, { source: 'search_not_found' })}
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hi Rudraksh Safar! I could not find my destination: ${searchTerm.trim()}. Please help me plan an event there.`
                )}`}
              >
                Message us on WhatsApp
              </a>
            </p>
          )}
        </section>

        <section id="extras">
          <h2>Add-ons that complete the event</h2>
          <div className="de-carousel-bar">
            <button
              type="button"
              className="de-btn de-btn-secondary"
              aria-pressed={carouselPaused}
              onClick={() => setCarouselPaused((p) => !p)}
            >
              {carouselPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
            </button>
          </div>
          <div className="de-grid de-swipe" ref={extrasGridRef}>
            <article className="de-card">
              <h3>🎟️ Guest care</h3>
              <p>Invites, RSVPs, airport pickups, room lists, welcome hampers and visa help.</p>
            </article>
            <article className="de-card">
              <h3>🎨 Look and style</h3>
              <p>Décor, flowers, makeup artist, mehendi artist and outfit styling.</p>
            </article>
            <article className="de-card">
              <h3>🎤 Entertainment</h3>
              <p>DJ, dhol, anchor, choreographer, live band and fireworks where permitted.</p>
            </article>
            <article className="de-card">
              <h3>🍽️ Food and cake</h3>
              <p>Menu tasting, Jain and vegetarian options, live counters and custom cake.</p>
            </article>
            <article className="de-card">
              <h3>🎥 Memories</h3>
              <p>Photography, drone shots where allowed, same-day reels and live streaming.</p>
            </article>
            <article className="de-card">
              <h3>🛡️ Paperwork and safety</h3>
              <p>Venue and shoot permits, music licences, event insurance and medical backup.</p>
            </article>
          </div>
        </section>

        <section id="checklist" className={`de-fold${showChecklist ? ' all' : ''}`}>
          <h2>Your planning checklist</h2>
          <ul className="de-steps">
            <li><strong>9–12 months before:</strong> Budget, guest list, destination, venue and passports.</li>
            <li><strong>6–8 months before:</strong> Planner, photographer, décor theme and save-the-dates.</li>
            <li><strong>3–5 months before:</strong> Travel bookings, outfits, menu, entertainment and permits.</li>
            <li><strong>Final month:</strong> RSVPs, room list, run sheet, payments and weather backup.</li>
          </ul>
          <button
            type="button"
            className="de-btn de-more"
            aria-expanded={showChecklist}
            onClick={() => setShowChecklist((prev) => !prev)}
          >
            {showChecklist ? 'Show less' : 'See the checklist'}
          </button>
        </section>

        <section id="season" className={`de-fold${showSeason ? ' all' : ''}`}>
          <h2>Which place, which month?</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Good months</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Rajasthan (Udaipur, Jaipur)</td><td>October to March</td><td>Palace weddings</td></tr>
                <tr><td>Goa</td><td>November to February</td><td>Beach weddings, birthdays</td></tr>
                <tr><td>Kerala</td><td>October to March</td><td>Backwater ceremonies</td></tr>
                <tr><td>Uttarakhand and Shimla</td><td>March to June, September to November</td><td>Mountain weddings</td></tr>
                <tr><td>Thailand</td><td>November to February</td><td>Resort weddings, parties</td></tr>
                <tr><td>Bali</td><td>April to October</td><td>Villa and clifftop events</td></tr>
                <tr><td>Dubai and Abu Dhabi</td><td>November to March</td><td>Proposals, luxury parties</td></tr>
              </tbody>
            </table>
          </div>
          <button
            type="button"
            className="de-btn de-more"
            aria-expanded={showSeason}
            onClick={() => setShowSeason((prev) => !prev)}
          >
            {showSeason ? 'Show less' : 'See best months'}
          </button>
        </section>

        <section id="why">
          <h2>Book with confidence</h2>
          <div className="de-grid de-swipe" ref={whyGridRef}>
            <article className="de-card">
              <h3>Itemised quote</h3>
              <p>See venue, food, décor, travel and service fee separately.</p>
            </article>
            <article className="de-card">
              <h3>Written agreement</h3>
              <p>Dates, inclusions, payments and cancellation terms in writing.</p>
            </article>
            <article className="de-card">
              <h3>One coordinator</h3>
              <p>A single contact from first call to farewell.</p>
            </article>
            <article className="de-card">
              <h3>Backup plan</h3>
              <p>Weather and vendor alternatives agreed before the event.</p>
            </article>
          </div>
        </section>

        <section id="query">
          <h2>Have a question? Ask us</h2>
          <form onSubmit={handleAskSubmit}>
            <label>
              Your name
              <input name="n" required autoComplete="name" />
            </label>
            <label>
              Your question
              <textarea name="m" rows={4} required />
            </label>
            <button className="de-btn" type="submit">
              Send query on WhatsApp
            </button>
            <p className="de-note">
              <small>Opens WhatsApp. Nothing is sent until you press send there.</small>
            </p>
          </form>
        </section>

        <DestinationQuoteForm defaultPlace={dreamPlace} />

        <section id="faq">
          <h2>Questions we hear often</h2>
          <details>
            <summary>How early should we book a destination wedding?</summary>
            <p>Aim for 8 to 12 months ahead, especially for winter and auspicious dates. Smaller parties usually need less notice.</p>
          </details>
          <details>
            <summary>What does a destination wedding cost?</summary>
            <p>
              It depends on place, season, guest count, number of functions and hotel category. See our{' '}
              <Link className="de-link" to="/destination-events/destination-wedding-cost-india">
                India destination wedding cost guide
              </Link>
              , or request an itemised quote.
            </p>
          </details>
          <details>
            <summary>Can we consult in person in Chhattisgarh?</summary>
            <p>
              Yes. Visit our Bhilai office at Shop No. 106, Satya Shanti Complex, near Amantran Hotel, Supela, Bhilai,
              or view our{' '}
              <Link className="de-link" to="/destination-events/chhattisgarh/bhilai">
                Bhilai destination events page
              </Link>
              .
            </p>
          </details>
          <details>
            <summary>Can you plan only a pre-wedding shoot or a single function?</summary>
            <p>Yes. You can book a standalone pre-wedding shoot, haldi, sangeet, engagement or birthday celebration.</p>
          </details>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default DestinationEventsHub;
