import { useState } from 'react';
import { SiloLinksSection } from '@/components/seo/SiloLinksSection';
import { INTL_SILO_LINKS, THAILAND_SILO_LINKS } from '@/data/siloLinks';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import InternationalHero from '@/components/international/InternationalHero';
import InternationalTrendingAndFinder, {
  IntlFinderFilters,
} from '@/components/international/InternationalTrendingAndFinder';
import InternationalShowcaseAndBuilder from '@/components/international/InternationalShowcaseAndBuilder';
import InternationalGuideAndFaq from '@/components/international/InternationalGuideAndFaq';
import {
  ALL_INTL_DESTINATIONS,
  INDIA_CITIES,
  INTL_FAQS,
  IntlVibeCategory,
  PHONE_E164,
} from '@/components/international/internationalData';


export const internationalPackages = [
  {
    id: 'phuket',
    title: 'Phuket Beach Paradise',
    location: 'Phuket, Thailand',
    duration: '5 Days / 4 Nights',
    price: '₹42,999',
    image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?q=80&w=2001&auto=format&fit=crop',
    tag: 'Beach Escape',
    visa: 'On Arrival',
    currency: 'Thai Baht (THB)',
    famousPlaces: ['Patong Beach', 'Phi Phi Islands', 'Big Buddha', 'Old Phuket Town'],
    whatToEat: ['Pad Thai', 'Tom Yum', 'Fresh Seafood', 'Mango Sticky Rice'],
    attractions: ['Island Hopping', 'Snorkeling', 'Thai Massage', 'Night Markets'],
    itinerary: ['Day 1: Arrival in Phuket', 'Day 2: Phi Phi Island Tour', 'Day 3: Beach & Water Sports', 'Day 4: Old Town & Big Buddha', 'Day 5: Departure'],
  },
  {
    id: 'singapore',
    title: 'Singapore City Explorer',
    location: 'Singapore',
    duration: '5 Days / 4 Nights',
    price: '₹58,999',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=2052&auto=format&fit=crop',
    tag: 'City Break',
    visa: 'e-Visa',
    currency: 'Singapore Dollar (SGD)',
    famousPlaces: ['Marina Bay Sands', 'Gardens by the Bay', 'Sentosa Island', 'Orchard Road'],
    whatToEat: ['Chilli Crab', 'Hainanese Chicken Rice', 'Laksa', 'Kaya Toast'],
    attractions: ['Universal Studios', 'Singapore Zoo', 'Night Safari', 'Clarke Quay'],
    itinerary: ['Day 1: Arrival & Marina Bay', 'Day 2: Sentosa Island', 'Day 3: Universal Studios', 'Day 4: Gardens & Zoo', 'Day 5: Shopping & Departure'],
  },
  {
    id: 'nepal',
    title: 'Nepal Himalayan Trek',
    location: 'Nepal',
    duration: '7 Days / 6 Nights',
    price: '₹24,999',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2074&auto=format&fit=crop',
    tag: 'Trekking',
    visa: 'On Arrival',
    currency: 'Nepalese Rupee (NPR)',
    famousPlaces: ['Kathmandu Durbar Square', 'Swayambhunath (Monkey Temple)', 'Pokhara Lake', 'Bhaktapur'],
    whatToEat: ['Dal Bhat', 'Momos', 'Newari Khaja Set', 'Sel Roti'],
    attractions: ['Annapurna Base Camp View', 'Pashupatinath Temple', 'Boudhanath Stupa', 'Paragliding in Pokhara'],
    itinerary: ['Day 1: Arrival in Kathmandu', 'Day 2: Kathmandu Valley Tour', 'Day 3: Drive to Pokhara', 'Day 4-5: Pokhara & Sarangkot', 'Day 6: Return to Kathmandu', 'Day 7: Departure'],
  },
  {
    id: 'dubai',
    title: 'Dubai Extravaganza',
    location: 'Dubai, UAE',
    duration: '5 Days / 4 Nights',
    price: '₹54,999',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop',
    tag: 'Luxury',
    visa: 'e-Visa',
    currency: 'UAE Dirham (AED)',
    famousPlaces: ['Burj Khalifa', 'Dubai Mall', 'Palm Jumeirah', 'Dubai Marina'],
    whatToEat: ['Shawarma', 'Al Harees', 'Luqaimat', 'Machboos'],
    attractions: ['Desert Safari', 'Dhow Cruise', 'Ski Dubai', 'Gold Souk Shopping'],
    itinerary: ['Day 1: Arrival & City Tour', 'Day 2: Burj Khalifa & Dubai Mall', 'Day 3: Desert Safari', 'Day 4: Palm & Marina Tour', 'Day 5: Shopping & Departure'],
  },
  {
    id: 'thailand',
    title: 'Thailand Explorer',
    location: 'Thailand',
    duration: '4 Days / 3 Nights',
    price: '₹18,999',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=2039&auto=format&fit=crop',
    tag: 'Beach & Culture',
    visa: 'On Arrival',
    currency: 'Thai Baht (THB)',
    famousPlaces: ['Grand Palace Bangkok', 'Phi Phi Islands', 'Phuket Old Town', 'Wat Arun'],
    whatToEat: ['Pad Thai', 'Tom Yum Soup', 'Green Curry', 'Mango Sticky Rice'],
    attractions: ['Island Hopping', 'Floating Markets', 'Muay Thai Show', 'Night Markets'],
    itinerary: ['Day 1: Bangkok → Pattaya (Arrival + leisure)', 'Day 2: Coral Island speedboat tour', 'Day 3: Pattaya city tour + Alcazar show', 'Day 4: Pattaya → Bangkok (Departure)'],
  },
  {
    id: 'srilanka',
    title: 'Sri Lanka Heritage',
    location: 'Sri Lanka',
    duration: '6 Days / 5 Nights',
    price: '₹35,999',
    image: 'https://images.unsplash.com/photo-1586016413664-864c0dd76f53?q=80&w=2070&auto=format&fit=crop',
    tag: 'Cultural',
    visa: 'ETA Online',
    currency: 'Sri Lankan Rupee (LKR)',
    famousPlaces: ['Sigiriya Rock Fortress', 'Temple of the Tooth', 'Galle Fort', 'Nuwara Eliya'],
    whatToEat: ['Rice & Curry', 'Kottu Roti', 'Hoppers', 'Ceylon Tea'],
    attractions: ['Whale Watching', 'Train to Ella', 'Tea Plantation Tours', 'Safari at Yala'],
    itinerary: ['Day 1: Colombo Arrival', 'Day 2: Sigiriya & Dambulla', 'Day 3: Kandy Tour', 'Day 4: Nuwara Eliya', 'Day 5: Galle Fort', 'Day 6: Departure'],
  },
  {
    id: 'maldives',
    title: 'Maldives Paradise',
    location: 'Maldives',
    duration: '4 Days / 3 Nights',
    price: '₹85,999',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2065&auto=format&fit=crop',
    tag: 'Romantic',
    visa: 'On Arrival',
    currency: 'Maldivian Rufiyaa (MVR)',
    famousPlaces: ['Male City', 'Maafushi Island', 'Veligandu Island', 'Banana Reef'],
    whatToEat: ['Garudhiya', 'Mas Huni', 'Fihunu Mas', 'Fresh Seafood'],
    attractions: ['Snorkeling with Mantas', 'Sunset Dolphin Cruise', 'Underwater Restaurant', 'Water Villa Stay'],
    itinerary: ['Day 1: Male Arrival & Resort Transfer', 'Day 2: Water Activities & Spa', 'Day 3: Island Hopping & Snorkeling', 'Day 4: Leisure & Departure'],
  },
  {
    id: 'bali',
    title: 'Bali Paradise',
    location: 'Bali, Indonesia',
    duration: '6 Days / 5 Nights',
    price: '₹64,999',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop',
    tag: 'Beach Escape',
    visa: 'On Arrival',
    currency: 'Indonesian Rupiah (IDR)',
    famousPlaces: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Uluwatu Temple', 'Seminyak Beach'],
    whatToEat: ['Nasi Goreng', 'Babi Guling', 'Satay', 'Bebek Betutu'],
    attractions: ['Monkey Forest', 'Mount Batur Sunrise', 'Water Temples', 'Beach Clubs'],
    itinerary: ['Day 1: Arrival in Bali', 'Day 2: Ubud Cultural Tour', 'Day 3: Tanah Lot & Rice Terraces', 'Day 4: Beach & Water Sports', 'Day 5: Uluwatu Temple & Kecak Dance', 'Day 6: Departure'],
  },
  {
    id: 'malaysia',
    title: 'Malaysia Truly Asia',
    location: 'Malaysia',
    duration: '5 Days / 4 Nights',
    price: '₹28,999',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2070&auto=format&fit=crop',
    tag: 'City & Highlands',
    visa: 'Visa Free',
    currency: 'Malaysian Ringgit (MYR)',
    famousPlaces: ['Petronas Towers', 'Batu Caves', 'Genting Highlands', 'Langkawi', 'Sunway Lagoon'],
    whatToEat: ['Nasi Lemak', 'Satay', 'Laksa', 'Roti Canai'],
    attractions: ['Cable Car Ride', 'Theme Parks', 'Cave Exploration', 'Island Hopping'],
    itinerary: ['Day 1: Arrival in KL', 'Day 2: Kuala Lumpur City Tour', 'Day 3: Genting Highlands Day Trip', 'Day 4: Sunway Lagoon / Leisure', 'Day 5: Departure'],
  },
  {
    id: 'vietnam',
    title: 'Vietnam Timeless Charm',
    location: 'Vietnam',
    duration: '6 Days / 5 Nights',
    price: '₹32,999',
    image: 'https://images.unsplash.com/photo-1528127220198-3498b6eb06ba?q=80&w=2070&auto=format&fit=crop',
    tag: 'Nature & Culture',
    visa: 'e-Visa',
    currency: 'Vietnamese Dong (VND)',
    famousPlaces: ['Ha Long Bay', 'Hanoi Old Quarter', 'Golden Bridge (Da Nang)', 'Hoi An'],
    whatToEat: ['Pho', 'Banh Mi', 'Egg Coffee', 'Spring Rolls'],
    attractions: ['Overnight Cruise', 'Basket Boat Ride', 'Ancient Town Walk', 'Cave Tours'],
    itinerary: ['Day 1: Arrival in Hanoi', 'Day 2: Hanoi City Tour', 'Day 3: Ha Long Bay Cruise', 'Day 4: Flight to Da Nang', 'Day 5: Ba Na Hills & Golden Bridge', 'Day 6: Departure'],
  },
  {
    id: 'mauritius',
    title: 'Mauritius Honeymoon Bliss',
    location: 'Mauritius',
    duration: '7 Days / 6 Nights',
    price: '₹65,999',
    image: 'https://images.unsplash.com/photo-1555547432-8411a7686567?q=80&w=2070&auto=format&fit=crop',
    tag: 'Honeymoon',
    visa: 'Visa Free',
    currency: 'Mauritian Rupee (MUR)',
    famousPlaces: ['Ile Aux Cerfs', 'Seven Colored Earth', 'Port Louis', 'Casela Park'],
    whatToEat: ['Dholl Puri', 'Seafood', 'Mauritian Curry', 'Gateau Piment'],
    attractions: ['Catamaran Cruise', 'Undersea Walk', 'Wildlife Safari', 'Water Sports'],
    itinerary: ['Day 1: Arrival in Mauritius', 'Day 2: North Island Tour', 'Day 3: South Island Tour', 'Day 4: Ile Aux Cerfs Island', 'Day 5: Catamaran Cruise', 'Day 6: Leisure/Shopping', 'Day 7: Departure'],
  },
];

const InternationalPackages = () => {
  const [filters, setFilters] = useState<IntlFinderFilters>({
    query: '',
    month: 0,
    vibe: 'All',
    region: 'All',
    length: 'All',
    budget: 100000,
  });

  const updateFilters = (next: Partial<IntlFinderFilters>) => {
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
        areaServed: { '@type': 'Country', name: 'India' },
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
        serviceType: 'International tour packages',
        provider: { '@id': 'https://rudrakshsafar.com/#agency' },
        areaServed: INDIA_CITIES.map((c) => ({ '@type': 'City', name: c })),
      },
      {
        '@type': 'ItemList',
        name: 'International tour packages from India',
        numberOfItems: ALL_INTL_DESTINATIONS.length,
        itemListElement: ALL_INTL_DESTINATIONS.map((dest, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: dest.name,
          ...(dest.url ? { url: `https://rudrakshsafar.com${dest.url}` } : {}),
        })),
      },
      {
        '@type': 'HowTo',
        name: 'How to plan a tailor-made international trip',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Share your wishlist',
            text: 'Tell us destination, dates, budget and preferences.',
          },
          {
            '@type': 'HowToStep',
            name: 'Customise',
            text: 'Choose transport, hotels, sightseeing, meals and extras.',
          },
          {
            '@type': 'HowToStep',
            name: 'Get your quote',
            text: 'Receive a custom quote in about 10 minutes.',
          },
          {
            '@type': 'HowToStep',
            name: 'Visa and travel',
            text: 'We help with visa, forex and bookings, then support your trip.',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: INTL_FAQS.map((item) => ({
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

  const handleSelectCollection = (vibe: IntlVibeCategory) => {
    updateFilters({ vibe, month: 0, region: 'All', query: '' });
    scrollToFinder();
  };

  const handleSelectMonth = (month: number) => {
    updateFilters({ month, vibe: 'All', region: 'All', query: '' });
    scrollToFinder();
  };

  const handleSelectCountryQuery = (country: string) => {
    updateFilters({ query: country, month: 0, vibe: 'All', region: 'All' });
    scrollToFinder();
  };

  return (
    <>
      <Helmet>
        <title>
          International Tour Packages from India 2026: Thailand, Dubai, Bali, Maldives | Rudraksh
          Safar
        </title>
        <meta
          name="description"
          content="Compare international tour packages from India from ₹18,999: Thailand, Dubai, Singapore, Bali, Maldives, Europe and more. Visa help, forex and flights from any city in India. Custom quote in 10 minutes."
        />
        <meta
          name="keywords"
          content="international tour packages from india, abroad tour packages, cheap international tour packages, international honeymoon packages, international trip for first timers, cheapest international trip from india"
        />
        <link rel="canonical" href="https://rudrakshsafar.com/international-packages" />
        <meta property="og:title" content="International Tour Packages from India | Rudraksh Safar" />
        <meta property="og:type" content="website" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <Navbar />

      <main className="intl-page min-h-screen pt-20 sm:pt-24">
        <InternationalHero
          query={filters.query}
          month={filters.month}
          onQueryChange={(q) => updateFilters({ query: q })}
          onMonthChange={(m) => updateFilters({ month: m })}
          onApplySearch={handleHeroSearch}
        />
        <InternationalTrendingAndFinder filters={filters} onChangeFilters={updateFilters} />
        <InternationalShowcaseAndBuilder
          onSelectCollection={handleSelectCollection}
          onSelectMonth={handleSelectMonth}
        />
        <InternationalGuideAndFaq onSelectCountryQuery={handleSelectCountryQuery} />
      </main>

            <SiloLinksSection title="Explore International Destinations, Visas & Guides" links={INTL_SILO_LINKS} />
      <SiloLinksSection title="Thailand Travel Guides & Attractions" links={THAILAND_SILO_LINKS} />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default InternationalPackages;
