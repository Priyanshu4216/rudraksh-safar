import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';
import { DestinationExplorer } from '@/components/destination-events/DestinationExplorer';
import { trackDestinationEvent } from '@/lib/analytics';

const BhilaiDestinationEventsPage: React.FC = () => {
  const { pathname } = useLocation();
  const [selectedPlace, setSelectedPlace] = useState('');
  const canonical = `${SITE_URL}/destination-events/chhattisgarh/bhilai`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        name: 'Rudraksh Safar',
        url: `${SITE_URL}/`,
        telephone: '+91-92036-50311',
        taxID: '22AGBPC7350G1ZZ',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Shop No. 106, Satya Shanti Complex, near Amantran Hotel, Supela',
          addressLocality: 'Bhilai',
          addressRegion: 'Chhattisgarh',
          postalCode: '490023',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Service',
        serviceType: 'Destination Wedding & Event Planning',
        name: 'Destination Wedding & Event Planner in Bhilai, Chhattisgarh',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['Bhilai', 'Durg', 'Raipur', 'Chhattisgarh', 'India'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Bhilai, Chhattisgarh', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'Can we meet your team in person in Bhilai before booking?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Visit our Supela, Bhilai office to discuss destinations, budgets and timelines face-to-face.' } },
          { '@type': 'Question', name: 'Do you handle train and flight bookings for guests departing from Durg and Raipur?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We coordinate group rail and air travel from Durg/Raipur as well as destination airport pickups.' } },
          { '@type': 'Question', name: 'Do you give written agreements and GST invoices?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Rudraksh Safar is GST registered (22AGBPC7350G1ZZ) and MSME registered, with itemised quotes and written agreements.' } },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Wedding &amp; Event Planner in Bhilai | Rudraksh Safar</title>
        <meta
          name="description"
          content="Plan a destination wedding, pre-wedding shoot, engagement or birthday from Bhilai, Durg & Raipur. Meet Rudraksh Safar at Supela, Bhilai for a free custom plan."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Event Planner in Bhilai, Chhattisgarh | Rudraksh Safar" />
        <meta property="og:description" content="In-person consultations in Supela, Bhilai plus full destination event execution across India and abroad." />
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
          { label: 'Bhilai, Chhattisgarh' },
        ]}
      >
        <header className="de-hero">
          <h1>Destination Wedding &amp; Event Planner in Bhilai</h1>
          <p>
            Based in Supela, Bhilai, Rudraksh Safar helps families across Bhilai, Durg and Raipur plan destination
            weddings, pre-wedding shoots, engagements and milestone birthdays across India and abroad.
          </p>
          <a className="de-btn" href="#plan">
            Get free plan from Bhilai
          </a>{' '}
          <a
            className="de-btn de-btn-secondary"
            href="tel:+919203650311"
            onClick={() => trackDestinationEvent('de_phone_click', pathname, { source: 'bhilai_hero' })}
          >
            Call +91 92036 50311
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Families in Bhilai, Durg and Raipur can meet our event planners face-to-face at Shop No. 106, Satya
              Shanti Complex, near Amantran Hotel, Supela, Bhilai (CG 490023). Rudraksh Safar is GST registered
              (22AGBPC7350G1ZZ) and MSME registered, handling guest flights/trains, stays, décor and our in-house
              crew.
            </p>
          </div>
        </section>

        <section>
          <h2>Guest travel logistics from Bhilai, Durg &amp; Raipur</h2>
          <ul className="de-steps">
            <li><strong>By air:</strong> Swami Vivekananda Airport, Raipur (RPR) connects Bhilai–Durg guests to Delhi, Mumbai, Hyderabad, Bengaluru, Goa and connecting international hubs.</li>
            <li><strong>By rail:</strong> Durg Junction (DURG) and Raipur Junction (R) offer direct and connecting trains for large family groups.</li>
            <li><strong>Local coordination:</strong> We manage group seat blocks, station/airport transfers at your destination and luxury coaches so elders and families travel comfortably.</li>
          </ul>
        </section>

        <section>
          <h2>Destinations suited to Bhilai &amp; Chhattisgarh guests</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>🏖️ Goa</h3>
              <p>Popular coastal pick with easy air connections via Raipur and zero passport hassle.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/goa-wedding">
                  Goa wedding guide
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>🏰 Udaipur</h3>
              <p>Royal heritage palaces and lake-view courtyards in Rajasthan.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/udaipur-wedding">
                  Udaipur wedding guide
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>💍 Full Wedding Service</h3>
              <p>In-house event managers, anchors, DJs and hotel tie-ups across budgets.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/destination-wedding">
                  Destination wedding service
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>📸 Pre-Wedding Shoots</h3>
              <p>Standalone shoot packages with location permits, stays and transport.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/pre-wedding-shoot">
                  Pre-wedding shoot service
                </Link>
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2>Visit our Bhilai office</h2>
          <p>
            <strong>Rudraksh Safar</strong>
            <br />
            Shop No. 106, Satya Shanti Complex, near Amantran Hotel, Supela, Bhilai, Chhattisgarh 490023
            <br />
            Phone &amp; WhatsApp:{' '}
            <a
              className="de-link"
              href="tel:+919203650311"
              onClick={() => trackDestinationEvent('de_phone_click', pathname, { source: 'bhilai_office' })}
            >
              +91 92036 50311
            </a>
            <br />
            GSTIN: 22AGBPC7350G1ZZ · MSME registered
          </p>
        </section>

        <DestinationExplorer
          headingPrefix="Browse all destinations from Bhilai —"
          onSelectPlace={(placeName) => setSelectedPlace(placeName)}
        />

        <DestinationQuoteForm originCity="Bhilai" defaultPlace={selectedPlace} heading="Plan your event from Bhilai" />

        <section>
          <h2>FAQs for Bhilai &amp; Chhattisgarh families</h2>
          <details>
            <summary>Can we meet your team in person in Bhilai before booking?</summary>
            <p>Yes. Visit our Supela, Bhilai office to discuss destinations, budgets and timelines face-to-face.</p>
          </details>
          <details>
            <summary>Do you handle train and flight bookings for guests departing from Durg and Raipur?</summary>
            <p>Yes. We coordinate group rail and air travel from Durg/Raipur as well as destination airport pickups.</p>
          </details>
          <details>
            <summary>Do you give written agreements and GST invoices?</summary>
            <p>Yes. Rudraksh Safar is GST registered (22AGBPC7350G1ZZ) and MSME registered, with itemised quotes and written agreements.</p>
          </details>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default BhilaiDestinationEventsPage;
