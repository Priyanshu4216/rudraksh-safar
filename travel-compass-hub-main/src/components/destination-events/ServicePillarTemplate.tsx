import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from './DestinationEventsShell';
import { DestinationQuoteForm } from './DestinationQuoteForm';
import { DestinationExplorer } from './DestinationExplorer';

export interface ServicePillarConfig {
  slug: string;
  breadcrumbLabel: string;
  h1: string;
  heroSubtitle: string;
  ctaLabel: string;
  defaultEvent: string;
  defaultPlace?: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  serviceType: string;
  serviceName: string;
  areaServed: string[];
  directAnswer: string;
  quickFacts: { label: string; value: string }[];
  whoItSuits: string;
  inclusions: { icon: string; title: string; desc: string }[];
  comparisonHeading: string;
  comparisonHeaders: [string, string, string];
  comparisonRows: [string, string, string][];
  itineraryHeading: string;
  itinerary: { step: string; detail: string }[];
  seasonRows: { destination: string; months: string; bestFor: string }[];
  costFactors: string[];
  rules: { label: string; text: string; linkUrl?: string; linkText?: string }[];
  checklist: { phase: string; tasks: string }[];
  relatedLinks: { label: string; to: string }[];
  faqs: { q: string; a: string }[];
}

export const ServicePillarTemplate: React.FC<{ config: ServicePillarConfig }> = ({ config }) => {
  const canonical = `${SITE_URL}/destination-events/${config.slug}`;
  const [selectedPlace, setSelectedPlace] = useState(config.defaultPlace || '');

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
        serviceType: config.serviceType,
        name: config.serviceName,
        description: config.metaDescription,
        provider: { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/` },
        areaServed: config.areaServed,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
          { '@type': 'ListItem', position: 3, name: config.breadcrumbLabel, item: canonical },
        ],
      },
      {
        '@type': 'HowTo',
        name: `How to plan ${config.breadcrumbLabel.toLowerCase()} with Rudraksh Safar`,
        step: config.checklist.map((c, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: c.phase,
          text: c.tasks,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((f) => ({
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
        <title>{config.metaTitle}</title>
        <meta name="description" content={config.metaDescription} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={config.ogTitle} />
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
          { label: config.breadcrumbLabel },
        ]}
        defaultPlace={config.defaultPlace}
      >
        <header className="de-hero">
          <h1>{config.h1}</h1>
          <p>{config.heroSubtitle}</p>
          <a className="de-btn" href="#plan">
            {config.ctaLabel}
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
                  <th>Planning Parameter</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {config.quickFacts.map((fact) => (
                  <tr key={fact.label}>
                    <td><strong>{fact.label}</strong></td>
                    <td>{fact.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Who it suits &amp; what is included</h2>
          <p>{config.whoItSuits}</p>
          <div className="de-grid" style={{ marginTop: 18 }}>
            {config.inclusions.map((inc) => (
              <article className="de-card" key={inc.title}>
                <h3>{inc.icon} {inc.title}</h3>
                <p>{inc.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>{config.comparisonHeading}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>{config.comparisonHeaders[0]}</th>
                  <th>{config.comparisonHeaders[1]}</th>
                  <th>{config.comparisonHeaders[2]}</th>
                </tr>
              </thead>
              <tbody>
                {config.comparisonRows.map((row) => (
                  <tr key={row[0]}>
                    <td><strong>{row[0]}</strong></td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>{config.itineraryHeading}</h2>
          <ol className="de-steps">
            {config.itinerary.map((item) => (
              <li key={item.step}>
                <strong>{item.step}:</strong> {item.detail}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Best destinations &amp; seasons</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Good Months</th>
                  <th>Best For</th>
                </tr>
              </thead>
              <tbody>
                {config.seasonRows.map((s) => (
                  <tr key={s.destination}>
                    <td><strong>{s.destination}</strong></td>
                    <td>{s.months}</td>
                    <td>{s.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Cost factors &amp; budget planning</h2>
          <ul className="de-steps">
            {config.costFactors.map((cf) => (
              <li key={cf}>{cf}</li>
            ))}
          </ul>
          <p style={{ marginTop: 12 }}>
            See our{' '}
            <Link className="de-link" to="/destination-events/destination-wedding-cost-india">
              India cost &amp; budgeting guide
            </Link>{' '}
            for how itemised quoting works.
          </p>
        </section>

        <section>
          <h2>Permits, music curfews &amp; safety rules</h2>
          <ul className="de-steps">
            {config.rules.map((r) => (
              <li key={r.label}>
                <strong>{r.label}:</strong> {r.text}{' '}
                {r.linkUrl && r.linkText && (
                  <a className="de-link" href={r.linkUrl} target="_blank" rel="noopener noreferrer">
                    {r.linkText}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Planning checklist</h2>
          <ol className="de-steps">
            {config.checklist.map((c) => (
              <li key={c.phase}>
                <strong>{c.phase}:</strong> {c.tasks}
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 16 }}>
            Related guides:{' '}
            {config.relatedLinks.map((rl, idx) => (
              <React.Fragment key={rl.to}>
                {idx > 0 && ' · '}
                <Link className="de-link" to={rl.to}>
                  {rl.label}
                </Link>
              </React.Fragment>
            ))}
          </p>
        </section>

        <DestinationExplorer
          headingPrefix={`Explore destinations for ${config.breadcrumbLabel.toLowerCase()} —`}
          onSelectPlace={(placeName) => setSelectedPlace(placeName)}
        />

        <DestinationQuoteForm
          defaultEvent={config.defaultEvent}
          defaultPlace={selectedPlace || config.defaultPlace}
          heading={config.ctaLabel}
        />

        <section>
          <h2>Frequently asked questions</h2>
          {config.faqs.map((f) => (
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
