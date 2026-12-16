export interface PlaceItem {
  region: 'in' | 'world';
  emoji: string;
  image: string;
  name: string;
  description: string;
}

export interface StateEntry {
  id: string;
  name: string;
  slug: string;
  count: number;
  cities: string[];
}

export interface DestinationEventCity {
  cityName: string;
  citySlug: string;
  stateName: string;
  stateSlug: string;
  stateId: string;
}

export function slugifyCity(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Verified destination imagery mapped 1:1 to each destination
const IMG = {
  udaipur: '/images/destinations/udaipur.jpg',
  jaipur: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80',
  goa: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
  kerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80',
  rishikesh: '/images/destinations/rishikesh.jpg',
  kashmir: '/images/destinations/kashmir.jpg',
  agra: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80',
  andaman: 'https://images.unsplash.com/photo-1540202404-d0c7fe46a087?auto=format&fit=crop&w=600&q=80',
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
  phuket: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=600&q=80',
  dubai: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80',
  maldives: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80',
  srilanka: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=600&q=80',
  como: '/images/destinations/como.jpg',
  santorini: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80',
  mussoorie: '/images/destinations/mussoorie.jpg',
  dehradun: '/images/destinations/dehradun.jpg',
  shimla: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80',
  corbett: '/images/destinations/corbett.jpg',
  jaisalmer: '/images/destinations/jaisalmer.jpg',
  jodhpur: '/images/destinations/jodhpur.jpg',
  pushkar: '/images/destinations/pushkar.jpg',
  bangkok: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80',
  huahin: '/images/destinations/huahin.jpg',
  abudhabi: '/images/destinations/abudhabi.jpg',
  phuquoc: '/images/destinations/phuquoc.jpg',
  turkey: '/images/destinations/turkey.jpg',
  vietnam: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80',
  goldenbridge: '/images/destinations/goldenbridge.jpg',
  ninearch: '/images/destinations/ninearch.jpg',
  jamesbond: '/images/destinations/jamesbond.jpg',
  phiphi: '/images/destinations/phiphi.jpg',
  gulmarg: '/images/destinations/gulmarg.jpg',
  munnar: '/images/destinations/munnar.jpg',
  pangong: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=600&q=80',
  delhincr: '/images/destinations/delhincr.jpg',
  khajuraho: '/images/destinations/khajuraho.jpg',
  orchha: '/images/destinations/orchha.jpg',
  hampi: '/images/destinations/hampi.jpg',
  mahabalipuram: '/images/destinations/mahabalipuram.jpg',
  puducherry: '/images/destinations/puducherry.jpg',
  neemrana: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
  manali: '/images/destinations/manali.jpg',
  nainital: '/images/destinations/nainital.jpg',
  ooty: '/images/destinations/ooty.jpg',
  coorg: '/images/destinations/coorg.jpg',
  lonavala: '/images/destinations/lonavala.jpg',
  mahabaleshwar: '/images/destinations/mahabaleshwar.jpg',
  ranthambore: '/images/destinations/ranthambore.jpg',
  singapore: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80',
  langkawi: '/images/destinations/langkawi.jpg',
  mauritius: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=600&q=80',
  seychelles: 'https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=600&q=80',
  oman: '/images/destinations/oman.jpg',
  qatar: '/images/destinations/qatar.jpg',
  nepal: '/images/destinations/nepal.jpg',
  paris: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
  switzerland: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80',
  spain: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=600&q=80',
  danang: '/images/destinations/danang.jpg',
};

export const PLACES: PlaceItem[] = [
  { region: 'in', emoji: '🏰', image: IMG.udaipur, name: 'Udaipur', description: 'Lake-view palaces for royal weddings.' },
  { region: 'in', emoji: '🐘', image: IMG.jaipur, name: 'Jaipur', description: 'Forts and heritage havelis for big baraats.' },
  { region: 'in', emoji: '🏖️', image: IMG.goa, name: 'Goa', description: 'Beach vows, sundowners and birthday villas.' },
  { region: 'in', emoji: '🌴', image: IMG.kerala, name: 'Kerala', description: 'Backwaters and calm, green ceremonies.' },
  { region: 'in', emoji: '🕉️', image: IMG.rishikesh, name: 'Rishikesh', description: 'Riverside, mountain-view vedic weddings.' },
  { region: 'in', emoji: '🏔️', image: IMG.kashmir, name: 'Kashmir', description: 'Gardens, shikaras and snowy shoots.' },
  { region: 'in', emoji: '🤍', image: IMG.agra, name: 'Agra', description: 'Proposals and shoots with Taj Mahal views.' },
  { region: 'in', emoji: '🐚', image: IMG.andaman, name: 'Andaman', description: 'Island sunsets for intimate engagements.' },
  { region: 'world', emoji: '🌺', image: IMG.bali, name: 'Bali', description: 'Clifftop ceremonies and jungle villas.' },
  { region: 'world', emoji: '🛥️', image: IMG.phuket, name: 'Phuket', description: 'Beach resorts and yacht parties.' },
  { region: 'world', emoji: '🌆', image: IMG.dubai, name: 'Dubai', description: 'Skyline proposals and desert nights.' },
  { region: 'world', emoji: '🐠', image: IMG.maldives, name: 'Maldives', description: 'Overwater villas for tiny, dreamy events.' },
  { region: 'world', emoji: '🍃', image: IMG.srilanka, name: 'Sri Lanka', description: 'Coastlines and tea-country shoots.' },
  { region: 'world', emoji: '⛵', image: IMG.como, name: 'Lake Como', description: 'Italian lakeside villas, very cinematic.' },
  { region: 'world', emoji: '💙', image: IMG.santorini, name: 'Santorini', description: 'White-and-blue sunset engagements.' },
  { region: 'in', emoji: '⛰️', image: IMG.mussoorie, name: 'Mussoorie', description: 'Hill-station vows with valley views.' },
  { region: 'in', emoji: '🌲', image: IMG.dehradun, name: 'Dehradun', description: 'Foothill resorts with easy access.' },
  { region: 'in', emoji: '❄️', image: IMG.shimla, name: 'Shimla', description: 'Colonial charm and pine forests.' },
  { region: 'in', emoji: '🐅', image: IMG.corbett, name: 'Jim Corbett', description: 'Forest resorts for weekend weddings.' },
  { region: 'in', emoji: '🐪', image: IMG.jaisalmer, name: 'Jaisalmer', description: 'Golden fort and desert camps.' },
  { region: 'in', emoji: '💠', image: IMG.jodhpur, name: 'Jodhpur', description: 'Blue city, grand fort backdrops.' },
  { region: 'in', emoji: '🪷', image: IMG.pushkar, name: 'Pushkar', description: 'Lakeside, desert-edge celebrations.' },
  { region: 'world', emoji: '🛕', image: IMG.bangkok, name: 'Bangkok', description: 'Big-city hotels and riverside dinners.' },
  { region: 'world', emoji: '🌊', image: IMG.huahin, name: 'Hua Hin', description: 'Quieter Thai beach resorts.' },
  { region: 'world', emoji: '🕌', image: IMG.abudhabi, name: 'Abu Dhabi', description: 'Luxury resorts and island venues.' },
  { region: 'world', emoji: '🏝️', image: IMG.phuquoc, name: 'Phu Quoc', description: 'Vietnamese island sunsets.' },
  { region: 'world', emoji: '🎈', image: IMG.turkey, name: 'Turkey', description: 'Cappadocia balloons for proposals.' },
  { region: 'world', emoji: '💋', image: IMG.phuquoc, name: 'Kiss Bridge, Phu Quoc', description: 'Sunset shoots where two bridge arms almost meet.' },
  { region: 'world', emoji: '🤲', image: IMG.goldenbridge, name: 'Golden Bridge, Da Nang', description: 'The bridge held up by giant stone hands.' },
  { region: 'world', emoji: '🚤', image: IMG.jamesbond, name: 'James Bond Island', description: 'Phang Nga Bay boat shoots near Phuket.' },
  { region: 'world', emoji: '🐬', image: IMG.phiphi, name: 'Phi Phi Islands', description: 'Turquoise water and limestone cliffs.' },
  { region: 'world', emoji: '⛴️', image: IMG.vietnam, name: 'Ha Long Bay', description: 'Cruise proposals among limestone islands.' },
  { region: 'world', emoji: '🦕', image: IMG.bali, name: 'Nusa Penida, Bali', description: 'Dramatic cliff views at Kelingking.' },
  { region: 'world', emoji: '🚂', image: IMG.ninearch, name: 'Nine Arch Bridge, Ella', description: 'Sri Lanka’s jungle viaduct.' },
  { region: 'in', emoji: '🎿', image: IMG.gulmarg, name: 'Gulmarg', description: 'Snow meadows for winter shoots.' },
  { region: 'in', emoji: '🍵', image: IMG.munnar, name: 'Munnar', description: 'Rolling tea hills and morning mist.' },
  { region: 'in', emoji: '🗻', image: IMG.pangong, name: 'Pangong Lake', description: 'High-altitude blue water in Ladakh.' },
  { region: 'in', emoji: '🌅', image: IMG.andaman, name: 'Radhanagar Beach', description: 'Andaman’s famous white-sand sunset.' },
  { region: 'in', emoji: '🏛️', image: IMG.delhincr, name: 'Delhi NCR', description: 'Heritage and culture-rich celebrations.' },
  { region: 'in', emoji: '🏛️', image: IMG.khajuraho, name: 'Khajuraho', description: 'Heritage and culture-rich celebrations.' },
  { region: 'in', emoji: '🏛️', image: IMG.orchha, name: 'Orchha', description: 'Heritage and culture-rich celebrations.' },
  { region: 'in', emoji: '🏛️', image: IMG.hampi, name: 'Hampi', description: 'Heritage and culture-rich celebrations.' },
  { region: 'in', emoji: '🏛️', image: IMG.mahabalipuram, name: 'Mahabalipuram', description: 'Heritage and culture-rich celebrations.' },
  { region: 'in', emoji: '🏛️', image: IMG.puducherry, name: 'Puducherry', description: 'Heritage and culture-rich celebrations.' },
  { region: 'in', emoji: '🏛️', image: IMG.neemrana, name: 'Neemrana', description: 'Heritage and culture-rich celebrations.' },
  { region: 'in', emoji: '🌿', image: IMG.manali, name: 'Manali', description: 'Nature retreats and weekend events.' },
  { region: 'in', emoji: '🌿', image: IMG.nainital, name: 'Nainital', description: 'Nature retreats and weekend events.' },
  { region: 'in', emoji: '🌿', image: IMG.ooty, name: 'Ooty', description: 'Nature retreats and weekend events.' },
  { region: 'in', emoji: '🌿', image: IMG.coorg, name: 'Coorg', description: 'Nature retreats and weekend events.' },
  { region: 'in', emoji: '🌿', image: IMG.lonavala, name: 'Lonavala', description: 'Nature retreats and weekend events.' },
  { region: 'in', emoji: '🌿', image: IMG.mahabaleshwar, name: 'Mahabaleshwar', description: 'Nature retreats and weekend events.' },
  { region: 'in', emoji: '🌿', image: IMG.ranthambore, name: 'Ranthambore', description: 'Nature retreats and weekend events.' },
  { region: 'world', emoji: '🌏', image: IMG.singapore, name: 'Singapore', description: 'Short-haul overseas celebrations.' },
  { region: 'world', emoji: '🌏', image: IMG.langkawi, name: 'Langkawi', description: 'Short-haul overseas celebrations.' },
  { region: 'world', emoji: '🌏', image: IMG.mauritius, name: 'Mauritius', description: 'Short-haul overseas celebrations.' },
  { region: 'world', emoji: '🌏', image: IMG.seychelles, name: 'Seychelles', description: 'Short-haul overseas celebrations.' },
  { region: 'world', emoji: '🌏', image: IMG.oman, name: 'Oman', description: 'Short-haul overseas celebrations.' },
  { region: 'world', emoji: '🌏', image: IMG.qatar, name: 'Qatar', description: 'Short-haul overseas celebrations.' },
  { region: 'world', emoji: '🌏', image: IMG.nepal, name: 'Nepal', description: 'Short-haul overseas celebrations.' },
  { region: 'world', emoji: '🥂', image: IMG.paris, name: 'Paris', description: 'Grand European moments.' },
  { region: 'world', emoji: '🥂', image: IMG.switzerland, name: 'Switzerland', description: 'Grand European moments.' },
  { region: 'world', emoji: '🥂', image: IMG.spain, name: 'Spain', description: 'Grand European moments.' },
  { region: 'world', emoji: '🌉', image: IMG.danang, name: 'Da Nang', description: 'Beaches and lantern-lit Hoi An nearby.' },
];

const RAW_STATES: { id: string; name: string; count: number; citiesStr: string }[] = [
  { id: 'state-andhra-pradesh', name: 'Andhra Pradesh', count: 25, citiesStr: 'Visakhapatnam, Vijayawada, Guntur, Tirupati, Nellore, Kurnool, Rajahmundry, Kakinada, Anantapur, Kadapa, Eluru, Ongole, Srikakulam, Vizianagaram, Machilipatnam, Tenali, Proddatur, Hindupur, Chittoor, Bhimavaram, Amaravati, Tadepalligudem, Nandyal, Madanapalle, Narasaraopet' },
  { id: 'state-arunachal-pradesh', name: 'Arunachal Pradesh', count: 20, citiesStr: 'Itanagar, Naharlagun, Pasighat, Tawang, Ziro, Bomdila, Tezu, Roing, Aalo, Seppa, Daporijo, Namsai, Changlang, Khonsa, Longding, Yingkiong, Anini, Hawai, Palin, Raga' },
  { id: 'state-assam', name: 'Assam', count: 25, citiesStr: 'Guwahati, Dibrugarh, Silchar, Jorhat, Tezpur, Tinsukia, Nagaon, Sivasagar, Bongaigaon, Diphu, North Lakhimpur, Goalpara, Barpeta, Duliajan, Golaghat, Nalbari, Kokrajhar, Karimganj, Dhemaji, Haflong, Hailakandi, Mangaldoi, Rangia, Pathsala, Sonari' },
  { id: 'state-bihar', name: 'Bihar', count: 25, citiesStr: 'Patna, Gaya, Muzaffarpur, Bhagalpur, Darbhanga, Purnia, Bihar Sharif, Ara, Begusarai, Katihar, Munger, Chhapra, Samastipur, Hajipur, Sasaram, Motihari, Bettiah, Siwan, Buxar, Kishanganj, Jamui, Jehanabad, Nawada, Sitamarhi, Madhubani' },
  { id: 'state-chhattisgarh', name: 'Chhattisgarh', count: 25, citiesStr: 'Raipur, Bhilai, Durg, Bilaspur, Korba, Raigarh, Rajnandgaon, Jagdalpur, Ambikapur, Dhamtari, Mahasamund, Kawardha, Janjgir, Champa, Balod, Bemetara, Kanker, Dantewada, Jashpur Nagar, Chirmiri, Manendragarh, Sakti, Mungeli, Baloda Bazar, Tilda-Neora' },
  { id: 'state-goa', name: 'Goa', count: 20, citiesStr: 'Panaji, Margao, Vasco da Gama, Mapusa, Ponda, Bicholim, Canacona, Curchorem, Sanquelim, Pernem, Valpoi, Quepem, Cuncolim, Sanguem, Calangute, Candolim, Porvorim, Colva, Benaulim, Verna' },
  { id: 'state-gujarat', name: 'Gujarat', count: 25, citiesStr: 'Ahmedabad, Surat, Vadodara, Rajkot, Gandhinagar, Jamnagar, Bhavnagar, Junagadh, Anand, Nadiad, Bharuch, Valsad, Navsari, Mehsana, Morbi, Surendranagar, Porbandar, Godhra, Dahod, Gandhidham, Bhuj, Palanpur, Himmatnagar, Amreli, Botad' },
  { id: 'state-haryana', name: 'Haryana', count: 25, citiesStr: 'Gurugram, Faridabad, Panipat, Karnal, Hisar, Rohtak, Ambala, Sonipat, Yamunanagar, Panchkula, Kurukshetra, Sirsa, Bhiwani, Rewari, Bahadurgarh, Jind, Kaithal, Palwal, Fatehabad, Narnaul, Jhajjar, Charkhi Dadri, Gohana, Hansi, Tohana' },
  { id: 'state-himachal-pradesh', name: 'Himachal Pradesh', count: 20, citiesStr: 'Shimla, Manali, Dharamshala, Solan, Mandi, Kullu, Hamirpur, Una, Bilaspur, Kangra, Palampur, Chamba, Nahan, Baddi, Sundernagar, Kasauli, Dalhousie, Paonta Sahib, Nurpur, Rampur Bushahr' },
  { id: 'state-jharkhand', name: 'Jharkhand', count: 25, citiesStr: 'Ranchi, Jamshedpur, Dhanbad, Bokaro, Deoghar, Hazaribagh, Giridih, Ramgarh, Medininagar, Phusro, Chas, Dumka, Sahibganj, Chaibasa, Jhumri Telaiya, Garhwa, Godda, Pakur, Gumla, Simdega, Lohardaga, Khunti, Latehar, Madhupur, Mihijam' },
  { id: 'state-karnataka', name: 'Karnataka', count: 25, citiesStr: 'Bengaluru, Mysuru, Mangaluru, Hubballi, Dharwad, Belagavi, Kalaburagi, Davanagere, Ballari, Vijayapura, Shivamogga, Tumakuru, Udupi, Hassan, Raichur, Bidar, Kolar, Chikkamagaluru, Mandya, Gadag, Bagalkot, Chitradurga, Haveri, Karwar, Ramanagara' },
  { id: 'state-kerala', name: 'Kerala', count: 25, citiesStr: 'Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kollam, Kannur, Alappuzha, Kottayam, Palakkad, Malappuram, Manjeri, Thalassery, Kasaragod, Pathanamthitta, Ponnani, Perinthalmanna, Vatakara, Kanhangad, Muvattupuzha, Changanassery, Guruvayur, Idukki, Kalpetta, Tirur, Neyyattinkara' },
  { id: 'state-madhya-pradesh', name: 'Madhya Pradesh', count: 30, citiesStr: 'Indore, Bhopal, Jabalpur, Gwalior, Ujjain, Sagar, Satna, Rewa, Ratlam, Dewas, Khandwa, Burhanpur, Chhindwara, Guna, Shivpuri, Vidisha, Mandsaur, Neemuch, Singrauli, Katni, Morena, Bhind, Betul, Sehore, Narmadapuram, Damoh, Khargone, Barwani, Pithampur, Maihar' },
  { id: 'state-maharashtra', name: 'Maharashtra', count: 30, citiesStr: 'Mumbai, Pune, Nagpur, Thane, Navi Mumbai, Nashik, Chhatrapati Sambhajinagar, Kolhapur, Solapur, Amravati, Nanded, Sangli, Jalgaon, Akola, Latur, Ahmednagar, Satara, Ratnagiri, Chandrapur, Dhule, Wardha, Yavatmal, Beed, Parbhani, Panvel, Kalyan, Dombivli, Vasai-Virar, Pimpri-Chinchwad, Ichalkaranji' },
  { id: 'state-manipur', name: 'Manipur', count: 20, citiesStr: 'Imphal, Thoubal, Kakching, Bishnupur, Churachandpur, Ukhrul, Senapati, Tamenglong, Chandel, Jiribam, Moreh, Kangpokpi, Nambol, Lilong, Mayang Imphal, Wangjing, Sugnu, Moirang, Andro, Pherzawl' },
  { id: 'state-meghalaya', name: 'Meghalaya', count: 20, citiesStr: 'Shillong, Tura, Jowai, Nongpoh, Williamnagar, Baghmara, Nongstoin, Mairang, Khliehriat, Resubelpara, Sohra, Dawki, Mawlai, Pynursla, Amlarem, Cherrapunji, Umsning, Mawphlang, Mawkyrwat, Mahendraganj' },
  { id: 'state-mizoram', name: 'Mizoram', count: 19, citiesStr: 'Aizawl, Lunglei, Champhai, Kolasib, Serchhip, Lawngtlai, Mamit, Saitual, Khawzawl, Hnahthial, Tlabung, Bairabi, Sairang, Zawlnuam, Vairengte, Darlawn, Thenzawl, North Vanlaiphai, West Phaileng' },
  { id: 'state-nagaland', name: 'Nagaland', count: 20, citiesStr: 'Dimapur, Kohima, Mokokchung, Tuensang, Wokha, Zunheboto, Mon, Phek, Kiphire, Longleng, Peren, Chumoukedima, Niuland, Tseminyu, Shamator, Noklak, Jalukie, Pfutsero, Medziphema, Bhandari' },
  { id: 'state-odisha', name: 'Odisha', count: 25, citiesStr: 'Bhubaneswar, Cuttack, Rourkela, Berhampur, Sambalpur, Puri, Balasore, Bhadrak, Baripada, Jharsuguda, Jeypore, Koraput, Angul, Dhenkanal, Kendujhar, Rayagada, Bargarh, Paradeep, Sundargarh, Balangir, Bhawanipatna, Nayagarh, Jajpur, Talcher, Phulbani' },
  { id: 'state-punjab', name: 'Punjab', count: 25, citiesStr: 'Ludhiana, Amritsar, Jalandhar, Patiala, Bathinda, Mohali, Pathankot, Hoshiarpur, Moga, Firozpur, Batala, Kapurthala, Sangrur, Barnala, Faridkot, Muktsar, Gurdaspur, Abohar, Malerkotla, Khanna, Rajpura, Phagwara, Nawanshahr, Rupnagar, Tarn Taran' },
  { id: 'state-rajasthan', name: 'Rajasthan', count: 30, citiesStr: 'Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner, Alwar, Bharatpur, Sikar, Sri Ganganagar, Bhilwara, Pali, Barmer, Jaisalmer, Chittorgarh, Tonk, Beawar, Kishangarh, Hanumangarh, Jhunjhunu, Nagaur, Bundi, Dausa, Sawai Madhopur, Banswara, Dholpur, Churu, Mount Abu, Nathdwara, Makrana' },
  { id: 'state-sikkim', name: 'Sikkim', count: 20, citiesStr: 'Gangtok, Namchi, Gyalshing, Mangan, Singtam, Rangpo, Jorethang, Soreng, Ravangla, Pakyong, Rhenock, Nayabazar, Pelling, Yuksom, Chungthang, Lachung, Lachen, Kaluk, Tashiding, Legship' },
  { id: 'state-tamil-nadu', name: 'Tamil Nadu', count: 30, citiesStr: 'Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tiruppur, Erode, Tirunelveli, Vellore, Thanjavur, Dindigul, Thoothukudi, Nagercoil, Kanchipuram, Karur, Namakkal, Hosur, Cuddalore, Sivakasi, Kumbakonam, Tiruvannamalai, Pollachi, Ramanathapuram, Krishnagiri, Ooty, Kodaikanal, Rameswaram, Chengalpattu, Villupuram, Tenkasi' },
  { id: 'state-telangana', name: 'Telangana', count: 25, citiesStr: 'Hyderabad, Warangal, Karimnagar, Nizamabad, Khammam, Ramagundam, Mahbubnagar, Nalgonda, Adilabad, Siddipet, Suryapet, Miryalaguda, Jagtial, Mancherial, Kothagudem, Sangareddy, Medak, Kamareddy, Bodhan, Mahabubabad, Wanaparthy, Gadwal, Vikarabad, Bhongir, Tandur' },
  { id: 'state-tripura', name: 'Tripura', count: 20, citiesStr: 'Agartala, Udaipur, Dharmanagar, Kailashahar, Belonia, Khowai, Ambassa, Sabroom, Sonamura, Bishalgarh, Teliamura, Kumarghat, Amarpur, Jirania, Melaghar, Kamalpur, Panisagar, Santirbazar, Ranirbazar, Jampuijala' },
  { id: 'state-uttar-pradesh', name: 'Uttar Pradesh', count: 30, citiesStr: 'Lucknow, Kanpur, Noida, Greater Noida, Ghaziabad, Agra, Varanasi, Prayagraj, Meerut, Gorakhpur, Bareilly, Aligarh, Moradabad, Saharanpur, Jhansi, Mathura, Vrindavan, Ayodhya, Firozabad, Muzaffarnagar, Rampur, Shahjahanpur, Etawah, Bulandshahr, Hapur, Bijnor, Sultanpur, Mirzapur, Rae Bareli, Jaunpur' },
  { id: 'state-uttarakhand', name: 'Uttarakhand', count: 25, citiesStr: 'Dehradun, Haridwar, Rishikesh, Haldwani, Roorkee, Rudrapur, Kashipur, Nainital, Almora, Ranikhet, Pithoragarh, Kotdwar, Pauri, Srinagar, Mussoorie, Ramnagar, Vikasnagar, Khatima, Champawat, Bageshwar, Uttarkashi, Tehri, Rudraprayag, Joshimath, Lansdowne' },
  { id: 'state-west-bengal', name: 'West Bengal', count: 30, citiesStr: 'Kolkata, Howrah, Siliguri, Durgapur, Asansol, Bardhaman, Kharagpur, Haldia, Darjeeling, Jalpaiguri, Malda, Cooch Behar, Baharampur, Krishnanagar, Midnapore, Bankura, Purulia, Raniganj, Raiganj, Alipurduar, Balurghat, Srirampur, Chandannagar, Barrackpore, Kalyani, Barasat, Tamluk, Contai, Bolpur, Bishnupur' },
];

export const STATES: StateEntry[] = RAW_STATES.map((st) => ({
  id: st.id,
  name: st.name,
  slug: st.id.replace(/^state-/, ''),
  count: st.count,
  cities: st.citiesStr.split(',').map((c) => c.trim()).filter(Boolean),
}));

// Deduplicate any city slugs that appear in multiple states (e.g., Udaipur in Rajasthan & Tripura, Bilaspur in Chhattisgarh & Himachal)
// First occurrence keeps `/from-<city>` and subsequent ones get `/from-<city>-<state>` so every city has a unique canonical URL.
const seenCitySlugs = new Set<string>();
export const ALL_DESTINATION_EVENT_CITIES: DestinationEventCity[] = STATES.flatMap((st) =>
  st.cities.map((cityName) => {
    const baseSlug = slugifyCity(cityName);
    const citySlug = seenCitySlugs.has(baseSlug) ? `${baseSlug}-${st.slug}` : baseSlug;
    seenCitySlugs.add(citySlug);
    return {
      cityName,
      citySlug,
      stateName: st.name,
      stateSlug: st.slug,
      stateId: st.id,
    };
  })
);

const CITY_LOOKUP = new Map<string, DestinationEventCity>(
  ALL_DESTINATION_EVENT_CITIES.map((c) => [c.citySlug, c])
);

export function getDestinationEventCityBySlug(slug?: string): DestinationEventCity | undefined {
  if (!slug) return undefined;
  const clean = slug.replace(/^from-/, '').toLowerCase().trim();
  return CITY_LOOKUP.get(clean);
}

export function getCitiesByStateSlug(stateSlug: string): DestinationEventCity[] {
  return ALL_DESTINATION_EVENT_CITIES.filter((c) => c.stateSlug === stateSlug);
}

export const EVENT_OPTIONS = [
  'Wedding',
  'Pre-wedding shoot',
  'Engagement',
  'Birthday',
  'Haldi',
  'Mehendi',
  'Sangeet',
  'Reception',
  'Bachelor party',
  'Bachelorette',
  'Proposal',
  'Anniversary',
  'Baby shower',
  'Corporate offsite',
];

export const HERO_WORDS = ['main-character style', 'zero stress', 'full filmy vibes', 'your way'];
