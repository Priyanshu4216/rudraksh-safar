import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ALL_DESTINATIONS,
  CATEGORY_COLORS,
  COLLECTIONS,
  MONTH_CARDS,
  VibeCategory,
  waHref,
} from './domesticData';

interface DomesticCollectionsAndCompareProps {
  onSelectCollection: (vibe: VibeCategory) => void;
  onSelectMonth: (month: number) => void;
}

const DomesticCollectionsAndCompare = ({
  onSelectCollection,
  onSelectMonth,
}: DomesticCollectionsAndCompareProps) => {
  const [leadName, setLeadName] = useState('');
  const [leadCity, setLeadCity] = useState('');
  const [leadDest, setLeadDest] = useState(ALL_DESTINATIONS[0]?.name || 'Goa Getaway');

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
      {/* Browse by Interest */}
      <section id="coll" className="dom-section" aria-labelledby="coll-heading">
        <div className="dom-wrap">
          <span className="dom-eyebrow">Browse by interest</span>
          <h2 id="coll-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Pick your <span className="dom-grad">kind of trip</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg">
            Honeymoon, pilgrimage, wildlife, hills or beaches. Tap a collection to filter all
            destinations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {COLLECTIONS.map((col) => (
              <button
                key={col.vibe}
                type="button"
                onClick={() => onSelectCollection(col.vibe)}
                style={{ background: CATEGORY_COLORS[col.vibe] }}
                className="text-left border-2 border-[#1d1b3a] rounded-[28px] p-6 shadow-[5px_5px_0_#1d1b3a] hover:-translate-y-2 hover:-rotate-1 transition cursor-pointer group"
              >
                <i className="not-italic text-4xl block transition group-hover:scale-110 group-hover:rotate-6">
                  {col.emoji}
                </i>
                <b className="font-bricolage text-xl block mt-2 mb-0.5 text-[#1d1b3a]">
                  {col.title}
                </b>
                <span className="text-sm text-[#3d3b5c]">{col.subtitle}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Month-by-Month Planner */}
      <section
        id="months"
        className="dom-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="months-heading"
      >
        <div className="dom-wrap">
          <span className="dom-eyebrow">Month-by-month planner</span>
          <h2 id="months-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Best time to travel in India, <span className="dom-grad">month by month</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg">
            Tap a month to see every destination that suits it.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-7">
            {MONTH_CARDS.map((m) => (
              <button
                key={m.month}
                type="button"
                onClick={() => onSelectMonth(m.month)}
                className="text-left bg-[#fff8f1] border-2 border-[#1d1b3a] rounded-[20px] p-3.5 hover:-translate-y-1 hover:-rotate-1 hover:bg-[#ffd166] transition cursor-pointer"
              >
                <b className="font-bricolage text-lg block text-[#1d1b3a]">{m.name}</b>
                <span className="text-xs sm:text-sm text-[#6b6a85]">{m.spots}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Free Custom Quote Lead Box */}
      <section id="lead" className="dom-section" aria-labelledby="lead-heading">
        <div className="dom-wrap">
          <div className="bg-[#1d1b3a] text-white rounded-[44px] p-7 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-[8px_8px_0_#ff6fae]">
            <div>
              <span className="dom-eyebrow">Free custom quote</span>
              <h2 id="lead-heading" className="text-3xl sm:text-5xl font-extrabold mb-3 text-white">
                Tell us where. <span className="dom-grad">We plan the rest.</span>
              </h2>
              <p className="text-[#cfcdea] text-base sm:text-lg">
                Pick a destination and your name. We open WhatsApp with your request filled in, and
                a travel expert replies with a tailored plan.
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
                placeholder="Departure city (Raipur, Bhilai…)"
                aria-label="Departure city"
                className="w-full px-5 py-3 rounded-full border-2 border-white bg-white text-[#1d1b3a] font-medium mb-3"
              />
              <select
                value={leadDest}
                onChange={(e) => setLeadDest(e.target.value)}
                aria-label="Destination"
                className="w-full px-5 py-3 rounded-full border-2 border-white bg-white text-[#1d1b3a] font-medium mb-3"
              >
                {ALL_DESTINATIONS.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleLeadSubmit}
                className="dom-btn w-full justify-center"
              >
                Get my quote on WhatsApp 💬
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Compare by Interest & Stats */}
      <section
        id="compare"
        className="dom-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="compare-heading"
      >
        <div className="dom-wrap">
          <span className="dom-eyebrow">Compare by interest</span>
          <h2 id="compare-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Which trip <span className="dom-grad">fits you</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">
            <div className="bg-[#d8fbee] border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] hover:-translate-y-1.5 transition">
              <span className="text-4xl block mb-1" aria-hidden="true">
                ⚡
              </span>
              <h3 className="text-2xl font-bold mb-1 text-[#1d1b3a]">Budget &amp; short trips</h3>
              <p className="text-[#3d3b5c] mb-2">Long weekends of 3 to 5 days.</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#1d1b3a]">
                <li>
                  <b>Manali:</b> from ₹9,999, adventure and snow
                </li>
                <li>
                  <b>Goa:</b> from ₹11,999, beaches and nightlife
                </li>
                <li>
                  <b>Haridwar Rishikesh:</b> from ₹9,999, spiritual
                </li>
              </ul>
            </div>

            <div className="bg-[#d9f4ff] border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] hover:-translate-y-1.5 transition">
              <span className="text-4xl block mb-1" aria-hidden="true">
                🧗
              </span>
              <h3 className="text-2xl font-bold mb-1 text-[#1d1b3a]">Adventure &amp; nature</h3>
              <p className="text-[#3d3b5c] mb-2">For thrill-seekers and nature lovers.</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#1d1b3a]">
                <li>
                  <b>Ladakh:</b> high passes and road trips
                </li>
                <li>
                  <b>Spiti Valley:</b> remote landscapes, monasteries
                </li>
                <li>
                  <b>Andaman:</b> diving and pristine beaches
                </li>
              </ul>
            </div>

            <div className="bg-[#ffe0ef] border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] hover:-translate-y-1.5 transition">
              <span className="text-4xl block mb-1" aria-hidden="true">
                🙏
              </span>
              <h3 className="text-2xl font-bold mb-1 text-[#1d1b3a]">Pilgrimage &amp; family</h3>
              <p className="text-[#3d3b5c] mb-2">Comfortable, family-friendly journeys.</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#1d1b3a]">
                <li>
                  <b>Char Dham:</b> the full Yatra
                </li>
                <li>
                  <b>Kashmir:</b> families and couples
                </li>
                <li>
                  <b>Kerala:</b> houseboats and tea gardens
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="font-bricolage text-3xl sm:text-4xl font-extrabold block text-[#1d1b3a]">
                100+
              </b>
              <span className="text-sm text-[#6b6a85]">destinations covered</span>
            </div>
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="font-bricolage text-3xl sm:text-4xl font-extrabold block text-[#1d1b3a]">
                ₹9,999
              </b>
              <span className="text-sm text-[#6b6a85]">starting price</span>
            </div>
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="font-bricolage text-3xl sm:text-4xl font-extrabold block text-[#1d1b3a]">
                4.9★
              </b>
              <span className="text-sm text-[#6b6a85]">154 Google reviews</span>
            </div>
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="font-bricolage text-3xl sm:text-4xl font-extrabold block text-[#1d1b3a]">
                2010
              </b>
              <span className="text-sm text-[#6b6a85]">planning trips since</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Dream Spot CTA */}
      <section className="dom-section" aria-labelledby="how-heading">
        <div className="dom-wrap">
          <span className="dom-eyebrow">How it works</span>
          <h2 id="how-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Tailor-made, <span className="dom-grad">in 4 steps</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg">
            Every itinerary is customizable for your dates, budget, group and interests.
          </p>

          <div className="dom-steps grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            <div className="dom-step bg-white border-2 border-[#1d1b3a] rounded-[28px] p-6 pt-7">
              <h3 className="text-xl font-bold mb-1 text-[#1d1b3a]">Pick a trip</h3>
              <p className="text-sm text-[#6b6a85]">Use the finder or ask us.</p>
            </div>
            <div className="dom-step bg-white border-2 border-[#1d1b3a] rounded-[28px] p-6 pt-7">
              <h3 className="text-xl font-bold mb-1 text-[#1d1b3a]">Share details</h3>
              <p className="text-sm text-[#6b6a85]">Dates, city, group size.</p>
            </div>
            <div className="dom-step bg-white border-2 border-[#1d1b3a] rounded-[28px] p-6 pt-7">
              <h3 className="text-xl font-bold mb-1 text-[#1d1b3a]">Get your quote</h3>
              <p className="text-sm text-[#6b6a85]">Custom plan in about 10 minutes.</p>
            </div>
            <div className="dom-step bg-white border-2 border-[#1d1b3a] rounded-[28px] p-6 pt-7">
              <h3 className="text-xl font-bold mb-1 text-[#1d1b3a]">Travel stress-free</h3>
              <p className="text-sm text-[#6b6a85]">Support from enquiry to return.</p>
            </div>
          </div>

          <div className="bg-[#1d1b3a] text-white rounded-[48px] p-8 sm:p-14 text-center mt-12">
            <h2 className="text-3xl sm:text-5xl font-extrabold mb-3 text-white">
              Can’t find your <span className="dom-grad">dream spot</span>?
            </h2>
            <p className="text-[#cfcdea] max-w-[520px] mx-auto mb-6">
              We’ll build a custom itinerary just for you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={waHref('Hi Rudraksh Safar, I want a custom domestic package')}
                target="_blank"
                rel="noopener noreferrer"
                className="dom-btn"
              >
                Request custom package
              </a>
              <Link to="/chardham-yatra-package" className="dom-btn alt">
                Char Dham Yatra
              </Link>
              <Link to="/domestic-tours/goa" className="dom-btn alt">
                Goa guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DomesticCollectionsAndCompare;
