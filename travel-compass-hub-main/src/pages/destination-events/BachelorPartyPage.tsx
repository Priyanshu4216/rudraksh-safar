import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const FAQS = [
  {
    q: 'Do you help with visas and flights for Thailand or Bali bachelor trips?',
    a: 'Yes. We assist with group airfares, current visa/e-VOA requirements, travel insurance and airport transfers.',
  },
  {
    q: 'Can we customise activities, yachts and meal plans?',
    a: 'Yes, every itinerary is built around your group size, dates, preferred nightlife or adventure activities and budget.',
  },
  {
    q: 'Which destinations work best for a bachelor or bachelorette weekend in India?',
    a: 'Goa (beaches and villas), Rishikesh (river rafting and hillside retreats), Kasol/Manali and Udaipur are top domestic picks.',
  },
  {
    q: 'How do you handle safe late-night transport for friend groups?',
    a: 'We pre-book dedicated cabs or tempo travellers with verified drivers for evening club/dinner outings so nobody has to drive.',
  },
  {
    q: 'Can we book only villas and transport without flight tickets?',
    a: 'Yes. You can book land-only packages (villa/resort, décor, activities and local transfers) or include flights/trains.',
  },
];

const BachelorPartyPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/bachelor-party`;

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
        serviceType: 'Bachelor and Bachelorette Trip Planning',
        name: 'Bachelor & Bachelorette Trip Planner',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['India', 'Thailand', 'Indonesia', 'United Arab Emirates'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Bachelor & Bachelorette', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Bachelor &amp; Bachelorette Trip Planner | Rudraksh Safar</title>
        <meta
          name="description"
          content="Plan a bachelor or bachelorette trip in Goa, Thailand, Bali or Dubai with Rudraksh Safar. Villas, yacht/club plans, games & safe late-night transfers."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Bachelor & Bachelorette Trip Planner | Rudraksh Safar" />
        <meta property="og:description" content="Private villas, group flights, yacht/club plans and safe late-night transport." />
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
          { label: 'Bachelor & bachelorette' },
        ]}
        defaultPlace="Goa"
      >
        <header className="de-hero">
          <h1>Bachelor &amp; Bachelorette Trip Planning</h1>
          <p>
            Private pool villas, yacht afternoons, group stays, party games and safe late-night transfers in India and
            abroad.
          </p>
          <a className="de-btn" href="#plan">
            Plan our group trip
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Rudraksh Safar plans custom bachelor and bachelorette trips for friend groups in Goa, Rishikesh, Thailand,
              Bali and Dubai. We coordinate flights, villa or resort stays, yacht/activity bookings, theme décor and
              verified late-night vehicles.
            </p>
          </div>
        </section>

        <section>
          <h2>Domestic vs international bachelor trips</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Trip Type</th>
                  <th>Top Destinations</th>
                  <th>Ideal Duration &amp; Paperwork</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Domestic Weekend</strong></td>
                  <td>Goa, Rishikesh, Udaipur</td>
                  <td>2–3 nights; no passport/visa required; easy Friday-to-Sunday flights or trains</td>
                </tr>
                <tr>
                  <td><strong>Short-Haul Overseas</strong></td>
                  <td>Phuket, Bangkok, Bali, Dubai</td>
                  <td>3–5 nights; valid passport (6+ months) and country visa/e-VOA required</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16 }}>
            Compare{' '}
            <Link className="de-link" to="/destination-events/goa-wedding">Goa</Link>,{' '}
            <Link className="de-link" to="/destination-events/thailand-wedding">Thailand</Link>,{' '}
            <Link className="de-link" to="/destination-events/bali-wedding">Bali</Link>, or{' '}
            <Link className="de-link" to="/destination-events/birthday-party">milestone birthday trips</Link>.
          </p>
        </section>

        <DestinationQuoteForm defaultEvent="Bachelor party" heading="Plan your bachelor or bachelorette" />

        <section>
          <h2>Bachelor &amp; bachelorette FAQs</h2>
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default BachelorPartyPage;
