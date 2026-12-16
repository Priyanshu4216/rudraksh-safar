import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';

const AboutDestinationEventsPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/about`;

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>About Rudraksh Safar Destination Events | Bhilai, India</title>
        <meta
          name="description"
          content="Meet Rudraksh Safar—GST & MSME registered destination wedding and event planner based in Supela, Bhilai, serving celebrations across India and abroad."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="About Rudraksh Safar Destination Events" />
        <meta property="og:description" content="In-house event crew, hotel tie-ups across budgets, GST & MSME registered." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Caveat:wght@700&family=DM+Sans:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">
          {JSON.stringify({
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
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
                  { '@type': 'ListItem', position: 3, name: 'About', item: canonical },
                ],
              },
            ],
          })}
        </script>
      </Helmet>

      <DestinationEventsShell
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Destination events', to: '/destination-events' },
          { label: 'About' },
        ]}
      >
        <header className="de-hero">
          <h1>About Rudraksh Safar Destination Events</h1>
          <p>
            One dedicated team for destination weddings, pre-wedding shoots, engagements and birthdays—combining
            travel logistics with in-house event execution.
          </p>
        </header>

        <section>
          <h2>Who we are</h2>
          <ul className="de-steps">
            <li><strong>Registered business:</strong> Rudraksh Safar is GST registered (GSTIN: <code>22AGBPC7350G1ZZ</code>) and MSME registered.</li>
            <li><strong>Office address:</strong> Shop No. 106, Satya Shanti Complex, near Amantran Hotel, Supela, Bhilai, Chhattisgarh 490023.</li>
            <li><strong>Phone &amp; WhatsApp:</strong> <a className="de-link" href="tel:+919203650311">+91 92036 50311</a></li>
            <li><strong>Our in-house crew:</strong> Event managers, anchors, DJs and support staff who run your celebration from start to finish.</li>
            <li><strong>Hotel tie-ups:</strong> Multiple hotel partners across different regions, with options for every budget.</li>
            <li><strong>Tailor-made approach:</strong> Every event is customised around your destination, hotel, meals, transfer vehicles and décor.</li>
          </ul>
          <p style={{ marginTop: 18 }}>
            Read our{' '}
            <Link className="de-link" to="/destination-events/booking-and-cancellation-terms">
              Booking &amp; Cancellation Terms
            </Link>{' '}
            or return to{' '}
            <Link className="de-link" to="/destination-events">
              Destination Events
            </Link>
            .
          </p>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default AboutDestinationEventsPage;
