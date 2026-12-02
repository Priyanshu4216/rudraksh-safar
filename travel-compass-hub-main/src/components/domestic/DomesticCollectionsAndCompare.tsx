import { useState } from 'react';
import { Link } from 'react-router-dom';
import { waHref } from '@/config/contact';
import {
  ALL_DESTINATIONS,
  CATEGORY_COLORS,
  COLLECTIONS,
  MONTH_CARDS,
  VibeCategory,
} from './domesticData';

interface DomesticCollectionsAndCompareProps {
  onSelectCollection: (vibe: VibeCategory) => void;
  onSelectMonth: (month: number) => void;
}

const STEPS = [
  { num: 1, title: 'Pick a trip', desc: 'Use the finder or ask us.' },
  { num: 2, title: 'Share details', desc: 'Dates, city, group size.' },
  { num: 3, title: 'Get your quote', desc: 'Custom plan in about 10 minutes.' },
  { num: 4, title: 'Travel stress-free', desc: 'Support from enquiry to return.' },
];

const DomesticCollectionsAndCompare = ({
  onSelectCollection,
  onSelectMonth,
}: DomesticCollectionsAndCompareProps) => {
  const [leadName, setLeadName] = useState('');
  const [leadCity, setLeadCity] = useState('');
  const [leadDest, setLeadDest] = useState(ALL_DESTINATIONS[0]?.name ?? 'Goa Getaway');

  const leadMessage = `Hi Rudraksh Safar, I am ${leadName.trim() || 'a traveller'}${
    leadCity.trim() ? ` from ${leadCity.trim()}` : ''
  }. Please share a custom quote for ${leadDest}.`;

  return (
    <>
      {/* Browse by Interest */}
      <section id="coll" className="dom-section" aria-labelledby="coll-heading">
        <div className="dom-wrap">
          <span className="dom-eyebrow">Browse by interest</span>
          <h2 id="coll-heading" className="text-3xl sm:text-5xl font-extrabold mb-2">
            Pick your <span className="dom-grad">kind of trip</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-lg">
            Honeymoon, pilgrimage, wildlife, hills or beaches. Tap a collection to filter all destinations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {COLLECTIONS.map((col) => (
              <button
                key={col.vibe}
                type="button"
                onClick={() => onSelectCollection(col.vibe)}
                style={{ background: CATEGORY_COLORS[col.vibe] }}
                className="group text-left border-2 border-[#1d1b3a] rounded-[28px] p-6 shadow-[5px_5px_0_#1d1b3a] transition-all duration-200 hover:-translate-y-2 hover:-rotate-1 cursor-pointer"
              >
                <span
                  className="text-4xl block transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6"
                  aria-hidden="true"
                >
                  {col.emoji}
                </span>
                <b className="font-bricolage text-xl block mt-2 mb-1 text-[#1d1b3a]">{col.title}</b>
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
          <h2 id="months-heading" className="text-3xl sm:text-5xl font-extrabold mb-2">
            Best time to travel in India, <span className="dom-grad">month by month</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-lg">
            Tap a month to see every destination that suits it.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-7">
            {MONTH_CARDS.map((m) => (
              <button
                key={m.month}
                type="button"
                onClick={() => onSelectMonth(m.month)}
                className="text-left bg-[#fff8f1] border-2 border-[#1d1b3a] rounded-[20px] p-3.5 transition-all duration-200 hover:-translate-y-1.5 hover:-rotate-1 hover:bg-[#ffd166] cursor-pointer"
              >
                <b className="font-bricolage text-lg block text-[#1d1b3a]">{m.name}</b>
                <span className="text-xs text-[#6b6a85]">{m.spots}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Free Custom Quote Box */}
      <section id="lead" className="dom-section" aria-labelledby="lead-heading">
        <div className="dom-wrap">
          <div className="bg-[#1d1b3a] text-white rounded-[44px] p-7 sm:p-14 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-[8px_8px_0_var(--pink)] border-2 border-[#1d1b3a]">
            <div>
              <span className="dom-eyebrow">Free custom quote</span>
              <h2 id="lead-heading" className="text-3xl sm:text-5xl font-extrabold mb-3 text-white">
                Tell us where. <span className="dom-grad">We plan the rest.</span>
              </h2>
              <p className="text-[#cfcdea] text-base sm:text-lg">
                Pick a destination and your name. We open WhatsApp with your request filled in, and a travel
                expert replies with a tailored plan.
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
                className="w-full py-3.5 px-5 rounded-full border-2 border-white font-medium text-base mb-3 bg-white text-[#1d1b3a] outline-none"
              />
              <input
                type="text"
                value={leadCity}
                onChange={(e) => setLeadCity(e.target.value)}
                placeholder="Departure city (Raipur, Bhilai…)"
                aria-label="Departure city"
                className="w-full py-3.5 px-5 rounded-full border-2 border-white font-medium text-base mb-3 bg-white text-[#1d1b3a] outline-none"
              />
              <select
                value={leadDest}
                onChange={(e) => setLeadDest(e.target.value)}
                aria-label="Destination"
                className="w-full py-3.5 px-5 rounded-full border-2 border-white font-medium text-base mb-4 bg-white text-[#1d1b3a] outline-none"
              >
                {ALL_DESTINATIONS.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
              <a
                href={waHref(leadMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="dom-btn w-full justify-center"
              >
                Get my quote on WhatsApp 💬
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Compare by Interest */}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            <div className="border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] bg-[#d8fbee] transition hover:-translate-y-1.5">
              <span className="text-4xl" aria-hidden="true">⚡</span>
              <h3 className="text-2xl font-bold my-2 text-[#1d1b3a]">Budget &amp; short trips</h3>
              <p className="text-[#3d3b5c]">Long weekends of 3 to 5 days.</p>
              <ul className="list-disc pl-5 mt-3 space-y-1 text-[#1d1b3a]">
                <li><b>Manali:</b> from ₹9,999, adventure and snow</li>
                <li><b>Goa:</b> from ₹11,999, beaches and nightlife</li>
                <li><b>Haridwar Rishikesh:</b> from ₹9,999, spiritual</li>
              </ul>
            </div>

            <div className="border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] bg-[#d9f4ff] transition hover:-translate-y-1.5">
              <span className="text-4xl" aria-hidden="true">🧗</span>
              <h3 className="text-2xl font-bold my-2 text-[#1d1b3a]">Adventure &amp; nature</h3>
              <p className="text-[#3d3b5c]">For thrill-seekers and nature lovers.</p>
              <ul className="list-disc pl-5 mt-3 space-y-1 text-[#1d1b3a]">
                <li><b>Ladakh:</b> high passes and road trips</li>
                <li><b>Spiti Valley:</b> remote landscapes, monasteries</li>
                <li><b>Andaman:</b> diving and pristine beaches</li>
              </ul>
            </div>

            <div className="border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] bg-[#ffe0ef] transition hover:-translate-y-1.5">
              <span className="text-4xl" aria-hidden="true">🙏</span>
              <h3 className="text-2xl font-bold my-2 text-[#1d1b3a]">Pilgrimage &amp; family</h3>
              <p className="text-[#3d3b5c]">Comfortable, family-friendly journeys.</p>
              <ul className="list-disc pl-5 mt-3 space-y-1 text-[#1d1b3a]">
                <li><b>Char Dham:</b> the full Yatra</li>
                <li><b>Kashmir:</b> families and couples</li>
                <li><b>Kerala:</b> houseboats and tea gardens</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="block font-bricolage font-extrabold text-4xl text-[#1d1b3a]">100+</b>
              <span className="text-sm text-[#6b6a85]">destinations covered</span>
            </div>
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="block font-bricolage font-extrabold text-4xl text-[#1d1b3a]">₹9,999</b>
              <span className="text-sm text-[#6b6a85]">starting price</span>
            </div>
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="block font-bricolage font-extrabold text-4xl text-[#1d1b3a]">4.9★</b>
              <span className="text-sm text-[#6b6a85]">154 Google reviews</span>
            </div>
            <div className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 text-center shadow-[5px_5px_0_#1d1b3a]">
              <b className="block font-bricolage font-extrabold text-4xl text-[#1d1b3a]">2010</b>
              <span className="text-sm text-[#6b6a85]">planning trips since</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Custom CTA */}
      <section className="dom-section" aria-labelledby="steps-heading">
        <div className="dom-wrap">
          <span className="dom-eyebrow">How it works</span>
          <h2 id="steps-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Tailor-made, <span className="dom-grad">in 4 steps</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-lg">
            Every itinerary is customizable for your dates, budget, group and interests.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-11">
            {STEPS.map((s) => (
              <div
                key={s.num}
                className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-6 pt-8 relative shadow-[5px_5px_0_#1d1b3a]"
              >
                <span
                  className="absolute -top-4 left-5 w-9 h-9 rounded-full bg-[#ff6fae] border-2 border-[#1d1b3a] grid place-items-center font-extrabold text-[#1d1b3a]"
                  aria-hidden="true"
                >
                  {s.num}
                </span>
                <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">{s.title}</h3>
                <p className="text-[#3d3b5c] text-sm sm:text-base">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#1d1b3a] text-white rounded-[44px] p-8 sm:p-14 text-center mt-12 border-2 border-[#1d1b3a] shadow-[8px_8px_0_var(--sky)]">
            <h2 className="text-3xl sm:text-5xl font-extrabold mb-3 text-white">
              Can’t find your <span className="dom-grad">dream spot</span>?
            </h2>
            <p className="text-[#cfcdea] max-w-[520px] mx-auto mb-6 text-lg">
              We’ll build a custom itinerary just for you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                className="dom-btn"
                href={waHref('Hi Rudraksh Safar, I want a custom domestic package')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Request custom package
              </a>
              <Link className="dom-btn alt" to="/chardham-yatra-package">
                Char Dham Yatra
              </Link>
              <Link className="dom-btn alt" to="/domestic-tours/goa">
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
