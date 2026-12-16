import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const GoaWeddingPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/goa-wedding`;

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
        serviceType: 'Destination Wedding Planning in Goa',
        name: 'Destination Wedding in Goa',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['Goa', 'India'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Goa Wedding', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Which is better for a Goa wedding, North Goa or South Goa?',
            acceptedAnswer: { '@type': 'Answer', text: 'North Goa suits lively parties and boutique villas; South Goa suits larger resorts and quieter beachfront lawns.' },
          },
          {
            '@type': 'Question',
            name: 'Can we have a beach wedding in Goa during monsoon?',
            acceptedAnswer: { '@type': 'Answer', text: 'June to September sees heavy rain, so we recommend indoor banquet halls or covered waterproof structures if choosing monsoon dates.' },
          },
          {
            '@type': 'Question',
            name: 'How many months in advance should we book Goa venues?',
            acceptedAnswer: { '@type': 'Answer', text: 'For November to February dates, aim for 8 to 12 months ahead to secure enough rooms together.' },
          },
          {
            '@type': 'Question',
            name: 'Can music continue past 10 PM in Goa?',
            acceptedAnswer: { '@type': 'Answer', text: 'Outdoor sound must stop by 10:00 PM under noise rules; indoor soundproofed banquet halls can host after-parties subject to venue rules.' },
          },
          {
            '@type': 'Question',
            name: 'Do you arrange guest airport pickups from both GOX and GOI?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. We schedule coaches and cabs from both Mopa (GOX) and Dabolim (GOI) airports as well as Madgaon and Thivim stations.' },
          },
          {
            '@type': 'Question',
            name: 'Do Indian guests need any permits or visas for a Goa wedding?',
            acceptedAnswer: { '@type': 'Answer', text: 'No passport or visa is needed for Indian guests. However, serving alcohol at private outdoor events requires an occasional excise permit, and drones require DGCA Digital Sky clearance.' },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Wedding in Goa | Planner &amp; Guide | Rudraksh Safar</title>
        <meta
          name="description"
          content="Plan a destination wedding in Goa with Rudraksh Safar. Best months, North vs South Goa venues, 3-day itinerary, sound & liquor rules, and free custom quote."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Wedding in Goa | Rudraksh Safar" />
        <meta property="og:description" content="Beach vows, resort buyouts, itineraries & permit guidance for Goa weddings." />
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
          { label: 'Goa wedding' },
        ]}
        defaultPlace="Goa"
      >
        <header className="de-hero">
          <h1>Destination Wedding in Goa</h1>
          <p>
            Coastal lawns, sunset pheras, resort buyouts and lively sangeet nights—planned end-to-end with guest
            travel, stays, décor and our in-house event crew.
          </p>
          <a className="de-btn" href="#plan">
            Get Goa wedding plan
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Goa is one of India’s most accessible beach wedding destinations, avoiding passport and visa requirements
              for domestic guests. Peak wedding weather runs from November to February. Rudraksh Safar arranges Goa
              venues, guest rooms, transfers, décor, catering and local permits with an itemised quote.
            </p>
          </div>
          <div style={{ overflowX: 'auto', marginTop: 18 }}>
            <table>
              <thead>
                <tr>
                  <th>Planning Factor</th>
                  <th>Goa Wedding Details</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Best Months</strong></td><td>November to February (cool evenings, dry coastal weather)</td></tr>
                <tr><td><strong>Weather Caution</strong></td><td>June to September (monsoon rain; requires indoor banquet backup)</td></tr>
                <tr><td><strong>Airports</strong></td><td>Manohar International (GOX, North Goa) &amp; Dabolim (GOI, Central/South)</td></tr>
                <tr><td><strong>Railheads</strong></td><td>Madgaon (MAO), Thivim (THVM), Vasco-da-Gama (VSG)</td></tr>
                <tr><td><strong>Outdoor Sound Cutoff</strong></td><td>10:00 PM under CPCB Noise Rules (indoor halls for after-parties)</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Best months, weather &amp; how to get there</h2>
          <ul className="de-steps">
            <li><strong>Good months:</strong> November to February offers pleasant coastal evenings and minimal rain. March and October are warmer shoulder months.</li>
            <li><strong>Weather caution:</strong> June to September brings heavy monsoon rain and high humidity; outdoor beach or lawn functions require covered indoor backups.</li>
            <li><strong>By air:</strong> Manohar International Airport (GOX, Mopa in North Goa) and Goa International Airport (GOI, Dabolim in Central/South Goa).</li>
            <li><strong>By rail &amp; road:</strong> Madgaon (MAO), Thivim (THVM) and Vasco-da-Gama (VSG) railway stations, plus NH-66 road connectivity.</li>
          </ul>
        </section>

        <section>
          <h2>Venue areas &amp; hotel categories</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>North Goa</h3>
              <p>Lively coastal belt suited to sundowner sangeets, boutique villa stays and vibrant after-parties.</p>
            </article>
            <article className="de-card">
              <h3>South Goa</h3>
              <p>Quieter beaches and expansive resort lawns suited to multi-function family weddings.</p>
            </article>
            <article className="de-card">
              <h3>Stay Categories</h3>
              <p>Options across smart budget resorts, mid-scale beach properties and full-luxury resort buyouts.</p>
            </article>
          </div>
        </section>

        <section>
          <h2>Sample 3-day Goa wedding itinerary</h2>
          <ol className="de-steps">
            <li><strong>Day 1 (Welcome &amp; Mehendi):</strong> Guest airport pickups, check-in hampers, afternoon poolside mehendi and welcome dinner.</li>
            <li><strong>Day 2 (Haldi &amp; Sangeet):</strong> Morning floral haldi, afternoon rest/beach time, evening sangeet stage with DJ and choreography.</li>
            <li><strong>Day 3 (Wedding &amp; Reception):</strong> Sunset baraat and pheras on the lawn, followed by dinner reception and next-morning farewell transfers.</li>
          </ol>
        </section>

        <section>
          <h2>What affects Goa wedding costs</h2>
          <p>
            Total spend depends on guest count, room nights, season (December–January peak vs shoulder dates), resort
            category, food &amp; beverage menu, décor scale and travel from your home city. See our{' '}
            <Link className="de-link" to="/destination-events/destination-wedding-cost-india">
              India destination wedding cost guide
            </Link>{' '}
            for a full breakdown, or ask us for an itemised quote.
          </p>
        </section>

        <section>
          <h2>Permits, music, drone &amp; alcohol rules</h2>
          <ul className="de-steps">
            <li>
              <strong>Outdoor music curfew:</strong> Under the{' '}
              <a
                className="de-link"
                href="https://cpcb.nic.in/noise-pollution-rules/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Noise Pollution (Regulation and Control) Rules
              </a>
              , outdoor loudspeakers/amplified music are generally restricted after 10:00 PM; late-night after-parties
              must move to sound-insulated indoor banquet halls.
            </li>
            <li>
              <strong>Alcohol service:</strong> Serving liquor at private wedding events outside licensed bar areas
              requires an occasional/temporary excise permit from the{' '}
              <a
                className="de-link"
                href="https://goaexcise.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Department of Excise, Government of Goa
              </a>
              .
            </li>
            <li>
              <strong>Drones:</strong> Drone photography must follow{' '}
              <a
                className="de-link"
                href="https://digitalsky.dgca.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                DGCA Digital Sky
              </a>{' '}
              airspace zones (especially near Dabolim/Mopa airports) and venue permission.
            </li>
            <li>
              <strong>Beach &amp; CRZ setups:</strong> Temporary structures on public beaches are subject to Coastal
              Regulation Zone (CRZ) and local panchayat/tourism permissions; we verify property-specific permissions
              before you book.
            </li>
          </ul>
        </section>

        <section>
          <h2>Related destinations &amp; services</h2>
          <p>
            Comparing coastal vs palace weddings? Explore{' '}
            <Link className="de-link" to="/destination-events/udaipur-wedding">
              Destination Wedding in Udaipur
            </Link>
            ,{' '}
            <Link className="de-link" to="/destination-events/destination-wedding">
              full wedding planning
            </Link>
            ,{' '}
            <Link className="de-link" to="/destination-events/pre-wedding-shoot">
              pre-wedding shoots
            </Link>
            , or{' '}
            <Link className="de-link" to="/destination-events/chhattisgarh/bhilai">
              planning from Bhilai, Chhattisgarh
            </Link>
            .
          </p>
        </section>

        <DestinationQuoteForm defaultEvent="Wedding" defaultPlace="Goa" heading="Get your Goa wedding quote" />

        <section>
          <h2>Goa destination wedding FAQs</h2>
          <details>
            <summary>Which is better for a Goa wedding, North Goa or South Goa?</summary>
            <p>North Goa suits lively parties and boutique villas; South Goa suits larger resorts and quieter beachfront lawns.</p>
          </details>
          <details>
            <summary>Can we have a beach wedding in Goa during monsoon?</summary>
            <p>June to September sees heavy rain, so we recommend indoor banquet halls or covered waterproof structures if choosing monsoon dates.</p>
          </details>
          <details>
            <summary>How many months in advance should we book Goa venues?</summary>
            <p>For November to February dates, aim for 8 to 12 months ahead to secure enough rooms together.</p>
          </details>
          <details>
            <summary>Can music continue past 10 PM in Goa?</summary>
            <p>Outdoor sound must stop by 10:00 PM under noise rules; indoor soundproofed banquet halls can host after-parties subject to venue rules.</p>
          </details>
          <details>
            <summary>Do you arrange guest airport pickups from both GOX and GOI?</summary>
            <p>Yes. We schedule coaches and cabs from both Mopa (GOX) and Dabolim (GOI) airports as well as Madgaon and Thivim stations.</p>
          </details>
          <details>
            <summary>Do Indian guests need any permits or visas for a Goa wedding?</summary>
            <p>No passport or visa is needed for Indian guests. However, serving alcohol at private outdoor events requires an occasional excise permit, and drones require DGCA Digital Sky clearance.</p>
          </details>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default GoaWeddingPage;
