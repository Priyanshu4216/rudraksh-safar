import type { CityData } from './types.ts';
import { RAW_TOP_95_CITIES, buildCityData } from './top100Cities.ts';

export interface StateSiloConfig {
  slug: string;
  nameEn: string;
  nameHi: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  majorRailHub: string;
  majorAirport: string;
  approxDistanceKm: string;
  cities: string[];
}

export const ALL_INDIA_STATES: StateSiloConfig[] = [
  {
    slug: "andhra-pradesh",
    nameEn: "Andhra Pradesh",
    nameHi: "आंध्र प्रदेश",
    region: "South",
    majorRailHub: "Visakhapatnam / Vijayawada / Tirupati Junction",
    majorAirport: "Visakhapatnam (VTZ) / Vijayawada (VGA) / Tirupati (TIR)",
    approxDistanceKm: "1,950 km",
    cities: [
      "Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore",
      "Kurnool", "Rajahmundry", "Kakinada", "Anantapur", "Kadapa",
      "Eluru", "Ongole", "Srikakulam", "Vizianagaram", "Machilipatnam",
      "Tenali", "Proddatur", "Hindupur", "Chittoor", "Bhimavaram",
      "Amaravati", "Tadepalligudem", "Nandyal", "Madanapalle", "Narasaraopet"
    ]
  },
  {
    slug: "arunachal-pradesh",
    nameEn: "Arunachal Pradesh",
    nameHi: "अरुणाचल प्रदेश",
    region: "Northeast",
    majorRailHub: "Naharlagun (NHLN) / Guwahati (GHY)",
    majorAirport: "Donyi Polo Airport, Itanagar (HGI) / Dibrugarh (DIB)",
    approxDistanceKm: "2,150 km",
    cities: [
      "Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro",
      "Bomdila", "Tezu", "Roing", "Aalo", "Seppa",
      "Daporijo", "Namsai", "Changlang", "Khonsa", "Longding",
      "Yingkiong", "Anini", "Hawai", "Palin", "Raga"
    ]
  },
  {
    slug: "assam",
    nameEn: "Assam",
    nameHi: "असम",
    region: "Northeast",
    majorRailHub: "Guwahati (GHY) / Dibrugarh (DBRG)",
    majorAirport: "Lokpriya Gopinath Bordoloi International Airport, Guwahati (GAU)",
    approxDistanceKm: "1,850 km",
    cities: [
      "Guwahati", "Dibrugarh", "Silchar", "Jorhat", "Tezpur",
      "Tinsukia", "Nagaon", "Sivasagar", "Bongaigaon", "Diphu",
      "North Lakhimpur", "Goalpara", "Barpeta", "Duliajan", "Golaghat",
      "Nalbari", "Kokrajhar", "Karimganj", "Dhemaji", "Haflong",
      "Hailakandi", "Mangaldoi", "Rangia", "Pathsala", "Sonari"
    ]
  },
  {
    slug: "bihar",
    nameEn: "Bihar",
    nameHi: "बिहार",
    region: "East",
    majorRailHub: "Patna Junction (PNBE) / Gaya / Muzaffarpur",
    majorAirport: "Jay Prakash Narayan Airport, Patna (PAT) / Darbhanga (DBR)",
    approxDistanceKm: "990 km",
    cities: [
      "Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga",
      "Purnia", "Bihar Sharif", "Ara", "Begusarai", "Katihar",
      "Munger", "Chhapra", "Samastipur", "Hajipur", "Sasaram",
      "Motihari", "Bettiah", "Siwan", "Buxar", "Kishanganj",
      "Jamui", "Jehanabad", "Nawada", "Sitamarhi", "Madhubani"
    ]
  },
  {
    slug: "chhattisgarh",
    nameEn: "Chhattisgarh",
    nameHi: "छत्तीसगढ़",
    region: "Central",
    majorRailHub: "Raipur (R) / Durg (DURG) / Bilaspur (BSP)",
    majorAirport: "Swami Vivekananda Airport, Raipur (RPR)",
    approxDistanceKm: "1,280 km",
    cities: [
      "Raipur", "Bhilai", "Durg", "Bilaspur", "Korba",
      "Raigarh", "Rajnandgaon", "Jagdalpur", "Ambikapur", "Dhamtari",
      "Mahasamund", "Kawardha", "Janjgir", "Champa", "Balod",
      "Bemetara", "Kanker", "Dantewada", "Jashpur Nagar", "Chirmiri",
      "Manendragarh", "Sakti", "Mungeli", "Baloda Bazar", "Tilda-Neora"
    ]
  },
  {
    slug: "goa",
    nameEn: "Goa",
    nameHi: "गोवा",
    region: "West",
    majorRailHub: "Madgaon Junction (MAO) / Vasco da Gama (VSG)",
    majorAirport: "Dabolim (GOI) / Manohar International Airport, Mopa (GOX)",
    approxDistanceKm: "1,950 km",
    cities: [
      "Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda",
      "Bicholim", "Canacona", "Curchorem", "Sanquelim", "Pernem",
      "Valpoi", "Quepem", "Cuncolim", "Sanguem", "Calangute",
      "Candolim", "Porvorim", "Colva", "Benaulim", "Verna"
    ]
  },
  {
    slug: "gujarat",
    nameEn: "Gujarat",
    nameHi: "गुजरात",
    region: "West",
    majorRailHub: "Ahmedabad (ADI) / Surat (ST) / Vadodara (BRC)",
    majorAirport: "Sardar Vallabhbhai Patel International Airport, Ahmedabad (AMD)",
    approxDistanceKm: "1,150 km",
    cities: [
      "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar",
      "Jamnagar", "Bhavnagar", "Junagadh", "Anand", "Nadiad",
      "Bharuch", "Valsad", "Navsari", "Mehsana", "Morbi",
      "Surendranagar", "Porbandar", "Godhra", "Dahod", "Gandhidham",
      "Bhuj", "Palanpur", "Himmatnagar", "Amreli", "Botad"
    ]
  },
  {
    slug: "haryana",
    nameEn: "Haryana",
    nameHi: "हरियाणा",
    region: "North",
    majorRailHub: "Ambala Cantt (UMB) / Panipat / Rohtak / Gurugram",
    majorAirport: "IGI Airport Delhi (DEL) / Chandigarh Airport (IXC)",
    approxDistanceKm: "220 km",
    cities: [
      "Gurugram", "Faridabad", "Panipat", "Karnal", "Hisar",
      "Rohtak", "Ambala", "Sonipat", "Yamunanagar", "Panchkula",
      "Kurukshetra", "Sirsa", "Bhiwani", "Rewari", "Bahadurgarh",
      "Jind", "Kaithal", "Palwal", "Fatehabad", "Narnaul",
      "Jhajjar", "Charkhi Dadri", "Gohana", "Hansi", "Tohana"
    ]
  },
  {
    slug: "himachal-pradesh",
    nameEn: "Himachal Pradesh",
    nameHi: "हिमाचल प्रदेश",
    region: "North",
    majorRailHub: "Kalka (KLK) / Una (UHL) / Pathankot",
    majorAirport: "Shimla (SLV) / Kangra (DHM) / Chandigarh (IXC)",
    approxDistanceKm: "280 km",
    cities: [
      "Shimla", "Manali", "Dharamshala", "Solan", "Mandi",
      "Kullu", "Hamirpur", "Una", "Bilaspur", "Kangra",
      "Palampur", "Chamba", "Nahan", "Baddi", "Sundernagar",
      "Kasauli", "Dalhousie", "Paonta Sahib", "Nurpur", "Rampur Bushahr"
    ]
  },
  {
    slug: "jharkhand",
    nameEn: "Jharkhand",
    nameHi: "झारखंड",
    region: "East",
    majorRailHub: "Ranchi (RNC) / Tatanagar (TATA) / Dhanbad (DHN)",
    majorAirport: "Birsa Munda Airport, Ranchi (IXR) / Deoghar (DGH)",
    approxDistanceKm: "1,250 km",
    cities: [
      "Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar",
      "Hazaribagh", "Giridih", "Ramgarh", "Medininagar", "Phusro",
      "Chas", "Dumka", "Sahibganj", "Chaibasa", "Jhumri Telaiya",
      "Garhwa", "Godda", "Pakur", "Gumla", "Simdega",
      "Lohardaga", "Khunti", "Latehar", "Madhupur", "Mihijam"
    ]
  },
  {
    slug: "karnataka",
    nameEn: "Karnataka",
    nameHi: "कर्नाटक",
    region: "South",
    majorRailHub: "KSR Bengaluru (SBC) / Mysuru / Hubballi",
    majorAirport: "Kempegowda International Airport, Bengaluru (BLR)",
    approxDistanceKm: "2,320 km",
    cities: [
      "Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Dharwad",
      "Belagavi", "Kalaburagi", "Davanagere", "Ballari", "Vijayapura",
      "Shivamogga", "Tumakuru", "Udupi", "Hassan", "Raichur",
      "Bidar", "Kolar", "Chikkamagaluru", "Mandya", "Gadag",
      "Bagalkot", "Chitradurga", "Haveri", "Karwar", "Ramanagara"
    ]
  },
  {
    slug: "kerala",
    nameEn: "Kerala",
    nameHi: "केरल",
    region: "South",
    majorRailHub: "Ernakulam (ERS) / Thiruvananthapuram (TVC) / Kozhikode",
    majorAirport: "Cochin (COK) / Trivandrum (TRV) / Calicut (CCJ)",
    approxDistanceKm: "2,760 km",
    cities: [
      "Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam",
      "Kannur", "Alappuzha", "Kottayam", "Palakkad", "Malappuram",
      "Manjeri", "Thalassery", "Kasaragod", "Pathanamthitta", "Ponnani",
      "Perinthalmanna", "Vatakara", "Kanhangad", "Muvattupuzha", "Changanassery",
      "Guruvayur", "Idukki", "Kalpetta", "Tirur", "Neyyattinkara"
    ]
  },
  {
    slug: "madhya-pradesh",
    nameEn: "Madhya Pradesh",
    nameHi: "मध्य प्रदेश",
    region: "Central",
    majorRailHub: "Bhopal (BPL) / Indore (INDB) / Jabalpur (JBP) / Gwalior",
    majorAirport: "Indore (IDR) / Bhopal (BHO) / Jabalpur (JLR)",
    approxDistanceKm: "900 km",
    cities: [
      "Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain",
      "Sagar", "Satna", "Rewa", "Ratlam", "Dewas",
      "Khandwa", "Burhanpur", "Chhindwara", "Guna", "Shivpuri",
      "Vidisha", "Mandsaur", "Neemuch", "Singrauli", "Katni",
      "Morena", "Bhind", "Betul", "Sehore", "Narmadapuram",
      "Damoh", "Khargone", "Barwani", "Pithampur", "Maihar"
    ]
  },
  {
    slug: "maharashtra",
    nameEn: "Maharashtra",
    nameHi: "महाराष्ट्र",
    region: "West",
    majorRailHub: "Mumbai CSMT / Pune (PUNE) / Nagpur (NGP) / Nashik",
    majorAirport: "Mumbai (BOM) / Pune (PNQ) / Nagpur (NAG)",
    approxDistanceKm: "1,620 km",
    cities: [
      "Mumbai", "Pune", "Nagpur", "Thane", "Navi Mumbai",
      "Nashik", "Chhatrapati Sambhajinagar", "Kolhapur", "Solapur", "Amravati",
      "Nanded", "Sangli", "Jalgaon", "Akola", "Latur",
      "Ahmednagar", "Satara", "Ratnagiri", "Chandrapur", "Dhule",
      "Wardha", "Yavatmal", "Beed", "Parbhani", "Panvel",
      "Kalyan", "Dombivli", "Vasai-Virar", "Pimpri-Chinchwad", "Ichalkaranji"
    ]
  },
  {
    slug: "manipur",
    nameEn: "Manipur",
    nameHi: "मणिपुर",
    region: "Northeast",
    majorRailHub: "Jiribam / Dimapur / Guwahati (GHY)",
    majorAirport: "Bir Tikendrajit International Airport, Imphal (IMF)",
    approxDistanceKm: "2,240 km",
    cities: [
      "Imphal", "Thoubal", "Kakching", "Bishnupur", "Churachandpur",
      "Ukhrul", "Senapati", "Tamenglong", "Chandel", "Jiribam",
      "Moreh", "Kangpokpi", "Nambol", "Lilong", "Mayang Imphal",
      "Wangjing", "Sugnu", "Moirang", "Andro", "Pherzawl"
    ]
  },
  {
    slug: "meghalaya",
    nameEn: "Meghalaya",
    nameHi: "मेघालय",
    region: "Northeast",
    majorRailHub: "Guwahati (GHY)",
    majorAirport: "Shillong Airport (SHL) / Guwahati Airport (GAU)",
    approxDistanceKm: "1,940 km",
    cities: [
      "Shillong", "Tura", "Jowai", "Nongpoh", "Williamnagar",
      "Baghmara", "Nongstoin", "Mairang", "Khliehriat", "Resubelpara",
      "Sohra", "Dawki", "Mawlai", "Pynursla", "Amlarem",
      "Cherrapunji", "Umsning", "Mawphlang", "Mawkyrwat", "Mahendraganj"
    ]
  },
  {
    slug: "mizoram",
    nameEn: "Mizoram",
    nameHi: "मिजोरम",
    region: "Northeast",
    majorRailHub: "Bairabi / Silchar (SCL)",
    majorAirport: "Lengpui Airport, Aizawl (AJL)",
    approxDistanceKm: "2,280 km",
    cities: [
      "Aizawl", "Lunglei", "Champhai", "Kolasib", "Serchhip",
      "Lawngtlai", "Mamit", "Saitual", "Khawzawl", "Hnahthial",
      "Tlabung", "Bairabi", "Sairang", "Zawlnuam", "Vairengte",
      "Darlawn", "Thenzawl", "North Vanlaiphai", "West Phaileng"
    ]
  },
  {
    slug: "nagaland",
    nameEn: "Nagaland",
    nameHi: "नागालैंड",
    region: "Northeast",
    majorRailHub: "Dimapur (DMV)",
    majorAirport: "Dimapur Airport (DMU)",
    approxDistanceKm: "2,110 km",
    cities: [
      "Dimapur", "Kohima", "Mokokchung", "Tuensang", "Wokha",
      "Zunheboto", "Mon", "Phek", "Kiphire", "Longleng",
      "Peren", "Chumoukedima", "Niuland", "Tseminyu", "Shamator",
      "Noklak", "Jalukie", "Pfutsero", "Medziphema", "Bhandari"
    ]
  },
  {
    slug: "odisha",
    nameEn: "Odisha",
    nameHi: "ओडिशा",
    region: "East",
    majorRailHub: "Bhubaneswar (BBS) / Cuttack (CTC) / Rourkela (ROU)",
    majorAirport: "Biju Patnaik International Airport, Bhubaneswar (BBI)",
    approxDistanceKm: "1,690 km",
    cities: [
      "Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur",
      "Puri", "Balasore", "Bhadrak", "Baripada", "Jharsuguda",
      "Jeypore", "Koraput", "Angul", "Dhenkanal", "Kendujhar",
      "Rayagada", "Bargarh", "Paradeep", "Sundargarh", "Balangir",
      "Bhawanipatna", "Nayagarh", "Jajpur", "Talcher", "Phulbani"
    ]
  },
  {
    slug: "punjab",
    nameEn: "Punjab",
    nameHi: "पंजाब",
    region: "North",
    majorRailHub: "Ludhiana (LDH) / Amritsar (ASR) / Jalandhar (JUC)",
    majorAirport: "Amritsar (ATQ) / Chandigarh (IXC)",
    approxDistanceKm: "330 km",
    cities: [
      "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda",
      "Mohali", "Pathankot", "Hoshiarpur", "Moga", "Firozpur",
      "Batala", "Kapurthala", "Sangrur", "Barnala", "Faridkot",
      "Muktsar", "Gurdaspur", "Abohar", "Malerkotla", "Khanna",
      "Rajpura", "Phagwara", "Nawanshahr", "Rupnagar", "Tarn Taran"
    ]
  },
  {
    slug: "rajasthan",
    nameEn: "Rajasthan",
    nameHi: "राजस्थान",
    region: "West",
    majorRailHub: "Jaipur (JP) / Jodhpur (JU) / Udaipur (UDZ) / Kota",
    majorAirport: "Jaipur (JAI) / Udaipur (UDR) / Jodhpur (JDH)",
    approxDistanceKm: "580 km",
    cities: [
      "Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer",
      "Bikaner", "Alwar", "Bharatpur", "Sikar", "Sri Ganganagar",
      "Bhilwara", "Pali", "Barmer", "Jaisalmer", "Chittorgarh",
      "Tonk", "Beawar", "Kishangarh", "Hanumangarh", "Jhunjhunu",
      "Nagaur", "Bundi", "Dausa", "Sawai Madhopur", "Banswara",
      "Dholpur", "Churu", "Mount Abu", "Nathdwara", "Makrana"
    ]
  },
  {
    slug: "sikkim",
    nameEn: "Sikkim",
    nameHi: "सिक्किम",
    region: "Northeast",
    majorRailHub: "New Jalpaiguri (NJP)",
    majorAirport: "Pakyong (PYG) / Bagdogra (IXB)",
    approxDistanceKm: "1,560 km",
    cities: [
      "Gangtok", "Namchi", "Gyalshing", "Mangan", "Singtam",
      "Rangpo", "Jorethang", "Soreng", "Ravangla", "Pakyong",
      "Rhenock", "Nayabazar", "Pelling", "Yuksom", "Chungthang",
      "Lachung", "Lachen", "Kaluk", "Tashiding", "Legship"
    ]
  },
  {
    slug: "tamil-nadu",
    nameEn: "Tamil Nadu",
    nameHi: "तमिलनाडु",
    region: "South",
    majorRailHub: "MGR Chennai Central (MAS) / Coimbatore (CBE) / Madurai",
    majorAirport: "Chennai (MAA) / Coimbatore (CJB) / Madurai (IXM)",
    approxDistanceKm: "2,450 km",
    cities: [
      "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem",
      "Tiruppur", "Erode", "Tirunelveli", "Vellore", "Thanjavur",
      "Dindigul", "Thoothukudi", "Nagercoil", "Kanchipuram", "Karur",
      "Namakkal", "Hosur", "Cuddalore", "Sivakasi", "Kumbakonam",
      "Tiruvannamalai", "Pollachi", "Ramanathapuram", "Krishnagiri", "Ooty",
      "Kodaikanal", "Rameswaram", "Chengalpattu", "Villupuram", "Tenkasi"
    ]
  },
  {
    slug: "telangana",
    nameEn: "Telangana",
    nameHi: "तेलंगाना",
    region: "South",
    majorRailHub: "Secunderabad (SC) / Hyderabad (HYB) / Warangal (WL)",
    majorAirport: "Rajiv Gandhi International Airport, Hyderabad (HYD)",
    approxDistanceKm: "1,740 km",
    cities: [
      "Hyderabad", "Warangal", "Karimnagar", "Nizamabad", "Khammam",
      "Ramagundam", "Mahbubnagar", "Nalgonda", "Adilabad", "Siddipet",
      "Suryapet", "Miryalaguda", "Jagtial", "Mancherial", "Kothagudem",
      "Sangareddy", "Medak", "Kamareddy", "Bodhan", "Mahabubabad",
      "Wanaparthy", "Gadwal", "Vikarabad", "Bhongir", "Tandur"
    ]
  },
  {
    slug: "tripura",
    nameEn: "Tripura",
    nameHi: "त्रिपुरा",
    region: "Northeast",
    majorRailHub: "Agartala (AGTL)",
    majorAirport: "Maharaja Bir Bikram Airport, Agartala (IXA)",
    approxDistanceKm: "2,320 km",
    cities: [
      "Agartala", "Udaipur", "Dharmanagar", "Kailashahar", "Belonia",
      "Khowai", "Ambassa", "Sabroom", "Sonamura", "Bishalgarh",
      "Teliamura", "Kumarghat", "Amarpur", "Jirania", "Melaghar",
      "Kamalpur", "Panisagar", "Santirbazar", "Ranirbazar", "Jampuijala"
    ]
  },
  {
    slug: "uttar-pradesh",
    nameEn: "Uttar Pradesh",
    nameHi: "उत्तर प्रदेश",
    region: "North",
    majorRailHub: "Lucknow (LKO) / Kanpur (CNB) / Varanasi (BSB) / Ghaziabad",
    majorAirport: "Lucknow (LKO) / Varanasi (VNS) / IGI Delhi (DEL)",
    approxDistanceKm: "420 km",
    cities: [
      "Lucknow", "Kanpur", "Noida", "Greater Noida", "Ghaziabad",
      "Agra", "Varanasi", "Prayagraj", "Meerut", "Gorakhpur",
      "Bareilly", "Aligarh", "Moradabad", "Saharanpur", "Jhansi",
      "Mathura", "Vrindavan", "Ayodhya", "Firozabad", "Muzaffarnagar",
      "Rampur", "Shahjahanpur", "Etawah", "Bulandshahr", "Hapur",
      "Bijnor", "Sultanpur", "Mirzapur", "Rae Bareli", "Jaunpur"
    ]
  },
  {
    slug: "uttarakhand",
    nameEn: "Uttarakhand",
    nameHi: "उत्तराखंड",
    region: "North",
    majorRailHub: "Haridwar (HW) / Dehradun (DDN) / Kathgodam (KGM)",
    majorAirport: "Jolly Grant Airport, Dehradun (DED) / Pantnagar (PGH)",
    approxDistanceKm: "120 km",
    cities: [
      "Dehradun", "Haridwar", "Rishikesh", "Haldwani", "Roorkee",
      "Rudrapur", "Kashipur", "Nainital", "Almora", "Ranikhet",
      "Pithoragarh", "Kotdwar", "Pauri", "Srinagar", "Mussoorie",
      "Ramnagar", "Vikasnagar", "Khatima", "Champawat", "Bageshwar",
      "Uttarkashi", "Tehri", "Rudraprayag", "Joshimath", "Lansdowne"
    ]
  },
  {
    slug: "west-bengal",
    nameEn: "West Bengal",
    nameHi: "पश्चिम बंगाल",
    region: "East",
    majorRailHub: "Howrah (HWH) / Sealdah (SDAH) / New Jalpaiguri (NJP)",
    majorAirport: "Kolkata (CCU) / Bagdogra (IXB)",
    approxDistanceKm: "1,480 km",
    cities: [
      "Kolkata", "Howrah", "Siliguri", "Durgapur", "Asansol",
      "Bardhaman", "Kharagpur", "Haldia", "Darjeeling", "Jalpaiguri",
      "Malda", "Cooch Behar", "Baharampur", "Krishnanagar", "Midnapore",
      "Bankura", "Purulia", "Raniganj", "Raiganj", "Alipurduar",
      "Balurghat", "Srirampur", "Chandannagar", "Barrackpore", "Kalyani",
      "Barasat", "Tamluk", "Contai", "Bolpur", "Bishnupur"
    ]
  }
];

function slugifyName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Track used slugs so duplicate city names across different states (e.g. Bilaspur in HP vs CG) get clean unique slugs
export function buildAllIndiaCityList(existingPrioritySlugs: Set<string>): CityData[] {
  const result: CityData[] = [];
  const usedSlugs = new Set<string>(existingPrioritySlugs);

  // Build quick lookup of RAW_TOP_95_CITIES by lowercase name
  const top95ByName = new Map(RAW_TOP_95_CITIES.map(c => [c.nameEn.toLowerCase(), c]));

  for (const state of ALL_INDIA_STATES) {
    for (const cityName of state.cities) {
      const baseSlug = 'from-' + slugifyName(cityName);

      // If this slug was already provided by CHHATTISGARH_CITIES (5 handcrafted cities) and state is Chhattisgarh, skip duplicating
      if (existingPrioritySlugs.has(baseSlug) && state.slug === 'chhattisgarh') {
        continue;
      }

      // If slug is already taken by another state (e.g. Bilaspur HP vs CG, Udaipur TR vs RJ, Srinagar UK vs JK), suffix with state
      let finalSlug = baseSlug;
      if (usedSlugs.has(finalSlug)) {
        finalSlug = `${baseSlug}-${state.slug}`;
      }
      if (usedSlugs.has(finalSlug)) {
        continue; // avoid exact duplicate within same state
      }
      usedSlugs.add(finalSlug);

      // If city is in RAW_TOP_95_CITIES and this is its primary state, use that rich metadata
      const topMeta = top95ByName.get(cityName.toLowerCase());
      if (topMeta && finalSlug === baseSlug) {
        result.push(buildCityData(topMeta, RAW_TOP_95_CITIES));
      } else {
        // Generate full CityData using state hub metadata
        const generated = buildCityData(
          {
            nameEn: cityName,
            nameHi: cityName,
            state: state.nameEn,
            railStation: `${cityName} / ${state.majorRailHub}`,
            airport: state.majorAirport,
            distanceKm: state.approxDistanceKm,
            region: state.region
          },
          RAW_TOP_95_CITIES
        );
        // Ensure exact slug is preserved
        generated.slug = finalSlug;
        result.push(generated);
      }
    }
  }

  return result;
}

export function getStateBySlug(stateSlug: string): StateSiloConfig | undefined {
  return ALL_INDIA_STATES.find(s => s.slug === stateSlug);
}

export function getCitiesForState(state: StateSiloConfig, allCities: CityData[]): CityData[] {
  return allCities.filter(c => c.stateParent.toLowerCase() === state.nameEn.toLowerCase());
}
