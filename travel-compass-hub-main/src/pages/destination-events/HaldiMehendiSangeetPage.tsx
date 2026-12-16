import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const FAQS = [
  {
    q: 'Can we book only Sangeet or only Haldi without a full wedding package?',
    a: 'Yes. You can book a single function (Haldi, Mehendi or Sangeet) or combine all three into one custom package.',
  },
  {
    q: 'Do you provide your own DJ and anchor?',
    a: 'Yes, Rudraksh Safar has an in-house crew of event managers, anchors, DJs and support staff.',
  },
  {
    q: 'Can you arrange mehendi artists, dhol players and choreographers?',
    a: 'Yes. We coordinate trained mehendi artists, folk musicians, dhol players and family sangeet choreographers.',
  },
  {
    q: 'How do you handle outdoor sound limits for Sangeet?',
    a: 'Under Indian noise rules, outdoor amplified sound stops by 10:00 PM; we schedule performances early and shift after-parties into indoor banquet halls.',
  },
  {
    q: 'Can we reuse stage structures between Mehendi and Sangeet to save budget?',
    a: 'Yes. Smart floral and lighting swaps allow one base structure to serve daytime Mehendi and evening Sangeet.',
  },
];

const HaldiMehendiSangeetPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/haldi-mehendi-sangeet`;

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
        serviceType: 'Haldi, Mehendi and Sangeet Event Planning',
        name: 'Haldi, Mehendi & Sangeet Planner',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['India', 'Thailand', 'Indonesia', 'United Arab Emirates'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Haldi, Mehendi & Sangeet', item: canonical },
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
        <title>Haldi, Mehendi &amp; Sangeet Planner | Rudraksh Safar</title>
        <meta
          name="description"
          content="Book Haldi, Mehendi and Sangeet planning with Rudraksh Safar. Floral décor, mehendi artists, choreographer, DJ, anchor, dhol & snack counters."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Haldi, Mehendi & Sangeet Planner | Rudraksh Safar" />
        <meta property="og:description" content="Décor, artists, stage, sound, anchor and DJ for single or multi-function celebrations." />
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
          { label: 'Haldi, Mehendi & Sangeet' },
        ]}
      >
        <header className="de-hero">
          <h1>Haldi, Mehendi &amp; Sangeet Planning</h1>
          <p>
            Book a single pre-wedding function or bundle all three—complete with marigold décor, mehendi artists,
            stage lighting, choreographer, anchor and DJ.
          </p>
          <a className="de-btn" href="#plan">
            Plan my functions
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Rudraksh Safar plans standalone Haldi, Mehendi and Sangeet functions as well as full destination
              weddings. Our in-house event managers, anchors and DJs coordinate décor, folk music, dhol, choreography
              and catering counters with clear itemised pricing.
            </p>
          </div>
        </section>

        <section>
          <h2>Function-by-function inclusions</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Function</th>
                  <th>Décor &amp; Setup</th>
                  <th>Entertainment &amp; Catering</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>🌼 Haldi</strong></td>
                  <td>Marigold/floral backdrop, brass/urlis seating, colour-coordinated drapes</td>
                  <td>Dhol, acoustic/folk playlist, welcome drinks, breakfast/lunch &amp; quick clean-up</td>
                </tr>
                <tr>
                  <td><strong>🌿 Mehendi</strong></td>
                  <td>Shaded garden lounge, cushions, photo-booth corners &amp; signage</td>
                  <td>Trained mehendi artists, folk singers/bangle stalls, chaat &amp; snack counters</td>
                </tr>
                <tr>
                  <td><strong>🎶 Sangeet</strong></td>
                  <td>Stage truss, LED/lighting rig, dance floor &amp; sound system</td>
                  <td>In-house anchor, DJ, choreographer, gala dinner &amp; indoor after-party shift</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16 }}>
            Need full wedding support too? See{' '}
            <Link className="de-link" to="/destination-events/destination-wedding">Destination Wedding Planning</Link>,{' '}
            <Link className="de-link" to="/destination-events/destination-wedding-cost-india">India cost guide</Link>, or{' '}
            <Link className="de-link" to="/destination-events/chhattisgarh/bhilai">Bhilai planning</Link>.
          </p>
        </section>

        <DestinationQuoteForm defaultEvent="Sangeet" heading="Plan Haldi, Mehendi or Sangeet" />

        <section>
          <h2>Function planning FAQs</h2>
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

export default HaldiMehendiSangeetPage;
