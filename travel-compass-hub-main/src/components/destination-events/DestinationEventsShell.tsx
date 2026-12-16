import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { trackDestinationEvent } from '@/lib/analytics';

export const WHATSAPP_NUMBER = '919203650311';
export const SITE_URL = 'https://rudrakshsafar.com';

export const EVENT_OPTIONS = [
  'Wedding',
  'Pre-wedding shoot',
  'Engagement',
  'Birthday',
  'Haldi',
  'Mehendi',
  'Sangeet',
  'Reception',
  'Bachelor party',
  'Bachelorette',
  'Proposal',
  'Anniversary',
  'Baby shower',
  'Corporate offsite',
];

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface DestinationEventsShellProps {
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
  defaultPlace?: string;
}

export const DestinationEventsShell: React.FC<DestinationEventsShellProps> = ({
  breadcrumbs,
  children,
  defaultPlace = '',
}) => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const { pathname } = useLocation();

  const handleQuickQuoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const eventType = String(d.get('e') || 'Wedding');
    const place = String(d.get('p') || '').trim();
    const when = String(d.get('d') || '').trim();
    if (!place || !when) return;

    trackDestinationEvent('de_whatsapp_click', pathname, {
      source: 'floating_quick_quote',
      event_type: eventType,
    });

    const text = `Hi Rudraksh Safar! I need a quote. Event: ${eventType}. Place: ${place}. When: ${when}.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <Navbar />
      <div className="de-root pt-[88px] sm:pt-[104px]">
        <style>{`
          .de-root {
            --bg: #fffcf8;
            --ink: #2a0f3d;
            --pink: #b80f5e;
            --violet: #5b2280;
            --sun: #d9a441;
            --mint: #bff5df;
            background: var(--bg);
            color: var(--ink);
            font: 16px/1.65 "DM Sans", system-ui, sans-serif;
            overflow-x: hidden;
          }
          .de-root * { box-sizing: border-box; }
          .de-root h1,
          .de-root h2,
          .de-root h3 {
            font-family: "Bricolage Grotesque", system-ui, sans-serif;
            font-weight: 800;
            line-height: 1.08;
            color: var(--ink);
          }
          .de-root h1 { font-size: clamp(2.2rem, 6vw, 4.4rem); letter-spacing: -0.03em; }
          .de-root h2 { font-size: clamp(1.75rem, 4.2vw, 2.75rem); margin-bottom: 16px; }
          .de-root h2::after {
            content: "";
            display: block;
            width: 84px;
            height: 3px;
            margin-top: 10px;
            background: linear-gradient(90deg, var(--sun), var(--pink));
          }
          .de-root h3 { font-size: 1.25rem; }
          .de-root .script {
            font-family: Caveat, cursive;
            color: var(--pink);
            font-size: 1.22em;
            display: inline-block;
          }
          .de-root section,
          .de-root .de-hero {
            padding: 48px max(20px, calc(50% - 540px));
          }
          .de-root .de-crumb {
            padding: 12px max(20px, calc(50% - 540px));
            font-size: 0.95rem;
          }
          .de-root .de-crumb a,
          .de-root a.de-link {
            color: var(--violet);
            font-weight: 600;
            text-decoration: underline;
            text-underline-offset: 3px;
          }
          .de-root .de-hero {
            text-align: center;
            background:
              radial-gradient(circle at 10% 20%, #ffd1e4, transparent 40%),
              radial-gradient(circle at 90% 30%, #dcd0ff, transparent 45%),
              radial-gradient(circle at 50% 100%, #ffe8b5, transparent 45%);
          }
          .de-root .de-hero p { max-width: 660px; margin: 16px auto 26px; }
          .de-root .de-arch { width: min(230px, 65%); margin: 0 auto 12px; fill: none; stroke: var(--sun); stroke-width: 2; }
          .de-root .de-arch path { stroke-dasharray: 1; animation: de-draw 2.4s ease both; }
          @keyframes de-draw { from { stroke-dashoffset: 1; } }
          .de-root .de-btn {
            display: inline-block;
            background: linear-gradient(100deg, var(--ink), var(--violet));
            color: #fff;
            border: 0;
            border-radius: 99px;
            padding: 12px 22px;
            min-height: 44px;
            font: 600 1rem "DM Sans", sans-serif;
            text-decoration: none;
            cursor: pointer;
            box-shadow: 0 8px 20px #b80f5e38;
            transition: transform 0.2s;
          }
          .de-root .de-btn:hover { transform: translate(-2px, -2px); }
          .de-root .de-btn-secondary {
            background: #fff;
            color: var(--ink);
            border: 2px solid var(--ink);
            box-shadow: none;
          }
          .de-root :focus-visible { outline: 3px solid var(--violet); outline-offset: 3px; }
          .de-root .de-grid {
            display: grid;
            gap: 18px;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          }
          .de-root .de-card {
            border: 1px solid var(--sun);
            border-radius: 64px 64px 14px 14px;
            padding: 28px 20px 20px;
            text-align: center;
            background: #fff;
            box-shadow: 0 14px 30px #5b228012;
          }
          .de-root .de-card:nth-child(2) { background: #ffe3ef; }
          .de-root .de-card:nth-child(3) { background: #ebe4ff; }
          .de-root .de-card:nth-child(4) { background: var(--mint); }
          .de-root .de-answer-box {
            background: #f8f2ff;
            border-left: 4px solid var(--violet);
            border-radius: 0 16px 16px 0;
            padding: 18px 20px;
            max-width: 780px;
          }
          .de-root .de-steps { padding-left: 22px; max-width: 720px; list-style: disc; }
          .de-root ol.de-steps { list-style: decimal; }
          .de-root .de-steps li { margin-bottom: 10px; }
          .de-root form { display: grid; gap: 14px; max-width: 560px; }
          .de-root label { font-weight: 600; display: grid; gap: 4px; color: var(--ink); }
          .de-root input,
          .de-root select,
          .de-root textarea {
            font: inherit;
            padding: 12px;
            min-height: 44px;
            border: 2px solid var(--ink);
            border-radius: 14px;
            background: #fff;
            color: var(--ink);
            width: 100%;
          }
          .de-root details { border-bottom: 2px solid #ded5f5; padding: 14px 0; max-width: 780px; }
          .de-root summary { font-weight: 600; cursor: pointer; padding: 4px 0; }
          .de-root table { width: 100%; min-width: 480px; border-collapse: collapse; background: #fff; margin-top: 12px; }
          .de-root th,
          .de-root td { text-align: left; padding: 10px 12px; border: 1px solid #ded5f5; }
          .de-root th { background: #f8f2ff; }
          .de-root .de-plan { background: #fff0d1; }
          .de-root .de-note { font-size: 0.92rem; color: #442b57; margin-top: 8px; }
          .de-root .de-skip { position: absolute; left: -9999px; }
          .de-root .de-skip:focus { left: 12px; top: 96px; z-index: 60; background: #fff; color: var(--ink); padding: 10px 14px; border: 2px solid var(--ink); border-radius: 8px; }
          .de-root .de-wa {
            position: fixed;
            right: 16px;
            bottom: 16px;
            z-index: 40;
            display: grid;
            justify-items: end;
            gap: 10px;
          }
          .de-root .de-wa > .de-btn { background: #0a6b48; }
          .de-root .de-q {
            background: #fff;
            border: 2px solid var(--ink);
            border-radius: 20px;
            padding: 16px;
            width: min(310px, calc(100vw - 32px));
            max-height: 75vh;
            overflow: auto;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
          }
          .de-root .de-q-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
          .de-root .de-q-close {
            width: 34px;
            height: 34px;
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
          .de-root .de-q-close:hover { background: #ffe3ef; }
          @media (prefers-reduced-motion: reduce) {
            .de-root * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
          }
          @media (max-width: 640px) {
            .de-root section,
            .de-root .de-hero { padding: 32px 16px; }
            .de-root .de-hero .de-btn { display: block; margin: 10px auto; max-width: 320px; }
            .de-root form .de-btn { width: 100%; }
            .de-root .de-wa { right: 10px; bottom: calc(10px + env(safe-area-inset-bottom, 0px)); }
          }
        `}</style>

        <a className="de-skip" href="#de-main">
          Skip to main content
        </a>

        <nav aria-label="Breadcrumb" className="de-crumb">
          {breadcrumbs.map((bc, idx) => (
            <React.Fragment key={bc.label}>
              {idx > 0 && ' › '}
              {bc.to ? (
                <Link to={bc.to}>{bc.label}</Link>
              ) : (
                <span aria-current="page">{bc.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <main id="de-main">{children}</main>

        <div className="de-wa">
          {quoteOpen && (
            <form id="de-quick-quote" className="de-q" onSubmit={handleQuickQuoteSubmit}>
              <div className="de-q-head">
                <b>Quick quote on WhatsApp</b>
                <button
                  type="button"
                  className="de-q-close"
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
                <input name="p" required defaultValue={defaultPlace} placeholder="e.g. Goa, Udaipur" />
              </label>
              <label>
                Date or month
                <input name="d" required placeholder="e.g. November 2027" />
              </label>
              <button className="de-btn" type="submit">
                Get my quote
              </button>
              <p className="de-note">Opens WhatsApp. Nothing is sent until you press send there.</p>
            </form>
          )}
          <button
            type="button"
            className="de-btn"
            aria-expanded={quoteOpen}
            aria-controls="de-quick-quote"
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
