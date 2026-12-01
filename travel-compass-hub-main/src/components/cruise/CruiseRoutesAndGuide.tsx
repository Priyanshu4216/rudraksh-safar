import { Link } from 'react-router-dom';
import { CONTACT, telHref, waHref } from '@/config/contact';

const SEASONS = [
  { title: '🌤️ Oct to Mar', desc: 'Peak cruising weather, book early.' },
  { title: '🎒 School holidays', desc: 'Family sailings fill fast.' },
  { title: '💞 Festive & wedding season', desc: 'Honeymoon cabins go first.' },
];

const ROUTE_LINKS = [
  { label: 'Cordelia Cruise booking', to: '#planner', isAnchor: true },
  { label: 'International cruise packages', to: '/international-packages', isAnchor: false },
  { label: 'Honeymoon cruise', to: '/honeymoon-packages', isAnchor: false },
  { label: 'Family cruise', to: '/family-packages', isAnchor: false },
  { label: 'First-time cruise guide', to: '/faqs/cruise-booking', isAnchor: false },
];

export const CRUISE_GLOSSARY = [
  { term: 'Interior cabin', def: 'No window, lowest fare category.' },
  { term: 'Ocean view', def: 'A window to the sea.' },
  { term: 'Balcony', def: 'Private outdoor space on the cabin.' },
  { term: 'Embarkation', def: 'Boarding day at the departure port.' },
  { term: 'Shore excursion', def: 'Optional guided trip at a port.' },
  { term: 'Port charges', def: 'Fees for docking, usually in the fare.' },
];

const CITIES = ['Raipur', 'Bhilai', 'Durg', 'Bilaspur', 'Rajnandgaon'];

const CITY_CLUSTER_LINKS = [
  { label: 'Visa assistance', to: '/travel-services/visa-assistance' },
  { label: 'Passport help', to: '/travel-services/passport-assistance' },
  { label: 'International tours', to: '/international-packages' },
  { label: 'Honeymoon packages', to: '/honeymoon-packages' },
  { label: 'Family packages', to: '/family-packages' },
  { label: 'Travel agent Bhilai', to: '/travel-agent-bhilai' },
];

export const CRUISE_FAQS = [
  {
    q: 'Is a cruise holiday suitable for first-time travellers?',
    a: 'Yes. Everything is organised for you: stay, meals and entertainment. We help you pick a short, beginner-friendly route and cabin.',
  },
  {
    q: 'Are cruise holidays good for families?',
    a: 'Yes. Most ships have kids’ clubs, water slides, shows and varied dining, so every age group stays busy.',
  },
  {
    q: 'Do cruise packages include food and accommodation?',
    a: 'Usually your cabin, main meals, entertainment and port charges are included. Shore excursions, specialty dining and spa are optional extras.',
  },
  {
    q: 'Do I need a passport or visa for a cruise?',
    a: 'Domestic cruises between Indian ports generally need valid ID. International cruises need a passport and, depending on ports, visas. We assist with documentation.',
  },
  {
    q: 'Is cruise travel expensive?',
    a: 'Pricing depends on route, season and cabin type. Because stay, meals and entertainment are bundled, cruises often compare well with land holidays.',
  },
  {
    q: 'Which cruise is best for a honeymoon?',
    a: 'Balcony cabins or suites with couple dining and spa options work best. We shortlist ships and sailing dates that suit your budget.',
  },
  {
    q: 'When is the best time to book a cruise from India?',
    a: 'Booking early gives better cabin choice and fares, especially for school holidays, festive weeks and winter sailings.',
  },
  {
    q: 'Can you help with flights and transfers to the departure port?',
    a: 'Yes. We can arrange flights, trains and cabs from Raipur, Bhilai, Durg and nearby cities to the port.',
  },
];

const RELATED_SERVICES = [
  { title: '✈️ Flights', desc: 'Cheapest air tickets from Raipur', to: '/flight-booking-bhilai' },
  { title: '🚆 Trains', desc: 'Tatkal and sleeper tickets', to: '/train-booking-bhilai' },
  { title: '🚕 Cabs', desc: 'Airport drops and outstation', to: '/travel-services/cab-rental' },
  { title: '🛂 Visa', desc: 'Tourist and business visas', to: '/visa-agent-bhilai' },
];

const CruiseRoutesAndGuide = () => {
  return (
    <>
      {/* Routes & Ports */}
      <section id="routes" className="cruise-section" aria-labelledby="routes-heading">
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Routes &amp; ports</span>
          <h2 id="routes-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Where do cruises <span className="cruise-grad">sail from</span>?
          </h2>
          <p className="text-[#6b6a85] max-w-[650px] text-lg">
            Popular Indian departure ports include Mumbai, Goa, Kochi and Chennai. Sailings vary by season, so
            we confirm live dates before you book, then plan your flight or train to the port.
          </p>

          <div className="cruise-card p-5 mt-8">
            <svg
              viewBox="0 0 800 260"
              className="w-full h-auto block"
              role="img"
              aria-label="Cruise route map from Mumbai to Goa, Kochi, Lakshadweep and Singapore"
            >
              <rect width="800" height="260" rx="16" fill="#d9f4ff" />
              <path d="M0 40c120-30 240 30 360 0s240 30 440 0v-40H0z" fill="#fff" opacity="0.6" />
              <path
                className="cruise-dash"
                d="M150 70C170 120 180 150 220 175S320 200 420 200"
                fill="none"
                stroke="#ff6fae"
                strokeWidth="4"
              />
              <path
                className="cruise-dash"
                d="M220 175C300 120 500 110 640 150"
                fill="none"
                stroke="#b79cff"
                strokeWidth="4"
              />
              <g fontFamily="DM Sans, sans-serif" fontWeight="700" fontSize="15" fill="#1d1b3a">
                <circle cx="150" cy="70" r="9" fill="#ffd166" stroke="#1d1b3a" strokeWidth="3" />
                <text x="166" y="68">Mumbai</text>
                <circle cx="190" cy="140" r="9" fill="#7be8c4" stroke="#1d1b3a" strokeWidth="3" />
                <text x="206" y="138">Goa</text>
                <circle cx="220" cy="175" r="9" fill="#ff6fae" stroke="#1d1b3a" strokeWidth="3" />
                <text x="236" y="190">Kochi</text>
                <circle cx="420" cy="200" r="9" fill="#6fd3ff" stroke="#1d1b3a" strokeWidth="3" />
                <text x="436" y="220">Lakshadweep</text>
                <circle cx="640" cy="150" r="9" fill="#b79cff" stroke="#1d1b3a" strokeWidth="3" />
                <text x="656" y="146">Singapore / SE Asia</text>
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6">
            {SEASONS.map((s) => (
              <div
                key={s.title}
                className="border-2 border-[#1d1b3a] rounded-[22px] p-4"
                style={{ background: 'linear-gradient(160deg, #fff, #e9e0ff)' }}
              >
                <b className="block font-bricolage text-lg text-[#1d1b3a]">{s.title}</b>
                <span className="text-sm text-[#3d3b5c]">{s.desc}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 mt-6">
            {ROUTE_LINKS.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.to}
                  className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] transition"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] transition"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* Cruise ABC Glossary & Checklist */}
      <section id="guide" className="cruise-section pt-4" aria-labelledby="glossary-heading">
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Cruise ABC</span>
          <h2 id="glossary-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Cruise words, <span className="cruise-grad">decoded</span>
          </h2>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-7">
            {CRUISE_GLOSSARY.map((item) => (
              <div
                key={item.term}
                className="bg-white border-2 border-[#1d1b3a] rounded-[20px] p-4 shadow-[3px_3px_0_#1d1b3a]"
              >
                <dt className="font-bold text-[#1d1b3a]">{item.term}</dt>
                <dd className="text-sm text-[#6b6a85] mt-0.5">{item.def}</dd>
              </div>
            ))}
          </dl>

          <div className="bg-[#fff3c4] border-2 border-[#1d1b3a] rounded-[28px] p-6 sm:p-7 shadow-[6px_6px_0_#1d1b3a] mt-7 text-[#1d1b3a]">
            <b className="font-bricolage text-lg block mb-1">Pre-cruise checklist ✅</b>
            <p className="text-sm sm:text-base">
              Valid passport (international) or ID (domestic) · visa if the ports need one · travel insurance ·
              medicines · light layers for evenings · port-day comfortable shoes · printed boarding documents.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-white border-2 border-dashed border-[#1d1b3a] rounded-[22px] p-5 mt-7">
            <span
              className="w-14 h-14 rounded-full border-2 border-[#1d1b3a] grid place-items-center text-2xl shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--pink), var(--sky))' }}
              aria-hidden="true"
            >
              🧭
            </span>
            <div className="mr-auto">
              <b className="font-bricolage text-[#1d1b3a] block">
                Planned by the {CONTACT.brandName} cruise desk
              </b>
              <span className="text-sm text-[#6b6a85]">
                Travel agent since 2010 · 4.9★ from 154 Google reviews · Last updated December 2026
              </span>
            </div>
            <Link to="/about-rudraksh-safar" className="cruise-btn alt">
              About us
            </Link>
          </div>
        </div>
      </section>

      {/* Local City Hub */}
      <section
        id="cities"
        className="cruise-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="cities-heading"
      >
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Cruise agent near you</span>
          <h2 id="cities-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Booking from <span className="cruise-grad">your city</span>?
          </h2>
          <p className="text-[#6b6a85] max-w-[650px] text-lg">
            We plan the full journey from home: train or flight to the departure port, cruise, visa help and
            return. Pick your city for local departures and support.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mt-7">
            {CITIES.map((city) => (
              <a
                key={city}
                href={waHref(`Hi Rudraksh Safar, I want to book a cruise package from ${city}. Please share options.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-[#1d1b3a] rounded-[22px] p-5 shadow-[4px_4px_0_#1d1b3a] transition-all duration-200 hover:-translate-y-1.5 hover:-rotate-1 hover:bg-[#ffd166] block"
              >
                <b className="block font-bricolage text-xl text-[#1d1b3a]">{city}</b>
                <span className="text-sm text-[#6b6a85]">Cruise packages from {city} →</span>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 mt-6">
            {CITY_CLUSTER_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="cruise-section bg-white border-b-2 border-[#1d1b3a]"
        aria-labelledby="faq-heading"
      >
        <div className="cruise-wrap max-w-[820px]">
          <span className="cruise-eyebrow">FAQ</span>
          <h2 id="faq-heading" className="text-3xl sm:text-5xl font-extrabold mb-7">
            Cruise questions, <span className="cruise-grad">answered</span>
          </h2>

          <div className="space-y-3">
            {CRUISE_FAQS.map((item) => (
              <details
                key={item.q}
                className="group bg-white border-2 border-[#1d1b3a] rounded-[22px] px-6 py-4 transition open:bg-[#fff3c4] open:shadow-[4px_4px_0_#1d1b3a]"
              >
                <summary className="font-bricolage font-bold text-lg text-[#1d1b3a] cursor-pointer list-none flex justify-between items-center gap-4">
                  <span>{item.q}</span>
                  <span
                    className="text-2xl leading-none transition-transform duration-200 group-open:rotate-45 shrink-0"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-[#3d3b5c] text-base">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services + Dark CTA Banner */}
      <section className="cruise-section" aria-labelledby="related-heading">
        <div className="cruise-wrap">
          <h2 id="related-heading" className="text-3xl sm:text-5xl font-extrabold mb-2">
            You might also <span className="cruise-grad">need</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-7">
            {RELATED_SERVICES.map((svc) => (
              <Link
                key={svc.to}
                to={svc.to}
                className="bg-white border-2 border-[#1d1b3a] rounded-[22px] p-5 transition-all duration-200 hover:bg-[#b79cff] hover:-translate-y-1 block shadow-[4px_4px_0_#1d1b3a]"
              >
                <b className="block font-bricolage text-lg text-[#1d1b3a]">{svc.title}</b>
                <span className="text-sm text-[#6b6a85]">{svc.desc}</span>
              </Link>
            ))}
          </div>

          <div className="mt-12 bg-[#1d1b3a] text-white rounded-[42px] p-8 sm:p-16 text-center border-2 border-[#1d1b3a] shadow-[8px_8px_0_var(--pink)]">
            <h2 className="text-3xl sm:text-5xl font-extrabold mb-3 text-white">
              Ready to <span className="cruise-grad">set sail</span>?
            </h2>
            <p className="text-[#cfcdea] max-w-[520px] mx-auto mb-7 text-lg">
              Tell us your dates and group size. No online payment, just a custom quote.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                className="cruise-btn"
                href={waHref('Hi, help me book a cruise')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
              <a className="cruise-btn alt" href={telHref()}>
                Call {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CruiseRoutesAndGuide;
