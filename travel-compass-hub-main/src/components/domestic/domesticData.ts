export type SeasonCode = 'V' | 'W' | 'H' | 'Y' | 'A' | 'L' | 'R' | 'T';
export type RegionCode = 'N' | 'S' | 'E' | 'W' | 'C' | 'I';
export type VibeCategory =
  | 'beach'
  | 'adventure'
  | 'spiritual'
  | 'nature'
  | 'heritage'
  | 'romantic'
  | 'wildlife'
  | 'hill';

export interface DomesticDestination {
  name: string;
  state: string;
  region: RegionCode;
  category: VibeCategory;
  emoji: string;
  season: SeasonCode;
  tagline: string;
  duration: string;
  price: number;
  url: string;
  trending: boolean;
}

export const SEASON_MONTHS: Record<SeasonCode, number[]> = {
  V: [7, 8, 9],
  W: [10, 11, 12, 1, 2, 3],
  H: [5, 6, 7, 8, 9, 10],
  Y: [4, 5, 6, 9, 10, 11],
  A: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  L: [9, 10, 11, 12, 1, 2, 3],
  R: [11, 12, 1, 2],
  T: [10, 11, 12, 1, 2, 3, 4, 5, 6],
};

export const SEASON_LABELS: Record<SeasonCode, string> = {
  V: 'Jul–Sep',
  W: 'Oct–Mar',
  H: 'May–Oct',
  Y: 'Apr–Jun, Sep–Nov',
  A: 'All year',
  L: 'Sep–Mar',
  R: 'Nov–Feb',
  T: 'Oct–Jun',
};

export const CATEGORY_COLORS: Record<VibeCategory, string> = {
  beach: '#d9f4ff',
  adventure: '#d8fbee',
  spiritual: '#e9e0ff',
  nature: '#d8fbee',
  heritage: '#fff3c4',
  romantic: '#ffe0ef',
  wildlife: '#ffe9d1',
  hill: '#e0f0ff',
};

export const REGION_LABELS: Record<RegionCode, string> = {
  N: 'North',
  S: 'South',
  E: 'East & Northeast',
  W: 'West',
  C: 'Central',
  I: 'Islands',
};

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const RAW_DESTINATIONS = `Andaman Beach Holiday|Andaman Islands|I|beach|🏝️|W|Scuba, snorkelling and white sand|6D/5N|32999|/domestic-tours/andaman|1;;Kashmir Paradise|Jammu & Kashmir|N|romantic|🌷|W|Shikara rides, gardens and snow|6D/5N|22999|/domestic-tours/kashmir|1;;Udaipur Royal Escape|Rajasthan|N|heritage|🏰|W|Lakes, palaces and sunsets|4D/3N|14999|/package/udaipur|;;Shimla Manali Adventure|Himachal Pradesh|N|adventure|🏔️|H|Hills, snow and mountain roads|7D/6N|15999|/package/shimla-manali|;;Kodaikanal Retreat|Tamil Nadu|S|nature|🌿|W|Mist, lakes and pine forests|4D/3N|13999|/package/kodaikanal|;;Char Dham Yatra|Uttarakhand|N|spiritual|🛕|Y|The complete Himalayan pilgrimage|12D/11N|17999|/chardham-yatra-package|1;;Ladakh Expedition|Leh-Ladakh|N|adventure|🏍️|H|High passes and mountain lakes|8D/7N|24999|/domestic-tours/ladakh|1;;Goa Getaway|Goa|W|beach|🏖️|W|Beaches, cafes and nightlife|4D/3N|11999|/domestic-tours/goa|1;;Manali Adventure|Himachal Pradesh|N|adventure|⛷️|H|Snow and adventure sports|5D/4N|9999|/domestic-tours/manali|1;;Munnar Tea Trails|Kerala|S|nature|🍃|W|Tea gardens and cool hills|4D/3N|19999|/package/munnar|;;Haridwar Rishikesh|Uttarakhand|N|spiritual|🕉️|Y|Ganga aarti and yoga town|3D/2N|9999|/package/haridwar-rishikesh|;;Gangtok Darjeeling|Sikkim & West Bengal|E|hill|🚠|W|Mountain views and tea estates|7D/6N|28999|/package/gangtok-darjeeling|;;Darjeeling Escape|West Bengal|E|heritage|🚂|W|Toy train and sunrise views|4D/3N|16999|/package/darjeeling|;;Spiti Valley|Himachal Pradesh|N|adventure|🏜️|W|Remote landscapes and monasteries|9D/8N|32999|/package/spiti|;;Jaipur|Rajasthan|N|heritage|🕌|W|Pink City forts and palaces||||1;;Jaisalmer|Rajasthan|N|adventure|🐪|W|Desert camps and dune safaris;;Jodhpur|Rajasthan|N|heritage|🏯|W|The blue city and Mehrangarh;;Agra|Uttar Pradesh|N|heritage|🏛️|W|Taj Mahal and Mughal history;;Delhi|Delhi|N|heritage|🏙️|W|Old and new Delhi in style;;Varanasi|Uttar Pradesh|N|spiritual|🪔|W|Ganga aarti and ancient ghats||||1;;Ayodhya|Uttar Pradesh|N|spiritual|🛕|W|Ram Mandir and Saryu ghats;;Amritsar|Punjab|N|spiritual|✨|W|Golden Temple and Wagah border;;Vaishno Devi|Jammu & Kashmir|N|spiritual|⛰️|A|The Katra pilgrimage;;Nainital|Uttarakhand|N|hill|🏞️|Y|Lake town in the hills;;Mussoorie|Uttarakhand|N|hill|🌄|Y|The Queen of Hills;;Jim Corbett|Uttarakhand|N|wildlife|🐅|W|Tiger reserve safaris;;Dharamshala McLeodganj|Himachal Pradesh|N|hill|🧘|Y|Tibetan culture and mountain trails;;Kasol Kheerganga|Himachal Pradesh|N|adventure|🎒|Y|Backpacker valley and treks;;Dalhousie Khajjiar|Himachal Pradesh|N|hill|🌲|Y|Pine meadows and quiet hills;;Alleppey Backwaters|Kerala|S|romantic|🛥️|W|Houseboat stays on calm waters||||1;;Kochi|Kerala|S|heritage|⚓|W|Fort Kochi and Chinese fishing nets;;Thekkady|Kerala|S|wildlife|🐘|W|Periyar and spice plantations;;Wayanad|Kerala|S|nature|🌳|L|Waterfalls and forest stays;;Ooty|Tamil Nadu|S|hill|🚂|W|Nilgiri toy train and tea;;Coorg|Karnataka|S|nature|☕|W|Coffee estates and mist;;Mysore|Karnataka|S|heritage|👑|W|Palace city and gardens;;Hampi|Karnataka|S|heritage|🗿|W|Ruins of Vijayanagara;;Pondicherry|Puducherry|S|beach|🥐|W|French quarter and sea cafes;;Rameshwaram|Tamil Nadu|S|spiritual|🌊|W|Temple and Pamban bridge;;Madurai|Tamil Nadu|S|spiritual|🛕|W|Meenakshi Temple;;Tirupati|Andhra Pradesh|S|spiritual|🙏|W|Balaji darshan;;Hyderabad|Telangana|S|heritage|🍛|W|Charminar, forts and biryani;;Lakshadweep|Lakshadweep|I|beach|🐠|W|Lagoons and coral reefs;;Shillong Cherrapunji|Meghalaya|E|nature|🌧️|L|Living root bridges and waterfalls;;Kaziranga|Assam|E|wildlife|🦏|W|One-horned rhino safaris;;Tawang|Arunachal Pradesh|E|adventure|🏔️|H|Monastery and mountain passes;;Puri Konark|Odisha|E|spiritual|🛕|W|Jagannath Temple and sun temple;;Kolkata|West Bengal|E|heritage|🌉|W|Culture, food and Howrah Bridge;;Sundarbans|West Bengal|E|wildlife|🐊|W|Mangrove boat safaris;;Mumbai|Maharashtra|W|heritage|🌆|W|Gateway of India and Marine Drive;;Lonavala Khandala|Maharashtra|W|nature|🌧️|A|Green hills and waterfalls;;Mahabaleshwar|Maharashtra|W|hill|🍓|W|Viewpoints and strawberry farms;;Shirdi Nashik|Maharashtra|W|spiritual|🙏|A|Sai Baba and Trimbakeshwar;;Ajanta Ellora|Maharashtra|W|heritage|🗿|W|Rock-cut cave wonders;;Rann of Kutch|Gujarat|W|adventure|🌕|R|White desert festival nights;;Dwarka Somnath|Gujarat|W|spiritual|🛕|W|Coastal Jyotirlinga circuit;;Ujjain Omkareshwar|Madhya Pradesh|C|spiritual|🔱|W|Mahakal and Jyotirlinga darshan;;Khajuraho|Madhya Pradesh|C|heritage|🏛️|W|Temple sculptures and history;;Pachmarhi|Madhya Pradesh|C|nature|🌄|W|Satpura hills and waterfalls;;Kanha Bandhavgarh|Madhya Pradesh|C|wildlife|🐯|T|Tiger country jungle safaris;;Chitrakote Bastar|Chhattisgarh|C|nature|💦|L|Waterfalls and tribal culture;;Mainpat|Chhattisgarh|C|hill|☁️|L|Misty hill getaway near home;;Mount Abu|Rajasthan|N|hill|🌅|W|Rajasthan’s only hill station;;Pushkar|Rajasthan|N|spiritual|🐫|W|Holy lake and camel fair town;;Ranthambore|Rajasthan|N|wildlife|🐅|T|Tiger safaris and fort ruins;;Bikaner|Rajasthan|N|heritage|🏯|W|Junagarh Fort and desert flavours;;Chittorgarh|Rajasthan|N|heritage|🏰|W|Rajput history and grand fort;;Auli|Uttarakhand|N|adventure|🎿|Y|Himalayan meadows and skiing;;Chopta Tungnath|Uttarakhand|N|adventure|🥾|Y|Mini Switzerland and high temple trek;;Kedarnath|Uttarakhand|N|spiritual|🏔️|Y|Himalayan Jyotirlinga trek;;Valley of Flowers|Uttarakhand|N|nature|🌸|V|Alpine meadows in full bloom;;Lucknow|Uttar Pradesh|N|heritage|🍢|W|Nawabi culture and kebabs;;Mathura Vrindavan|Uttar Pradesh|N|spiritual|🪈|W|Krishna’s holy towns;;Prayagraj|Uttar Pradesh|N|spiritual|🌊|W|Triveni Sangam;;Gulmarg Pahalgam|Jammu & Kashmir|N|adventure|🚡|W|Gondola rides and snow meadows;;Kovalam|Kerala|S|beach|🌴|W|Crescent beaches and lighthouse;;Varkala|Kerala|S|beach|🌅|W|Cliff-top beach cafes;;Gokarna|Karnataka|S|beach|🏄|W|Quiet beaches and temple town;;Chikmagalur|Karnataka|S|nature|☕|W|Coffee peaks and trekking;;Badami Pattadakal|Karnataka|S|heritage|🗿|W|Cave temples and Chalukya art;;Kanyakumari|Tamil Nadu|S|spiritual|🌇|W|Where three seas meet;;Mahabalipuram|Tamil Nadu|S|heritage|🛕|W|Shore temples and rock carvings;;Araku Valley|Andhra Pradesh|S|nature|🚂|W|Coffee hills and train ride;;Visakhapatnam|Andhra Pradesh|S|beach|⚓|W|Beaches, caves and coastal drives;;Bhubaneswar|Odisha|E|heritage|🛕|W|Temple city of Odisha;;Chilika Lake|Odisha|E|nature|🦩|W|Asia’s largest brackish lagoon;;Bodh Gaya|Bihar|E|spiritual|☸️|W|Where Buddha attained enlightenment;;Pelling|Sikkim|E|hill|🏔️|Y|Kanchenjunga views;;Ziro Valley|Arunachal Pradesh|E|nature|🌾|H|Paddy fields and tribal culture;;Kohima Hornbill|Nagaland|E|heritage|🪶|W|Naga culture and festival;;Majuli|Assam|E|nature|🛶|W|World’s largest river island;;Gir National Park|Gujarat|W|wildlife|🦁|T|Asiatic lion safaris;;Diu|Diu|W|beach|🏖️|W|Portuguese quarter and beaches;;Statue of Unity|Gujarat|W|heritage|🗽|W|World’s tallest statue;;Alibaug|Maharashtra|W|beach|🏝️|W|Weekend beaches and forts;;Kolhapur|Maharashtra|W|heritage|🛕|W|Mahalakshmi Temple and Maratha food;;Tadoba|Maharashtra|W|wildlife|🐯|T|Tiger reserve close to Chhattisgarh;;Bhopal Sanchi|Madhya Pradesh|C|heritage|🏛️|W|City of lakes and Buddhist stupa;;Orchha|Madhya Pradesh|C|heritage|🏰|W|Riverside palaces and temples;;Mandu|Madhya Pradesh|C|heritage|🕌|L|Ruined fortress city;;Pench|Madhya Pradesh|C|wildlife|🐆|T|Jungle Book country safaris;;Sirpur|Chhattisgarh|C|heritage|🏛️|W|Ancient temples on the Mahanadi;;Kanger Valley|Chhattisgarh|C|nature|🦇|W|Caves, forests and waterfalls;;Barnawapara|Chhattisgarh|C|wildlife|🦌|W|Wildlife sanctuary near Raipur`;

export const ALL_DESTINATIONS: DomesticDestination[] = RAW_DESTINATIONS.split(';;').map((row) => {
  const [name, state, region, category, emoji, season, tagline, duration, price, url, hot] = row.split('|');
  return {
    name,
    state,
    region: region as RegionCode,
    category: category as VibeCategory,
    emoji,
    season: season as SeasonCode,
    tagline,
    duration: duration || '',
    price: Number(price) || 0,
    url: url || '',
    trending: hot === '1',
  };
});

export const READY_PACKAGES = ALL_DESTINATIONS.filter((d) => d.price > 0 && d.url);

export const COLLECTIONS: { vibe: VibeCategory; emoji: string; title: string; subtitle: string }[] = [
  { vibe: 'romantic', emoji: '💞', title: 'Honeymoon & romantic', subtitle: 'Kashmir, Kerala backwaters, Andaman' },
  { vibe: 'spiritual', emoji: '🛕', title: 'Pilgrimage & temples', subtitle: 'Char Dham, Varanasi, Tirupati' },
  { vibe: 'adventure', emoji: '🧗', title: 'Adventure', subtitle: 'Ladakh, Spiti, Manali' },
  { vibe: 'wildlife', emoji: '🐯', title: 'Wildlife safaris', subtitle: 'Kanha, Tadoba, Corbett' },
  { vibe: 'hill', emoji: '⛰️', title: 'Hill stations', subtitle: 'Ooty, Darjeeling, Mussoorie' },
  { vibe: 'beach', emoji: '🏖️', title: 'Beaches & islands', subtitle: 'Goa, Andaman, Lakshadweep' },
  { vibe: 'heritage', emoji: '🏰', title: 'Heritage & culture', subtitle: 'Rajasthan, Hampi, Khajuraho' },
  { vibe: 'nature', emoji: '🌿', title: 'Nature & waterfalls', subtitle: 'Munnar, Coorg, Chitrakote' },
];

export const MONTH_CARDS = [
  { month: 1, name: 'January', spots: 'Goa · Kerala · Jaipur' },
  { month: 2, name: 'February', spots: 'Udaipur · Andaman · Hampi' },
  { month: 3, name: 'March', spots: 'Pondicherry · Mysore · Khajuraho' },
  { month: 4, name: 'April', spots: 'Char Dham · Haridwar · Nainital' },
  { month: 5, name: 'May', spots: 'Manali · Ladakh · Mussoorie' },
  { month: 6, name: 'June', spots: 'Ladakh · Manali · Dharamshala' },
  { month: 7, name: 'July', spots: 'Valley of Flowers · Ladakh · Manali' },
  { month: 8, name: 'August', spots: 'Valley of Flowers · Ladakh · Tawang' },
  { month: 9, name: 'September', spots: 'Char Dham · Chitrakote · Wayanad' },
  { month: 10, name: 'October', spots: 'Udaipur · Kashmir · Munnar' },
  { month: 11, name: 'November', spots: 'Goa · Andaman · Varanasi' },
  { month: 12, name: 'December', spots: 'Goa · Rann of Kutch · Andaman' },
];

export const DOMESTIC_FAQS = [
  {
    q: 'What are the most popular domestic tour packages?',
    a: 'Goa, Manali, Kashmir, Andaman, Ladakh and Char Dham are among the most requested. Short trips start around ₹9,999.',
  },
  {
    q: 'Do your packages include flights or train tickets?',
    a: 'It differs by package. Tell us your city and we’ll quote with or without flights or trains, and can book them separately.',
  },
  {
    q: 'Can I customize the itinerary?',
    a: 'Yes. Itineraries are tailor-made for dates, budget, group size and interests.',
  },
  {
    q: 'Is travel insurance included?',
    a: 'Please confirm in your quote, since it depends on the package. We recommend insurance for mountain and adventure trips.',
  },
  {
    q: 'Which is the best domestic trip for a long weekend?',
    a: 'Goa, Haridwar Rishikesh and Manali work well for 3 to 5 days.',
  },
  {
    q: 'Which are the cheapest domestic destinations?',
    a: 'Short trips like Manali and Haridwar Rishikesh start from ₹9,999 in our listings. Final prices depend on dates, hotel category and group size.',
  },
  {
    q: 'Which places are best for a honeymoon in India?',
    a: 'Kashmir, Andaman, Kerala backwaters, Udaipur and Goa are popular choices. We shortlist options for your budget and travel month.',
  },
  {
    q: 'Do I need a permit for some destinations?',
    a: 'Some border and protected areas, such as parts of Arunachal Pradesh, Sikkim and Ladakh, may need permits. We guide you on the requirements.',
  },
  {
    q: 'Are packages suitable for kids and senior citizens?',
    a: 'Yes. Tell us your group and we will plan a comfortable pace, suitable hotels and shorter drives.',
  },
  {
    q: 'How do I book a package?',
    a: 'Send an enquiry on WhatsApp or call us. We share a custom quote first, and no online payment is needed to enquire.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'It depends on the package and suppliers. We confirm cancellation terms clearly in your quote before you decide.',
  },
  {
    q: 'Which month is best for a domestic trip?',
    a: 'October to March suits beaches, heritage and southern hills. May to October suits Himachal and Ladakh. Char Dham runs April to June and September to November.',
  },
];

export const CITY_DEPARTURE_LINKS: { city: string; to?: string }[] = [
  { city: 'Raipur', to: '/tour-packages-raipur' },
  { city: 'Bhilai', to: '/tour-packages-from-bhilai' },
  { city: 'Durg' },
  { city: 'Bilaspur', to: '/tour-packages-bilaspur' },
  { city: 'Rajnandgaon' },
  { city: 'Korba' },
  { city: 'Raigarh' },
  { city: 'Jagdalpur' },
  { city: 'Nagpur' },
  { city: 'Bhopal' },
];

export const STATE_EXPLORE_LINKS: { state: string; to?: string }[] = [
  { state: 'Rajasthan', to: '/domestic-tours/rajasthan' },
  { state: 'Uttarakhand', to: '/chardham-yatra-package' },
  { state: 'Himachal Pradesh', to: '/domestic-tours/manali' },
  { state: 'Jammu & Kashmir', to: '/domestic-tours/kashmir' },
  { state: 'Ladakh', to: '/domestic-tours/ladakh' },
  { state: 'Kerala', to: '/domestic-tours/kerala' },
  { state: 'Tamil Nadu', to: '/package/kodaikanal' },
  { state: 'Karnataka' },
  { state: 'Goa', to: '/domestic-tours/goa' },
  { state: 'Maharashtra' },
  { state: 'Gujarat' },
  { state: 'Madhya Pradesh' },
  { state: 'Chhattisgarh' },
  { state: 'Odisha', to: '/domestic-tours/puri-jagannath-dham' },
  { state: 'West Bengal', to: '/package/darjeeling' },
  { state: 'Sikkim', to: '/package/gangtok-darjeeling' },
  { state: 'Meghalaya' },
  { state: 'Assam' },
  { state: 'Uttar Pradesh' },
  { state: 'Andaman', to: '/domestic-tours/andaman' },
];
