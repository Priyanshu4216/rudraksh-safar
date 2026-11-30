import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { CONTACT } from '@/config/contact';

interface PicnicSpot {
  id: string;
  name: string;
  badge: string;
  image: string;
  alt: string;
  wikiTitle?: string;
  from: ('bhilai' | 'raipur')[];
  vibe: ('family' | 'friends' | 'couple')[];
  cost: 'free' | 'paid';
  dist: 'day' | 'wknd';
  season: ('monsoon' | 'winter' | 'summer')[];
  tags: string[];
  description: string;
  tipLabel: string;
  tip: string;
  moreLabel?: string;
  moreHref?: string;
}

const PICNIC_SPOTS: PicnicSpot[] = [
  {
    id: 'maitri-bagh',
    name: 'Maitri Bagh',
    badge: 'Best for kids',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=70&w=700',
    alt: 'Maitri Bagh gardens, Bhilai',
    from: ['bhilai', 'raipur'],
    vibe: ['family'],
    cost: 'paid',
    dist: 'day',
    season: ['winter', 'monsoon', 'summer'],
    tags: ['In Bhilai', 'Low fee', 'Zoo + toy train'],
    description: 'Zoo, musical fountain and wide lawns in a guarded campus. The easiest first picnic with kids or grandparents.',
    tipLabel: 'Tip:',
    tip: 'carry small cash and cover food, as monkeys grab open bags.',
    moreLabel: 'All Bhilai packages →',
    moreHref: '/tour-packages-from-bhilai',
  },
  {
    id: 'tandula-dam',
    name: 'Tandula Dam',
    badge: 'Sunset pick · ~60 km',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=70&w=700',
    alt: 'Tandula Dam reservoir',
    from: ['bhilai'],
    vibe: ['couple', 'friends', 'family'],
    cost: 'free',
    dist: 'day',
    season: ['monsoon', 'winter'],
    tags: ['Free / near-free', 'Reservoir', 'Potluck friendly'],
    description: 'A sea-like horizon for photos and self-cooked group lunches. Best just after monsoon when the water is high.',
    tipLabel: 'Tip:',
    tip: 'facilities are basic. Carry water, mats and waste bags.',
    moreLabel: 'Dams & lakes near Bhilai →',
    moreHref: '/tour-packages-from-bhilai/dams-and-lakes',
  },
  {
    id: 'ghatarani-waterfall',
    name: 'Ghatarani Waterfall',
    badge: 'Monsoon star · ~85 km',
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=70&w=700',
    alt: 'Ghatarani waterfall in monsoon',
    from: ['raipur', 'bhilai'],
    vibe: ['friends', 'couple'],
    cost: 'free',
    dist: 'day',
    season: ['monsoon'],
    tags: ['Near-free', 'Waterfall + temple', 'Full day'],
    description: 'Tiered fall in forest with a small temple, the top monsoon picnic near Raipur.',
    tipLabel: 'Safety:',
    tip: 'stay at viewing areas in heavy rain. Flash floods are real.',
    moreLabel: 'Waterfalls near Bhilai →',
    moreHref: '/tour-packages-from-bhilai/waterfalls',
  },
  {
    id: 'gangrel-dam',
    name: 'Gangrel Dam',
    badge: 'Big lake · ~2 hrs',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=70&w=700',
    alt: 'Gangrel dam lake and hills',
    wikiTitle: 'Ravishankar Sagar Dam',
    from: ['bhilai', 'raipur'],
    vibe: ['friends', 'couple'],
    cost: 'free',
    dist: 'day',
    season: ['monsoon', 'winter'],
    tags: ['Near-free', 'Lake + forest', 'Evening drive'],
    description: "Chhattisgarh's largest reservoir by area. Calm water, forest edges and a cool drive back.",
    tipLabel: 'Tip:',
    tip: 'summer days are hot. Arrive after 4 pm.',
    moreLabel: 'All dams & lakes →',
    moreHref: '/tour-packages-from-bhilai/dams-and-lakes',
  },
  {
    id: 'nandan-van',
    name: 'Nandan Van Safari',
    badge: 'Safari day',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=70&w=700',
    alt: 'Nandan Van jungle safari forest',
    wikiTitle: 'Nandan Van Zoo',
    from: ['raipur', 'bhilai'],
    vibe: ['family'],
    cost: 'paid',
    dist: 'day',
    season: ['winter', 'monsoon'],
    tags: ['Naya Raipur', 'Paid', 'Safari + zoo'],
    description: 'Large safari and zoo with open space and safe boundaries. Great for school groups and mixed ages.',
    tipLabel: 'Tip:',
    tip: 'confirm timings and closed days before you leave.',
    moreLabel: 'Family trips from Raipur →',
    moreHref: '/tour-packages-from-raipur',
  },
  {
    id: 'bhoramdeo',
    name: 'Bhoramdeo',
    badge: 'Heritage · ~120 km',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/11th_century_Bhoramdeo_temple_Kawardha%2C_Chhattisgarh_-_1.jpg?width=700',
    alt: '11th century Bhoramdeo temple, Kawardha',
    from: ['bhilai', 'raipur'],
    vibe: ['family', 'couple'],
    cost: 'paid',
    dist: 'day',
    season: ['winter', 'monsoon'],
    tags: ['Temples', 'Forest picnic', 'Early start'],
    description: 'The Khajuraho of Chhattisgarh. Carved stone temples plus a forest lunch make it a culture-and-chill day.',
    tipLabel: 'Tip:',
    tip: 'dress modestly and carry food, as options are limited.',
    moreLabel: 'More hidden gems →',
    moreHref: '/tour-packages-from-bhilai/hidden-gems',
  },
  {
    id: 'kuthrel-dam',
    name: 'Kuthrel Dam',
    badge: 'Hidden gem · ~95 km',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=70&w=700&sat=-10',
    alt: 'Quiet lake meadow at Kuthrel Dam',
    from: ['bhilai', 'raipur'],
    vibe: ['couple', 'friends'],
    cost: 'free',
    dist: 'day',
    season: ['winter', 'monsoon'],
    tags: ['Free', 'Quiet lake', 'Offbeat'],
    description: 'A calm lake few travel sites cover. Perfect for a slow lunch, reading and golden-hour photos.',
    tipLabel: 'Tip:',
    tip: 'no cafés nearby. Pack everything and bring your waste back.',
    moreLabel: 'Hidden gems list →',
    moreHref: '/tour-packages-from-bhilai/hidden-gems',
  },
  {
    id: 'shivnath-riverbank',
    name: 'Shivnath Riverbank',
    badge: 'After-work escape',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=70&w=700&sat=-5',
    alt: 'Shivnath river sunset in Durg',
    from: ['bhilai'],
    vibe: ['friends', 'couple'],
    cost: 'free',
    dist: 'day',
    season: ['winter', 'summer'],
    tags: ['Free', 'Riverside', 'In Durg'],
    description: 'A short sunset escape without a long drive. Chai, mats and a playlist is all you need.',
    tipLabel: 'Safety:',
    tip: 'avoid isolated stretches after dark and deep water.',
  },
  {
    id: 'deobaloda',
    name: 'Deobaloda',
    badge: 'Calm & clean',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=70&w=700&sat=-5',
    alt: 'Deobaloda temple pond near Bhilai',
    from: ['bhilai'],
    vibe: ['family'],
    cost: 'free',
    dist: 'day',
    season: ['winter', 'summer', 'monsoon'],
    tags: ['Free', 'Temple + pond', 'Elders friendly'],
    description: 'An old temple with a large pond and open grounds. Best in morning light, and easy to pair with Maitri Bagh.',
    tipLabel: 'Tip:',
    tip: 'go early, as it is quietest before 10 am.',
  },
  {
    id: 'keshkal-ghati',
    name: 'Keshkal Ghati',
    badge: 'Viewpoint drive',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=70&w=700&sat=-5',
    alt: 'Keshkal Ghati valley viewpoint',
    from: ['raipur', 'bhilai'],
    vibe: ['couple', 'friends'],
    cost: 'free',
    dist: 'day',
    season: ['monsoon', 'winter'],
    tags: ['Free', 'Valley views', 'Road trip'],
    description: 'Winding ghat road with valley viewpoints. A longer drive with a big payoff for reels and photos.',
    tipLabel: 'Tip:',
    tip: 'fuel up early and avoid the ghat in dense fog.',
  },
  {
    id: 'barnawapara',
    name: 'Barnawapara Outskirts',
    badge: 'Quiet forest · ~100 km',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=70&w=700&sat=-5',
    alt: 'Forest outskirts near Barnawapara',
    wikiTitle: 'Barnawapara Wildlife Sanctuary',
    from: ['raipur'],
    vibe: ['couple', 'friends'],
    cost: 'free',
    dist: 'day',
    season: ['winter'],
    tags: ['Free', 'Forest', 'Winter only'],
    description: 'Peaceful forest edges near a sanctuary for a slow lunch. Winter is the season.',
    tipLabel: 'Rule:',
    tip: 'stay out of protected core areas and keep noise low.',
  },
  {
    id: 'sitanadi',
    name: 'Sitanadi River Stretch',
    badge: 'Nature + photos',
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=70&w=700&sat=-5',
    alt: 'Sitanadi river stretch in forest',
    from: ['raipur'],
    vibe: ['couple', 'friends'],
    cost: 'free',
    dist: 'day',
    season: ['winter', 'monsoon'],
    tags: ['Free', 'River + forest', 'Offbeat'],
    description: 'A clean river stretch for slow nature days. Go in settled weather and stay in shallow areas.',
    tipLabel: 'Rule:',
    tip: 'follow local guidance, as some forest zones are restricted.',
  },
  {
    id: 'rajim-sangam',
    name: 'Rajim Sangam',
    badge: 'Hidden · ~45 km from Raipur',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=70&w=700',
    alt: 'Rajim Sangam',
    wikiTitle: 'Rajim',
    from: ['raipur', 'bhilai'],
    vibe: ['family', 'couple'],
    cost: 'free',
    dist: 'day',
    season: ['winter', 'monsoon', 'summer'],
    tags: ['Free', 'Temple town', 'River sangam'],
    description: 'Where the Mahanadi, Pairi and Sondur rivers meet, with the old Rajiv Lochan temple on the bank. A calm, spiritual half-day.',
    tipLabel: 'Tip:',
    tip: 'go early, as mornings are quiet and the light on the water is best.',
    moreLabel: 'More like this →',
    moreHref: '/tour-packages-from-bhilai/hidden-gems',
  },
  {
    id: 'sirpur',
    name: 'Sirpur Heritage Trail',
    badge: 'Hidden · ~85 km from Raipur',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=70&w=700',
    alt: 'Sirpur Heritage Trail',
    wikiTitle: 'Sirpur, Chhattisgarh',
    from: ['raipur', 'bhilai'],
    vibe: ['family', 'couple', 'friends'],
    cost: 'paid',
    dist: 'day',
    season: ['winter', 'monsoon'],
    tags: ['Low fee', 'Brick temples', 'Mahanadi bank'],
    description: 'Ancient brick temples and Buddhist ruins beside the Mahanadi. Pack a lunch and picnic on the lawns after the trail.',
    tipLabel: 'Tip:',
    tip: 'carry water and a hat, as shade is limited between sites.',
    moreLabel: 'More like this →',
    moreHref: '/tour-packages-from-bhilai/hidden-gems',
  },
  {
    id: 'dongargarh',
    name: 'Dongargarh & Hajra Falls',
    badge: 'Hidden · ~100 km from Bhilai',
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=70&w=700',
    alt: 'Dongargarh & Hajra Falls',
    wikiTitle: 'Dongargarh',
    from: ['bhilai'],
    vibe: ['family', 'friends'],
    cost: 'free',
    dist: 'day',
    season: ['monsoon', 'winter'],
    tags: ['Hill temple', 'Seasonal fall', 'Day trip'],
    description: 'A hill town with the Maa Bamleshwari temple and nearby seasonal waterfalls such as Hajra. Best after rain.',
    tipLabel: 'Tip:',
    tip: 'waterfall flow is seasonal, so check recent conditions before you go.',
    moreLabel: 'More like this →',
    moreHref: '/tour-packages-from-bhilai/waterfalls',
  },
  {
    id: 'turturiya',
    name: 'Turturiya Forest Ashram',
    badge: 'Hidden · ~120 km from Raipur',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=70&w=700',
    alt: 'Turturiya Forest Ashram',
    wikiTitle: 'Turturiya',
    from: ['raipur'],
    vibe: ['couple', 'friends'],
    cost: 'free',
    dist: 'day',
    season: ['winter'],
    tags: ['Free', 'Forest', 'Quiet river'],
    description: 'A peaceful forest and river area near Barnawapara linked to the Valmiki ashram tradition. Few visitors, lots of birdsong.',
    tipLabel: 'Tip:',
    tip: 'there are no shops, so carry food and water.',
    moreLabel: 'More like this →',
    moreHref: '/tour-packages-from-bhilai/hidden-gems',
  },
  {
    id: 'mainpat',
    name: 'Mainpat',
    badge: 'Weekend · ~340 km',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=70&w=700',
    alt: 'Mainpat',
    wikiTitle: 'Mainpat',
    from: ['raipur', 'bhilai'],
    vibe: ['family', 'couple', 'friends'],
    cost: 'free',
    dist: 'wknd',
    season: ['monsoon', 'winter', 'summer'],
    tags: ['Hill station', 'Tibetan camp', 'Overnight'],
    description: 'Called the Shimla of Chhattisgarh, with misty plateaus, sinking-land spots and a Tibetan settlement. Stay a night for the full feel.',
    tipLabel: 'Tip:',
    tip: 'book stays early in peak season and keep a fuel buffer.',
    moreLabel: 'Plan this trip →',
    moreHref: '/tour-packages-from-bhilai/weekend-getaways',
  },
  {
    id: 'chitrakote',
    name: 'Chitrakote Falls',
    badge: 'Weekend · ~290 km',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chitrakote_waterfall.jpg?width=700',
    alt: 'Chitrakote Falls',
    wikiTitle: 'Chitrakote Falls',
    from: ['raipur', 'bhilai'],
    vibe: ['family', 'friends', 'couple'],
    cost: 'free',
    dist: 'wknd',
    season: ['monsoon', 'winter'],
    tags: ['Horseshoe fall', 'Boat rides', 'Overnight'],
    description: 'The wide horseshoe cascade on the Indravati river, often called the Niagara of India. Monsoon is mighty, winter is calm and golden.',
    tipLabel: 'Tip:',
    tip: 'stay in Jagdalpur and see it at sunrise and at the evening light.',
    moreLabel: 'Plan this trip →',
    moreHref: '/tour-packages-from-bhilai/weekend-getaways',
  },
  {
    id: 'tirathgarh',
    name: 'Tirathgarh Falls',
    badge: 'Weekend · Bastar',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=70&w=700',
    alt: 'Tirathgarh Falls',
    wikiTitle: 'Teerathgarh Falls',
    from: ['raipur', 'bhilai'],
    vibe: ['friends', 'couple'],
    cost: 'free',
    dist: 'wknd',
    season: ['monsoon', 'winter'],
    tags: ['Stepped fall', 'Forest', 'Overnight'],
    description: 'A stepped waterfall inside the Kanger Valley area, great for photos. Combine it with Chitrakote on one Bastar trip.',
    tipLabel: 'Tip:',
    tip: 'steps can be slippery, so wear shoes with grip.',
    moreLabel: 'Plan this trip →',
    moreHref: '/tour-packages-from-bhilai/weekend-getaways',
  },
  {
    id: 'kanger-valley',
    name: 'Kanger Valley National Park',
    badge: 'Weekend · Bastar',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=70&w=700',
    alt: 'Kanger Valley National Park',
    wikiTitle: 'Kanger Valley National Park',
    from: ['raipur', 'bhilai'],
    vibe: ['friends', 'couple'],
    cost: 'paid',
    dist: 'wknd',
    season: ['winter', 'monsoon'],
    tags: ['Caves', 'Wildlife', 'Entry fee'],
    description: 'Dense forest, limestone caves and a rich bird life. Check park timings and cave access before you plan.',
    tipLabel: 'Tip:',
    tip: 'follow park rules and book a local guide.',
    moreLabel: 'Plan this trip →',
    moreHref: '/tour-packages-from-bhilai/weekend-getaways',
  },
];

const PACKING_ITEMS = [
  'Mats and sheets',
  'Drinking water',
  'Snacks and packed food',
  'Mosquito repellent',
  'Waste bags',
  'First-aid kit and sunscreen',
  'Cricket or badminton set',
];

const BUILDER_SPOTS = [
  'Maitri Bagh',
  'Tandula Dam',
  'Ghatarani Waterfall',
  'Gangrel Dam',
  'Nandan Van Safari',
  'Bhoramdeo',
  'Kuthrel Dam',
  'Sirpur',
  'Mainpat (weekend)',
  'Chitrakote Falls (weekend)',
];

const FAQS = [
  {
    q: 'What are the best picnic spots near Bhilai?',
    a: 'Maitri Bagh for families, Tandula Dam for scenery (~60 km), Kuthrel Dam for quiet, and Deobaloda for a temple and pond visit.',
  },
  {
    q: 'Best one-day picnic from Raipur?',
    a: 'Ghatarani Waterfall (~85 km) and Nandan Van in Naya Raipur. Barnawapara outskirts suit a quiet winter day.',
  },
  {
    q: 'What is the cheapest picnic spot near Bhilai and Durg?',
    a: 'The Shivnath riverbank and Tandula Dam have free or very low entry. Bring your own food and water.',
  },
  {
    q: 'Which spots are safest for families?',
    a: 'Maitri Bagh and Nandan Van are walled and guarded, with water and toilets.',
  },
  {
    q: 'Are waterfall picnics safe in monsoon?',
    a: 'Only from designated viewing areas. Flash floods can follow rain upstream, so never enter the water during heavy rain.',
  },
  {
    q: 'Which picnic spots are within 2 hours of Bhilai?',
    a: 'Tandula Dam, Maitri Bagh, Deobaloda, Gangrel and Nandan Van.',
  },
  {
    q: 'Can you arrange a cab for a picnic?',
    a: `Yes. We arrange cars, Tempo Travellers and buses from Bhilai, Durg and Raipur. Call ${CONTACT.phoneDisplay}.`,
  },
];

const TYPE_WORDS = ['chill', 'family', 'reel-worthy', 'budget', 'monsoon', 'weekend'];

const PicnicSpotsBhilai = () => {
  const [typedWord, setTypedWord] = useState('chill');
  const [filters, setFilters] = useState({
    from: 'all',
    vibe: 'all',
    cost: 'all',
    season: 'all',
    dist: 'all',
  });
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [wikiImages, setWikiImages] = useState<Record<string, string>>({});
  const [builderSpot, setBuilderSpot] = useState('Maitri Bagh');
  const [groupSize, setGroupSize] = useState(6);
  const [packed, setPacked] = useState<Record<number, boolean>>({});

  // Typewriter animation
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedWord('chill');
      return;
    }
    let wi = 0;
    let ci = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = TYPE_WORDS[wi];
      ci += deleting ? -1 : 1;
      setTypedWord(word.slice(0, ci) || '\u00a0');
      let delay = deleting ? 45 : 95;
      if (!deleting && ci === word.length) {
        deleting = true;
        delay = 1300;
      } else if (deleting && ci === 0) {
        deleting = false;
        wi = (wi + 1) % TYPE_WORDS.length;
        delay = 300;
      }
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  // Upgrade card photos with Wikipedia lead images when available
  useEffect(() => {
    let active = true;
    PICNIC_SPOTS.forEach((spot) => {
      if (!spot.wikiTitle) return;
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(spot.wikiTitle.replace(/ /g, '_'))}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (active && j?.thumbnail?.source) {
            const url = j.thumbnail.source.replace(/\/\d+px-/, '/700px-');
            const img = new Image();
            img.onload = () => {
              if (active) {
                setWikiImages((prev) => ({ ...prev, [spot.id]: url }));
              }
            };
            img.src = url;
          }
        })
        .catch(() => {});
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredSpots = useMemo(() => {
    return PICNIC_SPOTS.filter((spot) => {
      if (filters.from !== 'all' && !spot.from.includes(filters.from as 'bhilai' | 'raipur')) return false;
      if (filters.vibe !== 'all' && !spot.vibe.includes(filters.vibe as 'family' | 'friends' | 'couple')) return false;
      if (filters.cost !== 'all' && spot.cost !== filters.cost) return false;
      if (filters.season !== 'all' && !spot.season.includes(filters.season as 'monsoon' | 'winter' | 'summer')) return false;
      if (filters.dist !== 'all' && spot.dist !== filters.dist) return false;
      return true;
    });
  }, [filters]);

  const vehicleSuggestion = useMemo(() => {
    if (groupSize <= 4) return { vehicle: 'Sedan', desc: 'Comfortable for up to 4 people.' };
    if (groupSize <= 7) return { vehicle: 'SUV / Ertiga', desc: 'Space for up to 7 with bags and food.' };
    if (groupSize <= 17) return { vehicle: 'Tempo Traveller', desc: 'Best for groups of 8 to 17.' };
    return { vehicle: 'Bus', desc: 'Coach for large groups and school trips.' };
  }, [groupSize]);

  const whatsappBuilderHref = useMemo(() => {
    const msg = `Hi Rudraksh Safar, I want a picnic trip to ${builderSpot} for ${groupSize} people. Please share a ${vehicleSuggestion.vehicle} quote.`;
    return `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(msg)}`;
  }, [builderSpot, groupSize, vehicleSuggestion.vehicle]);

  const packedCount = useMemo(() => Object.values(packed).filter(Boolean).length, [packed]);
  const packedPct = (packedCount / PACKING_ITEMS.length) * 100;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': 'https://rudrakshsafar.com/#org',
        name: 'Rudraksh Safar',
        url: 'https://rudrakshsafar.com/',
        telephone: CONTACT.phoneE164,
        areaServed: ['Bhilai', 'Durg', 'Raipur'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'GE Road, Bhilai-3',
          addressLocality: 'Durg',
          addressRegion: 'Chhattisgarh',
          postalCode: '490021',
          addressCountry: 'IN',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '154',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rudrakshsafar.com/' },
          { '@type': 'ListItem', position: 2, name: 'Bhilai Packages', item: 'https://rudrakshsafar.com/tour-packages-from-bhilai' },
          { '@type': 'ListItem', position: 3, name: 'Picnic Spots' },
        ],
      },
      {
        '@type': 'Article',
        headline: 'Best Picnic Spots Near Bhilai, Raipur & Durg (2026)',
        dateModified: '2026-11-29',
        author: { '@id': 'https://rudrakshsafar.com/#org' },
        publisher: { '@id': 'https://rudrakshsafar.com/#org' },
        mainEntityOfPage: 'https://rudrakshsafar.com/tour-packages-from-bhilai/picnic-spots',
      },
      {
        '@type': 'ItemList',
        name: 'Picnic spots near Bhilai, Raipur and Durg',
        itemListElement: PICNIC_SPOTS.map((spot, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: spot.name,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const toggleFilter = (key: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#0f172a] overflow-x-hidden" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <Helmet>
        <title>Best Picnic Spots Near Bhilai, Raipur & Durg (2026): 20 Places, Costs & Routes</title>
        <meta
          name="description"
          content={`20 tested picnic spots within 2.5 hours of Bhilai, Raipur and Durg: waterfalls, dams, zoos and offbeat forests with fees, distance, season and safety. Cab help: 92036 50311.`}
        />
        <link rel="canonical" href="https://rudrakshsafar.com/tour-packages-from-bhilai/picnic-spots" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Best Picnic Spots Near Bhilai, Raipur & Durg (2026)" />
        <meta property="og:description" content="Fees, distances, seasons and safety for 20 picnic spots around Bhilai, Raipur and Durg." />
        <meta property="og:url" content="https://rudrakshsafar.com/tour-packages-from-bhilai/picnic-spots" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <style>{`
        .ps-head { font-family: 'Bricolage Grotesque', Georgia, sans-serif; letter-spacing: -0.025em; line-height: 1.04; }
        @keyframes psFloat { 50% { transform: translateY(-10px); } }
        @keyframes psWobble { 50% { transform: translateY(-6px) rotate(3deg); } }
        @keyframes psMarquee { to { transform: translateX(-50%); } }
        @keyframes psBlink { 50% { opacity: 0; } }
        .ps-float { animation: psFloat 7s ease-in-out infinite; }
        .ps-float-2 { animation: psFloat 7s ease-in-out -2s infinite; }
        .ps-float-3 { animation: psFloat 7s ease-in-out -4s infinite; }
        .ps-wobble { animation: psWobble 4s ease-in-out infinite; }
        .ps-marquee { display: inline-block; animation: psMarquee 28s linear infinite; }
        .ps-cursor { animation: psBlink 1s steps(1) infinite; }
      `}</style>

      <Navbar />

      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          <div className="pointer-events-none absolute -top-20 -right-16 w-[420px] h-[420px] rounded-full bg-[#e9e2ff] blur-[70px]" />
          <div className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-[#d8f6e6] blur-[70px]" />

          <div className="max-w-[1180px] mx-auto px-5 relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-[#55627a]">
                <Link to="/" className="text-[#5b3df5] hover:underline">Home</Link>
                {' / '}
                <Link to="/tour-packages-from-bhilai" className="text-[#5b3df5] hover:underline">Bhilai Packages</Link>
                {' / '}
                <span>Picnic Spots</span>
              </nav>

              <p className="inline-flex items-center gap-2 bg-white border border-[#e3e8f2] rounded-full px-3.5 py-1.5 text-xs font-semibold mt-4">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Updated November 2026
              </p>

              <h1 className="ps-head text-4xl sm:text-6xl lg:text-[4.6rem] font-extrabold my-5">
                Picnic spots near Bhilai for a{' '}
                <span className="inline-block bg-[#d6ff3f] px-2.5 rounded-xl -rotate-1 min-w-[3ch]">
                  {typedWord}
                </span>
                <span className="ps-cursor inline-block w-[3px] h-[0.9em] bg-[#0f172a] ml-1 align-middle" />{' '}
                day
              </h1>

              <p className="bg-white border border-[#e3e8f2] rounded-3xl p-5 max-w-[60ch] shadow-sm text-[15px] sm:text-base leading-relaxed">
                <b className="text-[#5b3df5]">Short answer:</b> families go to Maitri Bagh or Nandan Van, scenery
                chasers to Tandula Dam (~60 km) or Ghatarani Waterfall (~85 km, monsoon), and budget groups to the
                Shivnath riverbank or Kuthrel Dam. All day-trip spots are under 2.5 hours by road, while weekend escapes
                like Mainpat and Chitrakote need an overnight stay.
              </p>

              <div className="flex flex-wrap gap-3 my-6">
                <a
                  href="#finder"
                  className="inline-flex items-center gap-2 bg-[#0f172a] text-white px-6 py-3 rounded-full font-bold text-sm hover:-translate-y-0.5 transition"
                >
                  Find my spot
                </a>
                <a
                  href="#build"
                  className="inline-flex items-center gap-2 bg-white text-[#0f172a] border-[1.5px] border-[#0f172a] px-6 py-3 rounded-full font-bold text-sm hover:-translate-y-0.5 transition"
                >
                  Plan my cab
                </a>
              </div>

              <div className="flex flex-wrap gap-7">
                <div>
                  <b className="ps-head block text-3xl font-extrabold">20</b>
                  <small className="text-[#55627a]">spots checked</small>
                </div>
                <div>
                  <b className="ps-head block text-3xl font-extrabold">154</b>
                  <small className="text-[#55627a]">Google reviews</small>
                </div>
                <div>
                  <b className="ps-head block text-3xl font-extrabold">4.9★</b>
                  <small className="text-[#55627a]">rating</small>
                </div>
              </div>
            </div>

            {/* Collage */}
            <div className="relative h-[380px] sm:h-[460px]">
              <div className="ps-float absolute w-[62%] h-[250px] sm:h-[300px] left-0 top-2 rounded-[26px] overflow-hidden border-[6px] border-white shadow-2xl -rotate-3 bg-gradient-to-br from-[#9bdcb4] to-[#5b3df5]">
                <img
                  src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=70&w=700"
                  alt="Waterfall in a green Chhattisgarh forest"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="ps-float-2 absolute w-[50%] h-[190px] sm:h-[230px] right-0 top-0 rounded-[26px] overflow-hidden border-[6px] border-white shadow-2xl rotate-3 bg-gradient-to-br from-[#9bdcb4] to-[#5b3df5]">
                <img
                  src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=70&w=600"
                  alt="Calm dam reservoir at sunset"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="ps-float-3 absolute w-[58%] h-[180px] sm:h-[210px] right-[6%] bottom-0 rounded-[26px] overflow-hidden border-[6px] border-white shadow-2xl -rotate-2 bg-gradient-to-br from-[#9bdcb4] to-[#5b3df5]">
                <img
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=70&w=600"
                  alt="Sunlit forest picnic clearing"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="ps-wobble absolute z-10 left-[2%] bottom-16 -rotate-6 bg-[#d6ff3f] border-2 border-[#0f172a] rounded-full px-3.5 py-1.5 font-bold text-xs sm:text-sm">
                ₹0 entry spots
              </span>
              <span className="ps-wobble absolute z-10 right-0 top-56 rotate-6 bg-white border-2 border-[#0f172a] rounded-full px-3.5 py-1.5 font-bold text-xs sm:text-sm">
                Monsoon magic
              </span>
              <span className="ps-wobble absolute z-10 left-[34%] top-0 rotate-3 bg-[#ffb020] border-2 border-[#0f172a] rounded-full px-3.5 py-1.5 font-bold text-xs sm:text-sm">
                &lt; 2.5 hrs away
              </span>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="bg-[#0f172a] text-white overflow-hidden whitespace-nowrap py-3.5 -rotate-1 my-4" aria-hidden="true">
          <div className="ps-marquee ps-head text-lg sm:text-xl font-extrabold">
            {['Maitri Bagh', 'Chitrakote', 'Mainpat', 'Sirpur', 'Rajim', 'Tandula Dam', 'Ghatarani Falls', 'Gangrel', 'Nandan Van', 'Bhoramdeo', 'Kuthrel Dam', 'Keshkal Ghati']
              .concat(['Maitri Bagh', 'Chitrakote', 'Mainpat', 'Sirpur', 'Rajim', 'Tandula Dam', 'Ghatarani Falls', 'Gangrel', 'Nandan Van', 'Bhoramdeo', 'Kuthrel Dam', 'Keshkal Ghati'])
              .map((item, idx) => (
                <span key={idx}>
                  <span className="mx-4 text-[#d6ff3f]">★</span>
                  {item}
                </span>
              ))}
          </div>
        </div>

        {/* Interactive Spot Finder */}
        <section id="finder" className="py-12">
          <div className="max-w-[1180px] mx-auto px-5">
            <h2 className="ps-head text-3xl sm:text-5xl font-extrabold mb-2">What is your picnic vibe?</h2>
            <p className="text-[#55627a] mb-7 max-w-[62ch]">Tap your answers. The list updates instantly.</p>

            <div className="bg-white border border-[#e3e8f2] rounded-[28px] p-5 sm:p-7 shadow-sm space-y-3">
              {[
                {
                  key: 'from' as const,
                  label: 'Starting from',
                  options: [
                    { v: 'all', l: 'Anywhere' },
                    { v: 'bhilai', l: 'Bhilai / Durg' },
                    { v: 'raipur', l: 'Raipur' },
                  ],
                },
                {
                  key: 'vibe' as const,
                  label: 'Going with',
                  options: [
                    { v: 'all', l: 'Anyone' },
                    { v: 'family', l: 'Kids & elders' },
                    { v: 'friends', l: 'Friends' },
                    { v: 'couple', l: 'Couple / reels' },
                  ],
                },
                {
                  key: 'cost' as const,
                  label: 'Budget',
                  options: [
                    { v: 'all', l: 'Any' },
                    { v: 'free', l: 'Free / near-free' },
                    { v: 'paid', l: 'Paid + facilities' },
                  ],
                },
                {
                  key: 'season' as const,
                  label: 'Season',
                  options: [
                    { v: 'all', l: 'Any' },
                    { v: 'monsoon', l: 'Monsoon' },
                    { v: 'winter', l: 'Winter' },
                    { v: 'summer', l: 'Summer' },
                  ],
                },
                {
                  key: 'dist' as const,
                  label: 'Distance',
                  options: [
                    { v: 'all', l: 'Any' },
                    { v: 'day', l: 'Day trip' },
                    { v: 'wknd', l: 'Weekend getaway' },
                  ],
                },
              ].map((row) => (
                <div key={row.key} className="flex flex-wrap items-center gap-2 py-1">
                  <span className="font-bold text-sm min-w-[115px] w-full sm:w-auto">{row.label}</span>
                  {row.options.map((opt) => {
                    const active = filters[row.key] === opt.v;
                    return (
                      <button
                        key={opt.v}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleFilter(row.key, opt.v)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border-[1.5px] transition ${
                          active
                            ? 'bg-[#0f172a] text-white border-[#0f172a]'
                            : 'bg-[#f5f7fb] text-[#0f172a] border-[#e3e8f2] hover:border-[#0f172a]'
                        }`}
                      >
                        {opt.l}
                      </button>
                    );
                  })}
                </div>
              ))}

              <p className="font-bold text-[#5b3df5] pt-2 text-sm" aria-live="polite">
                {filteredSpots.length > 0
                  ? `${filteredSpots.length} ${filteredSpots.length === 1 ? 'spot matches' : 'spots match'} your vibe`
                  : 'No match. Try widening one filter.'}
              </p>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {filteredSpots.map((spot) => {
                const isSaved = !!savedIds[spot.id];
                const imgSrc = wikiImages[spot.id] || spot.image;
                return (
                  <article
                    key={spot.id}
                    className="group bg-white rounded-3xl overflow-hidden border border-[#e3e8f2] flex flex-col hover:-translate-y-1.5 hover:shadow-xl transition duration-300"
                  >
                    <div className="h-[210px] relative overflow-hidden bg-gradient-to-br from-[#9bdcb4] to-[#5b3df5]">
                      <img
                        src={imgSrc}
                        alt={spot.alt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute left-3 top-3 bg-white rounded-full px-3 py-1 text-xs font-bold shadow-sm">
                        {spot.badge}
                      </span>
                      <button
                        type="button"
                        aria-pressed={isSaved}
                        aria-label={`Save ${spot.name}`}
                        onClick={() => setSavedIds((prev) => ({ ...prev, [spot.id]: !prev[spot.id] }))}
                        className={`absolute right-3 top-3 w-9 h-9 rounded-full flex items-center justify-center text-base shadow-sm transition ${
                          isSaved ? 'bg-[#d6ff3f] text-[#0f172a]' : 'bg-white text-[#0f172a]'
                        }`}
                      >
                        {isSaved ? '♥' : '♡'}
                      </button>
                    </div>

                    <div className="p-5 flex flex-col gap-2.5 flex-1">
                      <h3 className="ps-head text-2xl font-bold">{spot.name}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {spot.tags.map((tag, idx) => (
                          <span
                            key={tag}
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                              idx === 0 ? 'bg-[#dce9ff]' : idx === 1 ? 'bg-[#d8f6e6]' : 'bg-[#ffe4d3]'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-[#55627a] text-sm leading-relaxed">{spot.description}</p>
                      <div className="bg-[#f5f7fb] rounded-xl p-3 text-xs sm:text-sm mt-auto">
                        <b>{spot.tipLabel}</b> {spot.tip}
                      </div>
                      {spot.moreHref && spot.moreLabel && (
                        <Link to={spot.moreHref} className="text-sm font-bold text-[#5b3df5] hover:underline mt-1">
                          {spot.moreLabel}
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Picnic Day Builder */}
        <section id="build" className="py-10">
          <div className="max-w-[1180px] mx-auto px-5">
            <div className="bg-[#0f172a] text-white rounded-[32px] p-7 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="ps-head text-3xl sm:text-4xl font-extrabold text-white mb-2">Build your picnic day</h2>
                <p className="text-white/80 text-sm sm:text-base mb-5">
                  Pick a spot and your group size. We suggest the right vehicle and open a ready WhatsApp message.
                </p>

                <label htmlFor="picnic-spot-select" className="block font-semibold text-sm mb-1.5">
                  Where to?
                </label>
                <select
                  id="picnic-spot-select"
                  value={builderSpot}
                  onChange={(e) => setBuilderSpot(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-white text-[#0f172a] font-semibold mb-4"
                >
                  {BUILDER_SPOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <label htmlFor="picnic-group-range" className="block font-semibold text-sm mb-1.5">
                  People: <span className="text-[#d6ff3f]">{groupSize}</span>
                </label>
                <input
                  id="picnic-group-range"
                  type="range"
                  min={2}
                  max={45}
                  value={groupSize}
                  onChange={(e) => setGroupSize(Number(e.target.value))}
                  className="w-full accent-[#d6ff3f]"
                />
              </div>

              <div className="bg-white/10 border border-dashed border-white/35 rounded-3xl p-6">
                <small className="text-white/75 text-xs uppercase tracking-wider">Suggested vehicle</small>
                <b className="ps-head block text-3xl font-extrabold text-[#d6ff3f] mt-1">
                  {vehicleSuggestion.vehicle}
                </b>
                <p className="text-white/85 text-sm mt-1.5 mb-5">{vehicleSuggestion.desc}</p>
                <a
                  href={whatsappBuilderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#d6ff3f] text-[#0f172a] px-6 py-3 rounded-full font-bold text-sm hover:-translate-y-0.5 transition"
                >
                  Get this quote on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Season Bento */}
        <section className="py-10">
          <div className="max-w-[1180px] mx-auto px-5">
            <h2 className="ps-head text-3xl sm:text-5xl font-extrabold mb-2">Pick the right season</h2>
            <p className="text-[#55627a] mb-6">Chhattisgarh picnics are all about water. Choose the month first.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-3xl p-6 bg-[#d8f6e6]">
                <span className="inline-block bg-white rounded-full px-3 py-1 text-xs font-bold mb-2">Best overall</span>
                <h3 className="ps-head text-2xl font-bold mb-2">Winter, Oct to Feb</h3>
                <p className="text-sm text-[#0f172a]/85">
                  Clear skies, mild days, every spot works. Expect New Year crowds at Maitri Bagh and Tandula from 25 Dec to 5 Jan.
                </p>
              </div>
              <div className="rounded-3xl p-6 bg-[#dce9ff]">
                <span className="inline-block bg-white rounded-full px-3 py-1 text-xs font-bold mb-2">Most scenic</span>
                <h3 className="ps-head text-2xl font-bold mb-2">Monsoon, Jul to Sep</h3>
                <p className="text-sm text-[#0f172a]/85">
                  Waterfalls and dams peak. Carry rain gear and never enter the water in heavy rain.
                </p>
              </div>
              <div className="rounded-3xl p-6 bg-[#ffe4d3]">
                <span className="inline-block bg-white rounded-full px-3 py-1 text-xs font-bold mb-2">Evenings only</span>
                <h3 className="ps-head text-2xl font-bold mb-2">Summer, Mar to Jun</h3>
                <p className="text-sm text-[#0f172a]/85">
                  Go after 5 pm to riversides, dams and Deobaloda. Skip open grounds at midday.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Free vs Paid Table */}
        <section className="py-10">
          <div className="max-w-[1180px] mx-auto px-5">
            <h2 className="ps-head text-3xl sm:text-5xl font-extrabold mb-2">Free vs paid spots</h2>
            <p className="text-[#55627a] mb-6">Free spots give space. Paid spots give toilets, guards and gates.</p>

            <div className="overflow-x-auto rounded-3xl border border-[#e3e8f2] bg-white">
              <table className="w-full min-w-[560px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#e9e2ff]">
                    <th className="p-4 text-sm font-bold">Factor</th>
                    <th className="p-4 text-sm font-bold">Free (dams, riverbanks)</th>
                    <th className="p-4 text-sm font-bold">Paid (Maitri Bagh, safari)</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-[#e3e8f2]">
                  <tr>
                    <td className="p-4 font-semibold">Entry</td>
                    <td className="p-4">₹0</td>
                    <td className="p-4">Roughly ₹20 to ₹100 per person (check current rates)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Toilets</td>
                    <td className="p-4">Rare or basic</td>
                    <td className="p-4">Usually available</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Crowd control</td>
                    <td className="p-4">Low</td>
                    <td className="p-4">Better, with gates</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Family safety</td>
                    <td className="p-4">Mixed; avoid isolated areas</td>
                    <td className="p-4">Higher, with guards</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Best for</td>
                    <td className="p-4">Friends, potlucks, photography</td>
                    <td className="p-4">Kids, elders, school groups</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Local Truths & Packing Checklist */}
        <section className="py-10">
          <div className="max-w-[1180px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#e3e8f2] rounded-3xl p-6">
              <h3 className="ps-head text-2xl font-bold mb-3">Local truths</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-[#55627a]">
                <li>Some gates are cash only. Carry small notes.</li>
                <li>Tandula allows cooking your own food, so it suits big family potlucks.</li>
                <li>Toilets at free spots can be unhygienic. Plan stops on the way.</li>
                <li>Monkeys at Maitri Bagh take open food bags.</li>
              </ul>
            </div>

            <div className="bg-white border border-[#e3e8f2] rounded-3xl p-6">
              <h3 className="ps-head text-2xl font-bold mb-2">Packing checklist</h3>
              <div className="h-2.5 bg-[#e3e8f2] rounded-full overflow-hidden my-2">
                <div
                  className="h-full bg-[#d6ff3f] transition-all duration-300"
                  style={{ width: `${packedPct}%` }}
                />
              </div>
              <small className="text-xs text-[#55627a] font-semibold">
                {packedCount === PACKING_ITEMS.length
                  ? 'All packed. Go!'
                  : `${packedCount} of ${PACKING_ITEMS.length} packed`}
              </small>

              <ul className="mt-3 divide-y divide-[#e3e8f2]">
                {PACKING_ITEMS.map((item, idx) => (
                  <li key={item} className="py-2">
                    <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!packed[idx]}
                        onChange={() => setPacked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="w-4 h-4 accent-[#5b3df5]"
                      />
                      <span>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-10">
          <div className="max-w-[1180px] mx-auto px-5">
            <h2 className="ps-head text-3xl sm:text-5xl font-extrabold mb-2">Picnic questions, answered fast</h2>
            <p className="text-[#55627a] mb-6">Short answers first, details after.</p>

            <div className="space-y-2.5">
              {FAQS.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="bg-white border border-[#e3e8f2] rounded-2xl px-5"
                >
                  <summary className="cursor-pointer font-bold py-4 text-sm sm:text-base flex justify-between items-center list-none">
                    <span>{faq.q}</span>
                    <span className="text-xl text-[#5b3df5] ml-4">+</span>
                  </summary>
                  <p className="text-sm text-[#55627a] pb-4">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Keep Exploring */}
        <section className="py-10 pb-20">
          <div className="max-w-[1180px] mx-auto px-5">
            <h2 className="ps-head text-3xl sm:text-4xl font-extrabold mb-4">Keep exploring</h2>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: '🌊 Waterfalls', to: '/tour-packages-from-bhilai/waterfalls' },
                { label: '🏞 Dams & lakes', to: '/tour-packages-from-bhilai/dams-and-lakes' },
                { label: '✨ Hidden gems', to: '/tour-packages-from-bhilai/hidden-gems' },
                { label: '🧳 Weekend getaways', to: '/tour-packages-from-bhilai/weekend-getaways' },
                { label: '🚗 Cab rental', to: '/travel-services/cab-rental' },
                { label: '🏨 Hotels', to: '/travel-services/hotel-booking' },
                { label: '👨‍👩‍👧 Family packages', to: '/family-packages' },
                { label: 'Trips from Raipur', to: '/tour-packages-from-raipur' },
                { label: 'All Bhilai packages', to: '/tour-packages-from-bhilai' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="bg-white border border-[#e3e8f2] rounded-full px-4 py-2 text-sm font-semibold text-[#0f172a] hover:bg-[#d6ff3f] transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="text-xs text-[#55627a] mt-6 max-w-[70ch]">
              Written by local planners at Rudraksh Safar, Bhilai, who run family and school outings in this region.
              Fees, timings and conditions change, so confirm before you leave. Follow local rules and avoid littering.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default PicnicSpotsBhilai;
