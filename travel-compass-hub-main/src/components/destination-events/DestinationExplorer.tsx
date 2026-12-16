import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PLACES } from '@/data/destinationEventsData';
import { WHATSAPP_NUMBER } from './DestinationEventsShell';
import { trackDestinationEvent } from '@/lib/analytics';

interface DestinationExplorerProps {
  onSelectPlace?: (placeName: string) => void;
  headingPrefix?: string;
}

const GUIDE_MAP: Record<string, { to: string; label: string }> = {
  Goa: { to: '/destination-events/goa-wedding', label: 'Goa wedding guide' },
  Udaipur: { to: '/destination-events/udaipur-wedding', label: 'Udaipur wedding guide' },
  Jaipur: { to: '/destination-events/jaipur-wedding', label: 'Jaipur wedding guide' },
  Rishikesh: { to: '/destination-events/rishikesh-wedding', label: 'Rishikesh wedding guide' },
  'Jim Corbett': { to: '/destination-events/jim-corbett-wedding', label: 'Jim Corbett guide' },
  Bali: { to: '/destination-events/bali-wedding', label: 'Bali wedding guide' },
  Phuket: { to: '/destination-events/thailand-wedding', label: 'Thailand wedding guide' },
  'Sri Lanka': { to: '/destination-events/sri-lanka-wedding', label: 'Sri Lanka wedding guide' },
};

export const DestinationExplorer: React.FC<DestinationExplorerProps> = ({
  onSelectPlace,
  headingPrefix = 'Pick your',
}) => {
  const { pathname } = useLocation();
  const [region, setRegion] = useState<'all' | 'in' | 'world'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllPlaces, setShowAllPlaces] = useState(false);

  const filteredPlaces = PLACES.filter((p) => {
    const matchesRegion = region === 'all' || p.region === region;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const isFiltered = searchTerm.trim() !== '' || region !== 'all';

  return (
    <section id="places">
      <style>{`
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
        .de-more-places { display: none; }
        @media (max-width: 640px) {
          .de-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 12px !important; }
          .de-cards .de-pic { height: 110px; font-size: 2.5rem; }
          .de-cards .de-place-body { padding: 10px; font-size: 0.85rem; }
          .de-cards h3 { font-size: 1rem; overflow-wrap: anywhere; }
          .de-cards:not(.all) .de-place:nth-child(n+7) { display: none; }
          .de-more-places { display: block; margin: 14px auto 0; }
        }
      `}</style>

      <h2>
        {headingPrefix} <span className="script">dream backdrop</span>
      </h2>
      <label className="de-find">
        Search destinations
        <input
          id="find"
          type="search"
          placeholder="Try Goa, Udaipur or Bali"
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
        {filteredPlaces.map((place) => {
          const guide = GUIDE_MAP[place.name];
          return (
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
                  {guide ? (
                    <Link className="de-link" to={guide.to}>
                      {guide.label}
                    </Link>
                  ) : (
                    <a
                      className="de-link"
                      href="#plan"
                      onClick={() => onSelectPlace?.(place.name)}
                    >
                      Plan in {place.name}
                    </a>
                  )}
                </p>
              </div>
            </article>
          );
        })}
      </div>
      {!isFiltered && (
        <button
          type="button"
          className="de-btn de-more-places"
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
  );
};
