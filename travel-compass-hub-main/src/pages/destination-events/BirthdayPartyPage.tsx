import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const FAQS = [
  {
    q: 'Can we book a birthday trip for a small group of 10–15 friends?',
    a: 'Yes. We plan intimate villa or resort celebrations for small groups as well as larger 50–150 guest milestone birthdays.',
  },
  {
    q: 'Are meals, cake and airport pickups included?',
    a: 'Yes, every element—stay, meals, custom birthday cake, transfers and party setup—can be included in your itemised quote.',
  },
  {
    q: 'Which destinations are most popular for destination birthdays?',
    a: 'Goa, Lonavala, Rishikesh, Udaipur and Jim Corbett in India; Thailand (Phuket/Bangkok), Bali and Dubai abroad.',
  },
  {
    q: 'Do you provide a DJ, anchor and theme décor?',
    a: 'Yes. Rudraksh Safar has in-house event managers, anchors and DJs, plus custom backdrop and balloon/floral décor.',
  },
  {
    q: 'Are there outdoor music curfews at birthday villas or resorts?',
    a: 'Yes. Under noise regulations in India (typically 10:00 PM outdoors), loud outdoor music shifts indoors or into sound-insulated spaces after curfew.',
  },
];

const BirthdayPartyPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/birthday-party`;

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
        serviceType: 'Destination Birthday Party Planning',
        name: 'Destination Birthday Party Planner in India & Abroad',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['India', 'Thailand', 'Indonesia', 'United Arab Emirates'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Birthday Party', item: canonical },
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
        <title>Destination Birthday Party Planner | Rudraksh Safar</title>
        <meta
          name="description"
          content="Celebrate milestone birthdays in Goa, Udaipur, Thailand or Bali with Rudraksh Safar. Villa or resort stays, theme décor, DJ, cake & group travel."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Birthday Party Planner | Rudraksh Safar" />
        <meta property="og:description" content="Milestone birthday trips, villa parties, theme décor, DJ and group transfers." />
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
          { label: 'Birthday party' },
        ]}
        defaultPlace="Goa"
      >
        <header className="de-hero">
          <h1>Destination Birthday Party Planning</h1>
          <p>
            Milestone 18th, 25th, 30th or 50th birthdays—planned with private villas or resorts, theme décor, custom
            cake, DJ and group travel.
          </p>
          <a className="de-btn" href="#plan">
            Plan my birthday trip
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Rudraksh Safar organises destination birthday trips and theme parties in India and abroad. One team
              handles group flights or trains, villa or hotel bookings, custom décor, DJ and anchor, cake, meals and
              local transfers with an itemised quote.
            </p>
          </div>
        </section>

        <section>
          <h2>Birthday celebration formats</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Celebration Style</th>
                  <th>Who It Suits</th>
                  <th>Key Inclusions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Private Villa Weekend</strong></td>
                  <td>10–25 friends or close family</td>
                  <td>Pool villa stay, poolside décor, custom cake, chef/catering, speaker/DJ setup, airport cabs</td>
                </tr>
                <tr>
                  <td><strong>Resort Milestone Party</strong></td>
                  <td>30–120 family &amp; friends</td>
                  <td>Hotel room block, themed banquet/lawn dinner, anchor, DJ, games, return gifts &amp; coach transfers</td>
                </tr>
                <tr>
                  <td><strong>Overseas Birthday Trip</strong></td>
                  <td>8–40 travellers</td>
                  <td>Group flights, visa/insurance guidance, resort/yacht celebration, city tours &amp; transfers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>How we organise your birthday trip</h2>
          <ol className="de-steps">
            <li><strong>Share dates &amp; headcount:</strong> Tell us who is travelling and whether you prefer beach, hills or overseas.</li>
            <li><strong>Pick stay &amp; theme:</strong> Choose from villas or partner hotels across budgets, plus your party theme.</li>
            <li><strong>Confirm itemised quote:</strong> Stay, food, cake, entertainment and vehicles are shown separately.</li>
            <li><strong>Celebrate:</strong> Our coordinator manages check-ins, décor setup and evening run sheets.</li>
          </ol>
          <p style={{ marginTop: 16 }}>
            Popular spots:{' '}
            <Link className="de-link" to="/destination-events/goa-wedding">Goa</Link>,{' '}
            <Link className="de-link" to="/destination-events/thailand-wedding">Thailand</Link>,{' '}
            <Link className="de-link" to="/destination-events/bali-wedding">Bali</Link>, or{' '}
            <Link className="de-link" to="/destination-events/bachelor-party">bachelor/group trips</Link>.
          </p>
        </section>

        <DestinationQuoteForm defaultEvent="Birthday" heading="Plan your birthday celebration" />

        <section>
          <h2>Birthday planning FAQs</h2>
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

export default BirthdayPartyPage;
