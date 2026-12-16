import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';
import { DestinationQuoteForm } from '@/components/destination-events/DestinationQuoteForm';

const UdaipurWeddingPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/udaipur-wedding`;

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
        serviceType: 'Destination Wedding Planning in Udaipur',
        name: 'Destination Wedding in Udaipur',
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: ['Udaipur', 'Rajasthan', 'India'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: 'Udaipur Wedding', item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'When is the best season for an Udaipur wedding?',
            acceptedAnswer: { '@type': 'Answer', text: 'October to March offers the best weather for outdoor courtyard and lakeside functions.' },
          },
          {
            '@type': 'Question',
            name: 'Are Udaipur weddings only for ultra-luxury budgets?',
            acceptedAnswer: { '@type': 'Answer', text: 'No. While Udaipur has iconic luxury palaces, it also has boutique heritage hotels and Aravalli resorts for mid-range budgets.' },
          },
          {
            '@type': 'Question',
            name: 'How do guests reach Udaipur?',
            acceptedAnswer: { '@type': 'Answer', text: 'Guests fly into Maharana Pratap Airport (UDR) or arrive by train at Udaipur City (UDZ). We arrange all group transfers.' },
          },
          {
            '@type': 'Question',
            name: 'Can we combine a pre-wedding shoot with our Udaipur wedding?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. Many couples arrive 1–2 days early for a shoot; we handle locations and local transport.' },
          },
          {
            '@type': 'Question',
            name: 'What happens to music after 10 PM in Udaipur?',
            acceptedAnswer: { '@type': 'Answer', text: 'Outdoor speakers must stop by 10:00 PM; we shift after-parties into indoor banquet spaces where permitted.' },
          },
          {
            '@type': 'Question',
            name: 'Should we choose Lake Pichola or Aravalli hills for our venue?',
            acceptedAnswer: { '@type': 'Answer', text: 'Lake Pichola suits intimate heritage weddings with iconic backdrops; Fateh Sagar and Aravalli resorts offer larger lawns and easier coach parking for 150+ guest baraats.' },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Destination Wedding in Udaipur | Planner &amp; Guide | Rudraksh Safar</title>
        <meta
          name="description"
          content="Plan a destination wedding in Udaipur with Rudraksh Safar. Lake-view palaces, best months, transport, 3-day itinerary, permit rules and free itemised quote."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Destination Wedding in Udaipur | Rudraksh Safar" />
        <meta property="og:description" content="Heritage palaces, Aravalli resorts, itineraries & permit guidance for Udaipur weddings." />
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
          { label: 'Udaipur wedding' },
        ]}
        defaultPlace="Udaipur"
      >
        <header className="de-hero">
          <h1>Destination Wedding in Udaipur</h1>
          <p>
            Lake-view courtyards, Aravalli hill resorts and royal baraats—tailored around your guest count, functions
            and budget by Rudraksh Safar.
          </p>
          <a className="de-btn" href="#plan">
            Get Udaipur wedding plan
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>
              Udaipur is India’s flagship lake-and-palace wedding destination, ideal from October to March. Rudraksh
              Safar manages Udaipur venue shortlisting, guest flights and trains, local transfers, décor, folk
              entertainment, catering and on-site coordination with an itemised quote.
            </p>
          </div>
          <div style={{ overflowX: 'auto', marginTop: 18 }}>
            <table>
              <thead>
                <tr>
                  <th>Planning Factor</th>
                  <th>Udaipur Wedding Details</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Best Months</strong></td><td>October to March (crisp mornings, cool evenings)</td></tr>
                <tr><td><strong>Weather Caution</strong></td><td>April–June heat for daytime functions; Dec–Jan nights need heaters</td></tr>
                <tr><td><strong>Nearest Airport</strong></td><td>Maharana Pratap Airport (UDR, Dabok — ~22 km from city)</td></tr>
                <tr><td><strong>Railheads</strong></td><td>Udaipur City (UDZ) &amp; Rana Pratap Nagar (RPZ)</td></tr>
                <tr><td><strong>Outdoor Sound Cutoff</strong></td><td>10:00 PM under CPCB Noise Rules (indoor halls for after-parties)</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Best months, weather &amp; how to get there</h2>
          <ul className="de-steps">
            <li><strong>Good months:</strong> October to March brings crisp mornings and cool evenings suited to outdoor courtyard pheras and daytime haldi.</li>
            <li><strong>Weather caution:</strong> April to June can be hot for daytime outdoor events; December–January nights can be chilly, requiring outdoor heaters.</li>
            <li><strong>By air:</strong> Maharana Pratap Airport (UDR, Dabok), roughly 22 km from the city centre.</li>
            <li><strong>By rail &amp; road:</strong> Udaipur City (UDZ) and Rana Pratap Nagar (RPZ) railway stations, plus NH-48 highway access.</li>
          </ul>
        </section>

        <section>
          <h2>Venue areas &amp; hotel categories</h2>
          <div className="de-grid">
            <article className="de-card">
              <h3>Lake Pichola &amp; Old City</h3>
              <p>Iconic heritage architecture and lakeside ghats, suited to intimate to mid-size celebrations.</p>
            </article>
            <article className="de-card">
              <h3>Fateh Sagar &amp; Aravalli Hills</h3>
              <p>Expansive resort lawns and valley-view properties suited to larger guest lists and grand baraats.</p>
            </article>
            <article className="de-card">
              <h3>Stay Categories</h3>
              <p>Choices ranging from comfortable boutique hotels to heritage havelis and luxury palace resorts.</p>
            </article>
          </div>
        </section>

        <section>
          <h2>Sample 3-day Udaipur wedding itinerary</h2>
          <ol className="de-steps">
            <li><strong>Day 1 (Arrival &amp; Mehendi):</strong> Airport/station transfers, traditional welcome, afternoon lakeside mehendi with folk music.</li>
            <li><strong>Day 2 (Haldi &amp; Sangeet):</strong> Morning courtyard haldi, afternoon heritage break, grand evening sangeet with stage, lights and DJ.</li>
            <li><strong>Day 3 (Baraat, Pheras &amp; Reception):</strong> Royal baraat entry, sunset mandap pheras, sit-down or buffet reception dinner.</li>
          </ol>
        </section>

        <section>
          <h2>What affects Udaipur wedding costs</h2>
          <p>
            Costs vary by palace vs resort venue category, room buyout requirements, guest count, peak auspicious dates,
            custom floral/mandap décor and travel logistics. Review our{' '}
            <Link className="de-link" to="/destination-events/destination-wedding-cost-india">
              India destination wedding cost guide
            </Link>{' '}
            or request a custom itemised quote.
          </p>
        </section>

        <section>
          <h2>Permits, sound, drone &amp; heritage rules</h2>
          <ul className="de-steps">
            <li>
              <strong>Outdoor sound curfew:</strong> Under the{' '}
              <a
                className="de-link"
                href="https://cpcb.nic.in/noise-pollution-rules/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Noise Pollution (Regulation and Control) Rules
              </a>
              , outdoor amplified music is restricted after 10:00 PM; indoor banquet halls are used for late-night
              functions.
            </li>
            <li>
              <strong>Drones:</strong> Aerial filming must comply with{' '}
              <a
                className="de-link"
                href="https://digitalsky.dgca.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                DGCA Digital Sky
              </a>{' '}
              zones and explicit hotel/heritage property approval.
            </li>
            <li>
              <strong>Alcohol &amp; processions:</strong> Temporary event liquor permits follow{' '}
              <a
                className="de-link"
                href="https://excise.rajasthan.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Rajasthan Excise Department
              </a>{' '}
              rules, and old-city baraat/traffic rules are checked with local authorities and your venue before
              booking.
            </li>
          </ul>
        </section>

        <section>
          <h2>Related destinations &amp; services</h2>
          <p>
            Also consider{' '}
            <Link className="de-link" to="/destination-events/goa-wedding">
              Destination Wedding in Goa
            </Link>
            ,{' '}
            <Link className="de-link" to="/destination-events/pre-wedding-shoot">
              Udaipur pre-wedding shoots
            </Link>
            ,{' '}
            <Link className="de-link" to="/destination-events/destination-wedding">
              full wedding planning
            </Link>
            , or{' '}
            <Link className="de-link" to="/destination-events/chhattisgarh/bhilai">
              planning from Bhilai, Chhattisgarh
            </Link>
            .
          </p>
        </section>

        <DestinationQuoteForm defaultEvent="Wedding" defaultPlace="Udaipur" heading="Get your Udaipur wedding quote" />

        <section>
          <h2>Udaipur destination wedding FAQs</h2>
          <details>
            <summary>When is the best season for an Udaipur wedding?</summary>
            <p>October to March offers the best weather for outdoor courtyard and lakeside functions.</p>
          </details>
          <details>
            <summary>Are Udaipur weddings only for ultra-luxury budgets?</summary>
            <p>No. While Udaipur has iconic luxury palaces, it also has boutique heritage hotels and Aravalli resorts for mid-range budgets.</p>
          </details>
          <details>
            <summary>How do guests reach Udaipur?</summary>
            <p>Guests fly into Maharana Pratap Airport (UDR) or arrive by train at Udaipur City (UDZ). We arrange all group transfers.</p>
          </details>
          <details>
            <summary>Can we combine a pre-wedding shoot with our Udaipur wedding?</summary>
            <p>Yes. Many couples arrive 1–2 days early for a shoot; we handle locations and local transport.</p>
          </details>
          <details>
            <summary>What happens to music after 10 PM in Udaipur?</summary>
            <p>Outdoor speakers must stop by 10:00 PM; we shift after-parties into indoor banquet spaces where permitted.</p>
          </details>
          <details>
            <summary>Should we choose Lake Pichola or Aravalli hills for our venue?</summary>
            <p>Lake Pichola suits intimate heritage weddings with iconic backdrops; Fateh Sagar and Aravalli resorts offer larger lawns and easier coach parking for 150+ guest baraats.</p>
          </details>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default UdaipurWeddingPage;
