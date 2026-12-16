import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from './DestinationEventsShell';
import { DestinationQuoteForm } from './DestinationQuoteForm';

export interface DestinationFaqItem {
  q: string;
  a: string;
}

export interface DestinationGuideConfig {
  slug: string;
  placeName: string;
  h1: string;
  heroSubtitle: string;
  metaTitle: string;
  metaDescription: string;
  ogDescription: string;
  directAnswer: string;
  areaServed: string[];
  goodMonths: string;
  weatherCaution: string;
  gettingThereAir: string;
  gettingThereRailRoad: string;
  venueAreas: { title: string; desc: string }[];
  itinerary: { day: string; plan: string }[];
  costFactors: string;
  rules: { label: string; text: string; linkUrl?: string; linkText?: string }[];
  relatedLinks: { label: string; to: string }[];
  faqs: DestinationFaqItem[];
}

export const DestinationGuideTemplate: React.FC<{ config: DestinationGuideConfig }> = ({ config }) => {
  const canonical = `${SITE_URL}/destination-events/${config.slug}`;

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
        serviceType: `Destination Wedding Planning in ${config.placeName}`,
        name: config.h1,
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: config.areaServed,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: config.h1, item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>{config.metaTitle}</title>
        <meta name="description" content={config.metaDescription} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`${config.h1} | Rudraksh Safar`} />
        <meta property="og:description" content={config.ogDescription} />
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
          { label: `${config.placeName} wedding` },
        ]}
        defaultPlace={config.placeName}
      >
        <header className="de-hero">
          <h1>{config.h1}</h1>
          <p>{config.heroSubtitle}</p>
          <a className="de-btn" href="#plan">
            Get {config.placeName} wedding plan
          </a>
        </header>

        <section>
          <h2>Quick answer</h2>
          <div className="de-answer-box">
            <p>{config.directAnswer}</p>
          </div>
          <div style={{ overflowX: 'auto', marginTop: 18 }}>
            <table>
              <thead>
                <tr>
                  <th>Planning Factor</th>
                  <th>{config.placeName} Details</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Best Months</strong></td>
                  <td>{config.goodMonths}</td>
                </tr>
                <tr>
                  <td><strong>Weather Caution</strong></td>
                  <td>{config.weatherCaution}</td>
                </tr>
                <tr>
                  <td><strong>Nearest Airport</strong></td>
                  <td>{config.gettingThereAir}</td>
                </tr>
                <tr>
                  <td><strong>Rail &amp; Road Access</strong></td>
                  <td>{config.gettingThereRailRoad}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Best months, weather &amp; how to get there</h2>
          <ul className="de-steps">
            <li><strong>Good months:</strong> {config.goodMonths}</li>
            <li><strong>Weather caution:</strong> {config.weatherCaution}</li>
            <li><strong>By air:</strong> {config.gettingThereAir}</li>
            <li><strong>By rail &amp; road:</strong> {config.gettingThereRailRoad}</li>
          </ul>
        </section>

        <section>
          <h2>Venue areas &amp; hotel categories</h2>
          <div className="de-grid">
            {config.venueAreas.map((area) => (
              <article className="de-card" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Sample 3-day {config.placeName} wedding itinerary</h2>
          <ol className="de-steps">
            {config.itinerary.map((item) => (
              <li key={item.day}>
                <strong>{item.day}:</strong> {item.plan}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Planning timeline for {config.placeName}</h2>
          <ul className="de-steps">
            <li><strong>8–12 months before:</strong> Finalise guest count range, shortlist {config.placeName} venue areas, lock room blocks and auspicious dates.</li>
            <li><strong>4–7 months before:</strong> Confirm décor theme, Indian/custom menu tasting, entertainment crew (anchor, DJ, folk artists) and save-the-dates.</li>
            <li><strong>1–3 months before:</strong> Book group flights/trains, airport coaches, permits (sound/liquor/drone where applicable) and rooming lists.</li>
            <li><strong>Final 2 weeks:</strong> Confirm RSVPs, weather backup hall, run sheet and vendor arrival schedule.</li>
          </ul>
        </section>

        <section>
          <h2>What affects {config.placeName} wedding costs</h2>
          <p>
            {config.costFactors} See our{' '}
            <Link className="de-link" to="/destination-events/destination-wedding-cost-india">
              destination wedding cost guide
            </Link>{' '}
            or request an itemised quote below.
          </p>
        </section>

        <section>
          <h2>Permits, music, drone &amp; alcohol rules</h2>
          <ul className="de-steps">
            {config.rules.map((rule) => (
              <li key={rule.label}>
                <strong>{rule.label}:</strong> {rule.text}{' '}
                {rule.linkUrl && rule.linkText && (
                  <a className="de-link" href={rule.linkUrl} target="_blank" rel="noopener noreferrer">
                    {rule.linkText}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Related destinations &amp; services</h2>
          <p>
            Explore{' '}
            {config.relatedLinks.map((rl, idx) => (
              <React.Fragment key={rl.to}>
                {idx > 0 && ', '}
                <Link className="de-link" to={rl.to}>
                  {rl.label}
                </Link>
              </React.Fragment>
            ))}
            .
          </p>
        </section>

        <DestinationQuoteForm
          defaultEvent="Wedding"
          defaultPlace={config.placeName}
          heading={`Get your ${config.placeName} wedding quote`}
        />

        <section>
          <h2>{config.placeName} destination wedding FAQs</h2>
          {config.faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </section>
      </DestinationEventsShell>
    </>
  );
};
