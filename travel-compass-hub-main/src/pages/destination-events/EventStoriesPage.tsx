import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const EventStoriesPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/event-stories`;

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Event Stories | Rudraksh Safar</title>
        <meta
          name="description"
          content="Explore how Rudraksh Safar plans destination weddings, pre-wedding shoots, engagements and birthdays across India and abroad."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Event Stories | Rudraksh Safar" />
        <meta property="og:description" content="Real celebration formats and planning approach by Rudraksh Safar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@700&family=DM+Sans:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/`, telephone: '+91-92036-50311', taxID: '22AGBPC7350G1ZZ' },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
                  { '@type': 'ListItem', position: 3, name: 'Event Stories', item: canonical },
                ],
              },
            ],
          })}
        </script>
      </Helmet>

      <DestinationEventsShell
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Destination events', to: '/destination-events' },
          { label: 'Event stories' },
        ]}
      >
        <header className="de-hero">
          <h1>Destination Event Stories</h1>
          <p>
            How our in-house crew designs multi-day weddings, coastal birthdays, surprise proposals and pre-wedding
            shoot itineraries—tailored to each family and budget.
          </p>
        </header>

        <section>
          <h2>How we document real celebrations</h2>
          <div className="de-answer-box">
            <p>
              We only publish verified client stories and real event photography with explicit family permission.
              Verified photo stories and case studies are being added here as client approvals are received.
            </p>
          </div>
        </section>

        <section>
          <h2>Celebration formats we plan</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>💍 3-Day Palace or Beach Weddings</h3>
              <p>Welcome &amp; Mehendi, Haldi &amp; Sangeet, and Sunset Pheras &amp; Reception with full guest logistics.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/destination-wedding">
                  See wedding planning
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>📸 Multi-Location Pre-Wedding Shoots</h3>
              <p>Sunrise heritage shoots, beach sunsets, local cabs, makeup coordination and permit checks.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/pre-wedding-shoot">
                  See pre-wedding shoots
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>🎂 Milestone Birthdays &amp; Proposals</h3>
              <p>Private villas, surprise reveals, custom cakes, DJs and group travel.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/birthday-party">
                  See birthday planning
                </Link>
              </p>
            </article>
          </div>
        </section>

        <DestinationQuoteForm heading="Start your own celebration plan" />
      </DestinationEventsShell>
    </>
  );
};

export default EventStoriesPage;
