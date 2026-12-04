import { useState } from 'react';
import { SiloLinksSection } from '@/components/seo/SiloLinksSection';
import { DOMESTIC_SILO_LINKS, WHERE_TO_GO_LINKS } from '@/data/siloLinks';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import DomesticHero from '@/components/domestic/DomesticHero';
import DomesticFinderAndTrending, { FinderFilters } from '@/components/domestic/DomesticFinderAndTrending';
import DomesticCollectionsAndCompare from '@/components/domestic/DomesticCollectionsAndCompare';
import DomesticGuideAndFaq from '@/components/domestic/DomesticGuideAndFaq';
import {
  ALL_DESTINATIONS,
  CITY_DEPARTURE_LINKS,
  DOMESTIC_FAQS,
  PHONE_E164,
  VibeCategory,
} from '@/components/domestic/domesticData';


export const domesticPackages = [
  {
    id: 'andaman',
    title: 'Andaman Beach Holiday',
    location: 'Andaman Islands',
    duration: '6 Days / 5 Nights',
    price: '₹32,999',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
    tag: 'Beach',
  },
  {
    id: 'kashmir',
    title: 'Kashmir Paradise',
    location: 'Jammu & Kashmir',
    duration: '6 Days / 5 Nights',
    price: '₹22,999',
    image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?q=80&w=2070&auto=format&fit=crop',
    tag: 'Romantic',
  },
  {
    id: 'udaipur',
    title: 'Udaipur Royal Escape',
    location: 'Rajasthan',
    duration: '4 Days / 3 Nights',
    price: '₹14,999',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop',
    tag: 'Heritage',
  },
  {
    id: 'shimla-manali',
    title: 'Shimla Manali Adventure',
    location: 'Himachal Pradesh',
    duration: '7 Days / 6 Nights',
    price: '₹15,999',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop',
    tag: 'Adventure',
  },
  {
    id: 'kodaikanal',
    title: 'Kodaikanal Retreat',
    location: 'Tamil Nadu',
    duration: '4 Days / 3 Nights',
    price: '₹13,999',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
    tag: 'Nature',
  },
  {
    id: 'chardham',
    title: 'Char Dham Yatra',
    location: 'Uttarakhand',
    duration: '12 Days / 11 Nights',
    price: '₹17,999',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop',
    tag: 'Spiritual',
  },
  {
    id: 'ladakh',
    title: 'Ladakh Expedition',
    location: 'Leh-Ladakh',
    duration: '8 Days / 7 Nights',
    price: '₹24,999',
    image: 'https://images.unsplash.com/photo-1545652985-5edd365b12eb?q=80&w=2070&auto=format&fit=crop',
    tag: 'Expedition',
  },
  {
    id: 'goa',
    title: 'Goa Getaway',
    location: 'Goa',
    duration: '4 Days / 3 Nights',
    price: '₹11,999',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2074&auto=format&fit=crop',
    tag: 'Beach',
  },
  {
    id: 'manali',
    title: 'Manali Adventure',
    location: 'Himachal Pradesh',
    duration: '5 Days / 4 Nights',
    price: '₹9,999',
    image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?q=80&w=2070&auto=format&fit=crop',
    tag: 'Adventure',
  },
  {
    id: 'munnar',
    title: 'Munnar Tea Trails',
    location: 'Kerala',
    duration: '4 Days / 3 Nights',
    price: '₹19,999',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070&auto=format&fit=crop',
    tag: 'Nature',
  },
  {
    id: 'haridwar-rishikesh',
    title: 'Haridwar Rishikesh',
    location: 'Uttarakhand',
    duration: '3 Days / 2 Nights',
    price: '₹9,999',
    image: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?q=80&w=2070&auto=format&fit=crop',
    tag: 'Spiritual',
  },
  {
    id: 'gangtok-darjeeling',
    title: 'Gangtok Darjeeling',
    location: 'Sikkim & West Bengal',
    duration: '7 Days / 6 Nights',
    price: '₹28,999',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2074&auto=format&fit=crop',
    tag: 'Hill Station',
  },
  {
    id: 'darjeeling',
    title: 'Darjeeling Escape',
    location: 'West Bengal',
    duration: '4 Days / 3 Nights',
    price: '₹16,999',
    image: 'https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?q=80&w=2066&auto=format&fit=crop',
    tag: 'Heritage',
  },
  {
    id: 'spiti',
    title: 'Spiti Valley',
    location: 'Himachal Pradesh',
    duration: '9 Days / 8 Nights',
    price: '₹32,999',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop',
    tag: 'Remote',
  },
];

const DomesticPackages = () => {
  const [filters, setFilters] = useState<FinderFilters>({
    query: '',
    month: 0,
    vibe: 'All',
    region: 'All',
    budget: 35000,
  });

  const updateFilters = (next: Partial<FinderFilters>) => {
    setFilters((prev) => ({ ...prev, ...next }));
  };

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': 'https://rudrakshsafar.com/#agency',
        name: 'Rudraksh Safar',
        url: 'https://rudrakshsafar.com/',
        telephone: PHONE_E164,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '154',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bhilai',
          addressRegion: 'Chhattisgarh',
          postalCode: '490023',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Service',
        serviceType: 'Domestic tour packages',
        provider: { '@id': 'https://rudrakshsafar.com/#agency' },
        areaServed: CITY_DEPARTURE_LINKS.map((c) => ({ '@type': 'City', name: c.city })),
      },
      {
        '@type': 'ItemList',
        name: 'Domestic tour packages and destinations India',
        numberOfItems: ALL_DESTINATIONS.length,
        itemListElement: ALL_DESTINATIONS.map((dest, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: dest.name,
          ...(dest.url ? { url: `https://rudrakshsafar.com${dest.url}` } : {}),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: DOMESTIC_FAQS.map((item) => ({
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

  const scrollToFinder = () => {
    document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroSearch = (query: string, month: number) => {
    updateFilters({ query, month, vibe: 'All', region: 'All' });
    scrollToFinder();
  };

  const handleSelectCollection = (vibe: VibeCategory) => {
    updateFilters({ vibe, month: 0, region: 'All', query: '' });
    scrollToFinder();
  };

  const handleSelectMonth = (month: number) => {
    updateFilters({ month, vibe: 'All', region: 'All', query: '' });
    scrollToFinder();
  };

  const handleSelectStateQuery = (state: string) => {
    updateFilters({ query: state, month: 0, vibe: 'All', region: 'All' });
    scrollToFinder();
  };

  return (
    <>
      <Helmet>
        <title>Domestic Tour Packages India 2026: Goa, Manali, Kashmir, Char Dham | Rudraksh Safar</title>
        <meta
          name="description"
          content="Compare domestic tour packages in India from ₹9,999: Goa, Manali, Kashmir, Ladakh, Andaman, Kerala and Char Dham. Filter by month and budget. Custom quote in 10 minutes from Bhilai and Raipur."
        />
        <meta
          name="keywords"
          content="domestic tour packages India, India holiday packages, family tour packages india, budget domestic trips, pilgrimage tours India, best holiday destinations india"
        />
        <link rel="canonical" href="https://rudrakshsafar.com/domestic-packages" />
        <meta property="og:title" content="Domestic Tour Packages in India | Rudraksh Safar" />
        <meta property="og:type" content="website" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <Navbar />

      <main className="domestic-page min-h-screen pt-20 sm:pt-24">
        <DomesticHero
          query={filters.query}
          month={filters.month}
          onQueryChange={(q) => updateFilters({ query: q })}
          onMonthChange={(m) => updateFilters({ month: m })}
          onApplySearch={handleHeroSearch}
        />
        <DomesticFinderAndTrending filters={filters} onChangeFilters={updateFilters} />
        <DomesticCollectionsAndCompare
          onSelectCollection={handleSelectCollection}
          onSelectMonth={handleSelectMonth}
        />
        <DomesticGuideAndFaq onSelectStateQuery={handleSelectStateQuery} />
      </main>

            <SiloLinksSection title="Explore Domestic Destinations, Packages & Guides" links={DOMESTIC_SILO_LINKS} />
      <SiloLinksSection title="Discover Where To Go" links={WHERE_TO_GO_LINKS} />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default DomesticPackages;
