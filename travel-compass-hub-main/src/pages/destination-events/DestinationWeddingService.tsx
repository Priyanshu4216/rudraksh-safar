import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const DestinationWeddingService: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/destination-wedding`;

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
        serviceType: 'Destination Wedding Planning',
        name: 'Destination Wedding Planner in India & Abroad',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['India', 'Thailand', 'Indonesia', 'United Arab Emirates', 'Sri Lanka'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Destination Wedding', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'How far in advance should we start planning?', acceptedAnswer: { '@type': 'Answer', text: 'For peak winter dates (November–February), start 8 to 12 months early to secure rooms and auspicious dates.' } },
          { '@type': 'Question', name: 'Can we customise hotels, meals and vehicles for our budget?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every element—stay category, menus, transfers and décor—is tailored to your budget.' } },
          { '@type': 'Question', name: 'Do you provide an itemised quote?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Venue, food, décor, travel and service charges are shown separately in writing.' } },
          { '@type': 'Question', name: 'Can guests travel from Bhilai, Raipur or other Indian cities?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We coordinate guest travel from across India, including dedicated support from Bhilai & Chhattisgarh.' } },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Wedding Planner India | Rudraksh Safar</title>
        <meta
          name="description"
          content="Plan your destination wedding in India or abroad with Rudraksh Safar. Venues, guest travel, rooms, décor, catering & our in-house crew. Get a free itemised plan."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Wedding Planner | Rudraksh Safar" />
        <meta property="og:description" content="Tailor-made destination weddings across India and abroad with one dedicated team." />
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
          { label: 'Destination wedding' },
        ]}
      >
        <header className="de-hero">
          <h1>Destination Wedding Planning</h1>
          <p>
            End-to-end planning for Haldi, Mehendi, Sangeet, Pheras and Reception—tailored to your guest list,
            preferred destination and budget.
          </p>
          <a className="de-btn" href="#plan">
            Get free wedding plan
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Rudraksh Safar plans tailor-made destination weddings across India and abroad. One team coordinates your
              venue shortlist, hotel room blocks, guest flights or trains, airport transfers, décor, catering,
              entertainment and on-site execution—backed by an itemised quote and written agreement.
            </p>
          </div>
        </section>

        <section>
          <h2>What is included</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>🏨 Venues &amp; Room Blocks</h3>
              <p>Shortlisting resorts, palaces or beach properties through our hotel tie-ups across budgets.</p>
            </article>
            <article className="de-card">
              <h3>✈️ Guest Travel &amp; Transfers</h3>
              <p>Group flight or train coordination, airport pickups, hospitality desk and rooming lists.</p>
            </article>
            <article className="de-card">
              <h3>🎨 Décor &amp; Rituals</h3>
              <p>Haldi, Mehendi, Sangeet stage, mandap setup, floral styling, catering and pandit coordination.</p>
            </article>
            <article className="de-card">
              <h3>🎤 In-House Crew</h3>
              <p>Our own event managers, anchors, DJs and support staff managing your celebration on-site.</p>
            </article>
          </div>
        </section>

        <section>
          <h2>Who it suits &amp; how it works</h2>
          <p>
            Suited for intimate 40-guest celebrations as well as multi-function 250+ guest weddings. Everything is
            customised around your dates, meals, vehicle preferences and décor style.
          </p>
          <ol className="de-steps" style={{ marginTop: 14 }}>
            <li><strong>Share your brief:</strong> Preferred destination, tentative dates, guest count and functions.</li>
            <li><strong>Review options:</strong> Compare venue choices and an itemised quote with separate line items.</li>
            <li><strong>Confirm in writing:</strong> Lock dates, inclusions, payment milestones and backup plans.</li>
            <li><strong>Celebrate stress-free:</strong> Our on-site crew runs every function from arrival to vidaai.</li>
          </ol>
        </section>

        <section>
          <h2>Choose your celebration style</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Style</th>
                  <th>Best For</th>
                  <th>Core Scope</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Essential</strong></td><td>Small &amp; intimate celebrations</td><td>Venue shortlist, vendor booking, event-day coordinator</td></tr>
                <tr><td><strong>Signature</strong></td><td>Multi-function destination weddings</td><td>Essential + décor design, guest travel &amp; rooms, entertainment crew</td></tr>
                <tr><td><strong>Royal</strong></td><td>Luxury &amp; overseas weddings</td><td>Signature + concierge, rehearsal, dedicated on-site team &amp; films</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Popular wedding destinations &amp; guides</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>🏖️ Goa</h3>
              <p>Beachfront resorts, sunset pheras and relaxed coastal celebrations.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/goa-wedding">
                  Destination Wedding in Goa
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>🏰 Udaipur</h3>
              <p>Lake Pichola palaces and heritage courtyards for royal weddings.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/udaipur-wedding">
                  Destination Wedding in Udaipur
                </Link>
              </p>
            </article>
            <article className="de-card">
              <h3>📊 Cost Breakdown</h3>
              <p>See what drives venue, food, décor and travel budgets in India.</p>
              <p style={{ marginTop: 10 }}>
                <Link className="de-link" to="/destination-events/destination-wedding-cost-india">
                  Destination Wedding Cost in India
                </Link>
              </p>
            </article>
          </div>
        </section>

        <DestinationQuoteForm defaultEvent="Wedding" heading="Plan your destination wedding" />

        <section>
          <h2>Destination wedding FAQs</h2>
          <details>
            <summary>How far in advance should we start planning?</summary>
            <p>For peak winter dates (November–February), start 8 to 12 months early to secure rooms and auspicious dates.</p>
          </details>
          <details>
            <summary>Can we customise hotels, meals and vehicles for our budget?</summary>
            <p>Yes. Every element—stay category, menus, transfers and décor—is tailored to your budget.</p>
          </details>
          <details>
            <summary>Do you provide an itemised quote?</summary>
            <p>Yes. Venue, food, décor, travel and service charges are shown separately in writing.</p>
          </details>
          <details>
            <summary>Can guests travel from Bhilai, Raipur or other Indian cities?</summary>
            <p>
              Yes. We coordinate guest travel from across India, including dedicated support from{' '}
              <Link className="de-link" to="/destination-events/chhattisgarh/bhilai">
                Bhilai &amp; Chhattisgarh
              </Link>
              .
            </p>
          </details>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default DestinationWeddingService;
