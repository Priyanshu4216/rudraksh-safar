import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { telHref } from '@/config/contact';

const CRUISE_LINES = [
  'Cordelia Cruises',
  'Royal Caribbean',
  'Costa Cruises',
  'MSC Cruises',
  'Norwegian Cruise Line',
  'Princess Cruises',
  'Celebrity Cruises',
];

const CruiseHero = () => {
  return (
    <>
      {/* Sticky Section Sub-Nav */}
      <div className="cruise-subnav" aria-label="Cruise page sections">
        <div className="cruise-pill">
          <span className="cruise-pill-brand">⚓ Cruise Desk</span>
          <a className="cruise-pill-link" href="#types">
            Cruise types
          </a>
          <a className="cruise-pill-link" href="#planner">
            Planner
          </a>
          <a className="cruise-pill-link" href="#cabins">
            Cabins
          </a>
          <a className="cruise-pill-link" href="#routes">
            Routes
          </a>
          <a className="cruise-pill-link" href="#cities">
            Your city
          </a>
          <a className="cruise-pill-link" href="#faq">
            FAQ
          </a>
          <a className="cruise-btn" href="#planner">
            Plan my cruise
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <header className="cruise-hero">
        <div
          className="cruise-blob"
          style={{ width: 380, height: 380, background: 'var(--pink)', top: -80, left: -100 }}
          aria-hidden="true"
        />
        <div
          className="cruise-blob"
          style={{
            width: 340,
            height: 340,
            background: 'var(--sky)',
            top: 120,
            right: -80,
            animationDelay: '-3s',
          }}
          aria-hidden="true"
        />

        <div className="cruise-wrap grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center relative z-10">
          <div>
            <div className="mb-3">
              <Breadcrumbs
                items={[
                  { label: 'Home', path: '/' },
                  { label: 'Travel Services', path: '/travel-services' },
                  { label: 'Cruise Booking', path: '/travel-services/cruise-booking' },
                ]}
              />
            </div>

            <span className="cruise-eyebrow">⚓ Cruise booking India</span>

            <h1 className="text-4xl sm:text-5xl lg:text-[5rem] font-extrabold mt-2 mb-5 text-[#1d1b3a]">
              Unpack once. <span className="cruise-grad">Wake up</span> somewhere new.
            </h1>

            <p className="text-[#6b6a85] max-w-[620px] text-lg leading-relaxed">
              Your floating resort with stay, meals and entertainment in one booking. Domestic Cordelia sailings or
              international voyages, planned by humans who actually answer WhatsApp.
            </p>

            <div className="flex flex-wrap gap-2 my-6">
              <span className="bg-white border-2 border-[#1d1b3a] rounded-full px-3.5 py-1.5 text-sm font-medium text-[#1d1b3a]">
                ✅ Enquire first
              </span>
              <span className="bg-white border-2 border-[#1d1b3a] rounded-full px-3.5 py-1.5 text-sm font-medium text-[#1d1b3a]">
                💸 No online payment
              </span>
              <span className="bg-white border-2 border-[#1d1b3a] rounded-full px-3.5 py-1.5 text-sm font-medium text-[#1d1b3a]">
                ⚡ Custom quote in 10 mins
              </span>
              <span className="bg-white border-2 border-[#1d1b3a] rounded-full px-3.5 py-1.5 text-sm font-medium text-[#1d1b3a]">
                ⭐ 4.9 · 154 Google reviews
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <a className="cruise-btn" href="#planner">
                Build my cruise ✨
              </a>
              <a className="cruise-btn alt" href={telHref()}>
                Call an expert
              </a>
            </div>
          </div>

          {/* Animated SVG Cruise Stage */}
          <div className="cruise-stage" aria-hidden="true">
            <div className="cruise-sun" />
            <svg className="cruise-ship" viewBox="0 0 400 240">
              <path d="M30 150h340l-40 60H80z" fill="#1d1b3a" />
              <rect x="60" y="110" width="280" height="40" rx="8" fill="#fff" stroke="#1d1b3a" strokeWidth="4" />
              <rect x="100" y="70" width="200" height="40" rx="8" fill="#ffe0ef" stroke="#1d1b3a" strokeWidth="4" />
              <rect x="150" y="34" width="100" height="36" rx="8" fill="#d9f4ff" stroke="#1d1b3a" strokeWidth="4" />
              <rect x="185" y="6" width="30" height="28" rx="6" fill="#ff6fae" stroke="#1d1b3a" strokeWidth="4" />
              <g fill="#1d1b3a">
                <circle cx="90" cy="130" r="7" />
                <circle cx="130" cy="130" r="7" />
                <circle cx="170" cy="130" r="7" />
                <circle cx="210" cy="130" r="7" />
                <circle cx="250" cy="130" r="7" />
                <circle cx="290" cy="130" r="7" />
              </g>
            </svg>
            <span className="cruise-sticker" style={{ top: '18%', left: 0 }}>
              🍹 all meals in
            </span>
            <span className="cruise-sticker" style={{ top: '56%', right: 0, animationDelay: '-2s' }}>
              🌅 sunset deck
            </span>
            <span className="cruise-sticker" style={{ top: '74%', left: '6%', animationDelay: '-4s' }}>
              🎢 water park
            </span>
            <div className="cruise-waves">
              <svg viewBox="0 0 1200 110" preserveAspectRatio="none">
                <path d="M0 50c100-40 200-40 300 0s200 40 300 0 200-40 300 0 200 40 300 0v60H0z" fill="#6fd3ff" />
              </svg>
              <svg viewBox="0 0 1200 110" preserveAspectRatio="none">
                <path d="M0 60c100 30 200 30 300 0s200-30 300 0 200 30 300 0 200-30 300 0v50H0z" fill="#b79cff" />
              </svg>
            </div>
          </div>
        </div>

        {/* Cruise Lines Marquee */}
        <div className="cruise-marq" aria-label="Supported cruise lines">
          <div className="cruise-track">
            {[...CRUISE_LINES, ...CRUISE_LINES].map((brand, idx) => (
              <span key={`${brand}-${idx}`}>{brand}</span>
            ))}
          </div>
        </div>
      </header>
    </>
  );
};

export default CruiseHero;
