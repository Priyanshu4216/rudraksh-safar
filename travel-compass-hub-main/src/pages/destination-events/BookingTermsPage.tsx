import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';

const BookingTermsPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/booking-and-cancellation-terms`;

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Booking &amp; Cancellation Terms | Destination Events | Rudraksh Safar</title>
        <meta
          name="description"
          content="Read Rudraksh Safar's transparent booking, itemised quoting, written agreement and cancellation policy framework for destination events."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Booking & Cancellation Terms | Rudraksh Safar" />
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
              { '@type': 'TravelAgency', name: 'Rudraksh Safar', url: `${SITE_URL}/`, telephone: '+91-92036-50311', taxID: '22AGBPC7350G1ZZ' },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'Destination Events', item: `${SITE_URL}/destination-events` },
                  { '@type': 'ListItem', position: 3, name: 'Booking & Cancellation Terms', item: canonical },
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
          { label: 'Booking & cancellation terms' },
        ]}
      >
        <header className="de-hero">
          <h1>Booking &amp; Cancellation Terms</h1>
          <p>Clear, written terms before you pay—no hidden fees or vague bundles.</p>
        </header>

        <section>
          <h2>How bookings work</h2>
          <ul className="de-steps">
            <li><strong>Itemised quotes:</strong> Venue, food, décor, travel/transfers and service fees are listed separately so you can review every cost.</li>
            <li><strong>Written agreement:</strong> Event dates, confirmed inclusions, payment schedule and cancellation terms are shared in writing before confirmation.</li>
            <li><strong>One coordinator:</strong> You are assigned a single point of contact from first consultation through farewell.</li>
            <li><strong>Weather &amp; vendor backups:</strong> Indoor backup halls and vendor alternatives are agreed prior to the event.</li>
            <li><strong>Cancellation terms:</strong> Because hotels, airlines and event vendors apply different cutoff dates by season and property, exact refund and rescheduling slabs are specified in your event’s written agreement prior to payment.</li>
          </ul>
          <p style={{ marginTop: 18 }}>
            Questions? Call <a className="de-link" href="tel:+919203650311">+91 92036 50311</a> or return to{' '}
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

export default BookingTermsPage;
