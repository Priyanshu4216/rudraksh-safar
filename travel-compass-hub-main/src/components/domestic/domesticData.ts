export const PHONE_NUMBER = '919203650311';
export const PHONE_E164 = '+919203650311';

export const telHref = `tel:${PHONE_E164}`;
export const waHref = (text: string) =>
  `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(text)}`;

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
  highlights: string[];
  suggestedStay: string;
  idealFor: string;
  image: string;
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

export const IDEAL_FOR_BY_CATEGORY: Record<VibeCategory, string> = {
  beach: 'Couples & friends',
  adventure: 'Friends & thrill-seekers',
  spiritual: 'Families & seniors',
  nature: 'Couples & families',
  heritage: 'Families & culture lovers',
  romantic: 'Honeymooners',
  wildlife: 'Families & photographers',
  hill: 'Families & couples',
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

const RAW_HIGHLIGHTS = `Andaman Beach Holiday|Radhanagar Beach, Scuba and snorkelling, Cellular Jail;;Kashmir Paradise|Dal Lake shikara, Gulmarg, Mughal gardens;;Udaipur Royal Escape|City Palace, Lake Pichola, Sunset boat ride;;Shimla Manali Adventure|Mall Road, Kufri, Solang Valley;;Kodaikanal Retreat|Kodai Lake, Pillar Rocks, Pine forest;;Char Dham Yatra|Four holy shrines, Himalayan scenery, Guided darshan;;Ladakh Expedition|Pangong Lake, Nubra Valley, Khardung La;;Goa Getaway|Baga and Calangute, Old Goa churches, Sunset cruise;;Manali Adventure|Solang Valley, Hadimba Temple, Old Manali;;Munnar Tea Trails|Tea plantations, Eravikulam, Mattupetty Dam;;Haridwar Rishikesh|Ganga aarti, Laxman Jhula, River rafting;;Gangtok Darjeeling|Tsomgo Lake, Tiger Hill, Toy train;;Darjeeling Escape|Tiger Hill sunrise, Batasia Loop, Tea gardens;;Spiti Valley|Key Monastery, Kaza village, Starry skies;;Mount Abu|Nakki Lake, Dilwara Temples, Sunset Point|2N;;Pushkar|Brahma Temple, Pushkar Lake, Camel fair|2N;;Ranthambore|Tiger safaris, Ranthambore Fort, Padam Talao|2N;;Bikaner|Junagarh Fort, Karni Mata Temple, Camel farm|2N;;Chittorgarh|Chittorgarh Fort, Vijay Stambh, Padmini Palace|1N;;Auli|Ski slopes, Gorson Bugyal, Ropeway|3N;;Chopta Tungnath|Tungnath Temple, Chandrashila, Deoria Tal|3N;;Kedarnath|Kedarnath Temple, Gaurikund trek, Himalayan views|4N;;Valley of Flowers|Alpine blooms, Hemkund Sahib, Govindghat trek|5N;;Lucknow|Bara Imambara, Chikankari shopping, Awadhi cuisine|2N;;Mathura Vrindavan|Banke Bihari, Krishna Janmabhoomi, Holi traditions|2N;;Prayagraj|Triveni Sangam, Anand Bhawan, Allahabad Fort|2N;;Gulmarg Pahalgam|Gulmarg Gondola, Betaab Valley, Lidder River|3N;;Kovalam|Lighthouse Beach, Hawa Beach, Ayurveda spas|3N;;Varkala|Cliff beach, Janardhana Temple, Beach cafes|2N;;Gokarna|Om Beach, Kudle Beach, Mahabaleshwar Temple|3N;;Chikmagalur|Mullayanagiri, Coffee estates, Hebbe Falls|3N;;Badami Pattadakal|Badami caves, Pattadakal temples, Aihole|2N;;Kanyakumari|Vivekananda Rock, Thiruvalluvar Statue, Sunrise point|2N;;Mahabalipuram|Shore Temple, Five Rathas, Beach walk|2N;;Araku Valley|Coffee plantations, Borra Caves, Scenic train|2N;;Visakhapatnam|RK Beach, Kailasagiri, Submarine museum|2N;;Bhubaneswar|Lingaraj Temple, Udayagiri caves, Nandankanan|2N;;Chilika Lake|Dolphin spotting, Migratory birds, Kalijai Island|2N;;Bodh Gaya|Mahabodhi Temple, Bodhi tree, Monasteries|2N;;Pelling|Pemayangtse Monastery, Skywalk, Khecheopalri Lake|3N;;Ziro Valley|Apatani villages, Paddy fields, Music festival season|4N;;Kohima Hornbill|Hornbill Festival, Kisama Heritage Village, War cemetery|3N;;Majuli|Satras, River island, Mask making|2N;;Gir National Park|Lion safaris, Devalia park, Kamleshwar Dam|2N;;Diu|Diu Fort, Nagoa Beach, Old churches|3N;;Statue of Unity|Viewing gallery, Sardar Sarovar Dam, Light show|1N;;Alibaug|Kihim Beach, Alibaug Fort, Water sports|2N;;Kolhapur|Mahalakshmi Temple, Rankala Lake, Kolhapuri chappals|2N;;Tadoba|Tiger safaris, Tadoba Lake, Bamboo forests|2N;;Bhopal Sanchi|Sanchi Stupa, Upper Lake, Bhimbetka|2N;;Orchha|Raja Mahal, Chaturbhuj Temple, Betwa river|2N;;Mandu|Jahaz Mahal, Hoshang Shah tomb, Rani Roopmati|2N;;Pench|Jungle safaris, Pench River, Bamboo forests|2N;;Sirpur|Laxman Temple, Buddhist vihara, Mahanadi banks|1N;;Kanger Valley|Tirathgarh Falls, Kutumsar Caves, Forest trails|2N;;Barnawapara|Wildlife safari, Bison, Birdwatching|1N;;Jaipur|Amber Fort, Hawa Mahal, City Palace|3N;;Jaisalmer|Desert camp, Sam sand dunes, Golden Fort|3N;;Jodhpur|Mehrangarh Fort, Blue streets, Umaid Bhawan|2N;;Agra|Taj Mahal, Agra Fort, Fatehpur Sikri|2N;;Delhi|India Gate, Red Fort, Chandni Chowk|3N;;Varanasi|Ganga aarti, Kashi Vishwanath, Sarnath|3N;;Ayodhya|Ram Mandir, Hanuman Garhi, Saryu ghats|2N;;Amritsar|Golden Temple, Wagah border, Jallianwala Bagh|3N;;Vaishno Devi|Katra base, Trek to the shrine, Bhairon Temple|3N;;Nainital|Naini Lake, Snow View, Mall Road|3N;;Mussoorie|Kempty Falls, Mall Road, Gun Hill|3N;;Jim Corbett|Jeep safaris, Corbett Falls, Ramganga river|3N;;Dharamshala McLeodganj|Dalai Lama temple, Triund trek, Bhagsu Falls|3N;;Kasol Kheerganga|Parvati Valley, Kheerganga trek, Manikaran|4N;;Dalhousie Khajjiar|Khajjiar meadow, Dainkund Peak, Chamba|3N;;Alleppey Backwaters|Houseboat stay, Vembanad Lake, Village life|2N;;Kochi|Chinese fishing nets, Fort Kochi, Mattancherry Palace|2N;;Thekkady|Periyar boat ride, Spice plantations, Kathakali show|2N;;Wayanad|Edakkal Caves, Soochipara Falls, Tea estates|3N;;Ooty|Toy train, Botanical gardens, Doddabetta|3N;;Coorg|Abbey Falls, Coffee plantations, Dubare camp|3N;;Mysore|Mysore Palace, Chamundi Hills, Brindavan Gardens|2N;;Hampi|Virupaksha Temple, Vittala Temple, Coracle rides|3N;;Pondicherry|French Quarter, Auroville, Promenade Beach|3N;;Rameshwaram|Ramanathaswamy Temple, Pamban Bridge, Dhanushkodi|2N;;Madurai|Meenakshi Temple, Nayak Palace, Street food|2N;;Tirupati|Balaji darshan, Padmavathi Temple, Tirumala hills|2N;;Hyderabad|Charminar, Golconda Fort, Ramoji Film City|3N;;Lakshadweep|Agatti lagoon, Scuba diving, Glass-bottom boat|4N;;Shillong Cherrapunji|Living root bridges, Nohkalikai Falls, Dawki river|4N;;Kaziranga|Jeep safaris, Birdwatching, Tea gardens|3N;;Tawang|Tawang Monastery, Sela Pass, Madhuri Lake|5N;;Puri Konark|Jagannath Temple, Konark Sun Temple, Puri beach|3N;;Kolkata|Victoria Memorial, Howrah Bridge, Street food|3N;;Sundarbans|Boat safaris, Mangrove forests, Tiger habitat|2N;;Mumbai|Gateway of India, Marine Drive, Elephanta Caves|3N;;Lonavala Khandala|Bhushi Dam, Tiger Point, Karla Caves|2N;;Mahabaleshwar|Venna Lake, Arthur Seat, Strawberry farms|2N;;Shirdi Nashik|Sai Baba Temple, Trimbakeshwar, Panchvati|2N;;Ajanta Ellora|Ajanta caves, Ellora Kailasa, Bibi Ka Maqbara|3N;;Rann of Kutch|White desert, Rann Utsav, Kala Dungar|3N;;Dwarka Somnath|Dwarkadhish Temple, Somnath Jyotirlinga, Beyt Dwarka|3N;;Ujjain Omkareshwar|Mahakaleshwar, Omkareshwar island, Kal Bhairav|3N;;Khajuraho|Western Group temples, Light show, Panna reserve|2N;;Pachmarhi|Bee Falls, Pandav Caves, Satpura forests|2N;;Kanha Bandhavgarh|Tiger safaris, Sal forests, Bandhavgarh Fort|4N;;Chitrakote Bastar|Chitrakote Falls, Tirathgarh, Tribal markets|2N;;Mainpat|Tiger Point, Mehta Point, Tibetan settlement|2N`;

const HIGHLIGHTS_MAP: Record<string, { highlights: string[]; stay: string }> = {};
RAW_HIGHLIGHTS.split(';;').forEach((row) => {
  const [name, hlStr, stay] = row.split('|');
  HIGHLIGHTS_MAP[name] = {
    highlights: hlStr ? hlStr.split(', ') : [],
    stay: stay || '',
  };
});

export const DOMESTIC_IMAGES: Record<string, string> = {
  "Andaman Beach Holiday": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
  "Kashmir Paradise": "https://images.unsplash.com/photo-1597074866923-dc0589150358?q=80&w=1000&auto=format&fit=crop",
  "Udaipur Royal Escape": "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1000&auto=format&fit=crop",
  "Shimla Manali Adventure": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/960px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg",
  "Kodaikanal Retreat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Kodaikanal_lake.jpg/960px-Kodaikanal_lake.jpg",
  "Char Dham Yatra": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Badrinath_Temple_%2C_Uttarakhand.jpg/960px-Badrinath_Temple_%2C_Uttarakhand.jpg",
  "Ladakh Expedition": "https://images.unsplash.com/photo-1545652985-5edd365b12eb?q=80&w=1000&auto=format&fit=crop",
  "Goa Getaway": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop",
  "Manali Adventure": "https://images.unsplash.com/photo-1571401835393-8c5f35328320?q=80&w=1000&auto=format&fit=crop",
  "Munnar Tea Trails": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop",
  "Haridwar Rishikesh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg/960px-Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg",
  "Gangtok Darjeeling": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg/960px-Tsongmo_Lake_or_Changu_Lake_-_East_Sikkim.jpg",
  "Darjeeling Escape": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/DarjeelingTrainFruitshop_%282%29.jpg/960px-DarjeelingTrainFruitshop_%282%29.jpg",
  "Spiti Valley": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/1000_Year_loop.jpg/960px-1000_Year_loop.jpg",
  "Jaipur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/960px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
  "Jaisalmer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Jaisalmer_forteresse.jpg/960px-Jaisalmer_forteresse.jpg",
  "Jodhpur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Mehrangarh_Fort_sanhita.jpg/960px-Mehrangarh_Fort_sanhita.jpg",
  "Agra": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/960px-Taj_Mahal_%28Edited%29.jpeg",
  "Delhi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/India_Gate_front.jpg/960px-India_Gate_front.jpg",
  "Varanasi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/960px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg",
  "Ayodhya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg/960px-Shri_Ram_Janambhoomi_Mandir%2C_Ayodhya_Dham.jpg",
  "Amritsar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/960px-The_Golden_Temple_of_Amrithsar_7.jpg",
  "Vaishno Devi": "/images/Vaishno-Devi.jpg",
  "Nainital": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/The_Boat_and_The_Lake.jpg/960px-The_Boat_and_The_Lake.jpg",
  "Mussoorie": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Mussoorie_Snow_Over_Dehradun_%2814831297545%29.jpg/960px-Mussoorie_Snow_Over_Dehradun_%2814831297545%29.jpg",
  "Jim Corbett": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Bengal-Tiger_Corbett_Uttarakhand_Dec-2013.jpg/960px-Bengal-Tiger_Corbett_Uttarakhand_Dec-2013.jpg",
  "Dharamshala McLeodganj": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/McLeod_Ganj_Dharamkot_Dharmsala_Himachal_Pradesh_India_April_2014.jpg/960px-McLeod_Ganj_Dharamkot_Dharmsala_Himachal_Pradesh_India_April_2014.jpg",
  "Kasol Kheerganga": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Tosh_in_Monsoon%2C_July_2017.jpg/960px-Tosh_in_Monsoon%2C_July_2017.jpg",
  "Dalhousie Khajjiar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Nature_of_Khajjiar.jpg/960px-Nature_of_Khajjiar.jpg",
  "Alleppey Backwaters": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/House_Boat_DSW.jpg/960px-House_Boat_DSW.jpg",
  "Kochi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg/960px-Chinese_Fishing_Net_Raising_Birds_Sunrise_Ashtamudi_Kollam_Mar22_A7C_01784.jpg",
  "Thekkady": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Periyar_National_Park.JPG/960px-Periyar_National_Park.JPG",
  "Wayanad": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Blue%2C_Green_%26_White.jpg/960px-Blue%2C_Green_%26_White.jpg",
  "Ooty": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Ooty_lake.jpg/960px-Ooty_lake.jpg",
  "Coorg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Abbey_Falls_New.jpg/960px-Abbey_Falls_New.jpg",
  "Mysore": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/960px-Mysore_Palace_Morning.jpg",
  "Hampi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/960px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg",
  "Pondicherry": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Pondicherry-Rock_beach_aerial_view.jpg/960px-Pondicherry-Rock_beach_aerial_view.jpg",
  "Rameshwaram": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Ramanathaswamy_temple7.JPG/960px-Ramanathaswamy_temple7.JPG",
  "Madurai": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg/960px-An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg",
  "Tirupati": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/960px-Tirumala_090615.jpg",
  "Hyderabad": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Charminar_Hyderabad_1.jpg/960px-Charminar_Hyderabad_1.jpg",
  "Lakshadweep": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Agatti_Airstrip.jpg/960px-Agatti_Airstrip.jpg",
  "Shillong Cherrapunji": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/NohKaLikai_Falls_V2_Wiki.jpg/960px-NohKaLikai_Falls_V2_Wiki.jpg",
  "Kaziranga": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Beauty_of_Kaziranga_National_Park.jpg/960px-Beauty_of_Kaziranga_National_Park.jpg",
  "Tawang": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/TawangMonastery.jpg/960px-TawangMonastery.jpg",
  "Puri Konark": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Konarka_Temple.jpg/960px-Konarka_Temple.jpg",
  "Kolkata": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Victoria_Memorial_situated_in_Kolkata.jpg/960px-Victoria_Memorial_situated_in_Kolkata.jpg",
  "Sundarbans": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Save_the_sundarbans_20.jpg/960px-Save_the_sundarbans_20.jpg",
  "Mumbai": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mumbai_03-2016_30_Gateway_of_India.jpg/960px-Mumbai_03-2016_30_Gateway_of_India.jpg",
  "Lonavala Khandala": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Tiger_Valley_Bridge_view_3.jpg/960px-Tiger_Valley_Bridge_view_3.jpg",
  "Mahabaleshwar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/MAHABALESWAR_LANDSCAPE.jpg/960px-MAHABALESWAR_LANDSCAPE.jpg",
  "Shirdi Nashik": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Sai_baba_samadhi_mandir_.jpg",
  "Ajanta Ellora": "https://upload.wikimedia.org/wikipedia/en/f/fc/Kailash_temple_%28Ellora_cave_no_15%29_at_Verul.png",
  "Rann of Kutch": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Rann_of_Kutch_-_White_Desert.jpg/960px-Rann_of_Kutch_-_White_Desert.jpg",
  "Dwarka Somnath": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Somanath_mandir_%28cropped%29.jpg/960px-Somanath_mandir_%28cropped%29.jpg",
  "Ujjain Omkareshwar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mahakaleshwar_Temple%2C_Ujjain.jpg/960px-Mahakaleshwar_Temple%2C_Ujjain.jpg",
  "Khajuraho": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/1_Khajuraho.jpg/960px-1_Khajuraho.jpg",
  "Pachmarhi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg/960px-Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg",
  "Kanha Bandhavgarh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Tiger_Kanha_National_Park.jpg/960px-Tiger_Kanha_National_Park.jpg",
  "Chitrakote Bastar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Chitrakot_waterfalls.JPG/960px-Chitrakot_waterfalls.JPG",
  "Mainpat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/MAINPAT%2CAMBIKAPUR_CG.jpg/960px-MAINPAT%2CAMBIKAPUR_CG.jpg",
  "Mount Abu": "https://upload.wikimedia.org/wikipedia/commons/8/81/Delwada.jpg",
  "Pushkar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Evening_lights_by_the_Pushkar_Lake%2C_Pushkar.jpg/960px-Evening_lights_by_the_Pushkar_Lake%2C_Pushkar.jpg",
  "Ranthambore": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Ranthambore_National_Park.JPG/960px-Ranthambore_National_Park.JPG",
  "Bikaner": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/India_Bikaner_Junagarh_Fort.jpg/960px-India_Bikaner_Junagarh_Fort.jpg",
  "Chittorgarh": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Chittorgarh_fort.JPG/960px-Chittorgarh_fort.JPG",
  "Auli": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Auli_Himalayas.jpg/960px-Auli_Himalayas.jpg",
  "Chopta Tungnath": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Tungnath_temple.jpg/960px-Tungnath_temple.jpg",
  "Kedarnath": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/960px-Kedarnath_Temple_in_Rainy_season.jpg",
  "Valley of Flowers": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg/960px-Valley_of_flowers_national_park%2C_Uttarakhand%2C_India_03_%28edit%29.jpg",
  "Lucknow": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Rumi_Darwaza_-_DSC2797-01.jpg/960px-Rumi_Darwaza_-_DSC2797-01.jpg",
  "Mathura Vrindavan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/PremMandirSideViewFromCanteen.jpg/960px-PremMandirSideViewFromCanteen.jpg",
  "Prayagraj": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/NorthIndiaCircuit_250.jpg/960px-NorthIndiaCircuit_250.jpg",
  "Gulmarg Pahalgam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Ancient_Temple%2C_Gulmarg.jpg/960px-Ancient_Temple%2C_Gulmarg.jpg",
  "Kovalam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Kovalam_beach_trivandrum_kerala.jpg/960px-Kovalam_beach_trivandrum_kerala.jpg",
  "Varkala": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Varkala_beach_from_above.jpg/960px-Varkala_beach_from_above.jpg",
  "Gokarna": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Delight_india.jpg",
  "Chikmagalur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Chikmagalur%2C_India._%287793316622%29.jpg/960px-Chikmagalur%2C_India._%287793316622%29.jpg",
  "Badami Pattadakal": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Vishnu_image_inside_cave_number_3_in_Badami.jpg/960px-Vishnu_image_inside_cave_number_3_in_Badami.jpg",
  "Kanyakumari": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/RockMemorial.jpg/960px-RockMemorial.jpg",
  "Mahabalipuram": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg/960px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg",
  "Araku Valley": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Araku-valley.jpg",
  "Visakhapatnam": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/What_is_Shipyard.jpg/960px-What_is_Shipyard.jpg",
  "Bhubaneswar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Lingaraj_Temple_%2C_Bhubaneswar.jpg/960px-Lingaraj_Temple_%2C_Bhubaneswar.jpg",
  "Chilika Lake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Birds_eyeview_of_Chilika_Lake.jpg/960px-Birds_eyeview_of_Chilika_Lake.jpg",
  "Bodh Gaya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Mahabodhitemple.jpg/960px-Mahabodhitemple.jpg",
  "Pelling": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Sunrise_over_Kangchenjunga.jpg/960px-Sunrise_over_Kangchenjunga.jpg",
  "Ziro Valley": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Ziro_and_its_green_valley.jpg/960px-Ziro_and_its_green_valley.jpg",
  "Kohima Hornbill": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Hornbill_Festival%2C_Pix_by_Vikramjit_Kakati.jpg/960px-Hornbill_Festival%2C_Pix_by_Vikramjit_Kakati.jpg",
  "Majuli": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Doriya_River_of_Majuli.jpg/960px-Doriya_River_of_Majuli.jpg",
  "Gir National Park": "https://upload.wikimedia.org/wikipedia/commons/9/90/Gir_lion-Gir_forest%2Cjunagadh%2Cgujarat%2Cindia.jpeg",
  "Diu": "https://upload.wikimedia.org/wikipedia/commons/1/17/Diu%2CGujarat%2CIndia_%2837%29.jpg",
  "Statue of Unity": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Statue_of_Unity.jpg/960px-Statue_of_Unity.jpg",
  "Alibaug": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Kolaba_Fort_-_Alibag.JPG/960px-Kolaba_Fort_-_Alibag.JPG",
  "Kolhapur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Mahalaxmi_Temple%2C_Kolhapur.jpg/960px-Mahalaxmi_Temple%2C_Kolhapur.jpg",
  "Tadoba": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Panthera_tigris_tigris_Tidoba_20150306.jpg/960px-Panthera_tigris_tigris_Tidoba_20150306.jpg",
  "Bhopal Sanchi": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/East_Gateway_-_Stupa_1_-_Sanchi_Hill_2013-02-21_4398.JPG/960px-East_Gateway_-_Stupa_1_-_Sanchi_Hill_2013-02-21_4398.JPG",
  "Orchha": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Chaturbhuj_Temple%2C_Orchha.jpg/960px-Chaturbhuj_Temple%2C_Orchha.jpg",
  "Mandu": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Jahaz_Mahal_on_the_bank_of_Hauz-i-Shamsi.jpg/960px-Jahaz_Mahal_on_the_bank_of_Hauz-i-Shamsi.jpg",
  "Pench": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Pench_Safari.jpg/960px-Pench_Safari.jpg",
  "Sirpur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/7th_-_9th_century_Surang_tila_mandapa_before_shrines%2C_Sirpur_monuments_Chhattisgarh.jpg/960px-7th_-_9th_century_Surang_tila_mandapa_before_shrines%2C_Sirpur_monuments_Chhattisgarh.jpg",
  "Kanger Valley": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Kanger_valley_National_Park.png/960px-Kanger_valley_National_Park.png",
  "Barnawapara": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Indian_Gaur_from_anaimalai_hills_JEG5290.jpg/960px-Indian_Gaur_from_anaimalai_hills_JEG5290.jpg"
};

export const ALL_DESTINATIONS: DomesticDestination[] = RAW_DESTINATIONS.split(';;').map((row) => {
  const [name, state, region, category, emoji, season, tagline, duration, price, url, hot] = row.split('|');
  const cat = category as VibeCategory;
  const meta = HIGHLIGHTS_MAP[name] || { highlights: [], stay: '' };
  return {
    name,
    state,
    region: region as RegionCode,
    category: cat,
    emoji,
    season: season as SeasonCode,
    tagline,
    duration: duration || '',
    price: Number(price) || 0,
    url: url || '',
    trending: hot === '1',
    highlights: meta.highlights,
    suggestedStay: meta.stay,
    idealFor: IDEAL_FOR_BY_CATEGORY[cat],
    image: DOMESTIC_IMAGES[name] || '',
  };
});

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
  { city: 'Bilaspur' },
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
