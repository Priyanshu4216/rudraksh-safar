import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PLACES,
  STATES,
  EVENT_OPTIONS,
  HERO_WORDS,
  getCitiesByStateSlug,
} from '@/data/destinationEventsData';

const WHATSAPP = '919203650311';

const DestinationEvents: React.FC = () => {
  const [region, setRegion] = useState<'all' | 'in' | 'world'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dreamPlace, setDreamPlace] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [showAllPlaces, setShowAllPlaces] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showSeason, setShowSeason] = useState(false);
  const [showCities, setShowCities] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [openStateId, setOpenStateId] = useState<string | null>(null);

  const extrasGridRef = useRef<HTMLDivElement>(null);
  const whyGridRef = useRef<HTMLDivElement>(null);

  // Rotating hero word
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  // Open state details on hash change
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash.startsWith('#state-')) {
        const id = window.location.hash.slice(1);
        setOpenStateId(id);
        setShowCities(true);
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Auto-scroll mobile carousels for #extras and #why
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
  }, []);

  const filteredPlaces = PLACES.filter((p) => {
    const matchesRegion = region === 'all' || p.region === region;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const isFiltered = searchTerm.trim() !== '' || region !== 'all';

  const handlePlanSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Hi Rudraksh Safar! I'm ${d.get('n')}. Event: ${d.get('e')}. Place: ${d.get('p') || 'not decided'}. Guests: ${d.get('g')}.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const handleAskSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Hi Rudraksh Safar! I'm ${d.get('n')}. My question: ${d.get('m')}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const handleQuickQuoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Hi Rudraksh Safar! I need a quote. Event: ${d.get('e')}. Place: ${d.get('p')}. When: ${d.get('d')}.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Destination event planning',
    name: 'Destination wedding, pre-wedding, engagement and birthday planning',
    provider: {
      '@type': 'Organization',
      name: 'Rudraksh Safar',
      url: 'https://www.rudrakshsafar.com/',
    },
    areaServed: [
      'India', 'Thailand', 'Indonesia', 'United Arab Emirates', 'Maldives',
      'Sri Lanka', 'Italy', 'Vietnam', 'Turkey', 'Singapore', 'Malaysia',
      'Mauritius', 'Seychelles', 'Oman', 'Qatar', 'Nepal', 'France',
      'Switzerland', 'Spain', 'Greece',
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rudrakshsafar.com/' },
      { '@type': 'ListItem', position: 2, name: 'Destination events', item: 'https://www.rudrakshsafar.com/destination-events/' },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Wedding &amp; Event Planner in India | Rudraksh Safar</title>
        <meta
          name="description"
          content="Rudraksh Safar plans destination weddings, pre-wedding shoots, engagements and birthdays in India and abroad. Pick your place and get a free custom plan."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href="https://www.rudrakshsafar.com/destination-events/" />
        <meta property="og:title" content="Destination Weddings & Parties by Rudraksh Safar" />
        <meta property="og:description" content="Weddings, pre-weddings, engagements and birthdays in India and abroad." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.rudrakshsafar.com/destination-events/" />
        <meta property="og:image" content="https://www.rudrakshsafar.com/destination-events/images/udaipur.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@700&family=DM+Sans:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Navbar />

      <div className="dest-events-page pt-[88px] sm:pt-[104px]">
        <style>{`
          .dest-events-page {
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
          .dest-events-page * { box-sizing: border-box; }
          .dest-events-page h1,
          .dest-events-page h2,
          .dest-events-page h3 {
            font-family: "Bricolage Grotesque", system-ui, sans-serif;
            font-weight: 800;
            line-height: 1.05;
            color: var(--ink);
          }
          .dest-events-page h1 { font-size: clamp(2.6rem, 8vw, 5.6rem); letter-spacing: -0.03em; }
          .dest-events-page h2 { font-size: clamp(2rem, 5vw, 3.2rem); margin-bottom: 18px; }
          .dest-events-page h2::after {
            content: "";
            display: block;
            width: 90px;
            height: 3px;
            margin-top: 10px;
            background: linear-gradient(90deg, var(--sun), var(--pink));
          }
          .dest-events-page h3 { font-size: 1.35rem; }
          .dest-events-page .script {
            font-family: Caveat, cursive;
            color: var(--pink);
            font-size: 1.25em;
            display: inline-block;
          }
          .dest-events-page section,
          .dest-events-page .de-header {
            padding: 56px max(20px, calc(50% - 540px));
          }
          .dest-events-page .btn {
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
            transition: transform 0.2s;
          }
          .dest-events-page .btn:hover { transform: translate(-2px, -2px) rotate(-1deg); }
          .dest-events-page :focus-visible { outline: 3px solid var(--violet); outline-offset: 3px; }
          .dest-events-page .de-header {
            text-align: center;
            background:
              radial-gradient(circle at 10% 20%, #ffd1e4, transparent 40%),
              radial-gradient(circle at 90% 30%, #dcd0ff, transparent 45%),
              radial-gradient(circle at 50% 100%, #ffe8b5, transparent 45%);
          }
          .dest-events-page .de-header p { max-width: 620px; margin: 18px auto 28px; }
          .dest-events-page .de-word {
            display: inline-block;
            color: var(--violet);
            animation: de-pop 0.5s;
          }
          @keyframes de-pop { from { transform: translateY(0.4em) rotate(6deg); opacity: 0; } }
          .dest-events-page .ticker {
            overflow: hidden;
            background: var(--ink);
            color: var(--mint);
            padding: 12px 0;
            white-space: nowrap;
            font: 700 1.7rem Caveat, cursive;
            transform: rotate(-1.2deg) scale(1.02);
          }
          .dest-events-page .ticker div { display: inline-block; animation: de-run 22s linear infinite; }
          @keyframes de-run { to { transform: translateX(-50%); } }
          .dest-events-page .grid {
            display: grid;
            gap: 18px;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          }
          .dest-events-page .event {
            border: 1px solid var(--sun);
            border-radius: 80px 80px 14px 14px;
            padding: 34px 22px 22px;
            text-align: center;
            background: #fff;
            box-shadow: 0 14px 30px #6a2c9114;
          }
          .dest-events-page .event:nth-child(2) { background: #ffe3ef; }
          .dest-events-page .event:nth-child(3) { background: #ebe4ff; }
          .dest-events-page .event:nth-child(4) { background: var(--mint); }
          .dest-events-page .event a { color: var(--violet); font-weight: 600; text-decoration: underline; }
          .dest-events-page .tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 22px; }
          .dest-events-page .tabs button {
            border: 2px solid var(--ink);
            background: #fff;
            color: var(--ink);
            border-radius: 99px;
            padding: 8px 18px;
            font: 600 1rem "DM Sans", sans-serif;
            cursor: pointer;
          }
          .dest-events-page .tabs button[aria-pressed="true"] { background: var(--violet); color: #fff; }
          .dest-events-page .place {
            border-radius: 24px;
            overflow: hidden;
            background: #fff;
            border: 1px solid #ded5f5;
          }
          .dest-events-page .pic {
            height: 190px;
            position: relative;
            background: linear-gradient(135deg, var(--sun), var(--pink), var(--violet));
            display: grid;
            place-items: center;
            font-size: 4rem;
          }
          .dest-events-page .pic img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s;
          }
          .dest-events-page .place:hover img { transform: scale(1.07); }
          .dest-events-page .place div + div { padding: 16px; }
          .dest-events-page .place a { color: var(--violet); font-weight: 600; text-decoration: underline; }
          .dest-events-page .steps { padding-left: 22px; max-width: 680px; list-style: disc; }
          .dest-events-page ol.steps { list-style: decimal; }
          .dest-events-page .steps li { margin-bottom: 10px; }
          .dest-events-page form { display: grid; gap: 14px; max-width: 560px; }
          .dest-events-page label { font-weight: 600; display: grid; gap: 4px; color: var(--ink); }
          .dest-events-page input,
          .dest-events-page select,
          .dest-events-page textarea {
            font: inherit;
            padding: 12px;
            border: 2px solid var(--ink);
            border-radius: 14px;
            background: #fff;
            color: var(--ink);
            width: 100%;
          }
          .dest-events-page details { border-bottom: 2px solid #ded5f5; padding: 14px 0; max-width: 760px; }
          .dest-events-page summary { font-weight: 600; cursor: pointer; }
          .dest-events-page details a { color: var(--violet); font-weight: 600; text-decoration: underline; }
          .dest-events-page #plan { background: #fff0d1; }
          .dest-events-page .crumb { padding: 10px max(20px, calc(50% - 540px)); font-size: 0.95rem; }
          .dest-events-page .crumb a { color: var(--violet); text-decoration: underline; }
          .dest-events-page details:target { background: #ebe4ff; padding-inline: 10px; border-radius: 8px; }
          .dest-events-page section p { max-width: 760px; margin-top: 10px; }
          .dest-events-page #cities p a { color: var(--violet); text-decoration: underline; }
          .dest-events-page table { width: 100%; min-width: 480px; border-collapse: collapse; background: #fff; margin-top: 12px; }
          .dest-events-page th,
          .dest-events-page td { text-align: left; padding: 10px; border: 1px solid #ded5f5; }
          .dest-events-page #wa {
            position: fixed;
            right: 16px;
            bottom: 16px;
            z-index: 40;
            display: grid;
            justify-items: end;
            gap: 10px;
          }
          .dest-events-page #wa > .btn { background: #0b7a53; }
          .dest-events-page #q {
            background: #fff;
            border: 2px solid var(--ink);
            border-radius: 20px;
            padding: 16px;
            width: min(300px, calc(100vw - 32px));
            max-height: 75vh;
            overflow: auto;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
          }
          .dest-events-page .q-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
          }
          .dest-events-page .q-close {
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
            flex-shrink: 0;
          }
          .dest-events-page .q-close:hover {
            background: #ffe3ef;
          }
          .dest-events-page .city-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 10px;
          }
          .dest-events-page .city-chip {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 99px;
            border: 1px solid #ded5f5;
            background: #fff;
            color: var(--ink);
            font-size: 0.9rem;
            text-decoration: none;
            transition: background 0.15s, border-color 0.15s;
          }
          .dest-events-page .city-chip:hover {
            background: #ebe4ff;
            border-color: var(--violet);
            color: var(--violet);
          }
          .dest-events-page .ico {
            width: 48px;
            height: 48px;
            margin: 0 auto 12px;
            fill: none;
            stroke: var(--pink);
            stroke-width: 2.5;
            stroke-linecap: round;
            stroke-linejoin: round;
          }
          .dest-events-page .arch { width: min(260px, 70%); margin: 0 auto 12px; fill: none; stroke: var(--sun); stroke-width: 2; }
          .dest-events-page .arch path { stroke-dasharray: 1; animation: de-draw 2.4s ease both; }
          @keyframes de-draw { from { stroke-dashoffset: 1; } }
          .dest-events-page .links { display: flex; gap: 18px; }
          .dest-events-page .links a { color: var(--ink); text-decoration: none; font-weight: 600; }
          .dest-events-page .links a:hover { color: var(--violet); }
          .dest-events-page .skip { position: absolute; left: -999px; }
          .dest-events-page .skip:focus { left: 10px; top: 90px; z-index: 50; background: #fff; padding: 8px; }
          .dest-events-page .find { max-width: 360px; margin-bottom: 14px; }
          .dest-events-page .more { display: none; }

          @media (prefers-reduced-motion: reduce) {
            .dest-events-page * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
          }
          @media (max-width: 640px) {
            .dest-events-page section,
            .dest-events-page .de-header { padding: 28px 16px; }
            .dest-events-page .de-subnav { flex-wrap: wrap; padding: 10px 16px; }
            .dest-events-page .links { display: flex; order: 3; width: 100%; gap: 22px; overflow-x: auto; white-space: nowrap; }
            .dest-events-page .links a { padding: 8px 0; }
            .dest-events-page h1 { font-size: 2.4rem; }
            .dest-events-page h2 { font-size: 1.8rem; }
            .dest-events-page .de-header .btn { display: block; margin: 12px auto; max-width: 320px; }
            .dest-events-page .grid { gap: 12px; }
            .dest-events-page #cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .dest-events-page #cards .pic { height: 110px; font-size: 2.6rem; }
            .dest-events-page #cards .place div + div { padding: 10px; font-size: 0.85rem; }
            .dest-events-page #cards h3 { font-size: 1rem; overflow-wrap: anywhere; }
            .dest-events-page .event { border-radius: 44px 44px 14px 14px; padding: 24px 18px 18px; }
            .dest-events-page .tabs { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 6px; }
            .dest-events-page .tabs button { flex: none; min-height: 44px; }
            .dest-events-page .place a,
            .dest-events-page summary { display: block; padding: 8px 0; }
            .dest-events-page form .btn { width: 100%; }
            .dest-events-page #wa { right: 10px; bottom: calc(10px + env(safe-area-inset-bottom, 0px)); }
            .dest-events-page #open { padding: 10px 14px; font-size: 0.9rem; }
            .dest-events-page .grid:not(#cards) {
              display: flex;
              overflow-x: auto;
              scroll-snap-type: x mandatory;
              padding-bottom: 10px;
            }
            .dest-events-page .grid:not(#cards) > * { flex: 0 0 82%; scroll-snap-align: start; }
            .dest-events-page #cards:not(.all) .place:nth-child(n+7) { display: none; }
            .dest-events-page .fold:not(.all) > :not(h2):not(.more) { display: none; }
            .dest-events-page .more { display: block; margin: 14px auto 0; }
          }
        `}</style>

        <a className="skip" href="#events">Skip to content</a>

        <div aria-label="Breadcrumb" role="navigation" className="crumb">
          <Link to="/">Home</Link> › <span aria-current="page">Destination events</span>
        </div>

        <main>
          <header className="de-header">
            <svg className="arch" viewBox="0 0 200 90" aria-hidden="true">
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
            <a className="btn" href="#plan">Plan my event</a>{' '}
            <a className="btn" href="#places">Explore places</a>
          </header>

          <div className="ticker" aria-hidden="true">
            <div>
              Shaadi szn ✦ Birthday glow-up ✦ She said yes ✦ Pre-wedding reels ✦ Shaadi szn ✦ Birthday glow-up ✦ She said
              yes ✦ Pre-wedding reels ✦{' '}
            </div>
          </div>

          <section id="answer">
            <h2>Quick answer</h2>
            <p>
              <strong>What is a destination event planner?</strong> A team that organises your wedding, pre-wedding
              shoot, engagement or birthday away from your home city, including venue, stay, travel, décor, food and
              vendors. Rudraksh Safar plans these in India and abroad.
            </p>
            <p>
              Last updated: <time dateTime="2026-12-14">14 December 2026</time>
            </p>
          </section>

          <section id="tailor">
            <h2>Tailor-made, from first call to last dance</h2>
            <p>
              Every event is designed around you: destination, hotel, meals, transfer vehicles, décor and more. We offer
              stays and services for every budget, from smart and simple to full luxury.
            </p>
            <div className="grid">
              <article className="event">
                <h3>Our in-house crew</h3>
                <p>Event managers, anchors, DJs and support staff who run your celebration from start to finish.</p>
              </article>
              <article className="event">
                <h3>Hotel tie-ups</h3>
                <p>Multiple hotel partners across different regions, with options for every budget.</p>
              </article>
              <article className="event">
                <h3>Registered business</h3>
                <p>Rudraksh Safar is GST registered and MSME registered.</p>
              </article>
            </div>
          </section>

          <section id="events">
            <h2>
              What are we celebrating, <span className="script">bestie?</span>
            </h2>
            <div className="grid">
              <article className="event">
                <h3>💍 Destination wedding</h3>
                <p>
                  Venue shortlist, guest travel and rooms, mehendi to vidaai schedule, décor, catering, pandit and
                  vendor coordination.
                </p>
              </article>
              <article className="event">
                <h3>📸 Pre-wedding shoot</h3>
                <p>Location scouting, permits, photographer and reel creator, outfit plan, makeup and local transport.</p>
              </article>
              <article className="event">
                <h3>✨ Engagement</h3>
                <p>Proposal setups, ring ceremony décor, stage, music, dinner and a surprise reveal if you want one.</p>
              </article>
              <article className="event">
                <h3>🎂 Birthday</h3>
                <p>Theme parties, milestone trips, villa or beach bookings, cake, DJ, games and group travel.</p>
              </article>
            </div>
          </section>

          <section id="more">
            <h2>Every function, handled by one team</h2>
            <div className="grid">
              <article className="event">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="24" r="9" />
                  <path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5" />
                </svg>
                <h3>Haldi</h3>
                <p>Marigold décor, haldi platters, dhol, outfit themes and easy clean-up.</p>
              </article>
              <article className="event">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="24" r="5" />
                  <circle cx="24" cy="11" r="7" />
                  <circle cx="37" cy="24" r="7" />
                  <circle cx="24" cy="37" r="7" />
                  <circle cx="11" cy="24" r="7" />
                </svg>
                <h3>Mehendi</h3>
                <p>Mehendi artists, floral lounges, folk music and snack counters.</p>
              </article>
              <article className="event">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M18 36V10l22-4v26" />
                  <circle cx="12" cy="36" r="6" />
                  <circle cx="34" cy="32" r="6" />
                </svg>
                <h3>Sangeet</h3>
                <p>Stage, sound, lights, choreographer, anchor and DJ.</p>
              </article>
              <article className="event">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M10 8h28L24 25zM24 25v15M15 40h18" />
                </svg>
                <h3>Bachelor and bachelorette</h3>
                <p>Villa, yacht or club plans, games, transfers and safe late-night transport.</p>
              </article>
              <article className="event">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="30" r="13" />
                  <path d="M17 10h14l-7 8z" />
                </svg>
                <h3>Reception and proposal</h3>
                <p>Grand entry, dining, or a private surprise setup with a photographer.</p>
              </article>
              <article className="event">
                <svg className="ico" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M8 20h32v22H8zM6 13h36v7H6zM24 13v29M24 13c-12 0-9-12 0 0 9-12 12 0 0 0" />
                </svg>
                <h3>Anniversary, baby shower, offsite</h3>
                <p>Intimate dinners, family functions and company retreats.</p>
              </article>
            </div>
          </section>

          <section id="packages">
            <h2>Choose your celebration style</h2>
            <div className="grid">
              <article className="event">
                <h3>Essential</h3>
                <p><strong>Small celebrations</strong></p>
                <p>Venue shortlist, vendor booking, event-day coordinator.</p>
                <p><a href="#plan">Ask for Essential pricing</a></p>
              </article>
              <article className="event">
                <h3>Signature</h3>
                <p><strong>Multi-function weddings</strong></p>
                <p>Essential plus décor design, guest travel and rooms, entertainment.</p>
                <p><a href="#plan">Ask for Signature pricing</a></p>
              </article>
              <article className="event">
                <h3>Royal</h3>
                <p><strong>Luxury and overseas events</strong></p>
                <p>Signature plus concierge, rehearsal, dedicated team and films.</p>
                <p><a href="#plan">Ask for Royal pricing</a></p>
              </article>
            </div>
          </section>

          <section id="places">
            <h2>
              Pick your <span className="script">dream backdrop</span>
            </h2>
            <label className="find">
              Search destinations
              <input
                id="find"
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
            <div className={`grid${showAllPlaces || isFiltered ? ' all' : ''}`} id="cards">
              {filteredPlaces.map((place) => (
                <article className="place" key={place.name} data-r={place.region}>
                  <div className="pic">
                    <span>{place.emoji}</span>
                    <img
                      src={place.image}
                      alt={`${place.name}, destination event location`}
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
                    <a
                      href="#plan"
                      onClick={() => setDreamPlace(place.name)}
                    >
                      Plan in {place.name}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            {!isFiltered && (
              <button
                type="button"
                className="btn more"
                aria-expanded={showAllPlaces}
                onClick={() => setShowAllPlaces((prev) => !prev)}
              >
                {showAllPlaces ? 'Show less' : 'Show all destinations'}
              </button>
            )}
            {filteredPlaces.length === 0 && (
              <p id="none" role="status">
                Destination not found? No problem.{' '}
                <a
                  id="nf"
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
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
            <div className="grid" ref={extrasGridRef}>
              <article className="event">
                <h3>🎟️ Guest care</h3>
                <p>Invites, RSVPs, airport pickups, room lists, welcome hampers and visa help.</p>
              </article>
              <article className="event">
                <h3>🎨 Look and style</h3>
                <p>Décor, flowers, makeup artist, mehendi artist and outfit styling.</p>
              </article>
              <article className="event">
                <h3>🎤 Entertainment</h3>
                <p>DJ, dhol, anchor, choreographer, live band and fireworks where permitted.</p>
              </article>
              <article className="event">
                <h3>🍽️ Food and cake</h3>
                <p>Menu tasting, Jain and vegetarian options, live counters and custom cake.</p>
              </article>
              <article className="event">
                <h3>🎥 Memories</h3>
                <p>Photography, drone shots where allowed, same-day reels and live streaming.</p>
              </article>
              <article className="event">
                <h3>🛡️ Paperwork and safety</h3>
                <p>Venue and shoot permits, music licences, event insurance and medical backup.</p>
              </article>
            </div>
            <p>
              Photo spots such as bridges, islands and national parks may limit shoots, drones or private events. We
              check the rules before you book.
            </p>
          </section>

          <section id="checklist" className={`fold${showChecklist ? ' all' : ''}`}>
            <h2>Your planning checklist</h2>
            <ul className="steps">
              <li><strong>9–12 months before:</strong> Budget, guest list, destination, venue and passports.</li>
              <li><strong>6–8 months before:</strong> Planner, photographer, décor theme and save-the-dates.</li>
              <li><strong>3–5 months before:</strong> Travel bookings, outfits, menu, entertainment and permits.</li>
              <li><strong>Final month:</strong> RSVPs, room list, run sheet, payments and weather backup.</li>
            </ul>
            <button
              type="button"
              className="btn more"
              aria-expanded={showChecklist}
              onClick={() => setShowChecklist((prev) => !prev)}
            >
              {showChecklist ? 'Show less' : 'See the checklist'}
            </button>
          </section>

          <section id="query">
            <h2>Have a question? Ask us</h2>
            <form id="ask" onSubmit={handleAskSubmit}>
              <label>
                Your name
                <input name="n" required autoComplete="name" />
              </label>
              <label>
                Your question
                <textarea name="m" rows={4} required />
              </label>
              <button className="btn" type="submit">Send query on WhatsApp</button>
            </form>
          </section>

          <section id="season" className={`fold${showSeason ? ' all' : ''}`}>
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
                  <tr><td>Rajasthan</td><td>October to March</td><td>Palace weddings</td></tr>
                  <tr><td>Goa</td><td>November to February</td><td>Beach weddings, birthdays</td></tr>
                  <tr><td>Kerala</td><td>October to March</td><td>Backwater ceremonies</td></tr>
                  <tr><td>Uttarakhand and Shimla</td><td>March to June, September to November</td><td>Mountain weddings</td></tr>
                  <tr><td>Thailand</td><td>November to February</td><td>Resort weddings, parties</td></tr>
                  <tr><td>Bali</td><td>April to October</td><td>Villa and clifftop events</td></tr>
                  <tr><td>Dubai and Abu Dhabi</td><td>November to March</td><td>Proposals, luxury parties</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              According to{' '}
              <a
                href="https://www.dailymirror.lk/breaking-news/Sri-Lanka-emerges-as-fastest-growing-destination-for-Indian-weddings-Report/108-345530"
                rel="noopener noreferrer"
                target="_blank"
              >
                coverage of WedMeGood’s Destination Wedding Report 2026
              </a>
              , the top Indian wedding locations included Dehradun, Mussoorie, Rishikesh, Shimla and Jim Corbett.
            </p>
            <button
              type="button"
              className="btn more"
              aria-expanded={showSeason}
              onClick={() => setShowSeason((prev) => !prev)}
            >
              {showSeason ? 'Show less' : 'See best months'}
            </button>
          </section>

          <section id="why">
            <h2>Book with confidence</h2>
            <div className="grid" ref={whyGridRef}>
              <article className="event">
                <h3>Itemised quote</h3>
                <p>See venue, food, décor, travel and service fee separately.</p>
              </article>
              <article className="event">
                <h3>Written agreement</h3>
                <p>Dates, inclusions, payments and cancellation terms in writing.</p>
              </article>
              <article className="event">
                <h3>One coordinator</h3>
                <p>A single contact from first call to farewell.</p>
              </article>
              <article className="event">
                <h3>Backup plan</h3>
                <p>Weather and vendor alternatives agreed before the event.</p>
              </article>
            </div>
          </section>

          <section>
            <h2>How it works</h2>
            <ol className="steps">
              <li><strong>Tell us the vibe.</strong> Event type, place, guest count, dates and budget.</li>
              <li><strong>Get your plan.</strong> Venue options and an itemised quote.</li>
              <li><strong>Lock it in.</strong> Confirm with a written agreement and payment schedule.</li>
              <li><strong>Celebrate.</strong> Our team runs the show while you enjoy every moment.</li>
            </ol>
          </section>

          <section id="cities" className={`fold${showCities ? ' all' : ''}`}>
            <h2>Plan from your city</h2>
            <p>
              Choose your state to find your city. Tell us where guests are travelling from and where you want to
              celebrate.
            </p>
            <p>
              {STATES.map((st, idx) => (
                <React.Fragment key={st.id}>
                  {idx > 0 && ' · '}
                  <a
                    href={`#${st.id}`}
                    onClick={() => {
                      setOpenStateId(st.id);
                      setShowCities(true);
                    }}
                  >
                    {st.name}
                  </a>
                </React.Fragment>
              ))}
            </p>
            {STATES.map((st) => {
              const stateCities = getCitiesByStateSlug(st.slug);
              return (
                <details
                  key={st.id}
                  id={st.id}
                  open={openStateId === st.id ? true : undefined}
                >
                  <summary>{st.name}: {st.count} cities</summary>
                  <div className="city-chips">
                    {stateCities.map((c) => (
                      <Link
                        key={c.citySlug}
                        to={`/destination-events/from-${c.citySlug}`}
                        className="city-chip"
                      >
                        {c.cityName}
                      </Link>
                    ))}
                  </div>
                  <p>
                    <a href="#plan">Plan a destination event from {st.name}</a>
                  </p>
                </details>
              );
            })}
            <button
              type="button"
              className="btn more"
              aria-expanded={showCities}
              onClick={() => setShowCities((prev) => !prev)}
            >
              {showCities ? 'Show less' : 'Find your city'}
            </button>
          </section>

          <section id="plan">
            <h2>Get your free event plan</h2>
            <form id="f" onSubmit={handlePlanSubmit}>
              <label>
                Your name
                <input name="n" required autoComplete="name" />
              </label>
              <label>
                Event
                <select name="e">
                  {EVENT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
              <label>
                Dream place
                <input
                  name="p"
                  id="dream"
                  placeholder="Udaipur, Bali, not sure yet"
                  value={dreamPlace}
                  onChange={(e) => setDreamPlace(e.target.value)}
                />
              </label>
              <label>
                Guests
                <input name="g" type="number" min={1} required />
              </label>
              <button className="btn" type="submit">Send on WhatsApp</button>
              <p>
                <small>Your details open in WhatsApp. Nothing is sent until you press send there.</small>
              </p>
            </form>
          </section>

          <section>
            <h2>Questions we hear often</h2>
            <details>
              <summary>How early should we book a destination wedding?</summary>
              <p>Aim for 8 to 12 months ahead, especially for winter and auspicious dates. Smaller parties usually need less notice.</p>
            </details>
            <details>
              <summary>What does a destination wedding cost?</summary>
              <p>It depends on place, season, guest count, number of functions and hotel category. We send an itemised quote so you can see each cost.</p>
            </details>
            <details>
              <summary>Which are the most popular destination wedding places for Indians?</summary>
              <p>Udaipur, Jaipur, Goa, Mussoorie, Rishikesh and Jim Corbett in India. Thailand, Bali and Sri Lanka are popular abroad.</p>
            </details>
            <details>
              <summary>Which is better for a beach wedding, Goa or Thailand?</summary>
              <p>Goa avoids passports and visas for Indian guests. Thailand suits couples who want an overseas resort experience. Compare quotes for your guest count.</p>
            </details>
            <details>
              <summary>What should we share to get an accurate quote?</summary>
              <p>Event type, preferred place, dates, guest count, number of functions and budget range.</p>
            </details>
            <details>
              <summary>Can you plan only haldi, sangeet or a bachelor party?</summary>
              <p>Yes, you can ask for a single function or combine several into one trip.</p>
            </details>
            <details>
              <summary>Do you have options for every budget?</summary>
              <p>Yes. Hotels, meals, vehicles, décor and entertainment are chosen to suit your budget.</p>
            </details>
            <details>
              <summary>Do we need passports and visas for events abroad?</summary>
              <p>Yes, every traveller needs a valid passport, and visa rules differ by country. A legally registered marriage abroad has its own paperwork, so many couples register in India.</p>
            </details>
            <details>
              <summary>Can you plan only a pre-wedding shoot or a birthday?</summary>
              <p>Yes. You can book a single service without a wedding package.</p>
            </details>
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
                    <option key={opt} value={opt}>{opt}</option>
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
              <button className="btn" type="submit">Get my quote</button>
            </form>
          )}
          <button
            type="button"
            className="btn"
            id="open"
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

export default DestinationEvents;
