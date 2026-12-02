import { Link } from 'react-router-dom';
import { waHref } from '@/config/contact';
import {
  CITY_DEPARTURE_LINKS,
  DOMESTIC_FAQS,
  STATE_EXPLORE_LINKS,
} from './domesticData';

interface DomesticGuideAndFaqProps {
  onSelectStateQuery: (state: string) => void;
}

const WHY_CARDS = [
  { title: '🧭 Local experts', desc: 'Planning trips since 2010.' },
  { title: '🧩 Fully custom', desc: 'Itineraries built around you.' },
  { title: '🎫 One-stop help', desc: 'Flights, trains, cabs and visas.' },
  { title: '💸 Enquire first', desc: 'No online payment to get a quote.' },
];

const RELATED_SERVICES = [
  { title: '✈️ Flights', desc: 'Cheapest air tickets from Raipur', to: '/flight-booking-bhilai' },
  { title: '🚕 Cab rental', desc: 'Airport drops and outstation', to: '/travel-services/cab-rental' },
  { title: '🚢 Cruises', desc: 'Domestic and international', to: '/travel-services/cruise-booking' },
  { title: '🛂 Passport', desc: 'New and renewal', to: '/travel-services/passport-assistance' },
  { title: '💞 Honeymoon', desc: 'Romantic packages', to: '/honeymoon-packages' },
  { title: '📍 From Bhilai', desc: 'Local departures', to: '/tour-packages-from-bhilai' },
];

const DomesticGuideAndFaq = ({ onSelectStateQuery }: DomesticGuideAndFaqProps) => {
  return (
    <>
      {/* Planning Guide */}
      <section id="guide" className="dom-section" aria-labelledby="guide-heading">
        <div className="dom-wrap">
          <span className="dom-eyebrow">Planning guide</span>
          <h2 id="guide-heading" className="text-3xl sm:text-5xl font-extrabold mb-6">
            How to choose the right <span className="dom-grad">domestic tour package</span>
          </h2>

          <div className="space-y-5 max-w-[820px]">
            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">Start with the season</h3>
              <p className="text-[#3d3b5c]">
                India changes dramatically by month. Beaches, heritage cities and southern hill stations are
                best from October to March, Himachal and Ladakh open up from May to October, and Char Dham
                runs April to June and September to November. Use the month planner above to match your
                dates.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">Match the pace to your group</h3>
              <p className="text-[#3d3b5c]">
                Families with kids and senior travellers usually enjoy fewer hotel changes and shorter drives,
                such as Goa, Kerala or Udaipur. Adventure seekers can choose Ladakh, Spiti or Kasol, where
                travel days are longer.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">
                Compare inclusions, not just price
              </h3>
              <p className="text-[#3d3b5c]">
                Two packages at the same price can differ in hotel category, meals, transfers and
                sightseeing. Ask what is included, and whether flights or trains are part of the quote.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">
                Choose a planner who knows the ground
              </h3>
              <p className="text-[#3d3b5c]">
                Rudraksh Safar has planned journeys since 2010. We tailor every itinerary to your dates,
                budget and interests, and support you from enquiry to return.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {WHY_CARDS.map((card) => (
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

      {/* Near You & Explore by State */}
      <section id="silo" className="dom-section pt-4" aria-labelledby="silo-heading">
        <div className="dom-wrap">
          <span className="dom-eyebrow">Near you</span>
          <h2 id="silo-heading" className="text-3xl sm:text-5xl font-extrabold mb-4">
            Domestic tour packages <span className="dom-grad">from your city</span>
          </h2>

          <div className="flex flex-wrap gap-2.5 mt-4">
            {CITY_DEPARTURE_LINKS.map((item) =>
              item.to ? (
                <Link
                  key={item.city}
                  to={item.to}
                  className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
                >
                  Tour packages from {item.city}
                </Link>
              ) : (
                <a
                  key={item.city}
                  href={waHref(`Hi Rudraksh Safar, I want a domestic tour package from ${item.city}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
                >
                  Tour packages from {item.city}
                </a>
              )
            )}
          </div>

          <h2 className="mt-11 text-2xl sm:text-4xl font-extrabold mb-4">
            Explore by <span className="dom-grad">state</span>
          </h2>

          <div className="flex flex-wrap gap-2.5">
            {STATE_EXPLORE_LINKS.map((item) =>
              item.to ? (
                <Link
                  key={item.state}
                  to={item.to}
                  className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition"
                >
                  {item.state} tours
                </Link>
              ) : (
                <button
                  key={item.state}
                  type="button"
                  onClick={() => onSelectStateQuery(item.state)}
                  className="bg-white border-2 border-[#1d1b3a] rounded-full px-4 py-2 text-sm font-medium text-[#1d1b3a] hover:bg-[#b79cff] hover:-translate-y-0.5 transition cursor-pointer"
                >
                  {item.state} tours
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="dom-section bg-white border-y-2 border-[#1d1b3a]"
        aria-labelledby="faq-heading"
      >
        <div className="dom-wrap max-w-[820px]">
          <span className="dom-eyebrow">FAQ</span>
          <h2 id="faq-heading" className="text-3xl sm:text-5xl font-extrabold mb-7">
            Domestic travel, <span className="dom-grad">answered</span>
          </h2>

          <div className="space-y-3">
            {DOMESTIC_FAQS.map((item) => (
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

      {/* You Might Also Need */}
      <section className="dom-section" aria-labelledby="related-heading">
        <div className="dom-wrap">
          <h2 id="related-heading" className="text-3xl sm:text-5xl font-extrabold mb-2">
            You might also <span className="dom-grad">need</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 mt-6">
            {RELATED_SERVICES.map((svc) => (
              <Link
                key={svc.to}
                to={svc.to}
                className="bg-white border-2 border-[#1d1b3a] rounded-[22px] p-4.5 transition-all duration-200 hover:bg-[#b79cff] hover:-translate-y-1 block shadow-[4px_4px_0_#1d1b3a]"
              >
                <b className="block font-bricolage text-lg text-[#1d1b3a]">{svc.title}</b>
                <span className="text-sm text-[#6b6a85]">{svc.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default DomesticGuideAndFaq;
