export const PHONE_NUMBER = '919203650311';
export const PHONE_E164 = '+919203650311';

export const telHref = `tel:${PHONE_E164}`;
export const waHref = (text: string) =>
  `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(text)}`;

export type IntlSeasonCode =
  | 'SS'
  | 'HK'
  | 'CN'
  | 'AN'
  | 'NS'
  | 'ON'
  | 'SU'
  | 'MA'
  | 'EU'
  | 'MN'
  | 'DS'
  | 'YR'
  | 'AO'
  | 'JP'
  | 'NP'
  | 'SL'
  | 'SF'
  | 'NO'
  | 'SP'
  | 'IO'
  | 'NZ'
  | 'H';

export type IntlRegionCode = 'SE' | 'SA' | 'EA' | 'ME' | 'IO' | 'EU' | 'AF' | 'OC';

export type IntlVibeCategory =
  | 'beach'
  | 'city'
  | 'culture'
  | 'luxury'
  | 'adventure'
  | 'romantic'
  | 'nature'
  | 'wildlife';

export type TripLengthFilter = 'All' | 'short' | 'week' | 'long';

export interface InternationalDestination {
  name: string;
  country: string;
  region: IntlRegionCode;
  category: IntlVibeCategory;
  emoji: string;
  season: IntlSeasonCode;
  tagline: string;
  highlights: string[];
  stay: string;
  nights: number;
  currency: string;
  price: number;
  duration: string;
  url: string;
  trending: boolean;
  visa: string;
  idealFor: string;
  image: string;
}

export const SEASON_MONTHS: Record<IntlSeasonCode, number[]> = {
  SS: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  HK: [6, 7, 8, 12, 1, 2],
  CN: [12, 1, 2, 3, 4],
  AN: [5, 6, 7, 8, 9],
  NS: [11, 12, 1, 2],
  ON: [10, 11, 12, 1, 2, 3],
  SU: [4, 5, 6, 7, 8, 9, 10],
  MA: [3, 4, 5, 6, 7, 8, 9, 10],
  EU: [4, 5, 6, 7, 8, 9, 10],
  MN: [11, 12, 1, 2, 3, 4],
  DS: [11, 12, 1, 2, 3],
  YR: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  AO: [10, 11, 12, 1, 2, 3, 4],
  JP: [3, 4, 5, 10, 11],
  NP: [3, 4, 10, 11],
  SL: [12, 1, 2, 3],
  SF: [6, 7, 8, 9, 10],
  NO: [9, 10, 11, 12, 1, 2, 3],
  SP: [3, 4, 5, 9, 10, 11],
  IO: [4, 5, 10, 11],
  NZ: [12, 1, 2, 3],
  H: [5, 6, 7, 8, 9, 10],
};

export const SEASON_LABELS: Record<IntlSeasonCode, string> = {
  SS: 'Jan–Sep',
  HK: 'Jun–Aug, Dec–Feb',
  CN: 'Dec–Apr',
  AN: 'May–Sep',
  NS: 'Nov–Feb',
  ON: 'Oct–Mar',
  SU: 'Apr–Oct',
  MA: 'Mar–Oct',
  EU: 'Apr–Oct',
  MN: 'Nov–Apr',
  DS: 'Nov–Mar',
  YR: 'Year-round',
  AO: 'Oct–Apr',
  JP: 'Mar–May, Oct–Nov',
  NP: 'Mar–Apr, Oct–Nov',
  SL: 'Dec–Mar (West)',
  SF: 'Jun–Oct',
  NO: 'Sep–Mar',
  SP: 'Mar–May, Sep–Nov',
  IO: 'Apr–May, Oct–Nov',
  NZ: 'Dec–Mar',
  H: 'May–Oct',
};

export const CATEGORY_COLORS: Record<IntlVibeCategory, string> = {
  beach: '#d9f4ff',
  city: '#e0f0ff',
  culture: '#fff3c4',
  luxury: '#e9e0ff',
  adventure: '#d8fbee',
  romantic: '#ffe0ef',
  nature: '#d8fbee',
  wildlife: '#ffe9d1',
};

export const IDEAL_FOR_BY_CATEGORY: Record<IntlVibeCategory, string> = {
  beach: 'Couples & friends',
  city: 'Families & friends',
  culture: 'Culture lovers',
  luxury: 'Couples & families',
  adventure: 'Thrill-seekers',
  romantic: 'Honeymooners',
  nature: 'Couples & families',
  wildlife: 'Families & photographers',
};

export const REGION_LABELS: Record<IntlRegionCode, string> = {
  SE: 'Southeast Asia',
  SA: 'South Asia',
  EA: 'East Asia',
  ME: 'Middle East & Central Asia',
  IO: 'Indian Ocean',
  EU: 'Europe',
  AF: 'Africa',
  OC: 'Oceania & Americas',
};

export const TRIP_LENGTH_LABELS: Record<TripLengthFilter, string> = {
  All: 'Any length',
  short: 'Short (up to 3N)',
  week: 'About a week (4–6N)',
  long: 'Long (7N+)',
};

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const RAW_INTL = `Phuket Beach Paradise|Thailand|SE|beach|🏝️|NS|Island beaches and sunsets|Phi Phi islands, Patong Beach, Big Buddha|5N|THB|42999|5D/4N|/international-tours/thailand/phuket|1|On Arrival
;;Singapore City Explorer|Singapore|SE|city|🌆|YR|Skyline, gardens and theme parks|Gardens by the Bay, Sentosa, Night Safari|4N|SGD|58999|5D/4N|/international-tours/singapore|1|e-Visa
;;Nepal Himalayan Trek|Nepal|SA|adventure|🏔️|NP|Mountains, temples and culture|Himalayan views, Kathmandu temples, Trekking trails|6N|NPR|24999|7D/6N|/package/nepal||On Arrival
;;Dubai Extravaganza|UAE|ME|luxury|🏙️|DS|Luxury, desert and skyline|Burj Khalifa, Desert safari, Dubai Mall|4N|AED|54999|5D/4N|/international-tours/dubai|1|e-Visa
;;Thailand Explorer|Thailand|SE|beach|🛕|NS|Beaches and culture on a budget|Bangkok temples, Pattaya, Coral Island|3N|THB|18999|4D/3N|/international-tours/thailand|1|On Arrival
;;Sri Lanka Heritage|Sri Lanka|SA|culture|🐘|SL|Temples, tea hills and coast|Kandy, Nuwara Eliya, Colombo|5N|LKR|35999|6D/5N|/international-tours/srilanka||ETA Online
;;Maldives Paradise|Maldives|IO|romantic|🏝️|MN|Water villas and turquoise lagoons|Overwater villa, Snorkelling, Sunset cruise|3N|MVR|85999|4D/3N|/package/maldives|1|On Arrival
;;Bali Paradise|Indonesia|SE|beach|🌺|SU|Villas, temples and rice terraces|Uluwatu, Ubud, Pool villa|5N|IDR|64999|6D/5N|/international-tours/bali|1|On Arrival
;;Malaysia Truly Asia|Malaysia|SE|city|🗼|MA|City towers and cool highlands|Petronas Towers, Genting Highlands, Batu Caves|4N|MYR|28999|5D/4N|/package/malaysia||Visa Free
;;Vietnam Timeless Charm|Vietnam|SE|culture|🛶|ON|Bays, lanterns and street food|Ha Long Bay, Hoi An, Hanoi Old Quarter|5N|VND|32999|6D/5N|/package/vietnam||e-Visa
;;Mauritius Honeymoon Bliss|Mauritius|IO|romantic|🐠|ON|Lagoons, waterfalls and resorts|Ile aux Cerfs, Chamarel, Catamaran cruise|6N|MUR|65999|7D/6N|/package/mauritius||Visa Free
;;Pattaya|Thailand|SE|city|🎢|NS|Beaches, shows and nightlife|Coral Island, Nong Nooch Garden, Walking Street|3N|THB||||1|
;;Krabi|Thailand|SE|beach|⛵|NS|Limestone cliffs and island hopping|Phi Phi Islands, Railay Beach, Four Islands tour|4N|THB
;;Bangkok|Thailand|SE|city|🛕|NS|Temples, markets and street food|Grand Palace, Chatuchak Market, Chao Phraya cruise|3N|THB
;;Chiang Mai|Thailand|SE|culture|🐘|NS|Old city and mountain culture|Doi Suthep, Night Bazaar, Elephant sanctuary|3N|THB
;;Kuala Lumpur Genting|Malaysia|SE|city|🏙️|MA|Skyline and cool highlands|Petronas Towers, Batu Caves, Genting Highlands|4N|MYR
;;Langkawi|Malaysia|SE|beach|🏝️|ON|Duty-free island getaway|Sky Bridge, Cable car, Island hopping|3N|MYR
;;Hanoi Ha Long Bay|Vietnam|SE|nature|🚢|ON|Limestone bays and old quarter|Ha Long Bay cruise, Old Quarter, Ninh Binh|4N|VND
;;Da Nang Hoi An|Vietnam|SE|culture|🏮|ON|Lantern town and golden bridge|Golden Bridge, Hoi An lanterns, My Son|4N|VND
;;Siem Reap Angkor|Cambodia|SE|culture|🗿|NS|World-famous temple complex|Angkor Wat, Bayon Temple, Tonle Sap|3N|KHR / USD
;;Boracay Palawan|Philippines|SE|beach|🏖️|MN|White sand and island hopping|White Beach, El Nido, Island hopping|5N|PHP
;;Lombok Gili|Indonesia|SE|beach|🐢|SU|Quiet islands and volcano views|Gili Islands, Mount Rinjani, Snorkelling|4N|IDR
;;Bhutan|Bhutan|SA|culture|🏯|ON|Monasteries and mountain kingdom|Paro Taktsang hike, Thimphu, Punakha Dzong|5N|BTN
;;Kathmandu Pokhara|Nepal|SA|nature|🏔️|NP|Temples and lakeside Himalayan views|Pashupatinath, Phewa Lake, Sarangkot sunrise|5N|NPR
;;Tokyo Mount Fuji|Japan|EA|city|🗻|JP|Neon city and Mount Fuji|Shibuya, Mount Fuji, Senso-ji|6N|JPY
;;Kyoto Osaka|Japan|EA|culture|⛩️|JP|Shrines, castles and street food|Fushimi Inari, Arashiyama, Osaka Castle|5N|JPY
;;Seoul Jeju|South Korea|EA|city|🏯|JP|K-culture, palaces and island|Gyeongbokgung, Nami Island, Jeju beaches|5N|KRW
;;Hong Kong Macau|Hong Kong|EA|city|🌃|ON|Skyline, theme parks and casinos|Victoria Peak, Disneyland, Venetian Macau|4N|HKD
;;Abu Dhabi|UAE|ME|luxury|🕌|DS|Grand mosque and theme parks|Sheikh Zayed Mosque, Ferrari World, Louvre Abu Dhabi|3N|AED
;;Muscat Oman|Oman|ME|culture|🏜️|DS|Desert, forts and souqs|Grand Mosque, Wahiba Sands, Mutrah Souq|4N|OMR
;;Doha|Qatar|ME|city|🌆|DS|Museums, souqs and desert|Museum of Islamic Art, Souq Waqif, Desert safari|3N|QAR
;;Jordan Petra|Jordan|ME|culture|🏛️|SP|Rose-red city and desert|Petra, Wadi Rum, Dead Sea|5N|JOD
;;Istanbul Cappadocia|Turkey|ME|culture|🎈|SP|Balloons, bazaars and Bosphorus|Hagia Sophia, Cappadocia balloons, Bosphorus cruise|6N|TRY
;;Cairo Egypt|Egypt|ME|culture|🔺|ON|Pyramids and the Nile|Pyramids of Giza, Nile cruise, Egyptian Museum|5N|EGP
;;Baku Azerbaijan|Azerbaijan|ME|city|🔥|SP|Flame towers and old city|Flame Towers, Old City, Gobustan|4N|AZN
;;Tbilisi Georgia|Georgia|ME|culture|⛰️|SP|Old town, wine and mountains|Old Town, Kazbegi, Wine tasting|5N|GEL
;;Almaty Kazakhstan|Kazakhstan|ME|nature|🏔️|SU|Canyons, lakes and peaks|Charyn Canyon, Kolsai Lakes, Shymbulak|5N|KZT
;;Uzbekistan Silk Road|Uzbekistan|ME|culture|🕌|SP|Tashkent, Samarkand and Bukhara|Registan, Bukhara old town, Silk Road bazaars|6N|UZS
;;Seychelles|Seychelles|IO|romantic|🏝️|IO|Granite beaches and nature|Praslin, La Digue, Mahe beaches|5N|SCR
;;Zanzibar|Tanzania|AF|beach|🏝️|SF|Spice island and white sand|Stone Town, Nungwi Beach, Spice tour|5N|TZS
;;Kenya Safari|Kenya|AF|wildlife|🦁|SF|Big five and the great migration|Masai Mara, Amboseli, Hot air balloon|5N|KES
;;Tanzania Serengeti|Tanzania|AF|wildlife|🦓|SF|Endless plains and crater wildlife|Serengeti, Ngorongoro, Tarangire|6N|TZS
;;South Africa|South Africa|AF|wildlife|🦒|YR|Cape Town and Kruger safaris|Cape Town, Kruger safari, Table Mountain|7N|ZAR
;;Switzerland|Switzerland|EU|nature|🏔️|EU|Alps, lakes and scenic trains|Jungfraujoch, Lucerne, Interlaken|6N|CHF
;;Paris|France|EU|romantic|🗼|EU|City of love and light|Eiffel Tower, Louvre, Seine cruise|4N|EUR
;;Italy Rome Venice|Italy|EU|culture|🏛️|EU|Ancient wonders and canals|Colosseum, Venice canals, Florence|7N|EUR
;;Spain Barcelona|Spain|EU|city|🏖️|EU|Gaudi art, beaches and tapas|Sagrada Familia, Park Guell, Tapas trails|5N|EUR
;;Greece Santorini|Greece|EU|romantic|🌅|EU|Whitewashed islands and sunsets|Santorini sunsets, Mykonos, Athens Acropolis|6N|EUR
;;London|UK|EU|city|🎡|EU|Royal sights and city icons|Big Ben, Tower Bridge, London Eye|4N|GBP
;;Amsterdam|Netherlands|EU|city|🌷|EU|Canals, tulips and windmills|Canal cruise, Keukenhof tulips, Zaanse Schans|4N|EUR
;;Prague Vienna Budapest|Czechia|EU|culture|🏰|EU|Three fairytale capitals|Charles Bridge, Vienna palaces, Danube cruise|7N|EUR
;;Norway Fjords|Norway|EU|nature|🛳️|EU|Fjords, waterfalls and railways|Geirangerfjord, Flam railway, Bergen|6N|NOK
;;Finland Lapland|Finland|EU|adventure|🌌|NO|Northern lights and snow|Northern lights, Husky safari, Santa Village|5N|EUR
;;Iceland|Iceland|EU|nature|🌋|NO|Volcanoes, glaciers and aurora|Blue Lagoon, Golden Circle, Northern lights|5N|ISK
;;Australia|Australia|OC|city|🦘|AO|Harbours, reefs and coastal drives|Sydney Opera House, Great Ocean Road, Bondi Beach|8N|AUD
;;New Zealand|New Zealand|OC|adventure|🥝|NZ|Fjords, adventure sports and scenery|Queenstown, Milford Sound, Rotorua|9N|NZD
;;Fiji|Fiji|OC|beach|🏝️|H|Island resorts and lagoons|Island resorts, Snorkelling, Island cruises|5N|FJD
;;USA|USA|OC|city|🗽|SP|Big cities and national parks|New York, Las Vegas, Grand Canyon|10N|USD
;;Canada|Canada|OC|nature|🍁|EU|Rockies, falls and cities|Niagara Falls, Banff, Vancouver|9N|CAD
;;Koh Samui|Thailand|SE|beach|🌴|SS|Palm beaches and island life|Chaweng Beach, Big Buddha, Ang Thong Marine Park|4N|THB
;;Phu Quoc|Vietnam|SE|beach|🏝️|MN|Island resorts and night markets|Sao Beach, VinWonders, Night Market|4N|VND
;;Ho Chi Minh Mekong|Vietnam|SE|culture|🛵|MN|Saigon history and delta life|Cu Chi Tunnels, Mekong Delta, Ben Thanh Market|4N|VND
;;Penang|Malaysia|SE|culture|🎨|DS|Street art and food capital|George Town, Penang Hill, Street food|3N|MYR
;;Sabah Borneo|Malaysia|SE|nature|🦧|MA|Rainforest and Mount Kinabalu|Kota Kinabalu, Sepilok orangutans, Island hopping|5N|MYR
;;Yogyakarta Borobudur|Indonesia|SE|culture|🛕|SU|Java temples and volcano views|Borobudur, Prambanan, Mount Merapi|4N|IDR
;;Luang Prabang|Laos|SE|culture|🛕|NS|Monks, waterfalls and Mekong calm|Kuang Si Falls, Alms giving, Night market|4N|LAK
;;Colombo Bentota|Sri Lanka|SA|beach|🌴|SL|Beaches and city sights|Galle Face, Bentota Beach, Turtle hatchery|4N|LKR
;;Ella Sigiriya|Sri Lanka|SA|nature|🚂|SL|Scenic train and rock fortress|Sigiriya Rock, Nine Arch Bridge, Tea country|5N|LKR
;;Taipei|Taiwan|EA|city|🏙️|SP|Night markets and Taipei 101|Taipei 101, Shilin Night Market, Jiufen|5N|TWD
;;Hokkaido|Japan|EA|nature|🌸|HK|Snow, lavender and hot springs|Sapporo, Furano lavender, Otaru canal|6N|JPY
;;Ras Al Khaimah|UAE|ME|adventure|🏜️|DS|Mountains, beaches and zipline|Jebel Jais zipline, Mangrove kayaking, Beaches|2N|AED
;;Yerevan Armenia|Armenia|ME|culture|⛪|SP|Pink city and ancient monasteries|Yerevan, Lake Sevan, Garni Temple|5N|AMD
;;Issyk-Kul Kyrgyzstan|Kyrgyzstan|ME|nature|🏞️|SF|Alpine lake and nomad culture|Issyk-Kul Lake, Ala Archa, Yurt stay|5N|KGS
;;Cyprus|Cyprus|ME|beach|🏖️|EU|Beaches and ancient ruins|Paphos, Ayia Napa, Troodos mountains|5N|EUR
;;Antalya|Turkey|ME|beach|🏖️|EU|Beach resorts and ancient ruins|Old Town Kaleici, Duden Falls, Aspendos|5N|TRY
;;Morocco|Morocco|AF|culture|🕌|SP|Medinas, desert and the blue city|Marrakech, Sahara camp, Chefchaouen|7N|MAD
;;Victoria Falls|Zambia / Zimbabwe|AF|nature|💦|SF|The smoke that thunders|Victoria Falls, Zambezi cruise, Safari|4N|USD
;;Croatia|Croatia|EU|nature|⛵|EU|Adriatic coast and old towns|Dubrovnik, Plitvice Lakes, Split|6N|EUR
;;Lisbon Portugal|Portugal|EU|city|🚋|EU|Trams, tiles and coastlines|Belem Tower, Sintra, Custard tarts|5N|EUR
;;Salzburg Innsbruck|Austria|EU|nature|🎶|EU|Alpine towns and music heritage|Salzburg old town, Hallstatt, Innsbruck|5N|EUR
;;Munich Rhine|Germany|EU|culture|🏰|EU|Castles, beer halls and river views|Neuschwanstein, Munich, Rhine cruise|6N|EUR
;;Edinburgh Scotland|UK|EU|culture|🏴|EU|Castles and Highland scenery|Edinburgh Castle, Loch Ness, Royal Mile|5N|GBP
;;Dublin Ireland|Ireland|EU|culture|☘️|EU|Pubs, cliffs and green hills|Cliffs of Moher, Guinness Storehouse, Ring of Kerry|5N|EUR
;;Copenhagen|Denmark|EU|city|🚲|EU|Harbour, design and Tivoli|Nyhavn, Tivoli Gardens, Little Mermaid|4N|DKK
;;Malta|Malta|EU|beach|🏛️|EU|Islands, forts and blue lagoon|Valletta, Blue Lagoon, Mdina|4N|EUR
;;Cancun|Mexico|OC|beach|🌮|CN|Caribbean beaches and Maya ruins|Chichen Itza, Isla Mujeres, Cenotes|6N|MXN
;;Machu Picchu|Peru|OC|adventure|🦙|AN|Inca citadel in the clouds|Machu Picchu, Sacred Valley, Cusco|8N|PEN
;;Rio de Janeiro|Brazil|OC|city|🎭|NZ|Christ the Redeemer and Copacabana|Christ the Redeemer, Sugarloaf Mountain, Copacabana|6N|BRL
;;Hawaii|USA|OC|beach|🌺|YR|Volcanoes, surf and island hopping|Waikiki, Volcanoes National Park, Pearl Harbor|8N|USD`;

export const INTL_IMAGES: Record<string, string> = {
  "Phuket Beach Paradise": "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?q=80&w=1000&auto=format&fit=crop",
  "Singapore City Explorer": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1000&auto=format&fit=crop",
  "Nepal Himalayan Trek": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Pokhara_Valley.jpg/960px-Pokhara_Valley.jpg",
  "Dubai Extravaganza": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1000&auto=format&fit=crop",
  "Thailand Explorer": "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1000&auto=format&fit=crop",
  "Sri Lanka Heritage": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/960px-Sigiriya_%28141688197%29.jpeg",
  "Maldives Paradise": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1000&auto=format&fit=crop",
  "Bali Paradise": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop",
  "Malaysia Truly Asia": "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1000&auto=format&fit=crop",
  "Vietnam Timeless Charm": "https://images.unsplash.com/photo-1528127220198-3498b6eb06ba?q=80&w=1000&auto=format&fit=crop",
  "Mauritius Honeymoon Bliss": "https://images.unsplash.com/photo-1555547432-8411a7686567?q=80&w=1000&auto=format&fit=crop",
  "Pattaya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Pattaya_beach_from_view_point.jpg/960px-Pattaya_beach_from_view_point.jpg",
  "Krabi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Railay_Beach_5.jpg/960px-Railay_Beach_5.jpg",
  "Bangkok": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/0005574_-_Wat_Phra_Kaew_006.jpg/960px-0005574_-_Wat_Phra_Kaew_006.jpg",
  "Chiang Mai": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg/960px-Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg",
  "Kuala Lumpur Genting": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Batu_Caves_stairs_2022-05.jpg/960px-Batu_Caves_stairs_2022-05.jpg",
  "Langkawi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Langkawi_sky_bridge.jpg/960px-Langkawi_sky_bridge.jpg",
  "Hanoi Ha Long Bay": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Ha_Long_Bay_in_2019.jpg/960px-Ha_Long_Bay_in_2019.jpg",
  "Da Nang Hoi An": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Golden_Bridge_at_Ba_Na_Hills_20250718.jpg/960px-Golden_Bridge_at_Ba_Na_Hills_20250718.jpg",
  "Siem Reap Angkor": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/960px-Angkor_Wat.jpg",
  "Boracay Palawan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/El_Nido_Bay_December_2018.jpg/960px-El_Nido_Bay_December_2018.jpg",
  "Lombok Gili": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/KAGAGAHAN_RIJANI.jpg/960px-KAGAGAHAN_RIJANI.jpg",
  "Bhutan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Paro_Taktsang%2C_Bhutan_%28edited%29.jpg/960px-Paro_Taktsang%2C_Bhutan_%28edited%29.jpg",
  "Kathmandu Pokhara": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Boudhanath_stupa_%2C_Kathmandu%2C_Nepal.jpg/960px-Boudhanath_stupa_%2C_Kathmandu%2C_Nepal.jpg",
  "Tokyo Mount Fuji": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/960px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg",
  "Kyoto Osaka": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine%2C_Kyoto%2C_Japan.jpg/960px-Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine%2C_Kyoto%2C_Japan.jpg",
  "Seoul Jeju": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/%EA%B4%91%ED%99%94%EB%AC%B8_%EC%9B%94%EB%8C%80.jpg/960px-%EA%B4%91%ED%99%94%EB%AC%B8_%EC%9B%94%EB%8C%80.jpg",
  "Hong Kong Macau": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/High_West_and_Victoria_Peak_from_Victoria_Gap_%28crop1%29.jpg/960px-High_West_and_Victoria_Peak_from_Victoria_Gap_%28crop1%29.jpg",
  "Abu Dhabi": "https://upload.wikimedia.org/wikipedia/en/7/7d/Sheikh_Zayed_Mosque_view.jpg",
  "Muscat Oman": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Al_Alam_Palace_I._Sultan%27s_Ceremonial_Residence.jpg/960px-Al_Alam_Palace_I._Sultan%27s_Ceremonial_Residence.jpg",
  "Doha": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/The_Pearl_Marina_in_Nov_2013.jpg/960px-The_Pearl_Marina_in_Nov_2013.jpg",
  "Jordan Petra": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Al_Deir_Petra.JPG/960px-Al_Deir_Petra.JPG",
  "Istanbul Cappadocia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg/960px-Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg",
  "Cairo Egypt": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/960px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg",
  "Baku Azerbaijan": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/08/Flame_towers_baku.jpg/960px-Flame_towers_baku.jpg",
  "Tbilisi Georgia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg/960px-View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg",
  "Almaty Kazakhstan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Charyn_Canyon%2C_Kazakhstan_03.jpg/960px-Charyn_Canyon%2C_Kazakhstan_03.jpg",
  "Uzbekistan Silk Road": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/RegistanSquare_Samarkand.jpg/960px-RegistanSquare_Samarkand.jpg",
  "Seychelles": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Luftbild_Insel_La_Digue_Seychellen.DNG_%2839617026111%29.jpg/960px-Luftbild_Insel_La_Digue_Seychellen.DNG_%2839617026111%29.jpg",
  "Zanzibar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Zanzibar_sultan_palace.jpg/960px-Zanzibar_sultan_palace.jpg",
  "Kenya Safari": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Sunset_and_clouds_over_Maasai_Mara_savanna_landscape%2C_Kenya.jpg/960px-Sunset_and_clouds_over_Maasai_Mara_savanna_landscape%2C_Kenya.jpg",
  "Tanzania Serengeti": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Serengeti-Landscape-2012.JPG/960px-Serengeti-Landscape-2012.JPG",
  "South Africa": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Table_Mountain_DanieVDM.jpg/960px-Table_Mountain_DanieVDM.jpg",
  "Switzerland": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Sphinx_et_Jungfrau_-_img_06980.jpg/960px-Sphinx_et_Jungfrau_-_img_06980.jpg",
  "Paris": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/960px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg",
  "Italy Rome Venice": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/960px-Colosseo_2020.jpg",
  "Spain Barcelona": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/SF_maig_2_cropped.jpg/960px-SF_maig_2_cropped.jpg",
  "Greece Santorini": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/2011_Dimos_Thiras.png/960px-2011_Dimos_Thiras.png",
  "London": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Tower_Bridge_at_Dawn.jpg/960px-Tower_Bridge_at_Dawn.jpg",
  "Amsterdam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Imagen_de_los_canales_conc%C3%A9ntricos_en_%C3%81msterdam.png/960px-Imagen_de_los_canales_conc%C3%A9ntricos_en_%C3%81msterdam.png",
  "Prague Vienna Budapest": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg/960px-Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg",
  "Norway Fjords": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Geirangerfjord_.jpg/960px-Geirangerfjord_.jpg",
  "Finland Lapland": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/960px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
  "Iceland": "https://thumb.wikimedia.org/wikipedia/en/thumb/0/00/Blue_Lagoon_Main_Building.JPG/960px-Blue_Lagoon_Main_Building.JPG",
  "Australia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Sydney_Opera_House_2026.jpg/960px-Sydney_Opera_House_2026.jpg",
  "New Zealand": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Milford_Sound_%28New_Zealand%29.JPG/960px-Milford_Sound_%28New_Zealand%29.JPG",
  "Fiji": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Denarau_island.jpg",
  "USA": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/960px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg",
  "Canada": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/960px-Moraine_Lake_17092005.jpg",
  "Koh Samui": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Koh_Samui_Lipa_Noi2.jpg/960px-Koh_Samui_Lipa_Noi2.jpg",
  "Phu Quoc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Bai-sao-phu-quoc-tuonglamphotos.jpg/960px-Bai-sao-phu-quoc-tuonglamphotos.jpg",
  "Ho Chi Minh Mekong": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Ho_Chi_Minh_City%2C_City_Hall%2C_2020-01_CN-03.jpg/960px-Ho_Chi_Minh_City%2C_City_Hall%2C_2020-01_CN-03.jpg",
  "Penang": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg/960px-Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg",
  "Sabah Borneo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Kinabalu_Sabah_Borneo_Kampong_Kundasang_panorama_2.jpg/960px-Kinabalu_Sabah_Borneo_Kampong_Kundasang_panorama_2.jpg",
  "Yogyakarta Borobudur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/960px-Pradaksina.jpg",
  "Luang Prabang": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/The_river_of_Kuang_si_waterfalls.jpg/960px-The_river_of_Kuang_si_waterfalls.jpg",
  "Colombo Bentota": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Colombo_city_skyline_at_night.png/960px-Colombo_city_skyline_at_night.png",
  "Ella Sigiriya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/The_Nine_Arches_Bridge.jpg/960px-The_Nine_Arches_Bridge.jpg",
  "Taipei": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Chiang_Kai-shek_memorial_amk.jpg/960px-Chiang_Kai-shek_memorial_amk.jpg",
  "Hokkaido": "https://upload.wikimedia.org/wikipedia/commons/5/54/SapporoCity_Skylines2020.jpg",
  "Ras Al Khaimah": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/View_from_Jebel_Jais_-_panoramio.jpg/960px-View_from_Jebel_Jais_-_panoramio.jpg",
  "Yerevan Armenia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Mount_Ararat_and_the_Yerevan_skyline_%28June_2018%29.jpg/960px-Mount_Ararat_and_the_Yerevan_skyline_%28June_2018%29.jpg",
  "Issyk-Kul Kyrgyzstan": "https://upload.wikimedia.org/wikipedia/commons/7/79/Issykkul_plyag.jpg",
  "Cyprus": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Paphos_Marine%2C_Cyprus_-_panoramio.jpg/960px-Paphos_Marine%2C_Cyprus_-_panoramio.jpg",
  "Antalya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg",
  "Morocco": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg/960px-Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg",
  "Victoria Falls": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg/960px-Cataratas_Victoria%2C_Zambia-Zimbabue%2C_2018-07-27%2C_DD_04.jpg",
  "Croatia": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg/960px-The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg",
  "Lisbon Portugal": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/960px-Torre_Bel%C3%A9m_April_2009-4a.jpg",
  "Salzburg Innsbruck": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Hallstatt_-_Zentrum_.JPG/960px-Hallstatt_-_Zentrum_.JPG",
  "Munich Rhine": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Schloss_Neuschwanstein_%2845_mm%29.jpg/960px-Schloss_Neuschwanstein_%2845_mm%29.jpg",
  "Edinburgh Scotland": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Edinburgh_Castle_from_Esplanade_20211019.jpg/960px-Edinburgh_Castle_from_Esplanade_20211019.jpg",
  "Dublin Ireland": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Cliffs-Of-Moher-OBriens-From-South.JPG/960px-Cliffs-Of-Moher-OBriens-From-South.JPG",
  "Copenhagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/The_Nyhavn_Canal_3.jpg/960px-The_Nyhavn_Canal_3.jpg",
  "Malta": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/St_Sebastian_Curtain_%28cropped%29.jpg/960px-St_Sebastian_Curtain_%28cropped%29.jpg",
  "Cancun": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/960px-Chichen_Itza_3.jpg",
  "Machu Picchu": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/960px-Machu_Picchu%2C_2023_%28012%29.jpg",
  "Rio de Janeiro": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/960px-Christ_the_Redeemer_-_Cristo_Redentor.jpg",
  "Hawaii": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/City_of_Waikiki_view.jpg/960px-City_of_Waikiki_view.jpg"
};

export const ALL_INTL_DESTINATIONS: InternationalDestination[] = RAW_INTL.split(';;').map((row) => {
  const [name, country, region, category, emoji, season, tagline, hlStr, stay, cur, price, days, url, hot, visa] = row
    .trim()
    .split('|');
  const cat = category as IntlVibeCategory;
  const duration = days || '';
  const stayStr = stay || '';
  const nMatch = duration.match(/(\d+)N/) || stayStr.match(/(\d+)N/);
  return {
    name,
    country,
    region: region as IntlRegionCode,
    category: cat,
    emoji,
    season: season as IntlSeasonCode,
    tagline,
    highlights: hlStr ? hlStr.split(', ') : [],
    stay: stayStr,
    nights: nMatch ? Number(nMatch[1]) : 0,
    currency: cur || '',
    price: Number(price) || 0,
    duration,
    url: url || '',
    trending: hot === '1',
    visa: visa || '',
    idealFor: IDEAL_FOR_BY_CATEGORY[cat],
    image: INTL_IMAGES[name] || '',
  };
});

export const INTL_COLLECTIONS: {
  vibe: IntlVibeCategory;
  emoji: string;
  title: string;
  subtitle: string;
}[] = [
  { vibe: 'romantic', emoji: '💞', title: 'Honeymoon & romantic', subtitle: 'Maldives, Mauritius, Paris' },
  { vibe: 'beach', emoji: '🏖️', title: 'Beaches & islands', subtitle: 'Phuket, Bali, Krabi' },
  { vibe: 'city', emoji: '🏙️', title: 'City breaks', subtitle: 'Singapore, Tokyo, London' },
  { vibe: 'culture', emoji: '🏛️', title: 'Culture & heritage', subtitle: 'Vietnam, Rome, Istanbul' },
  { vibe: 'adventure', emoji: '🧗', title: 'Adventure', subtitle: 'Nepal, New Zealand, Lapland' },
  { vibe: 'nature', emoji: '🌿', title: 'Nature & scenery', subtitle: 'Switzerland, Norway, Iceland' },
  { vibe: 'wildlife', emoji: '🦁', title: 'Wildlife safaris', subtitle: 'Kenya, Tanzania, South Africa' },
  { vibe: 'luxury', emoji: '💎', title: 'Luxury escapes', subtitle: 'Dubai, Abu Dhabi' },
];

export const INTL_MONTH_CARDS = [
  { month: 1, name: 'January', spots: 'Maldives · Dubai · Thailand' },
  { month: 2, name: 'February', spots: 'Singapore · Vietnam · Mauritius' },
  { month: 3, name: 'March', spots: 'Japan · Sri Lanka · Malaysia' },
  { month: 4, name: 'April', spots: 'Bali · Europe · Japan' },
  { month: 5, name: 'May', spots: 'Bali · Malaysia · Europe' },
  { month: 6, name: 'June', spots: 'Europe · Bali · Kenya' },
  { month: 7, name: 'July', spots: 'Europe · Bali · Tanzania' },
  { month: 8, name: 'August', spots: 'Europe · Bali · Kenya' },
  { month: 9, name: 'September', spots: 'Europe · Malaysia · Norway' },
  { month: 10, name: 'October', spots: 'Vietnam · Mauritius · Nepal' },
  { month: 11, name: 'November', spots: 'Thailand · Maldives · Dubai' },
  { month: 12, name: 'December', spots: 'Thailand · Dubai · Maldives' },
];

export const CUSTOM_FEATURES = [
  { icon: '✈️', title: 'Transport', desc: 'Flights, trains, cabs or self-arranged' },
  { icon: '🏨', title: 'Hotels', desc: 'Budget stays to luxury villas' },
  { icon: '🗺️', title: 'Sightseeing', desc: 'Pick, skip or add attractions' },
  { icon: '🍽️', title: 'Meals', desc: 'Match your food preferences' },
  { icon: '📅', title: 'Dates & days', desc: 'Stretch or shorten the trip' },
  { icon: '🛂', title: 'Visa & forex', desc: 'Paperwork handled for you' },
  { icon: '🎉', title: 'Special touches', desc: 'Honeymoon, birthday or anniversary setup' },
  { icon: '🐢', title: 'Pace', desc: 'Relaxed, packed or in between' },
];

export const INTL_FAQS = [
  {
    q: 'What is the cheapest international trip from India?',
    a: 'In our listings, Thailand Explorer starts from ₹18,999 and Nepal from ₹24,999. Costs depend on season, hotel and flights.',
  },
  {
    q: 'Which international trip is best?',
    a: 'It depends on your budget, season and who is travelling. Thailand and Dubai suit first-timers, the Maldives and Bali suit honeymooners, and Singapore and Malaysia suit families.',
  },
  {
    q: 'What are the visa requirements for Indians?',
    a: 'They vary by country, and include visa-free, on-arrival, e-Visa and embassy visas. We confirm the latest rules for your trip and handle the paperwork.',
  },
  {
    q: 'Which country is best for a 4-day trip?',
    a: 'Thailand, Dubai, Singapore and the Maldives work well for short trips. Our Thailand Explorer (4D/3N) and Maldives Paradise (4D/3N) fit this window.',
  },
  {
    q: 'How long should my passport be valid?',
    a: 'Many countries expect at least six months of validity from your travel date. We check this for your destination.',
  },
  {
    q: 'Do I need travel insurance?',
    a: 'We recommend it for every international trip, and it is often required for Europe. Ask us for options.',
  },
  {
    q: 'Can you arrange flights, forex and airport transfers?',
    a: 'Yes. We help with flights from any major Indian city, currency exchange and airport transfers.',
  },
  {
    q: 'Can I customise my international package?',
    a: 'Yes. Every trip can be tailored, including flights, hotels, sightseeing, meals and dates. Tell us your wishlist and we build the plan around it.',
  },
  {
    q: 'Which are the best international destinations for a honeymoon?',
    a: 'Maldives, Bali, Mauritius, Seychelles, Santorini and Paris are popular. We shortlist options for your budget and travel month.',
  },
  {
    q: 'Which countries are easy for Indian passport holders?',
    a: 'Several destinations in our listings, such as Thailand, Maldives, Sri Lanka, Vietnam and Dubai, offer on-arrival, ETA or e-Visa options. Rules change, so we confirm the latest before you book.',
  },
  {
    q: 'How early should I book an international trip?',
    a: 'Two to three months ahead works for most Asian trips. For Europe, the USA and peak seasons, start three to four months before for better flights and hotels.',
  },
  {
    q: 'How do I book?',
    a: 'Send an enquiry on WhatsApp or call. We share a custom quote first, and no online payment is needed to enquire.',
  },
];

export const INDIA_CITIES = [
  'Bhilai', 'Raipur', 'Nagpur', 'Rajnandgaon', 'Dhamtari', 'Ambikapur',
  'Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
  'Jaipur', 'Lucknow', 'Chandigarh', 'Indore', 'Bhopal', 'Patna', 'Kochi',
  'Surat', 'Visakhapatnam', 'Coimbatore', 'Guwahati', 'Bhubaneswar', 'Dehradun', 'Ludhiana',
  'Kanpur', 'Vadodara',
];

export const EXPLORE_COUNTRIES = [
  'Thailand', 'Dubai', 'Singapore', 'Malaysia', 'Bali', 'Maldives', 'Vietnam', 'Sri Lanka',
  'Nepal', 'Bhutan', 'Mauritius', 'Japan', 'Turkey', 'Europe', 'Australia', 'Africa',
  'Switzerland', 'Paris', 'Italy', 'Greece', 'Egypt', 'Seychelles', 'South Africa', 'Kenya',
  'USA', 'Canada', 'New Zealand', 'South Korea', 'Hong Kong', 'Cambodia', 'Philippines',
];
