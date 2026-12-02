export interface IntlCitySiloConfig {
  slug: string;
  city: string;
  state: string;
  airport: string;
  iata: string;
  flightHubNote: string;
  localNote: string;
  topDestinations: string[];
}

export const cityToSlug = (city: string) =>
  city
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const INTL_CITY_SILOS: IntlCitySiloConfig[] = [
  {
    slug: 'bhilai',
    city: 'Bhilai',
    state: 'Chhattisgarh',
    airport: 'Swami Vivekananda Airport, Raipur',
    iata: 'RPR',
    flightHubNote:
      'Convenient 45-minute cab transfer from Bhilai to Raipur Airport (RPR) with 1-stop connections via Delhi, Mumbai, Kolkata, or Hyderabad to Bangkok, Dubai, Singapore, Bali, and Europe.',
    localNote:
      'Visit our Supela, Bhilai office in person or plan over WhatsApp. We arrange Raipur airport drops, pure-veg/Jain meal preferences, passport help, and end-to-end visa assistance.',
    topDestinations: ['Thailand Explorer', 'Dubai Extravaganza', 'Bali Paradise', 'Singapore City Explorer', 'Nepal Himalayan Trek', 'Maldives Paradise'],
  },
  {
    slug: 'raipur',
    city: 'Raipur',
    state: 'Chhattisgarh',
    airport: 'Swami Vivekananda Airport, Raipur',
    iata: 'RPR',
    flightHubNote:
      'Depart directly from Swami Vivekananda Airport (RPR) with seamless single-PNR connections through Delhi, Mumbai, Hyderabad, and Kolkata to Southeast Asia, UAE, Maldives, and Europe.',
    localNote:
      'Serving Raipur families, honeymooners, and corporate groups since 2010 with curated flight combinations, Indian meal options, visa documentation, and 24/7 WhatsApp support.',
    topDestinations: ['Thailand Explorer', 'Dubai Extravaganza', 'Singapore City Explorer', 'Bali Paradise', 'Vietnam Timeless Charm', 'Maldives Paradise'],
  },
  {
    slug: 'nagpur',
    city: 'Nagpur',
    state: 'Maharashtra',
    airport: 'Dr. Babasaheb Ambedkar International Airport, Nagpur',
    iata: 'NAG',
    flightHubNote:
      'Fly from Nagpur International Airport (NAG) with direct flights to Sharjah/Doha and fast 1-stop connections via Mumbai, Delhi, and Bengaluru to Thailand, Bali, Singapore, and Europe.',
    localNote:
      'Customised international holidays for Nagpur travellers with visa guidance, forex support, hotel upgrades, and flexible departure dates.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Bali Paradise', 'Singapore City Explorer', 'Maldives Paradise', 'Malaysia Truly Asia'],
  },
  {
    slug: 'rajnandgaon',
    city: 'Rajnandgaon',
    state: 'Chhattisgarh',
    airport: 'Swami Vivekananda Airport, Raipur',
    iata: 'RPR',
    flightHubNote:
      'Easy highway access from Rajnandgaon to Raipur Airport (RPR) or Nagpur Airport (NAG) for smooth international flight connections to Dubai, Thailand, Singapore, Nepal, and Bali.',
    localNote:
      'Our Bhilai office is just 30 minutes away for face-to-face itinerary planning, with doorstep airport cab transfers, visa support, and family-friendly hotel picks.',
    topDestinations: ['Thailand Explorer', 'Nepal Himalayan Trek', 'Dubai Extravaganza', 'Bali Paradise', 'Malaysia Truly Asia', 'Sri Lanka Heritage'],
  },
  {
    slug: 'dhamtari',
    city: 'Dhamtari',
    state: 'Chhattisgarh',
    airport: 'Swami Vivekananda Airport, Raipur',
    iata: 'RPR',
    flightHubNote:
      'Smooth 1.5-hour drive from Dhamtari to Raipur Airport (RPR), connecting via Delhi, Mumbai, or Kolkata to Bangkok, Dubai, Singapore, Maldives, and Kathmandu.',
    localNote:
      'Complete support for Dhamtari families and groups including Raipur airport pickup/drop, pure-vegetarian meal options abroad, visa filing, and forex guidance.',
    topDestinations: ['Thailand Explorer', 'Dubai Extravaganza', 'Nepal Himalayan Trek', 'Singapore City Explorer', 'Bali Paradise', 'Vietnam Timeless Charm'],
  },
  {
    slug: 'ambikapur',
    city: 'Ambikapur',
    state: 'Chhattisgarh',
    airport: 'Maa Mahamaya Airport, Ambikapur / Raipur Airport',
    iata: 'ABH / RPR',
    flightHubNote:
      'Connect from Ambikapur via Raipur (RPR) or Varanasi/Kolkata hubs to Thailand, Dubai, Nepal, Singapore, Bali, and Europe with coordinated rail/flight + hotel bookings.',
    localNote:
      'Dedicated WhatsApp and phone planning for Ambikapur & Surguja travellers — we handle trains/flights to the hub airport, visas, forex, and guided international tours.',
    topDestinations: ['Nepal Himalayan Trek', 'Thailand Explorer', 'Dubai Extravaganza', 'Bali Paradise', 'Vietnam Timeless Charm', 'Singapore City Explorer'],
  },
  {
    slug: 'delhi',
    city: 'Delhi',
    state: 'Delhi NCR',
    airport: 'Indira Gandhi International Airport, Delhi',
    iata: 'DEL',
    flightHubNote:
      'Non-stop international flights from Delhi (DEL) T3 to Dubai, Bangkok, Phuket, Singapore, Kuala Lumpur, Kathmandu, Hanoi, Male, London, Paris, and Zurich.',
    localNote:
      'Leverage direct flight deals from Delhi with embassy/VFS visa support, private airport transfers, and tailored itineraries for couples, families, and groups.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Singapore City Explorer', 'Maldives Paradise', 'Vietnam Timeless Charm', 'Bali Paradise'],
  },
  {
    slug: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    airport: 'Chhatrapati Shivaji Maharaj International Airport, Mumbai',
    iata: 'BOM',
    flightHubNote:
      'Direct flights from Mumbai (BOM) T2 to Dubai, Abu Dhabi, Thailand, Singapore, Bali, Maldives, Mauritius, Seychelles, Kenya, and major European hubs.',
    localNote:
      'Fast-track international holiday planning from Mumbai with curated resorts, visa assistance, forex guidance, and 24/7 trip support.',
    topDestinations: ['Maldives Paradise', 'Dubai Extravaganza', 'Bali Paradise', 'Mauritius Honeymoon Bliss', 'Thailand Explorer', 'Singapore City Explorer'],
  },
  {
    slug: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    airport: 'Kempegowda International Airport, Bengaluru',
    iata: 'BLR',
    flightHubNote:
      'Direct international flights from Bengaluru (BLR) T2 to Singapore, Bangkok, Kuala Lumpur, Dubai, Doha, Male, Colombo, Hanoi, London, and Paris.',
    localNote:
      'Ideal for Bengaluru tech professionals, couples, and families looking for short-haul weekend escapes or long-haul European and Japanese circuits.',
    topDestinations: ['Bali Paradise', 'Vietnam Timeless Charm', 'Singapore City Explorer', 'Maldives Paradise', 'Thailand Explorer', 'Dubai Extravaganza'],
  },
  {
    slug: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    airport: 'Rajiv Gandhi International Airport, Hyderabad',
    iata: 'HYD',
    flightHubNote:
      'Non-stop flights from Hyderabad (HYD) to Dubai, Doha, Bangkok, Singapore, Kuala Lumpur, Colombo, and Male with easy connections to Bali and Europe.',
    localNote:
      'Complete international packages from Hyderabad including flights, visa assistance, Indian/Halal/veg meal options, and private sightseeing.',
    topDestinations: ['Thailand Explorer', 'Dubai Extravaganza', 'Singapore City Explorer', 'Maldives Paradise', 'Sri Lanka Heritage', 'Bali Paradise'],
  },
  {
    slug: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    airport: 'Chennai International Airport',
    iata: 'MAA',
    flightHubNote:
      'Direct flights from Chennai (MAA) to Singapore, Kuala Lumpur, Bangkok, Colombo, Dubai, Doha, and Male — some of India’s shortest international flight times.',
    localNote:
      'Customised South-India-friendly international itineraries from Chennai with Sri Lanka, Singapore, Malaysia, Thailand, and Bali specials.',
    topDestinations: ['Singapore City Explorer', 'Malaysia Truly Asia', 'Sri Lanka Heritage', 'Thailand Explorer', 'Bali Paradise', 'Dubai Extravaganza'],
  },
  {
    slug: 'kolkata',
    city: 'Kolkata',
    state: 'West Bengal',
    airport: 'Netaji Subhas Chandra Bose International Airport, Kolkata',
    iata: 'CCU',
    flightHubNote:
      'Direct international flights from Kolkata (CCU) to Bangkok, Hanoi, Ho Chi Minh City, Singapore, Kuala Lumpur, Paro (Bhutan), Kathmandu, and Dubai.',
    localNote:
      'Best-value Southeast Asia, Bhutan, and Nepal packages from Kolkata with visa assistance, forex, and Bengali/Indian meal preferences.',
    topDestinations: ['Thailand Explorer', 'Vietnam Timeless Charm', 'Singapore City Explorer', 'Nepal Himalayan Trek', 'Dubai Extravaganza', 'Bali Paradise'],
  },
  {
    slug: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    airport: 'Pune Airport / Mumbai International Airport',
    iata: 'PNQ / BOM',
    flightHubNote:
      'Fly directly from Pune (PNQ) to Dubai/Singapore or take a quick expressway transfer to Mumbai (BOM) T2 for non-stop flights worldwide.',
    localNote:
      'Tailor-made holidays for Pune families, couples, and corporate teams with Mumbai airport cab options, visa help, and transparent pricing.',
    topDestinations: ['Dubai Extravaganza', 'Bali Paradise', 'Thailand Explorer', 'Maldives Paradise', 'Singapore City Explorer', 'Mauritius Honeymoon Bliss'],
  },
  {
    slug: 'ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    airport: 'Sardar Vallabhbhai Patel International Airport, Ahmedabad',
    iata: 'AMD',
    flightHubNote:
      'Direct flights from Ahmedabad (AMD) to Dubai, Abu Dhabi, Doha, Bangkok, Singapore, Kuala Lumpur, Hanoi, and London.',
    localNote:
      'Specialised pure-vegetarian and Jain meal arrangements across Thailand, Dubai, Bali, Singapore, and Europe for Ahmedabad travellers.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Bali Paradise', 'Singapore City Explorer', 'Vietnam Timeless Charm', 'Maldives Paradise'],
  },
  {
    slug: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    airport: 'Jaipur International Airport',
    iata: 'JAI',
    flightHubNote:
      'Direct flights from Jaipur (JAI) to Dubai, Sharjah, Abu Dhabi, and Bangkok, plus fast connections via Delhi (DEL) to Europe, Bali, and Maldives.',
    localNote:
      'Curated international trips for Jaipur families and honeymooners with pure-veg meal options, visa assistance, and flexible hotel categories.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Bali Paradise', 'Singapore City Explorer', 'Maldives Paradise', 'Vietnam Timeless Charm'],
  },
  {
    slug: 'lucknow',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    airport: 'Chaudhary Charan Singh International Airport, Lucknow',
    iata: 'LKO',
    flightHubNote:
      'Direct flights from Lucknow (LKO) to Dubai, Sharjah, Abu Dhabi, Doha, and Bangkok, with easy 1-stop links via Delhi to Singapore, Bali, and Europe.',
    localNote:
      'Hassle-free international packages from Lucknow with visa documentation, airport transfers, and tailored family or couple itineraries.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Nepal Himalayan Trek', 'Singapore City Explorer', 'Bali Paradise', 'Maldives Paradise'],
  },
  {
    slug: 'chandigarh',
    city: 'Chandigarh',
    state: 'Chandigarh / Punjab',
    airport: 'Shaheed Bhagat Singh International Airport, Chandigarh',
    iata: 'IXC',
    flightHubNote:
      'Fly from Chandigarh (IXC) directly to Dubai/Abu Dhabi or connect seamlessly via Delhi (DEL) to Thailand, Singapore, Bali, Europe, and Canada.',
    localNote:
      'Trusted international holiday planning for Chandigarh, Mohali, and Panchkula travellers with visa guidance and custom itineraries.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Singapore City Explorer', 'Bali Paradise', 'Maldives Paradise', 'Mauritius Honeymoon Bliss'],
  },
  {
    slug: 'indore',
    city: 'Indore',
    state: 'Madhya Pradesh',
    airport: 'Devi Ahilya Bai Holkar Airport, Indore',
    iata: 'IDR',
    flightHubNote:
      'Direct flights from Indore (IDR) to Dubai/Sharjah and smooth 1-stop connections via Mumbai and Delhi to Thailand, Bali, Singapore, Maldives, and Europe.',
    localNote:
      'Popular among Indore families and couples for pure-veg/Jain friendly international tours, visa assistance, and fast WhatsApp quotes.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Bali Paradise', 'Singapore City Explorer', 'Maldives Paradise', 'Vietnam Timeless Charm'],
  },
  {
    slug: 'bhopal',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    airport: 'Raja Bhoj Airport, Bhopal',
    iata: 'BHO',
    flightHubNote:
      'Fly from Bhopal (BHO) with quick 1-stop connections via Delhi or Mumbai to Bangkok, Dubai, Singapore, Bali, Nepal, and European capitals.',
    localNote:
      'End-to-end international tour planning for Bhopal travellers with flight bookings, visa paperwork, forex advice, and 24/7 support.',
    topDestinations: ['Thailand Explorer', 'Dubai Extravaganza', 'Bali Paradise', 'Singapore City Explorer', 'Nepal Himalayan Trek', 'Vietnam Timeless Charm'],
  },
  {
    slug: 'patna',
    city: 'Patna',
    state: 'Bihar',
    airport: 'Jay Prakash Narayan Airport, Patna',
    iata: 'PAT',
    flightHubNote:
      'Connect from Patna (PAT) via Delhi, Kolkata, or Mumbai to Bangkok, Dubai, Singapore, Bali, and Maldives, or travel overland/by air to Nepal.',
    localNote:
      'Complete international packages from Patna with visa assistance, Indian meal options, and transparent starting prices.',
    topDestinations: ['Nepal Himalayan Trek', 'Thailand Explorer', 'Dubai Extravaganza', 'Singapore City Explorer', 'Bali Paradise', 'Vietnam Timeless Charm'],
  },
  {
    slug: 'kochi',
    city: 'Kochi',
    state: 'Kerala',
    airport: 'Cochin International Airport',
    iata: 'COK',
    flightHubNote:
      'Direct flights from Kochi (COK) to Dubai, Abu Dhabi, Doha, Singapore, Kuala Lumpur, Bangkok, Colombo, and Male.',
    localNote:
      'Zero-hassle international departures from Kochi with direct Gulf, Southeast Asia, and Maldives connectivity.',
    topDestinations: ['Dubai Extravaganza', 'Maldives Paradise', 'Singapore City Explorer', 'Malaysia Truly Asia', 'Thailand Explorer', 'Sri Lanka Heritage'],
  },
  {
    slug: 'surat',
    city: 'Surat',
    state: 'Gujarat',
    airport: 'Surat International Airport',
    iata: 'STV',
    flightHubNote:
      'Fly from Surat (STV) directly to Sharjah/Dubai or connect via Mumbai/Delhi to Thailand, Bali, Singapore, Vietnam, and Europe.',
    localNote:
      'Pure-veg and Jain food friendly international itineraries tailored for Surat families, honeymooners, and business groups.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Bali Paradise', 'Singapore City Explorer', 'Vietnam Timeless Charm', 'Maldives Paradise'],
  },
  {
    slug: 'visakhapatnam',
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    airport: 'Visakhapatnam International Airport',
    iata: 'VTZ',
    flightHubNote:
      'Direct flights from Visakhapatnam (VTZ) to Singapore and Kuala Lumpur, plus fast connections via Hyderabad/Chennai to Thailand, Dubai, and Bali.',
    localNote:
      'Tailored international holidays from Vizag with visa help, flight combinations, and curated family/couple stays.',
    topDestinations: ['Singapore City Explorer', 'Malaysia Truly Asia', 'Thailand Explorer', 'Bali Paradise', 'Dubai Extravaganza', 'Sri Lanka Heritage'],
  },
  {
    slug: 'coimbatore',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    airport: 'Coimbatore International Airport',
    iata: 'CJB',
    flightHubNote:
      'Direct flights from Coimbatore (CJB) to Singapore and Sharjah, with fast connections via Chennai/Bengaluru to Thailand, Bali, Maldives, and Europe.',
    localNote:
      'Custom international itineraries for Coimbatore travellers with visa support, forex guidance, and family-friendly pacing.',
    topDestinations: ['Singapore City Explorer', 'Dubai Extravaganza', 'Thailand Explorer', 'Malaysia Truly Asia', 'Sri Lanka Heritage', 'Maldives Paradise'],
  },
  {
    slug: 'guwahati',
    city: 'Guwahati',
    state: 'Assam',
    airport: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati',
    iata: 'GAU',
    flightHubNote:
      'Direct flights from Guwahati (GAU) to Bangkok, Singapore, and Paro (Bhutan), plus easy links via Kolkata/Delhi to Dubai, Bali, and Europe.',
    localNote:
      'Northeast India’s gateway to Southeast Asia and Bhutan — get fast custom quotes with visa, flights, and guided tours.',
    topDestinations: ['Thailand Explorer', 'Singapore City Explorer', 'Vietnam Timeless Charm', 'Bali Paradise', 'Dubai Extravaganza', 'Nepal Himalayan Trek'],
  },
  {
    slug: 'bhubaneswar',
    city: 'Bhubaneswar',
    state: 'Odisha',
    airport: 'Biju Patnaik International Airport, Bhubaneswar',
    iata: 'BBI',
    flightHubNote:
      'Direct flights from Bhubaneswar (BBI) to Bangkok, Singapore, and Dubai, making international travel quick and affordable from Odisha.',
    localNote:
      'End-to-end international packages from Bhubaneswar with direct flight options, visa filing, and custom hotel picks.',
    topDestinations: ['Thailand Explorer', 'Singapore City Explorer', 'Dubai Extravaganza', 'Bali Paradise', 'Vietnam Timeless Charm', 'Maldives Paradise'],
  },
  {
    slug: 'dehradun',
    city: 'Dehradun',
    state: 'Uttarakhand',
    airport: 'Jolly Grant Airport, Dehradun',
    iata: 'DED',
    flightHubNote:
      'Quick flights or highway transfers from Dehradun (DED) to Delhi (DEL) T3 for non-stop international departures to Asia, UAE, and Europe.',
    localNote:
      'Personalised international planning for Dehradun and Uttarakhand travellers with Delhi airport transfer options and visa assistance.',
    topDestinations: ['Thailand Explorer', 'Dubai Extravaganza', 'Bali Paradise', 'Singapore City Explorer', 'Maldives Paradise', 'Vietnam Timeless Charm'],
  },
  {
    slug: 'ludhiana',
    city: 'Ludhiana',
    state: 'Punjab',
    airport: 'Chandigarh Airport / Amritsar / Delhi IGI',
    iata: 'IXC / ATQ / DEL',
    flightHubNote:
      'Convenient access from Ludhiana to Chandigarh (IXC), Amritsar (ATQ), and Delhi (DEL) airports for direct flights to Dubai, Bangkok, Singapore, and Europe.',
    localNote:
      'Customised family, honeymoon, and group international packages from Ludhiana with visa support and airport cab arrangements.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Singapore City Explorer', 'Bali Paradise', 'Maldives Paradise', 'Mauritius Honeymoon Bliss'],
  },
  {
    slug: 'kanpur',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    airport: 'Kanpur Airport / Lucknow International Airport',
    iata: 'KNU / LKO',
    flightHubNote:
      'Depart via nearby Lucknow (LKO) for direct flights to Dubai/Bangkok or connect from Kanpur (KNU) through Delhi and Mumbai.',
    localNote:
      'Complete international holiday packages for Kanpur families and couples with Lucknow/Delhi airport transfers and visa assistance.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Nepal Himalayan Trek', 'Singapore City Explorer', 'Bali Paradise', 'Maldives Paradise'],
  },
  {
    slug: 'vadodara',
    city: 'Vadodara',
    state: 'Gujarat',
    airport: 'Vadodara Airport / Ahmedabad International Airport',
    iata: 'BDQ / AMD',
    flightHubNote:
      'Fly from Vadodara (BDQ) via Delhi/Mumbai or take a 90-minute drive to Ahmedabad (AMD) for direct flights to Dubai, Bangkok, Singapore, and Vietnam.',
    localNote:
      'Pure-vegetarian and Jain-friendly international tours from Vadodara with visa assistance, forex help, and transparent quotes.',
    topDestinations: ['Dubai Extravaganza', 'Thailand Explorer', 'Bali Paradise', 'Singapore City Explorer', 'Vietnam Timeless Charm', 'Maldives Paradise'],
  },
];

export const getIntlCityBySlug = (slug: string): IntlCitySiloConfig | undefined =>
  INTL_CITY_SILOS.find((c) => c.slug === slug);
