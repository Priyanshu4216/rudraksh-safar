import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { DestinationEventsShell, SITE_URL } from '@/components/destination-events/DestinationEventsShell';

const DestinationEventsPrivacyPage: React.FC = () => {
  const canonical = `${SITE_URL}/destination-events/privacy-policy`;

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>Privacy Policy | Destination Events | Rudraksh Safar</title>
        <meta
          name="description"
          content="Privacy practices for Rudraksh Safar destination event enquiries, WhatsApp forms and analytics."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Privacy Policy | Destination Events | Rudraksh Safar" />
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
                  { '@type': 'ListItem', position: 3, name: 'Privacy Policy', item: canonical },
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
          { label: 'Privacy policy' },
        ]}
      >
        <header className="de-hero">
          <h1>Privacy Policy (Destination Events)</h1>
          <p>How your enquiry details and analytics are handled on our destination events pages.</p>
        </header>

        <section>
          <h2>Your data &amp; WhatsApp enquiries</h2>
          <ul className="de-steps">
            <li><strong>WhatsApp forms:</strong> Quote and question forms open a pre-filled WhatsApp message on your device. Nothing is sent or stored on a server until you press send inside WhatsApp.</li>
            <li><strong>Analytics privacy:</strong> Page-level interaction tracking (form submits, WhatsApp button clicks and phone clicks) never sends your name, phone number or message text to analytics.</li>
            <li><strong>Event records:</strong> Once you confirm a booking, guest lists and travel/hotel details are used solely to coordinate rooms, transfers and permits with your chosen venues and carriers.</li>
            <li><strong>Contact for privacy questions:</strong> Rudraksh Safar, Shop No. 106, Satya Shanti Complex, near Amantran Hotel, Supela, Bhilai, Chhattisgarh 490023 · <a className="de-link" href="tel:+919203650311">+91 92036 50311</a>.</li>
          </ul>
          <p style={{ marginTop: 18 }}>
            <Link className="de-link" to="/destination-events">
              ← Back to Destination Events
            </Link>
          </p>
        </section>
      </DestinationEventsShell>
    </>
  );
};

export default DestinationEventsPrivacyPage;
