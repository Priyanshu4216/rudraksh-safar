import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const PreWeddingShootService: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/pre-wedding-shoot`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        name: 'Rudraksh Safar',
        url: `${SITE_URL}/`,
        telephone: '+91-92036-50311',
        taxID: '22AGBPC7350G1ZZ',
      },
      {
        '@type': 'Service',
        serviceType: 'Pre-Wedding Shoot Planning',
        name: 'Pre-Wedding Shoot Planner in India & Abroad',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Pre-Wedding Shoot', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'Can we book only a pre-wedding shoot without a wedding package?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can book a standalone pre-wedding shoot trip with stay, transport and crew.' } },
          { '@type': 'Question', name: 'Are drones allowed everywhere?', acceptedAnswer: { '@type': 'Answer', text: 'No. In India, drone flights must follow DGCA Digital Sky zones and local property/ASI permissions. We verify rules for your chosen spots before you book.' } },
          { '@type': 'Question', name: 'How many days does a pre-wedding shoot trip take?', acceptedAnswer: { '@type': 'Answer', text: 'Most domestic shoots take 2 to 3 days including travel; international shoots typically take 3 to 5 days.' } },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Pre-Wedding Shoot Planner India &amp; Abroad | Rudraksh Safar</title>
        <meta
          name="description"
          content="Book a stress-free pre-wedding shoot in Udaipur, Goa, Kashmir, Bali or Dubai. Rudraksh Safar handles locations, permits, stay, makeup, transport & crew."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Pre-Wedding Shoot Planner | Rudraksh Safar" />
        <meta property="og:description" content="Location scouting, permits, stays, transport and shoot coordination in India and abroad." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@700&family=DM+Sans:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <DestinationEventsShell
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Destination events', to: '/destination-events' },
          { label: 'Pre-wedding shoot' },
        ]}
        defaultPlace="Udaipur"
      >
        <header className="de-hero">
          <h1>Pre-Wedding Shoot Planning</h1>
          <p>
            Location scouting, shoot permits, stay, local transfers, makeup and crew coordination—planned cleanly so you
            can focus on the moments.
          </p>
          <a className="de-btn" href="#plan">
            Plan my pre-wedding shoot
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Rudraksh Safar organises complete pre-wedding shoot trips in India and abroad. We arrange location
              shortlisting, official shoot permits, stays, local vehicles, makeup artists, photographers and reel
              creators as a standalone service without requiring a full wedding package.
            </p>
          </div>
        </section>

        <section>
          <h2>What is included</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>📍 Location &amp; Permits</h3>
              <p>Heritage forts, beaches, gardens or international landmarks with permit rules checked upfront.</p>
            </article>
            <article className="de-card">
              <h3>🏨 Stays &amp; Transport</h3>
              <p>Comfortable rooms near shoot spots and dedicated local cabs for sunrise-to-sunset schedules.</p>
            </article>
            <article className="de-card">
              <h3>💄 Styling &amp; Crew</h3>
              <p>Makeup artist coordination, outfit timing, photography, videography and short-form reels.</p>
            </article>
          </div>
        </section>

        <section>
          <h2>How it works &amp; permit rules</h2>
          <ol className="de-steps">
            <li><strong>Pick your vibe:</strong> Palaces, beaches, mountains or overseas cityscapes.</li>
            <li><strong>Check rules early:</strong> Heritage monuments, bridges, national parks and islands often restrict commercial cameras or drones; we check permissions before booking.</li>
            <li><strong>Lock your schedule:</strong> Flights/trains, stay, makeup call times and sunrise/golden-hour slots.</li>
          </ol>
          <p style={{ marginTop: 14 }}>
            Exploring wedding venues too? See{' '}
            <Link className="de-link" to="/destination-events/goa-wedding">
              Goa
            </Link>
            ,{' '}
            <Link className="de-link" to="/destination-events/udaipur-wedding">
              Udaipur
            </Link>
            , or{' '}
            <Link className="de-link" to="/destination-events/destination-wedding">
              full destination wedding planning
            </Link>
            .
          </p>
        </section>

        <DestinationQuoteForm defaultEvent="Pre-wedding shoot" heading="Plan your pre-wedding shoot" />

        <section>
          <h2>Pre-wedding shoot FAQs</h2>
          <details>
            <summary>Can we book only a pre-wedding shoot without a wedding package?</summary>
            <p>Yes. You can book a standalone pre-wedding shoot trip with stay, transport and crew.</p>
          </details>
          <details>
            <summary>Are drones allowed everywhere?</summary>
            <p>
              No. In India, drone flights must follow{' '}
              <a
                className="de-link"
                href="https://digitalsky.dgca.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                DGCA Digital Sky
              </a>{' '}
              zones and local property/ASI permissions. We verify rules for your chosen spots before you book.
            </p>
          </details>
          <details>
            <summary>How many days does a pre-wedding shoot trip take?</summary>
            <p>Most domestic shoots take 2 to 3 days including travel; international shoots typically take 3 to 5 days.</p>
          </details>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default PreWeddingShootService;
