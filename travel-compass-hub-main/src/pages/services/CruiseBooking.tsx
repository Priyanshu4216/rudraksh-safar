import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CruiseHero from '@/components/cruise/CruiseHero';
import CruiseQuickAnswer from '@/components/cruise/CruiseQuickAnswer';
import CruiseTypesAndPlanner from '@/components/cruise/CruiseTypesAndPlanner';
import CruiseCompareAndExperience from '@/components/cruise/CruiseCompareAndExperience';
import CruiseRoutesAndGuide, {
  CRUISE_FAQS,
  CRUISE_GLOSSARY,
} from '@/components/cruise/CruiseRoutesAndGuide';
import { CONTACT } from '@/config/contact';
import './cruise/cruise-theme.css';

const CruiseBooking = () => {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': 'https://rudrakshsafar.com/#agency',
        name: CONTACT.brandName,
        url: 'https://rudrakshsafar.com/',
        telephone: CONTACT.phoneE164,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${CONTACT.headOffice.line1}, ${CONTACT.headOffice.line2}`,
          addressLocality: CONTACT.headOffice.city,
          addressRegion: CONTACT.headOffice.state,
          postalCode: CONTACT.headOffice.postalCode,
          addressCountry: 'IN',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '154',
        },
      },
      {
        '@type': 'Service',
        name: 'Cruise Booking Services India',
        serviceType: 'Cruise holiday booking',
        provider: { '@id': 'https://rudrakshsafar.com/#agency' },
        areaServed: 'IN',
        description:
          'Domestic and international cruise packages with cabin selection, port transfers, visa and documentation help.',
      },
      {
        '@type': 'DefinedTermSet',
        name: 'Cruise Holiday Glossary',
        hasDefinedTerm: CRUISE_GLOSSARY.map((item) => ({
          '@type': 'DefinedTerm',
          name: item.term,
          description: item.def,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: CRUISE_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>
          Cruise Booking India: Cordelia, Royal Caribbean &amp; International Cruise Packages | Rudraksh Safar
        </title>
        <meta
          name="description"
          content="Book domestic and international cruise packages from India. Cordelia, Royal Caribbean, MSC, Costa and more. Honeymoon, family and first-timer cruises with expert help, visa support and a custom quote in 10 minutes."
        />
        <meta
          name="keywords"
          content="cruise booking india, cordelia cruise booking, international cruise packages, honeymoon cruise, family cruise vacation, cruise from mumbai, cruise travel agent raipur bhilai"
        />
        <link rel="canonical" href="https://rudrakshsafar.com/travel-services/cruise-booking" />
        <meta property="og:title" content="Cruise Holidays From India | Rudraksh Safar" />
        <meta
          property="og:description"
          content="Unpack once, wake up somewhere new. Domestic and international cruises, planned end to end."
        />
        <meta property="og:type" content="website" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <Navbar />

      <main className="cruise-page min-h-screen">
        <CruiseHero />
        <CruiseQuickAnswer />
        <CruiseTypesAndPlanner />
        <CruiseCompareAndExperience />
        <CruiseRoutesAndGuide />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default CruiseBooking;
