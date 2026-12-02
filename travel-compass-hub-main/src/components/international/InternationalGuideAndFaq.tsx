import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ALL_INTL_DESTINATIONS,
  EXPLORE_COUNTRIES,
  INDIA_CITIES,
  INTL_FAQS,
  waHref,
} from './internationalData';
import { cityToSlug } from './internationalCityData';

interface InternationalGuideAndFaqProps {
  onSelectCountryQuery: (country: string) => void;
}

const TIMELINE_CARDS = [
  { title: '3–4 months before', desc: 'Choose destination and dates, check passport validity.' },
  { title: '2–3 months before', desc: 'Lock flights and hotels, start the visa process.' },
  { title: '1 month before', desc: 'Forex, insurance and the final itinerary.' },
  { title: '1 week before', desc: 'Documents, packing and airport transfer.' },
];

const VISA_CARDS = [
  { title: '🛂 Visa help', desc: 'Visa-free, on arrival, e-Visa or embassy visas, we guide you.' },
  { title: '📄 Document check', desc: 'Online or in-person verification, wherever you are.' },
  { title: '💱 Forex & currency', desc: 'Currency exchange support and a currency guide.' },
  { title: '✈️ Trip support', desc: 'Flights from your city and 24/7 support while you travel.' },
];

const RELATED_SERVICES = [
  { title: '✈️ Flights', desc: 'Cheapest air tickets from your city', to: '/flight-booking-bhilai' },
  { title: '🛂 Visa', desc: 'Tourist and business visas', to: '/visa-agent-bhilai' },
  { title: '📘 Passport', desc: 'New and renewal', to: '/travel-services/passport-assistance' },
  { title: '🚢 Cruises', desc: 'Domestic and international', to: '/travel-services/cruise-booking' },
  { title: '🇮🇳 Domestic', desc: 'India tour packages', to: '/domestic-packages' },
  { title: '💞 Honeymoon', desc: 'Romantic packages', to: '/honeymoon-packages' },
];

const InternationalGuideAndFaq = ({ onSelectCountryQuery }: InternationalGuideAndFaqProps) => {
  const [leadName, setLeadName] = useState('');
  const [leadCity, setLeadCity] = useState('');
  const [leadDest, setLeadDest] = useState(
    ALL_INTL_DESTINATIONS[0]?.name || 'Phuket Beach Paradise'
  );

  const handleLeadSubmit = () => {
    const n = leadName.trim() || 'a traveller';
    const c = leadCity.trim();
    const msg = `Hi Rudraksh Safar, I am ${n}${
      c ? ` from ${c}` : ''
    }. Please share a custom quote for ${leadDest}.`;
    window.open(waHref(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Planning Timeline */}
      <section
        id="plan"
        className="intl-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="intl-plan-heading"
      >
        <div className="intl-wrap">
          <span className="intl-eyebrow">Planning timeline</span>
          <h2 id="intl-plan-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            When to <span className="intl-grad">start planning</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {TIMELINE_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 shadow-[4px_4px_0_#1d1b3a]"
              >
                <b className="font-bricolage text-lg block text-[#1d1b3a] mb-1">{card.title}</b>
                <span className="text-sm text-[#3d3b5c]">{card.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa & Paperwork */}
      <section id="visa" className="intl-section" aria-labelledby="intl-visa-heading">
        <div className="intl-wrap">
          <span className="intl-eyebrow">Visa &amp; paperwork</span>
          <h2 id="intl-visa-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Hassle-free <span className="intl-grad">visa assistance</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg">
            We handle visa requirements for a smooth journey, from document checks to applications.
            Rules differ by country and change often, so we confirm the current process for your
            passport before booking.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {VISA_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 shadow-[4px_4px_0_#1d1b3a]"
              >
                <b className="font-bricolage text-lg block text-[#1d1b3a] mb-1">{card.title}</b>
                <span className="text-sm text-[#3d3b5c]">{card.desc}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <Link
              to="/travel-services/visa-assistance"
              className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
            >
              Visa assistance centre
            </Link>
            <Link
              to="/currency-guide"
              className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
            >
              International currency guide
            </Link>
            <Link
              to="/travel-services/passport-assistance"
              className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
            >
              Passport help
            </Link>
            <Link
              to="/budget-tour-packages"
              className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
            >
              Budget packages
            </Link>
            <Link
              to="/luxury-packages"
              className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
            >
              Luxury escapes
            </Link>
          </div>
        </div>
      </section>

      {/* Free Custom Quote Lead Box */}
      <section id="lead" className="intl-section !pt-4" aria-labelledby="intl-lead-heading">
        <div className="intl-wrap">
          <div className="bg-[#1d1b3a] text-white rounded-[44px] p-7 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-[8px_8px_0_#6fd3ff]">
            <div>
              <span className="intl-eyebrow">Free custom quote</span>
              <h2
                id="intl-lead-heading"
                className="text-3xl sm:text-5xl font-extrabold mb-3 text-white"
              >
                Tell us where. <span className="intl-grad">We plan the rest.</span>
              </h2>
              <p className="text-[#cfcdea] text-base sm:text-lg">
                Pick a destination and your name. We open WhatsApp with your request filled in, and
                an expert replies with a tailored plan.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="border-2 border-white/35 rounded-full px-3.5 py-1 text-xs sm:text-sm">
                  ⚡ Quote in 10 mins
                </span>
                <span className="border-2 border-white/35 rounded-full px-3.5 py-1 text-xs sm:text-sm">
                  💸 No online payment
                </span>
                <span className="border-2 border-white/35 rounded-full px-3.5 py-1 text-xs sm:text-sm">
                  ⭐ 4.9 on Google
                </span>
                <span className="border-2 border-white/35 rounded-full px-3.5 py-1 text-xs sm:text-sm">
                  🧭 Since 2010
                </span>
              </div>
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
                value={leadCity}
                onChange={(e) => setLeadCity(e.target.value)}
                placeholder="Your city (Delhi, Mumbai, Pune…)"
                aria-label="Departure city"
                className="w-full px-5 py-3 rounded-full border-2 border-white bg-white text-[#1d1b3a] font-medium mb-3"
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
                Get my quote on WhatsApp 💬
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Planning Guide */}
      <section id="guide" className="intl-section" aria-labelledby="intl-guide-heading">
        <div className="intl-wrap">
          <span className="intl-eyebrow">Planning guide</span>
          <h2 id="intl-guide-heading" className="text-3xl sm:text-5xl font-extrabold mb-6">
            How to choose the right <span className="intl-grad">international package</span>
          </h2>

          <div className="space-y-5 max-w-[820px]">
            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">
                Match the trip to the season
              </h3>
              <p className="text-[#3d3b5c]">
                Thailand, Dubai and the Maldives shine from November to March, Bali is best from
                April to October, and Europe peaks in spring and summer. Use the month planner to
                match your dates.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">
                Think about visa and flight time
              </h3>
              <p className="text-[#3d3b5c]">
                Short-haul Asian trips are ideal for first-timers. Europe, Australia and the USA
                need more paperwork and planning, so start earlier.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">
                Compare inclusions, not just price
              </h3>
              <p className="text-[#3d3b5c]">
                Check hotel category, meals, transfers, sightseeing and whether flights and visa
                fees are part of the quote.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">
                Book with a trusted partner
              </h3>
              <p className="text-[#3d3b5c]">
                Rudraksh Safar has planned trips for travellers across India since 2010. Book
                online, on WhatsApp or by phone from any city, with support in Thailand and one
                point of contact from enquiry to return.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Serving All India & Explore by Country */}
      <section
        id="silo"
        className="intl-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="intl-silo-heading"
      >
        <div className="intl-wrap">
          <span className="intl-eyebrow">Serving all India</span>
          <h2 id="intl-silo-heading" className="text-3xl sm:text-5xl font-extrabold mb-4">
            International packages <span className="intl-grad">from your city</span>
          </h2>

          <div className="flex flex-wrap gap-2.5 mt-4">
            {INDIA_CITIES.map((city) => (
              <Link
                key={city}
                to={`/international-packages/from-${cityToSlug(city)}`}
                onClick={() => window.scrollTo(0, 0)}
                className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
              >
                International packages from {city}
              </Link>
            ))}
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold mt-11 mb-4">
            Explore by <span className="intl-grad">country</span>
          </h2>

          <div className="flex flex-wrap gap-2.5">
            {EXPLORE_COUNTRIES.map((country) => (
              <button
                key={country}
                type="button"
                onClick={() => onSelectCountryQuery(country)}
                className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition cursor-pointer"
              >
                {country} tours
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="intl-section intl-faq" aria-labelledby="intl-faq-heading">
        <div className="intl-wrap max-w-[820px]">
          <span className="intl-eyebrow">FAQ</span>
          <h2 id="intl-faq-heading" className="text-3xl sm:text-5xl font-extrabold mb-6">
            International travel, <span className="intl-grad">answered</span>
          </h2>

          {INTL_FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p className="mt-2.5 text-[#3d3b5c]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Services */}
      <section className="intl-section !pt-0 pb-24" aria-labelledby="intl-related-heading">
        <div className="intl-wrap">
          <h2 id="intl-related-heading" className="text-3xl sm:text-5xl font-extrabold mb-6">
            You might also <span className="intl-grad">need</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {RELATED_SERVICES.map((svc) => (
              <Link
                key={svc.to}
                to={svc.to}
                className="bg-white border-2 border-[#1d1b3a] rounded-[22px] p-4.5 hover:bg-[#b79cff] hover:-translate-y-1 transition block"
              >
                <b className="font-bricolage text-lg block text-[#1d1b3a]">{svc.title}</b>
                <span className="text-sm text-[#6b6a85]">{svc.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default InternationalGuideAndFaq;
