import { useState } from 'react';
import {
  ALL_INTL_DESTINATIONS,
  CATEGORY_COLORS,
  CUSTOM_FEATURES,
  INTL_COLLECTIONS,
  INTL_MONTH_CARDS,
  IntlVibeCategory,
  SEASON_LABELS,
  waHref,
} from './internationalData';

interface InternationalShowcaseAndBuilderProps {
  onSelectCollection: (vibe: IntlVibeCategory) => void;
  onSelectMonth: (month: number) => void;
}

const TRAVELLER_OPTS = ['1', '2', '3–4', '5+'];
const TRANSPORT_OPTS = [
  'Flights from my city',
  'Flights + private cabs',
  'Trains + flights',
  'I will arrange myself',
];
const STAY_OPTS = ['Budget 3★', 'Comfort 4★', 'Luxury 5★', 'Villas & resorts'];
const SIGHTSEEING_OPTS = [
  'Private car & guide',
  'Small group tours',
  'Mix of both',
  'Free & easy',
];
const MEALS_OPTS = ['Breakfast only', 'Half board', 'Indian food focus', 'Full board'];
const EXTRAS_OPTS = [
  'Visa help',
  'Forex',
  'Travel insurance',
  'SIM / eSIM',
  'Airport transfers',
  'Special occasion setup',
];

const InternationalShowcaseAndBuilder = ({
  onSelectCollection,
  onSelectMonth,
}: InternationalShowcaseAndBuilderProps) => {
  const [cbDest, setCbDest] = useState(ALL_INTL_DESTINATIONS[0]?.name || 'Phuket Beach Paradise');
  const [cbTravellers, setCbTravellers] = useState(0);
  const [cbTransport, setCbTransport] = useState(0);
  const [cbStay, setCbStay] = useState(0);
  const [cbSightseeing, setCbSightseeing] = useState(0);
  const [cbMeals, setCbMeals] = useState(0);
  const [cbExtras, setCbExtras] = useState<string[]>([]);

  const defaultIdxA = Math.max(
    0,
    ALL_INTL_DESTINATIONS.findIndex((d) => d.name === 'Thailand Explorer')
  );
  const defaultIdxB = Math.max(
    0,
    ALL_INTL_DESTINATIONS.findIndex((d) => d.name === 'Bali Paradise')
  );
  const [cmpIdxA, setCmpIdxA] = useState(defaultIdxA);
  const [cmpIdxB, setCmpIdxB] = useState(defaultIdxB);

  const toggleExtra = (extra: string) => {
    setCbExtras((prev) =>
      prev.includes(extra) ? prev.filter((item) => item !== extra) : [...prev, extra]
    );
  };

  const customMessage = `Hi Rudraksh Safar, I want a tailor-made trip to ${cbDest}. Travellers: ${
    TRAVELLER_OPTS[cbTravellers]
  }. Transport: ${TRANSPORT_OPTS[cbTransport]}. Stay: ${STAY_OPTS[cbStay]}. Sightseeing: ${
    SIGHTSEEING_OPTS[cbSightseeing]
  }. Meals: ${MEALS_OPTS[cbMeals]}. Extras: ${
    cbExtras.length ? cbExtras.join(', ') : 'none'
  }. Please share a custom quote.`;

  const destA = ALL_INTL_DESTINATIONS[cmpIdxA] || ALL_INTL_DESTINATIONS[0];
  const destB = ALL_INTL_DESTINATIONS[cmpIdxB] || ALL_INTL_DESTINATIONS[1];

  const compareRows = [
    ['Country', destA.country, destB.country],
    ['Best time', SEASON_LABELS[destA.season], SEASON_LABELS[destB.season]],
    [
      'Trip length',
      destA.duration || `${destA.stay} suggested`,
      destB.duration || `${destB.stay} suggested`,
    ],
    ['Currency', destA.currency, destB.currency],
    ['Visa', destA.visa || 'We guide you', destB.visa || 'We guide you'],
    [
      'Starting price',
      destA.price ? `₹${destA.price.toLocaleString('en-IN')}` : 'On request',
      destB.price ? `₹${destB.price.toLocaleString('en-IN')}` : 'On request',
    ],
    ['Highlights', destA.highlights.join(', '), destB.highlights.join(', ')],
    ['Ideal for', destA.idealFor, destB.idealFor],
  ];

  return (
    <>
      {/* Quick Answers */}
      <section id="qa" className="intl-section !pb-3" aria-labelledby="intl-qa-heading">
        <div className="intl-wrap">
          <span className="intl-eyebrow">Quick answers</span>
          <h2 id="intl-qa-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Best international trips <span className="intl-grad">for Indians</span>
          </h2>

          <div className="bg-[#fff3c4] border-2 border-[#1d1b3a] rounded-[28px] p-6 sm:p-8 shadow-[6px_6px_0_#1d1b3a] mt-6 space-y-2 text-[#1d1b3a]">
            <p>
              <b>First-timers:</b> Thailand, Dubai, Singapore and Nepal. Short flights and simple
              planning.
            </p>
            <p>
              <b>Honeymoon:</b> Maldives, Bali, Mauritius, Seychelles and Paris.
            </p>
            <p>
              <b>Families:</b> Singapore, Malaysia, Dubai, Hong Kong and Switzerland.
            </p>
            <p>
              <b>Budget:</b> Thailand, Nepal, Vietnam, Sri Lanka and Bhutan.
            </p>
            <p>
              <b>Adventure:</b> New Zealand, Nepal, Lapland and Peru.
            </p>
            <p>
              <b>Luxury:</b> Maldives, Dubai, Abu Dhabi and Switzerland.
            </p>
          </div>
        </div>
      </section>

      {/* Which International Trip is Right for You */}
      <section
        id="pick"
        className="intl-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="intl-pick-heading"
      >
        <div className="intl-wrap">
          <span className="intl-eyebrow">Not sure?</span>
          <h2 id="intl-pick-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Which international trip is <span className="intl-grad">right for you</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">
            <div className="bg-[#d8fbee] border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] hover:-translate-y-1.5 transition">
              <span className="text-4xl block mb-1" aria-hidden="true">
                🧳
              </span>
              <h3 className="text-2xl font-bold mb-1 text-[#1d1b3a]">First-time travellers</h3>
              <p className="text-[#3d3b5c] mb-2">Easy visas and short flights.</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#1d1b3a]">
                <li>
                  <b>Thailand:</b> budget-friendly, visa-easy
                </li>
                <li>
                  <b>Dubai:</b> modern, Hindi widely spoken
                </li>
                <li>
                  <b>Nepal:</b> close and affordable
                </li>
              </ul>
            </div>

            <div className="bg-[#d9f4ff] border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] hover:-translate-y-1.5 transition">
              <span className="text-4xl block mb-1" aria-hidden="true">
                💰
              </span>
              <h3 className="text-2xl font-bold mb-1 text-[#1d1b3a]">Best budget trips</h3>
              <p className="text-[#3d3b5c] mb-2">Most value for money.</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#1d1b3a]">
                <li>
                  <b>Thailand Explorer:</b> from ₹18,999
                </li>
                <li>
                  <b>Nepal:</b> from ₹24,999
                </li>
                <li>
                  <b>Malaysia:</b> from ₹28,999
                </li>
              </ul>
            </div>

            <div className="bg-[#ffe0ef] border-2 border-[#1d1b3a] rounded-[28px] p-7 shadow-[5px_5px_0_#1d1b3a] hover:-translate-y-1.5 transition">
              <span className="text-4xl block mb-1" aria-hidden="true">
                💎
              </span>
              <h3 className="text-2xl font-bold mb-1 text-[#1d1b3a]">Luxury &amp; honeymoon</h3>
              <p className="text-[#3d3b5c] mb-2">Premium and private.</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[#1d1b3a]">
                <li>
                  <b>Maldives:</b> water villas
                </li>
                <li>
                  <b>Bali:</b> pool villas
                </li>
                <li>
                  <b>Mauritius &amp; Singapore:</b> beaches and city luxury
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Interest */}
      <section id="coll" className="intl-section" aria-labelledby="intl-coll-heading">
        <div className="intl-wrap">
          <span className="intl-eyebrow">Browse by interest</span>
          <h2 id="intl-coll-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Pick your <span className="intl-grad">kind of trip</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg">
            Tap a collection to filter all destinations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {INTL_COLLECTIONS.map((col) => (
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
        className="intl-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="intl-months-heading"
      >
        <div className="intl-wrap">
          <span className="intl-eyebrow">Month-by-month planner</span>
          <h2 id="intl-months-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Best time to travel abroad, <span className="intl-grad">month by month</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg">
            Tap a month to see every destination that suits it.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-7">
            {INTL_MONTH_CARDS.map((m) => (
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

      {/* Tailor-Made Custom Trip Builder */}
      <section
        id="custom"
        className="intl-section intl-custom-bg"
        aria-labelledby="intl-custom-heading"
      >
        <div className="intl-wrap">
          <span className="intl-eyebrow">Tailor-made</span>
          <h2 id="intl-custom-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            100% customisable. <span className="intl-grad">Built around you.</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[640px] text-base sm:text-lg">
            Every trip is tailor-made, from transport and hotels to sightseeing and meals. Change
            anything, add anything, skip anything.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {CUSTOM_FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-5 shadow-[4px_4px_0_#1d1b3a] hover:-translate-y-1.5 hover:-rotate-1 hover:bg-[#ffd166] transition"
              >
                <i className="not-italic text-3xl block mb-1">{f.icon}</i>
                <b className="font-bricolage text-lg block text-[#1d1b3a]">{f.title}</b>
                <span className="text-sm text-[#3d3b5c] block">{f.desc}</span>
              </div>
            ))}
          </div>

          {/* Interactive 30-second Builder */}
          <div className="bg-white border-2 border-[#1d1b3a] rounded-[36px] p-6 sm:p-10 shadow-[8px_8px_0_#1d1b3a] mt-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1d1b3a]">
              Build your trip in 30 seconds
            </h3>

            <div className="mt-4">
              <h4 className="font-bold text-base mb-2 text-[#1d1b3a]">Destination</h4>
              <select
                value={cbDest}
                onChange={(e) => setCbDest(e.target.value)}
                aria-label="Choose destination"
                className="w-full px-5 py-3 border-2 border-[#1d1b3a] rounded-full bg-white text-[#1d1b3a] font-medium"
              >
                {ALL_INTL_DESTINATIONS.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <h4 className="font-bold text-base mb-2 text-[#1d1b3a]">Travellers</h4>
              <div className="flex flex-wrap gap-2">
                {TRAVELLER_OPTS.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCbTravellers(idx)}
                    className={`intl-opt ${cbTravellers === idx ? 'on' : ''}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-bold text-base mb-2 text-[#1d1b3a]">Transport</h4>
              <div className="flex flex-wrap gap-2">
                {TRANSPORT_OPTS.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCbTransport(idx)}
                    className={`intl-opt ${cbTransport === idx ? 'on' : ''}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-bold text-base mb-2 text-[#1d1b3a]">Stay</h4>
              <div className="flex flex-wrap gap-2">
                {STAY_OPTS.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCbStay(idx)}
                    className={`intl-opt ${cbStay === idx ? 'on' : ''}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-bold text-base mb-2 text-[#1d1b3a]">Sightseeing</h4>
              <div className="flex flex-wrap gap-2">
                {SIGHTSEEING_OPTS.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCbSightseeing(idx)}
                    className={`intl-opt ${cbSightseeing === idx ? 'on' : ''}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-bold text-base mb-2 text-[#1d1b3a]">Meals</h4>
              <div className="flex flex-wrap gap-2">
                {MEALS_OPTS.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCbMeals(idx)}
                    className={`intl-opt ${cbMeals === idx ? 'on' : ''}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-bold text-base mb-2 text-[#1d1b3a]">Extras (choose any)</h4>
              <div className="flex flex-wrap gap-2">
                {EXTRAS_OPTS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleExtra(opt)}
                    className={`intl-opt ${cbExtras.includes(opt) ? 'on' : ''}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 bg-[#fff8f1] border-2 border-dashed border-[#1d1b3a] rounded-[22px] p-4 sm:p-5 flex flex-wrap gap-4 items-center justify-between">
              <p className="font-medium text-sm sm:text-base text-[#1d1b3a] max-w-[640px]">
                “{customMessage}”
              </p>
              <a
                href={waHref(customMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="intl-btn"
              >
                Send my custom plan 💬
              </a>
            </div>
          </div>

          {/* Fixed vs Tailor-made Comparison Table */}
          <div className="intl-tw">
            <table>
              <thead>
                <tr>
                  <th>What you get</th>
                  <th>Fixed group package</th>
                  <th>Rudraksh Safar tailor-made</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Itinerary</td>
                  <td>Set stops and dates</td>
                  <td>Built from your wishlist</td>
                </tr>
                <tr>
                  <td>Hotels</td>
                  <td>Preset hotels</td>
                  <td>Your category and location</td>
                </tr>
                <tr>
                  <td>Transport</td>
                  <td>Same for everyone</td>
                  <td>From your city, your way</td>
                </tr>
                <tr>
                  <td>Sightseeing</td>
                  <td>Fixed list</td>
                  <td>Add, skip or swap</td>
                </tr>
                <tr>
                  <td>Pace</td>
                  <td>Group pace</td>
                  <td>Relaxed or action-packed</td>
                </tr>
                <tr>
                  <td>Budget</td>
                  <td>Fixed price</td>
                  <td>Quote shaped to your budget</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Compare Two Destinations */}
      <section id="cmp" className="intl-section" aria-labelledby="intl-cmp-heading">
        <div className="intl-wrap">
          <span className="intl-eyebrow">Compare</span>
          <h2 id="intl-cmp-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Can’t decide? <span className="intl-grad">Compare two.</span>
          </h2>

          <div className="flex flex-wrap gap-3 items-center mt-5">
            <select
              value={cmpIdxA}
              onChange={(e) => setCmpIdxA(Number(e.target.value))}
              aria-label="First destination"
              className="flex-1 min-w-[200px] px-5 py-3 rounded-full border-2 border-[#1d1b3a] bg-white text-[#1d1b3a] font-medium"
            >
              {ALL_INTL_DESTINATIONS.map((d, idx) => (
                <option key={d.name} value={idx}>
                  {d.name}
                </option>
              ))}
            </select>

            <b className="text-[#1d1b3a] font-bricolage text-lg">vs</b>

            <select
              value={cmpIdxB}
              onChange={(e) => setCmpIdxB(Number(e.target.value))}
              aria-label="Second destination"
              className="flex-1 min-w-[200px] px-5 py-3 rounded-full border-2 border-[#1d1b3a] bg-white text-[#1d1b3a] font-medium"
            >
              {ALL_INTL_DESTINATIONS.map((d, idx) => (
                <option key={d.name} value={idx}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="intl-tw">
            <table>
              <thead>
                <tr>
                  <th />
                  <th>
                    {destA.emoji} {destA.name}
                  </th>
                  <th>
                    {destB.emoji} {destB.name}
                  </th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map(([label, valA, valB]) => (
                  <tr key={label}>
                    <td>
                      <b>{label}</b>
                    </td>
                    <td>{valA}</td>
                    <td>{valB}</td>
                  </tr>
                ))}
                <tr>
                  <td />
                  <td>
                    <a
                      href={waHref(`Hi Rudraksh Safar, I want a quote for ${destA.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="intl-btn !py-2 !px-4 !text-sm"
                    >
                      Quote {destA.name}
                    </a>
                  </td>
                  <td>
                    <a
                      href={waHref(`Hi Rudraksh Safar, I want a quote for ${destB.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="intl-btn !py-2 !px-4 !text-sm"
                    >
                      Quote {destB.name}
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default InternationalShowcaseAndBuilder;
