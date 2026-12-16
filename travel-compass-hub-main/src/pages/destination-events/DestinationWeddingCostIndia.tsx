import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const DestinationWeddingCostIndia: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/destination-wedding-cost-india`;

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
        serviceType: 'Destination Wedding Planning & Cost Consultation',
        name: 'Destination Wedding Cost Guide in India',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Destination Wedding Cost India', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'Why do you show venue, food, décor and travel separately?', acceptedAnswer: { '@type': 'Answer', text: 'An itemised quote lets you see exact costs and adjust hotel tier, menu or décor without hidden bundles.' } },
          { '@type': 'Question', name: 'Do you have options for smaller budgets?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Through multiple hotel tie-ups, we offer smart budget, mid-scale and luxury options.' } },
          { '@type': 'Question', name: 'What details do you need to send an accurate quote?', acceptedAnswer: { '@type': 'Answer', text: 'Share your preferred destination (or vibe), tentative dates, guest count, number of functions and target budget range.' } },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Wedding Cost in India | Factors &amp; Guide | Rudraksh Safar</title>
        <meta
          name="description"
          content="Understand what drives destination wedding costs in India—rooms, food, décor, entertainment, travel and season. Request a free itemised quote from Rudraksh Safar."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Wedding Cost Guide in India | Rudraksh Safar" />
        <meta property="og:description" content="A transparent breakdown of destination wedding cost factors in India with itemised quoting." />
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
          { label: 'Destination wedding cost in India' },
        ]}
      >
        <header className="de-hero">
          <h1>Destination Wedding Cost in India</h1>
          <p>
            Every destination wedding budget is built from clear building blocks. See what drives the cost—and get an
            itemised quote tailored to your guest count and dates.
          </p>
          <a className="de-btn" href="#plan">
            Request itemised quote
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              The cost of a destination wedding in India depends on six main factors: guest count, hotel category and
              room nights, meal plans, décor scale, entertainment and guest travel. Rudraksh Safar provides an itemised
              quote separating venue, food, décor, travel and service fee so you can adjust each item to fit your
              budget.
            </p>
          </div>
        </section>

        <section>
          <h2>The 6 main cost factors</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>1. Rooms &amp; Venue</h3>
              <p>Number of rooms, nights (typically 2 nights/3 days) and resort or heritage category.</p>
            </article>
            <article className="de-card">
              <h3>2. Food &amp; Beverages</h3>
              <p>Per-plate catering for breakfast, lunch, hi-tea, sangeet dinner and wedding feast.</p>
            </article>
            <article className="de-card">
              <h3>3. Décor &amp; Mandap</h3>
              <p>Floral density, stage structures, lighting and custom props across Haldi, Mehendi and Sangeet.</p>
            </article>
            <article className="de-card">
              <h3>4. Travel &amp; Transfers</h3>
              <p>Group flights or trains plus airport coaches and local sedans/SUVs.</p>
            </article>
          </div>
        </section>

        <section>
          <h2>Cost breakdown table (what drives each line item)</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Cost Component</th>
                  <th>Primary Drivers</th>
                  <th>How to Optimise</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Rooms &amp; Venue</strong></td><td>Guest count, 2 vs 3 nights, peak winter vs shoulder dates</td><td>Book shoulder dates or mid-week check-ins</td></tr>
                <tr><td><strong>Food &amp; Beverages</strong></td><td>Number of meal sessions, live counters, Jain/custom menus</td><td>Align menu variety with actual guest attendance</td></tr>
                <tr><td><strong>Décor &amp; Production</strong></td><td>Fresh florals vs structures, number of outdoor stages</td><td>Reuse base stage between Mehendi and Sangeet</td></tr>
                <tr><td><strong>Entertainment</strong></td><td>DJ, anchor, dhol, live band or celebrity artist</td><td>Use Rudraksh Safar’s in-house anchors and DJs</td></tr>
                <tr><td><strong>Travel &amp; Transfers</strong></td><td>Flight/train timing, airport coach &amp; sedan count</td><td>Consolidate guest arrival windows into shared coaches</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Practical ways to optimise your budget</h2>
          <ul className="de-steps">
            <li><strong>Pick shoulder dates:</strong> Avoiding peak December–January long weekends or peak auspicious dates often lowers room tariffs.</li>
            <li><strong>Right-size your guest list:</strong> Room nights and per-plate catering scale directly with headcount.</li>
            <li><strong>Reuse structures across functions:</strong> Smart lighting and floral swaps let one stage serve both Mehendi and Sangeet.</li>
            <li><strong>Compare coastal vs heritage cities:</strong> See our{' '}
              <Link className="de-link" to="/destination-events/goa-wedding">Goa wedding guide</Link> and{' '}
              <Link className="de-link" to="/destination-events/udaipur-wedding">Udaipur wedding guide</Link>.
            </li>
          </ul>
        </section>

        <DestinationQuoteForm defaultEvent="Wedding" heading="Get your itemised quote" />

        <section>
          <h2>Cost guide FAQs</h2>
          <details>
            <summary>Why do you show venue, food, décor and travel separately?</summary>
            <p>An itemised quote lets you see exact costs and adjust hotel tier, menu or décor without hidden bundles.</p>
          </details>
          <details>
            <summary>Do you have options for smaller budgets?</summary>
            <p>Yes. Through multiple hotel tie-ups, we offer smart budget, mid-scale and luxury options.</p>
          </details>
          <details>
            <summary>What details do you need to send an accurate quote?</summary>
            <p>Share your preferred destination (or vibe), tentative dates, guest count, number of functions and target budget range.</p>
          </details>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default DestinationWeddingCostIndia;
