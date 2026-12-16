import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const FAQS = [
  {
    q: 'Can you keep a surprise proposal secret from my partner?',
    a: 'Yes. We coordinate timing, a believable cover plan, private venue access and discreet photographer positioning directly with you.',
  },
  {
    q: 'Can we book only an engagement or proposal without a wedding package?',
    a: 'Yes. Proposals and engagement ceremonies can be booked as standalone events without any wedding bundle.',
  },
  {
    q: 'Which destinations work best for a proposal or engagement in India?',
    a: 'Goa (beach sunsets), Udaipur (lakeside rooftops), Agra (Taj Mahal views), Rishikesh (riverside) and Kashmir are popular domestic picks.',
  },
  {
    q: 'Do you handle permits for public beaches, rooftops or monuments?',
    a: 'Yes. Public beaches, heritage properties and rooftops often require private booking or photography permissions, which we check before you confirm.',
  },
  {
    q: 'Can you arrange guest rooms and family dinners for a ring ceremony?',
    a: 'Yes. For family engagements, we arrange hotel room blocks, stage décor, anchor, DJ, dinner menus and airport/station transfers.',
  },
];

const EngagementProposalPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/engagement-proposal`;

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
        serviceType: 'Engagement and Proposal Planning',
        name: 'Engagement & Proposal Planner in India & Abroad',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['India', 'Thailand', 'Indonesia', 'United Arab Emirates', 'Sri Lanka'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Engagement & Proposal', item: canonical },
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
        <title>Engagement &amp; Proposal Planner India | Rudraksh Safar</title>
        <meta
          name="description"
          content="Plan a surprise proposal or engagement ceremony in India or abroad with Rudraksh Safar. Décor, stage, music, dinner, photography & stays tailored to you."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Engagement & Proposal Planner | Rudraksh Safar" />
        <meta property="og:description" content="Private proposal setups and full ring-ceremony planning across India and abroad." />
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
          { label: 'Engagement & proposal' },
        ]}
      >
        <header className="de-hero">
          <h1>Engagement &amp; Proposal Planning</h1>
          <p>
            Intimate sunset proposals or family ring ceremonies—planned with private décor setups, stage, music,
            dinner and photography.
          </p>
          <a className="de-btn" href="#plan">
            Plan my engagement
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Rudraksh Safar plans both private surprise proposals and multi-guest engagement ceremonies in India and
              abroad. We coordinate venue permissions, floral/candlelit setups, ring-ceremony stage, dinner menus,
              photography and stays under an itemised quote.
            </p>
          </div>
        </section>

        <section>
          <h2>Proposal vs ring ceremony: what is included</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Format</th>
                  <th>Best For</th>
                  <th>Typical Inclusions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Surprise Proposal</strong></td>
                  <td>2 guests (couple) or close friends</td>
                  <td>Private beach/rooftop spot, floral/candle setup, hidden photographer, reel creator, celebratory dinner</td>
                </tr>
                <tr>
                  <td><strong>Intimate Engagement</strong></td>
                  <td>20–60 family &amp; close friends</td>
                  <td>Boutique resort stay, ring-ceremony backdrop, acoustic/DJ music, sit-down or buffet dinner</td>
                </tr>
                <tr>
                  <td><strong>Grand Ring Ceremony</strong></td>
                  <td>80–200+ guests</td>
                  <td>Room blocks, airport/station transfers, stage &amp; sound, anchor, DJ, photography &amp; full catering</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>How we plan your reveal or ceremony</h2>
          <ol className="de-steps">
            <li><strong>Choose format &amp; backdrop:</strong> Beachfront Goa, lakeside Udaipur, mountain retreat or international skyline.</li>
            <li><strong>Verify permissions:</strong> Private terraces, beaches and heritage viewpoints often require advance booking or photography permits.</li>
            <li><strong>Lock itemised quote:</strong> Review stay, décor, dinner, photography and transport line by line.</li>
            <li><strong>Execute discreetly:</strong> Our coordinator sets up the venue ahead of your arrival so the reveal runs smoothly.</li>
          </ol>
          <p style={{ marginTop: 16 }}>
            Explore related guides:{' '}
            <Link className="de-link" to="/destination-events/pre-wedding-shoot">Pre-wedding shoots</Link>,{' '}
            <Link className="de-link" to="/destination-events/goa-wedding">Goa</Link>,{' '}
            <Link className="de-link" to="/destination-events/udaipur-wedding">Udaipur</Link>, and{' '}
            <Link className="de-link" to="/destination-events/destination-wedding">full wedding planning</Link>.
          </p>
        </section>

        <DestinationQuoteForm defaultEvent="Engagement" heading="Plan your engagement or proposal" />

        <section>
          <h2>Engagement &amp; proposal FAQs</h2>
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

export default EngagementProposalPage;
