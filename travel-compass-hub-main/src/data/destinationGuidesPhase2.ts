import { DestinationGuideConfig } from '@/components/destination-events/DestinationGuideTemplate';

export const PHASE2_DESTINATION_GUIDES: Record<string, DestinationGuideConfig> = {
  'jaipur-wedding': {
    slug: 'jaipur-wedding',
    placeName: 'Jaipur',
    h1: 'Destination Wedding in Jaipur',
    heroSubtitle:
      'Heritage forts, sandstone havelis and spacious garden resorts for grand baraats—planned end-to-end by Rudraksh Safar.',
    metaTitle: 'Destination Wedding in Jaipur | Planner & Guide | Rudraksh Safar',
    metaDescription:
      'Plan a destination wedding in Jaipur with Rudraksh Safar. Best months, Amer/Kukas/City venue areas, 3-day itinerary, permit rules & free itemised quote.',
    ogDescription: 'Forts, heritage havelis, itineraries & permit guidance for Jaipur destination weddings.',
    directAnswer:
      'Jaipur is one of North India’s most accessible royal wedding destinations, offering direct flight and rail connections from major cities. Peak wedding weather runs from October to March. Rudraksh Safar handles Jaipur venue shortlisting, guest rooms, transfers, décor, folk entertainment and on-site execution with an itemised quote.',
    areaServed: ['Jaipur', 'Rajasthan', 'India'],
    goodMonths: 'October to March offers pleasant daytime sun and cool evenings suited to open courtyard functions.',
    weatherCaution: 'April to June is very hot for daytime outdoor pheras; December–January evenings need outdoor heaters.',
    gettingThereAir: 'Jaipur International Airport (JAI) connects directly to Delhi, Mumbai, Bengaluru, Hyderabad, Raipur (connecting/seasonal) and international hubs.',
    gettingThereRailRoad: 'Jaipur Junction (JP) is a major railhead; NH-48 connects Delhi NCR to Jaipur in roughly 4–5 hours by road.',
    venueAreas: [
      { title: 'Kukas & Amer Road', desc: 'Expansive palace-style resorts and highway lawns suited to multi-function 150+ guest weddings.' },
      { title: 'Central Jaipur & Civil Lines', desc: 'Heritage havelis and boutique hotels close to city transit.' },
      { title: 'Stay Categories', desc: 'Options across smart mid-scale resorts, heritage havelis and luxury palace buyouts.' },
    ],
    itinerary: [
      { day: 'Day 1 (Arrival & Mehendi)', plan: 'Airport/station pickups, traditional welcome, afternoon garden mehendi with Rajasthani folk artists.' },
      { day: 'Day 2 (Haldi & Sangeet)', plan: 'Morning courtyard haldi, afternoon leisure, evening sangeet stage with anchor, DJ and lights.' },
      { day: 'Day 3 (Baraat & Reception)', plan: 'Grand baraat procession, sunset pheras on the lawn, dinner reception and next-day transfers.' },
    ],
    costFactors:
      'Jaipur wedding budgets depend on guest count, room nights, palace vs resort category, peak auspicious dates, floral/mandap décor and travel.',
    rules: [
      {
        label: 'Outdoor music curfew',
        text: 'Amplified outdoor music must stop by 10:00 PM under the',
        linkUrl: 'https://cpcb.nic.in/noise-pollution-rules/',
        linkText: 'Noise Pollution (Regulation and Control) Rules',
      },
      {
        label: 'Drones',
        text: 'Aerial filming must follow',
        linkUrl: 'https://digitalsky.dgca.gov.in/',
        linkText: 'DGCA Digital Sky',
      },
      {
        label: 'Alcohol & processions',
        text: 'Event liquor service requires a temporary permit via the',
        linkUrl: 'https://excise.rajasthan.gov.in/',
        linkText: 'Rajasthan Excise Department',
      },
    ],
    relatedLinks: [
      { label: 'Destination Wedding in Udaipur', to: '/destination-events/udaipur-wedding' },
      { label: 'Destination Wedding in Goa', to: '/destination-events/goa-wedding' },
      { label: 'Full Wedding Planning', to: '/destination-events/destination-wedding' },
      { label: 'Planning from Bhilai', to: '/destination-events/chhattisgarh/bhilai' },
    ],
    faqs: [
      { q: 'When is the best time for a Jaipur wedding?', a: 'October to March is ideal for outdoor lawn and courtyard functions.' },
      { q: 'Which area is better for large baraats in Jaipur?', a: 'Kukas and Amer Road offer larger resort lawns and easier coach parking than narrow old-city lanes.' },
      { q: 'Can music continue after 10 PM?', a: 'Outdoor speakers must stop at 10:00 PM; indoor soundproofed banquet halls can host after-parties.' },
      { q: 'Do you arrange guest transfers from Jaipur Airport and Railway Station?', a: 'Yes, we schedule coaches and sedans for all guest arrivals and departures.' },
      { q: 'Can we book Jaipur for a pre-wedding shoot as well?', a: 'Yes. Note that heritage monuments require official shoot permits which we check before booking.' },
    ],
  },

  'rishikesh-wedding': {
    slug: 'rishikesh-wedding',
    placeName: 'Rishikesh',
    h1: 'Destination Wedding in Rishikesh',
    heroSubtitle:
      'Riverside lawns, Himalayan foothill views and serene vedic ceremonies—planned end-to-end by Rudraksh Safar.',
    metaTitle: 'Destination Wedding in Rishikesh | Planner & Guide | Rudraksh Safar',
    metaDescription:
      'Plan a destination wedding in Rishikesh with Rudraksh Safar. Best months, Tapovan/Shivpuri riverside resorts, vegetarian & permit rules, and free quote.',
    ogDescription: 'Riverside, mountain-view vedic weddings in Rishikesh with full guest logistics.',
    directAnswer:
      'Rishikesh offers peaceful riverside and Himalayan foothill venues suited to intimate vedic weddings. The best seasons are March to June and September to November. Rudraksh Safar arranges Rishikesh resorts, Dehradun airport transfers, sattvic/vegetarian menus, décor and on-site coordination.',
    areaServed: ['Rishikesh', 'Uttarakhand', 'India'],
    goodMonths: 'March to June and September to November offer mild temperatures and clear mountain views.',
    weatherCaution: 'July–August brings heavy monsoon rain and occasional hill-road delays; December–January nights are cold.',
    gettingThereAir: 'Jolly Grant Airport, Dehradun (DED) is roughly 20–35 km from Rishikesh resorts.',
    gettingThereRailRoad: 'Haridwar Junction (HW) and Yog Nagari Rishikesh (YNRK) railheads connect to major Indian cities; NH-7 / NH-34 link Delhi NCR in 5–6 hours.',
    venueAreas: [
      { title: 'Tapovan & Lakshman Jhula Belt', desc: 'Boutique hillside and Ganga-view properties close to town.' },
      { title: 'Shivpuri & Byasi Riverside', desc: 'Expansive nature resorts and riverside lawns suited to multi-function weddings.' },
      { title: 'Stay Categories', desc: 'Smart riverside camps/resorts, mid-scale wellness hotels and luxury mountain retreats.' },
    ],
    itinerary: [
      { day: 'Day 1 (Welcome & Mehendi)', plan: 'Dehradun airport pickups, herbal welcome drinks, riverside mehendi and acoustic evening.' },
      { day: 'Day 2 (Haldi & Sangeet)', plan: 'Morning garden haldi, afternoon river-view rest, evening sangeet in a covered banquet/lawn.' },
      { day: 'Day 3 (Vedic Pheras & Dinner)', plan: 'Morning or sunset vedic pheras with pandit, followed by a celebratory vegetarian feast.' },
    ],
    costFactors:
      'Rishikesh wedding costs depend on resort category, guest count, room nights, vegetarian/sattvic catering menus, floral décor and Dehradun transfers.',
    rules: [
      {
        label: 'Vegetarian & alcohol rules',
        text: 'Core Rishikesh municipal limits are strictly vegetarian and alcohol-free; properties outside municipal limits (e.g., Shivpuri/Byasi) have different rules—verify per property and',
        linkUrl: 'https://excise.uk.gov.in/',
        linkText: 'Uttarakhand Excise',
      },
      {
        label: 'Outdoor sound limit',
        text: 'Amplified outdoor music stops at 10:00 PM under the',
        linkUrl: 'https://cpcb.nic.in/noise-pollution-rules/',
        linkText: 'Noise Pollution Rules',
      },
      {
        label: 'Drones',
        text: 'Must comply with',
        linkUrl: 'https://digitalsky.dgca.gov.in/',
        linkText: 'DGCA Digital Sky',
      },
    ],
    relatedLinks: [
      { label: 'Destination Wedding in Jim Corbett', to: '/destination-events/jim-corbett-wedding' },
      { label: 'Destination Wedding in Udaipur', to: '/destination-events/udaipur-wedding' },
      { label: 'Full Wedding Planning', to: '/destination-events/destination-wedding' },
    ],
    faqs: [
      { q: 'Are alcohol and non-vegetarian food allowed at Rishikesh weddings?', a: 'Within Rishikesh municipal limits, meat and alcohol are prohibited. Some resorts in Shivpuri/Byasi outside municipal limits allow them with valid permits—we verify this before shortlisting.' },
      { q: 'Which is the nearest airport to Rishikesh?', a: 'Dehradun Jolly Grant Airport (DED), around 35–50 minutes away depending on your resort.' },
      { q: 'When is the best weather for a Rishikesh wedding?', a: 'March–June and September–November are ideal; avoid peak July–August monsoon.' },
      { q: 'Can you arrange a pandit and vedic rituals?', a: 'Yes. We coordinate pandit, samagri, mandap and floral setups.' },
      { q: 'Is Rishikesh suitable for elderly guests?', a: 'Yes, if you choose riverside/ground-level resorts rather than steep hillside properties.' },
    ],
  },

  'jim-corbett-wedding': {
    slug: 'jim-corbett-wedding',
    placeName: 'Jim Corbett',
    h1: 'Destination Wedding in Jim Corbett',
    heroSubtitle:
      'Forest-edge resorts, sprawling lawns and weekend wedding getaways in Uttarakhand—planned end-to-end by Rudraksh Safar.',
    metaTitle: 'Destination Wedding in Jim Corbett | Planner & Guide | Rudraksh Safar',
    metaDescription:
      'Plan a destination wedding in Jim Corbett with Rudraksh Safar. Best months, Dhikuli/Ramnagar resorts, 3-day itinerary, forest & sound rules, and free quote.',
    ogDescription: 'Forest resorts, weekend wedding buyouts & travel logistics for Jim Corbett.',
    directAnswer:
      'Jim Corbett (Ramnagar, Uttarakhand) is a top weekend wedding destination featuring sprawling nature resorts along the Kosi River. The best months are October to June. Rudraksh Safar handles resort buyouts, guest transfers, décor, catering and forest-zone compliance with an itemised quote.',
    areaServed: ['Jim Corbett', 'Ramnagar', 'Uttarakhand', 'India'],
    goodMonths: 'October to March for pleasant winter sun; April to June for warmer evening lawn functions.',
    weatherCaution: 'July to September brings heavy monsoon rain; winter mornings and nights (December–January) are cold.',
    gettingThereAir: 'Pantnagar Airport (PGH) is roughly 80 km away; Indira Gandhi International Airport, Delhi (DEL) is 5–6 hours by road.',
    gettingThereRailRoad: 'Ramnagar Railway Station (RMR) connects to Delhi and Moradabad; NH-9 / NH-309 link Delhi NCR directly to Ramnagar.',
    venueAreas: [
      { title: 'Dhikuli & Kosi River Belt', desc: 'Cluster of large lawns and river-facing resorts ideal for 100–250 guest weekend buyouts.' },
      { title: 'Marchula & Bailparao', desc: 'Quieter forest-edge retreats suited to intimate celebrations.' },
      { title: 'Stay Categories', desc: 'Budget nature resorts, mid-scale family properties and luxury wilderness retreats.' },
    ],
    itinerary: [
      { day: 'Day 1 (Check-in & Mehendi)', plan: 'Road/rail arrivals at Ramnagar, welcome lunch, afternoon lawn mehendi and bonfire dinner.' },
      { day: 'Day 2 (Haldi & Sangeet)', plan: 'Morning poolside haldi, optional nature walk, evening sangeet in indoor/lawn venue.' },
      { day: 'Day 3 (Pheras & Farewell)', plan: 'Daytime or sunset pheras under a floral mandap, reception dinner and morning check-out.' },
    ],
    costFactors:
      'Jim Corbett wedding budgets depend on resort buyout vs partial room block, guest count, catering menu, décor and Delhi/Pantnagar coach transfers.',
    rules: [
      {
        label: 'Forest-buffer noise rules',
        text: 'Resorts bordering Corbett Tiger Reserve enforce strict decibel limits and 10:00 PM outdoor music cutoffs under',
        linkUrl: 'https://cpcb.nic.in/noise-pollution-rules/',
        linkText: 'CPCB Noise Rules',
      },
      {
        label: 'Drones & fireworks',
        text: 'Drones near reserve boundaries require strict clearance under',
        linkUrl: 'https://digitalsky.dgca.gov.in/',
        linkText: 'DGCA Digital Sky',
      },
      {
        label: 'Alcohol permits',
        text: 'Temporary liquor service follows',
        linkUrl: 'https://excise.uk.gov.in/',
        linkText: 'Uttarakhand Excise',
      },
    ],
    relatedLinks: [
      { label: 'Destination Wedding in Rishikesh', to: '/destination-events/rishikesh-wedding' },
      { label: 'Destination Wedding in Jaipur', to: '/destination-events/jaipur-wedding' },
      { label: 'Full Wedding Planning', to: '/destination-events/destination-wedding' },
    ],
    faqs: [
      { q: 'Are loud DJs and fireworks allowed in Jim Corbett?', a: 'Resorts near the reserve restrict loud outdoor music after 10:00 PM and often prohibit aerial fireworks to protect wildlife. Indoor halls are used for after-parties.' },
      { q: 'How do guests travel from Delhi or other cities?', a: 'Guests fly to Delhi (DEL) or Pantnagar (PGH) or take trains to Ramnagar (RMR); we arrange AC coaches and Innova transfers.' },
      { q: 'Can we book a full resort buyout?', a: 'Yes, many Dhikuli properties offer full buyouts for 80–200 guests so your wedding has complete privacy.' },
      { q: 'When is the best season for Jim Corbett?', a: 'October to March is most comfortable; monsoon (July–September) is best avoided for outdoor lawns.' },
      { q: 'Do you provide your own anchor and DJ?', a: 'Yes, our in-house crew travels with your celebration from start to finish.' },
    ],
  },

  'thailand-wedding': {
    slug: 'thailand-wedding',
    placeName: 'Thailand',
    h1: 'Destination Wedding in Thailand',
    heroSubtitle:
      'Phuket beach resorts, Hua Hin lawns and Bangkok riverside hotels—planned end-to-end for Indian families by Rudraksh Safar.',
    metaTitle: 'Destination Wedding in Thailand | Planner & Guide | Rudraksh Safar',
    metaDescription:
      'Plan an Indian destination wedding in Thailand (Phuket, Hua Hin, Bangkok) with Rudraksh Safar. Best months, visas, Indian catering & free itemised quote.',
    ogDescription: 'Beach resorts, Indian catering, travel & visa support for Thailand destination weddings.',
    directAnswer:
      'Thailand (Phuket, Hua Hin and Bangkok) is a top short-haul overseas wedding destination for Indian families, roughly 4–5 hours by air from India. Best weather runs from November to February. Rudraksh Safar manages flights, visa guidance, hotel room blocks, Indian chefs, décor and entertainment.',
    areaServed: ['Thailand', 'Phuket', 'Bangkok', 'Hua Hin', 'India'],
    goodMonths: 'November to February brings dry, sunny weather and calm seas on the Andaman coast.',
    weatherCaution: 'May to October is the southwest monsoon season in Phuket; Hua Hin/Pattaya see comparatively lighter showers but require indoor backups.',
    gettingThereAir: 'Direct flights from Delhi, Mumbai, Bengaluru and Kolkata to Bangkok (BKK/DMK) and Phuket (HKT).',
    gettingThereRailRoad: 'Private airport coaches connect Phuket Airport to resort zones and Bangkok Airport to Hua Hin (~3 hours).',
    venueAreas: [
      { title: 'Phuket Beach Resorts', desc: 'Oceanfront lawns and sunset terraces suited to 80–200 guest Indian weddings.' },
      { title: 'Hua Hin & Pattaya', desc: 'Quieter coastal resorts within driving distance of Bangkok airports.' },
      { title: 'Bangkok Riverside', desc: 'Grand city ballrooms for large receptions and easy international guest arrivals.' },
    ],
    itinerary: [
      { day: 'Day 1 (Welcome & Mehendi)', plan: 'Airport transfers, poolside welcome lunch, sunset mehendi and welcome dinner.' },
      { day: 'Day 2 (Haldi & Sangeet)', plan: 'Morning beachside haldi, afternoon leisure, evening sangeet ballroom party.' },
      { day: 'Day 3 (Baraat, Pheras & Reception)', plan: 'Baraat procession, oceanfront mandap pheras and Indian/international gala reception.' },
    ],
    costFactors:
      'Thailand wedding budgets depend on airfare seasonality, resort buyouts, Indian catering/Jain menu requirements, imported florals/décor and guest count.',
    rules: [
      {
        label: 'Passports & visas',
        text: 'All travellers need a valid passport; check current Indian passport entry/e-visa rules on the',
        linkUrl: 'https://www.thaievisa.go.th/',
        linkText: 'Official Thai E-Visa Portal',
      },
      {
        label: 'Legal marriage registration',
        text: 'Legal marriage registration abroad requires embassy/district paperwork; most Indian couples register legally in India and hold ceremonial pheras in Thailand.',
      },
      {
        label: 'Drones & sound',
        text: 'Drones in Thailand must be registered with',
        linkUrl: 'https://www.caat.or.th/en',
        linkText: 'CAAT Thailand',
      },
    ],
    relatedLinks: [
      { label: 'Destination Wedding in Bali', to: '/destination-events/bali-wedding' },
      { label: 'Destination Wedding in Goa', to: '/destination-events/goa-wedding' },
      { label: 'Bachelor & Bachelorette Trips', to: '/destination-events/bachelor-party' },
    ],
    faqs: [
      { q: 'Is Goa or Thailand better for a beach wedding?', a: 'Goa avoids passports and visas for Indian guests; Thailand offers an international resort experience. Compare itemised quotes for your guest count.' },
      { q: 'Can we get pure vegetarian and Jain food at a Thailand wedding?', a: 'Yes. Partner resorts work with experienced Indian chefs and support vegetarian and Jain menus.' },
      { q: 'Do Indian guests need a visa for Thailand?', a: 'Visa policies can change; we check current requirements on the official Thai E-Visa portal before your guests travel.' },
      { q: 'When is the best time for a Phuket wedding?', a: 'November to February has the driest, sunniest coastal weather.' },
      { q: 'Can you manage guest flights from India?', a: 'Yes, we coordinate group airfares from major Indian hubs and airport transfers in Thailand.' },
    ],
  },

  'bali-wedding': {
    slug: 'bali-wedding',
    placeName: 'Bali',
    h1: 'Destination Wedding in Bali',
    heroSubtitle:
      'Clifftop ocean views in Uluwatu, lush jungle villas in Ubud and beachfront resorts in Nusa Dua—planned by Rudraksh Safar.',
    metaTitle: 'Destination Wedding in Bali | Planner & Guide | Rudraksh Safar',
    metaDescription:
      'Plan a destination wedding in Bali with Rudraksh Safar. April–October dry season, Uluwatu/Ubud/Nusa Dua venues, visa rules, itinerary & free custom quote.',
    ogDescription: 'Clifftop ceremonies, jungle villas, Indian catering & travel logistics in Bali.',
    directAnswer:
      'Bali is ideal for Indian destination weddings from April to October—the dry season, offering great weather when India’s summer/monsoon limits outdoor weddings. Rudraksh Safar manages flights, visa guidance, clifftop or villa venues, Indian catering, décor and guest transfers.',
    areaServed: ['Bali', 'Indonesia', 'India'],
    goodMonths: 'April to October is Bali’s dry season with sunny skies and low humidity.',
    weatherCaution: 'November to March is the rainy season; outdoor cliff ceremonies need covered marquee or indoor ballroom backups.',
    gettingThereAir: 'Ngurah Rai International Airport, Denpasar (DPS) connects via direct or one-stop flights from Delhi, Mumbai, Bengaluru and Singapore/Kuala Lumpur.',
    gettingThereRailRoad: 'Private airport coaches and SUVs transfer guests to Uluwatu, Nusa Dua and Ubud (35–90 minutes depending on traffic).',
    venueAreas: [
      { title: 'Uluwatu Cliffs', desc: 'Dramatic ocean-cliff lawns and glass chapels for sunset vows.' },
      { title: 'Nusa Dua & Jimbaran', desc: 'Large beachfront resorts suited to 80–200 guest Indian celebrations.' },
      { title: 'Ubud', desc: 'Lush river-valley and jungle resorts suited to intimate 30–80 guest weddings.' },
    ],
    itinerary: [
      { day: 'Day 1 (Arrival & Welcome)', plan: 'Denpasar airport pickups, flower-garland welcome, relaxed sunset welcome dinner.' },
      { day: 'Day 2 (Haldi, Mehendi & Sangeet)', plan: 'Morning tropical haldi & mehendi by the pool, evening sangeet with DJ and choreography.' },
      { day: 'Day 3 (Pheras & Cliffside Reception)', plan: 'Ocean-view mandap pheras followed by dinner reception and next-day departure transfers.' },
    ],
    costFactors:
      'Bali budgets depend on villa/resort buyout fees, Indian catering logistics, guest airfare, décor florals and event duration.',
    rules: [
      {
        label: 'Passports & visas',
        text: 'Indian travellers require a valid passport (6+ months validity) and Visa on Arrival / e-VOA via',
        linkUrl: 'https://evisa.imigrasi.go.id/',
        linkText: 'Official Indonesian Immigration',
      },
      {
        label: 'Legal marriage',
        text: 'Indonesian legal marriage requires specific religious/civil documentation; most Indian couples register legally in India and celebrate ceremonially in Bali.',
      },
      {
        label: 'Noise & drones',
        text: 'Most villas/resorts enforce a 10:00–11:00 PM outdoor music curfew; drone use requires resort approval and Indonesian aviation compliance.',
      },
    ],
    relatedLinks: [
      { label: 'Destination Wedding in Thailand', to: '/destination-events/thailand-wedding' },
      { label: 'Destination Wedding in Sri Lanka', to: '/destination-events/sri-lanka-wedding' },
      { label: 'Full Wedding Planning', to: '/destination-events/destination-wedding' },
    ],
    faqs: [
      { q: 'Why is Bali popular for mid-year weddings (May–September)?', a: 'Bali’s dry season runs April to October, offering sunny outdoor wedding weather while India experiences summer heat or monsoon.' },
      { q: 'Can we arrange pure vegetarian and Jain meals in Bali?', a: 'Yes, partner resorts and Indian caterers in Bali regularly serve vegetarian and Jain wedding menus.' },
      { q: 'How long does it take to fly from India to Bali?', a: 'Roughly 7–9 hours depending on direct or connecting flights via Singapore/Kuala Lumpur.' },
      { q: 'Are private villas or resorts better for a Bali wedding?', a: 'Private villas suit 30–70 guests; Nusa Dua/Jimbaran resorts suit larger 100+ guest celebrations.' },
      { q: 'Do you handle airport pickups and local sightseeing for guests?', a: 'Yes, we arrange all group airport transfers and optional day tours.' },
    ],
  },

  'sri-lanka-wedding': {
    slug: 'sri-lanka-wedding',
    placeName: 'Sri Lanka',
    h1: 'Destination Wedding in Sri Lanka',
    heroSubtitle:
      'Golden beaches in Bentota & Galle, colonial heritage in Colombo and misty tea-country shoots—planned by Rudraksh Safar.',
    metaTitle: 'Destination Wedding in Sri Lanka | Planner & Guide | Rudraksh Safar',
    metaDescription:
      'Plan a destination wedding in Sri Lanka with Rudraksh Safar. Short flights from India, Bentota/Galle/Colombo venues, ETA visa rules, itinerary & free quote.',
    ogDescription: 'Short-haul beachfront & heritage weddings in Sri Lanka for Indian families.',
    directAnswer:
      'Sri Lanka is one of the closest overseas wedding destinations to India, with short 1.5–3.5 hour flights into Colombo. Bentota and Galle shine from December to April, while the east coast suits May to September. Rudraksh Safar manages flights, ETA guidance, resorts, Indian catering and décor.',
    areaServed: ['Sri Lanka', 'Colombo', 'Bentota', 'Galle', 'India'],
    goodMonths: 'December to April for Colombo, Bentota and Galle (west/south coast); May to September for the east coast.',
    weatherCaution: 'West/south coasts experience monsoon showers between May and October; always plan a covered banquet backup.',
    gettingThereAir: 'Bandaranaike International Airport, Colombo (CMB) has frequent direct flights from Chennai, Bengaluru, Mumbai, Delhi and Hyderabad.',
    gettingThereRailRoad: 'Southern Expressway connects Colombo Airport to Bentota (~1.5 hours) and Galle (~2 hours) via luxury coaches.',
    venueAreas: [
      { title: 'Bentota & Ahungalla', desc: 'Wide beachfront resorts with palm-fringed lawns suited to multi-day Indian weddings.' },
      { title: 'Galle & Weligama', desc: 'Coastal fort heritage and boutique cliffside hotels.' },
      { title: 'Colombo', desc: 'Five-star city hotels for grand receptions and easy airport access.' },
    ],
    itinerary: [
      { day: 'Day 1 (Arrival & Mehendi)', plan: 'Colombo airport pickups, coastal drive to Bentota, afternoon lawn mehendi and welcome dinner.' },
      { day: 'Day 2 (Haldi & Sangeet)', plan: 'Morning poolside haldi, optional tea/heritage excursion, evening sangeet ballroom.' },
      { day: 'Day 3 (Pheras & Reception)', plan: 'Sunset beach-lawn pheras followed by Sri Lankan & Indian gala dinner.' },
    ],
    costFactors:
      'Sri Lanka wedding costs depend on guest count, resort category, flight timing, Indian chef/menu setup, décor and local coach transfers.',
    rules: [
      {
        label: 'Passports & ETA',
        text: 'Indian passport holders require a valid passport and entry authorisation via the',
        linkUrl: 'https://www.eta.gov.lk/',
        linkText: 'Official Sri Lanka ETA Portal',
      },
      {
        label: 'Legal marriage',
        text: 'Foreign nationals registering marriage in Sri Lanka face specific residency/document rules; most Indian couples register in India and hold ceremonial weddings in Sri Lanka.',
      },
      {
        label: 'Drones & sound',
        text: 'Drones require prior permission from the',
        linkUrl: 'https://www.caa.lk/',
        linkText: 'Civil Aviation Authority of Sri Lanka',
      },
    ],
    relatedLinks: [
      { label: 'Destination Wedding in Thailand', to: '/destination-events/thailand-wedding' },
      { label: 'Destination Wedding in Bali', to: '/destination-events/bali-wedding' },
      { label: 'Pre-Wedding Shoots', to: '/destination-events/pre-wedding-shoot' },
    ],
    faqs: [
      { q: 'How long is the flight from India to Sri Lanka?', a: 'Direct flights take around 1.5 hours from Chennai/Bengaluru and 2.5–3.5 hours from Mumbai or Delhi.' },
      { q: 'When is the best weather for a Bentota or Galle wedding?', a: 'December to April offers the sunniest west and south coast weather.' },
      { q: 'Can we include a pre-wedding shoot in Ella or Kandy?', a: 'Yes. Many couples add a 1–2 day tea-country shoot before or after the wedding.' },
      { q: 'Is Indian vegetarian and Jain food available?', a: 'Yes, Sri Lankan partner resorts regularly cater Indian vegetarian, Jain and non-vegetarian wedding menus.' },
      { q: 'Do you arrange guest airport transfers from Colombo?', a: 'Yes, we coordinate private coaches and cars for all guest arrivals.' },
    ],
  },
};
