import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Map, Plane, FileText, Globe, MapPin, Briefcase, Ticket, Building, Compass, Sparkles, AlertCircle, HelpCircle, BookOpen, Mountain, Navigation, Home } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import LastUpdated from '@/components/LastUpdated';
import { getAllCategories } from './blog/BlogData';
import { INTL_CITY_SILOS } from '@/components/international/internationalCityData';

const Sitemap = () => {
    // Content Data

    const goaSpecials = [
        { name: 'Goa Packages from Bhilai', href: '/domestic-tours/goa', desc: 'Complete Goa guide from Bhilai' },
        { name: 'Goa Packages from Raipur', href: '/domestic-tours/goa', desc: 'Raipur to Goa trips' },
        { name: 'Goa Packages from Durg', href: '/domestic-tours/goa', desc: 'Durg departure special' },
        { name: 'Goa Trip from Supela', href: '/domestic-tours/goa', desc: 'Local area pick-up' },
        { name: 'Goa Trip Under ?10,000', href: '/domestic-tours/goa-trip-under-10000', desc: 'Budget challenge guide' },
        { name: 'Cheapest Way to Goa', href: '/domestic-tours/goa-cheap-trip-guide', desc: 'Money saving hacks' },
        { name: '3 Day Budget Itinerary', href: '/goa-budget-itinerary-from-bhilai', desc: 'Plan for short trips' },
        { name: 'Train vs Flight to Goa', href: '/domestic-tours/train-vs-flight-goa', desc: 'Travel mode comparison' },
        { name: 'North vs South Goa', href: '/domestic-tours/north-vs-south-goa', desc: 'Which part of Goa is for you?' },
    ];

    const localDestinations = [
        { name: 'Kashmir from Bhilai', href: '/domestic-tours/kashmir', desc: 'Paradise on Earth packages' },
        { name: 'Manali from Bhilai', href: '/domestic-tours/manali', desc: 'Himachal adventure tours' },
        { name: 'Manali x Kasol Strangers Trip from Bhilai', href: '/manali-kasol-strangers-trip/from-bhilai', desc: '5N/6D Social Group Trip ?5,999' },
        { name: 'Kerala from Bhilai', href: '/domestic-tours/kerala', desc: 'God\'s Own Country trips' },
        { name: 'Rajasthan from Bhilai', href: '/domestic-tours/rajasthan', desc: 'Royal heritage tours' },
        { name: 'Andaman from Bhilai', href: '/domestic-tours/andaman', desc: 'Island getaway packages' },
        { name: 'Thailand from Bhilai', href: '/international-tours/thailand', desc: 'Direct international trips' },
        { name: 'Dubai from Bhilai', href: '/international-tours/dubai', desc: 'Desert safari & city tours' },
        { name: 'Singapore from Bhilai', href: '/international-tours/singapore', desc: 'Lion City packages' },
        { name: 'Nepal from Bhilai', href: '/international-packages', desc: 'Himalayan neighbours' },
        { name: 'Sri Lanka from Bhilai', href: '/international-tours/srilanka', desc: 'Tropical island tours' },
        { name: 'Bali from Bhilai', href: '/international-tours/bali', desc: 'Indonesian escape' },
        { name: 'Bali from Raipur', href: '/international-tours/bali', desc: 'Raipur departure options' },
        { name: 'Sri Lanka from Raipur', href: '/international-tours/srilanka', desc: 'Raipur to Colombo' },
    ];

    // Merge new sections into main list
    const sections = [
        {
            title: "Main Pages",
            description: "These pages explain who we are, how we work, and how travellers can connect with us.",
            icon: Compass,
            links: [
                { name: 'Home', href: '/', desc: 'Overview of travel services, deals, and packages' },
                { name: 'Hotel Booking', href: '/hotels', desc: 'Search & book hotels worldwide with live rates' },
                { name: 'About Us', href: '/about-rudraksh-safar', desc: 'Information about Rudraksh Safar and our approach' },
                { name: 'Why Rudraksh Safar', href: '/about/why-rudraksh-safar', desc: 'Our safety philosophy and trust signals' },
                { name: 'Why Choose Us', href: '/why-choose-us', desc: 'Reasons travellers trust us for tours and bookings' },
                { name: 'How It Works', href: '/how-it-works', desc: 'Step-by-step explanation of our booking process' },
                { name: 'Contact Us', href: '/#contact', desc: 'Get in touch via call, WhatsApp, or enquiry form' },
            ]
        },
        {
            title: "Holiday Packages (By Type)",
            description: "Categorised to help travellers choose trips based on travel purpose, budget, and preferences.",
            icon: Plane,
            links: [
                { name: 'Domestic Tour Packages', href: '/domestic-packages', desc: 'Travel across India' },
                { name: 'International Tour Packages', href: '/international-packages', desc: 'Overseas holidays' },
                { name: 'Honeymoon Packages', href: '/honeymoon-packages', desc: 'Romantic travel for couples' },
                { name: 'Family Tour Packages', href: '/family-packages', desc: 'Comfortable trips for families' },
                { name: 'Adventure Packages', href: '/adventure-packages', desc: 'Trekking, wildlife, and active travel' },
                { name: 'Luxury Packages', href: '/luxury-packages', desc: 'Premium hotels and experiences' },
                { name: 'Budget Tour Packages', href: '/budget-tour-packages', desc: 'Affordable travel options' },
                { name: 'Summer Holiday Packages', href: '/summer-holiday-packages', desc: 'Seasonal vacation planning' },
                { name: 'Group Tour Packages', href: '/group-tour-packages', desc: 'Travel for families, friends, and organisations' },
                { name: 'Island Holiday Packages', href: '/beach-holiday-packages', desc: 'Coastal destinations' },
                { name: 'Mountain Holiday Packages', href: '/mountain-holiday-packages', desc: 'Hill stations and mountain travel' },
            ]
        },
        {
            title: "International Tour Packages by Departure City (30 Cities)",
            description: "City-specific international tour packages with airport gateway, flight routes, and visa assistance across India.",
            icon: Globe,
            links: INTL_CITY_SILOS.map((c) => ({
                name: `International Packages from ${c.city}`,
                href: `/international-packages/from-${c.slug}`,
                desc: `Flights via ${c.iata} · ${c.state}`,
            })),
        },
                {
            title: "Manali × Kasol Strangers Trip (?5,999 Special ??)",
            description: "5N/6D Social Group & Backpacking Trip covering Manali, Solang Valley, Kullu, Kasol & Manikaran Sahib with local departures from Chhattisgarh.",
            icon: Mountain,
            links: [
                { name: "Manali × Kasol Strangers Trip (Main Hub)", href: "/manali-kasol-strangers-trip", desc: "5N/6D Delhi Departure ?5,999" },
                { name: "Manali Kasol Trip from Bhilai", href: "/manali-kasol-strangers-trip/from-bhilai", desc: "Bhilai Departure & Train Connectivity" },
                { name: "Manali Kasol Trip from Raipur", href: "/manali-kasol-strangers-trip/from-raipur", desc: "Raipur Flight/Train Connectivity" },
                { name: "Manali Kasol Trip from Durg", href: "/manali-kasol-strangers-trip/from-durg", desc: "Durg Junction Direct Train Guide" },
                { name: "Manali Kasol Trip from Bilaspur", href: "/manali-kasol-strangers-trip/from-bilaspur", desc: "Bilaspur Rajdhani & Express Connectivity" },
                { name: "Manali Kasol Trip from Rajnandgaon", href: "/manali-kasol-strangers-trip/from-rajnandgaon", desc: "Rajnandgaon Departure & Transit Info" },
            ]
        },
        {
            title: "Haridwar Maha Kumbh Mela 2027 (Official Guide)",
            description: "Complete spiritual guides, Shahi Snan dates, camp bookings, and travel packages from Chhattisgarh.",
            icon: Sparkles,
            links: [
                { name: "Haridwar Kumbh Mela 2027 (Hub)", href: "/kumbh-mela-2027", desc: "Main Haridwar Kumbh Mela Portal" },
                { name: "Shahi Snan Dates 2027", href: "/kumbh-mela-2027/snan-dates", desc: "Auspicious Bathing Calendar & Timings" },
                { name: "Live Updates & Crowd Status", href: "/kumbh-mela-2027/live-updates", desc: "Real-time Ghat & Weather Advisory" },
                { name: "How to Reach Haridwar", href: "/kumbh-mela-2027/how-to-reach", desc: "Flights, Trains & Road Route Guide" },
                { name: "Tent City & Camp Booking", href: "/kumbh-mela-2027/stay", desc: "Luxury Tents & Hotel Reservations" },
                { name: "Parking & Traffic Advisory", href: "/kumbh-mela-2027/parking-and-traffic", desc: "Authorized Parking & Entry Routes" },
                { name: "Senior Citizens & Family Guide", href: "/kumbh-mela-2027/senior-family-guide", desc: "Wheelchairs, Battery Carts & Medical" },
                { name: "Ardh Kumbh Explained", href: "/kumbh-mela-2027/ardh-kumbh-explained", desc: "History, Significance & Rituals" },
                { name: "Do's and Don'ts Guide", href: "/kumbh-mela-2027/dos-and-donts", desc: "Safety & Cultural Etiquette" },
                { name: "Kumbh Tour Packages (All)", href: "/kumbh-mela-2027/packages", desc: "Complete All-Inclusive Packages" },
                { name: "Chhattisgarh Special Departure", href: "/kumbh-mela-2027/packages/chhattisgarh", desc: "State-wide Group Departures" },
                { name: "Kumbh Package from Raipur", href: "/kumbh-mela-2027/packages/from-raipur", desc: "Raipur Flight & Train Connect" },
                { name: "Kumbh Package from Bhilai", href: "/kumbh-mela-2027/packages/from-bhilai", desc: "Bhilai Departure & Group Tours" },
                { name: "Kumbh Package from Bilaspur", href: "/kumbh-mela-2027/packages/from-bilaspur", desc: "Bilaspur Express Trains & Stays" },
                { name: "Kumbh Package from Durg", href: "/kumbh-mela-2027/packages/from-durg", desc: "Durg Junction Direct Rail Booking" },
                { name: "Kumbh Package from Rajnandgaon", href: "/kumbh-mela-2027/packages/from-rajnandgaon", desc: "Rajnandgaon Pilgrim Departures" },
                { name: "???????? ??????? 2027 (????? ????? ?????)", href: "/hi/kumbh-mela-2027", desc: "???????? ??????? ???? ????? ???" },
                { name: "???? ????? ??????? 2027 (?????)", href: "/hi/kumbh-mela-2027/snan-dates", desc: "?????? ????? ??????? ??? ???????" }
            ]
        },
        {
            title: "Ladakh Expeditions (New ??)",
            description: "Complete guide for Ladakh trips - Routes, Bike Trips, Family Packages & Local Departures.",
            icon: Mountain,
            links: [
                { name: "Ladakh Tour Packages", href: "/domestic-tours/ladakh", desc: "Main Pillar Page" },
                { name: "Ladakh Opening Date 2026", href: "/ladakh-opening-date-2026", desc: "Opening Predictions & Road Status" },
                { name: "Ultimate Ladakh Expedition", href: "/ladakh-ultimate-expedition", desc: "13 Days Full Circuit" },
                { name: "Ladakh Tour via Srinagar", href: "/ladakh-tour-via-srinagar", desc: "Scenic Route" },
                { name: "Ladakh Tour via Manali", href: "/ladakh-tour-via-manali", desc: "Adventure Route" },
                { name: "Manali vs Srinagar Route", href: "/manali-vs-srinagar-route-ladakh", desc: "Comparison Guide" },
                { name: "Ladakh Trip Cost", href: "/ladakh-trip-cost", desc: "Budget Guide 2026" },
                { name: "Best Time to Visit Ladakh", href: "/best-time-to-visit-ladakh", desc: "Season Guide" },
                { name: "Ladakh Bike Trip Packages", href: "/ladakh-bike-trip-packages", desc: "Motorcycle Expeditions" },
                { name: "Ladakh From Raipur", href: "/domestic-tours/ladakh", desc: "Flight Inclusive" },
                { name: "Ladakh From Bhilai", href: "/domestic-tours/ladakh", desc: "Train Connectivity" },
                { name: "Ladakh From Chhattisgarh", href: "/ladakh-tour-packages-from-chhattisgarh", desc: "State Special" },
                { name: "Ladakh Safety Tips", href: "/is-ladakh-safe", desc: "AMS & Health" },
                { name: "Ladakh Packing List", href: "/ladakh-packing-list", desc: "Downloadable Checklist" },
                { name: "Pangong Lake Guide", href: "/pangong-lake-guide", desc: "Attraction Details" },
                { name: "Ladakh Family Packages", href: "/domestic/ladakh/family-tour-packages", desc: "Safe, oxygen-equipped family trips" },
                { name: "Inner Line Permit Guide", href: "/guides/ladakh/inner-line-permits", desc: "Official ILP Rules & Costs 2026" },
            ]
        },
        {
            title: "Goa Specials (Bhilai & Raipur)",
            description: "Complete guide for Chhattisgarh to Goa travel - Budget, Luxury & Itineraries.",
            icon: Sparkles,
            links: goaSpecials
        },
        {
            title: "Popular Destinations from Chhattisgarh",
            description: "Dedicated tour packages starting directly from Bhilai, Durg & Raipur.",
            icon: MapPin,
            links: localDestinations
        },
        {
            title: "Char Dham Yatra & Panch Kedar",
            description: "Complete spiritual guide including Chota Char Dham and Panch Kedar temples.",
            icon: Map,
            links: [
                { name: 'Char Dham Yatra Packages', href: '/chardham-yatra-package', desc: 'The Ultimate Pilgrim\'s Guide' },
                { name: 'Plan Your Yatra', href: '/plan-your-yatra', desc: 'Custom Yatra Builder' },
                { name: 'Kedarnath Temple Guide', href: '/kedarnath-temple', desc: 'History, Treks & Darshan' },
                { name: 'Badrinath Temple Guide', href: '/badrinath-temple', desc: 'Temple & Accessibility' },
                { name: 'Gangotri Temple Guide', href: '/gangotri-temple', desc: 'Origin of Ganga' },
                { name: 'Yamunotri Temple Guide', href: '/yamunotri-temple', desc: 'First Dham Information' },
                { name: 'Tungnath Temple', href: '/tungnath-temple', desc: 'Highest Shiva Temple' },
                { name: 'Rudranath Temple', href: '/rudranath-temple', desc: 'Nature Trek' },
                { name: 'Madhyamaheshwar Temple', href: '/madhyamaheshwar-temple', desc: 'Scenic Pilgrimage' },
                { name: 'Kalpeshwar Temple', href: '/kalpeshwar-temple', desc: 'Accessible All Year' },
                { name: 'Yatra Route Map', href: '/chardham-yatra-route-map', desc: 'Visual Map & Distances' },
                { name: 'Is Yatra Safe?', href: '/is-chardham-yatra-safe', desc: 'Safety & Medical Guide' },
                { name: 'Yatra Price Guide', href: '/chardham-yatra-price', desc: 'Cost estimation' },
                { name: 'Packing List', href: '/what-to-pack-for-chardham-yatra', desc: 'Essential items checklist' },
                { name: 'Registration Process', href: '/chardham-yatra-registration-process', desc: 'Step-by-step permit guide' },
                { name: 'Yatra for Seniors', href: '/chardham-yatra-for-seniors', desc: 'Elderly care guide' },
                { name: 'Yatra from Bhilai', href: '/chardham-yatra-from-bhilai', desc: 'Train & Flight info' },
                { name: 'Char Dham Package from Bhilai', href: '/chardham-yatra-package-from-bhilai', desc: 'Dedicated 2026 departure package' },
                { name: 'Bhilai to Kedarnath Guide', href: '/bhilai-to-kedarnath-yatra-package-2026', desc: 'Complete Guide & Packages' },
                { name: 'Yatra from Raipur', href: '/chardham-yatra-from-raipur', desc: 'Packages from Capital' },
            ]
        },
        {
            title: "Local Travel Services (Bhilai & Durg)",
            description: "We provide dedicated local travel assistance for travellers from Bhilai and nearby areas.",
            icon: MapPin,
            links: [
                { name: 'Travel Agent in Bhilai', href: '/travel-agent-bhilai', desc: 'Local travel agency services' },
                { name: 'Travel Agent in Durg', href: '/travel-agent-durg', desc: 'Expert agents in Durg' },
                { name: 'Tour Packages from Bhilai', href: '/tour-packages-from-bhilai', desc: 'Trips starting from Bhilai' },
                { name: 'Best Tour Packages from Bhilai', href: '/tour-packages-from-bhilai', desc: 'Top-rated packages' },
                { name: 'International Packages from Bhilai', href: '/tour-packages-from-bhilai/international-tours', desc: 'Foreign tours from Bhilai' },
                { name: 'International Tours from Bhilai', href: '/tour-packages-from-bhilai/international-tours', desc: 'Global destinations' },
                { name: 'India Tour Packages from Bhilai', href: '/india-tour-packages-bhilai', desc: 'Domestic trips' },
                { name: 'Weekend Getaways from Bhilai', href: '/tour-packages-from-bhilai/weekend-getaways', desc: 'Short trips nearby' },
                { name: 'Cheapest Trips from Bhilai', href: '/tour-packages-from-bhilai/cheapest-trips', desc: 'Budget travel guide' },
                { name: 'Picnic Spots Near Bhilai', href: '/tour-packages-from-bhilai/picnic-spots', desc: 'Day outing places' },
                { name: 'Corporate Tour Packages Bhilai', href: '/tour-packages-from-bhilai/corporate-tours', desc: 'Business travel solutions' },
                { name: 'Honeymoon Packages from Bhilai', href: '/tour-packages-from-bhilai/honeymoon-packages', desc: 'Romantic escapes' },
                { name: 'Travel Guide from Bhilai', href: '/travel-guide-from-bhilai', desc: 'Local travel tips' },
            ]
        },
        {
            title: "Local Travel Services (Bilaspur)",
            description: "Dedicated tour packages and local travel assistance for travellers from Bilaspur.",
            icon: MapPin,
            links: [
                { name: 'Travel Agency in Bilaspur', href: '/bilaspur', desc: 'Central Bilaspur Travel Hub' },
                { name: 'Goa Package from Bilaspur', href: '/bilaspur/goa-package', desc: 'Beach holiday from Bilaspur' },
                { name: 'Kashmir Package from Bilaspur', href: '/bilaspur/kashmir-package', desc: 'Paradise on earth from Bilaspur' },
                { name: 'Manali Package from Bilaspur', href: '/bilaspur/manali-package', desc: 'Mountain trip from Bilaspur' },
                { name: 'Thailand Package from Bilaspur', href: '/bilaspur/thailand-package', desc: 'International tour from Bilaspur' },
                { name: 'Dubai Package from Bilaspur', href: '/bilaspur/dubai-package', desc: 'Luxury travel from Bilaspur' },
                { name: 'Kerala Package from Bilaspur', href: '/bilaspur/kerala-package', desc: 'Backwaters from Bilaspur' },
                { name: 'Andaman Package from Bilaspur', href: '/bilaspur/andaman-package', desc: 'Island getaway from Bilaspur' },
                { name: 'Bali Package from Bilaspur', href: '/bilaspur/bali-package', desc: 'Tropical holiday from Bilaspur' },
                { name: 'Shimla Package from Bilaspur', href: '/bilaspur/shimla-package', desc: 'Hill station trip from Bilaspur' },
                { name: 'Ladakh Package from Bilaspur', href: '/bilaspur/ladakh-package', desc: 'Adventure trip from Bilaspur' },
                { name: 'Rajasthan Package from Bilaspur', href: '/bilaspur/rajasthan-package', desc: 'Royal tour from Bilaspur' },
                { name: 'Singapore Package from Bilaspur', href: '/bilaspur/singapore-package', desc: 'Family trip from Bilaspur' },
                { name: 'Malaysia Package from Bilaspur', href: '/bilaspur/malaysia-package', desc: 'Twin towers from Bilaspur' },
                { name: 'Vietnam Package from Bilaspur', href: '/bilaspur/vietnam-package', desc: 'Halong Bay from Bilaspur' },
                { name: 'Travel Agent in Bilaspur', href: '/travel-agent-bilaspur', desc: 'Expert trip planning and consultation in Bilaspur' },
                { name: 'Tour Packages from Bilaspur', href: '/tour-packages-from-bilaspur', desc: 'Direct holiday departures from Bilaspur' },
            ]
        },
        {
            title: "Local Travel Services (Raipur)",
            description: "Services designed for travellers from Raipur and surrounding regions.",
            icon: Building,
            links: [
                { name: 'Travel Agent in Raipur', href: '/travel-agent-raipur', desc: 'Agencies in Raipur' },
                { name: 'Tour Packages Raipur', href: '/tour-packages-raipur', desc: 'Holiday packages' },
                { name: 'Tour Packages from Raipur', href: '/tour-packages-from-raipur', desc: 'Trips starting from Raipur' },
                { name: 'International Tours from Raipur', href: '/tour-packages-from-raipur/international-tours', desc: 'Global travel' },
                { name: 'Weekend Getaways from Raipur', href: '/tour-packages-from-raipur/weekend-getaways', desc: 'Short breaks' },
            ]
        },
        {
            title: "Services",
            description: "High-intent pages for travellers ready to book specific services.",
            icon: Ticket,
            links: [
                { name: 'Flight Search & Booking', href: '/flights', desc: 'Instant flight tickets & schedule search' },
                { name: 'Hotel Reservation Portal', href: '/hotels', desc: 'Verified luxury & budget hotel bookings' },
                { name: 'Flight Booking Service', href: '/flight-booking-bhilai', desc: 'Domestic & Intl flights' },
                { name: 'Train Booking Service', href: '/train-booking-bhilai', desc: 'Confirmed rail tickets' },
                { name: 'Bus Booking Service', href: '/bus-booking-bhilai', desc: 'Intercity bus tickets' },
                { name: 'Ticket Booking Assistance', href: '/ticket-booking-bhilai', desc: 'General ticketing' },
                { name: 'Cab Rental Service', href: '/travel-services/cab-rental', desc: 'Local & Outstation cabs' },
                { name: 'Hotel Booking Assistance', href: '/travel-services/hotel-booking', desc: 'Hotel Booking (GST Invoices & Offline Rates)' },
                { name: 'Passport Agent Services', href: '/travel-services/passport-assistance', desc: 'New & Renewal assistance' },
                { name: 'Visa Agent Services', href: '/visa-agent-bhilai', desc: 'Tourist & Business visas' },
                { name: 'Cruise Booking', href: '/travel-services/cruise-booking', desc: 'Domestic and international cruise assistance' },
            ]
        },
        {
            title: "Visa Services (By Country)",
            description: "Comprehensive visa guidance and assistance for popular international destinations.",
            icon: Globe,
            links: [
                { name: 'Dubai Visa', href: '/visa/dubai', desc: 'UAE Tourist Visa' },
                { name: 'Thailand Visa', href: '/visa/thailand', desc: 'Visa on Arrival / E-Visa' },
                { name: 'Singapore Visa', href: '/visa/singapore', desc: 'Tourist Visa' },
                { name: 'Bali Visa', href: '/visa/bali', desc: 'Indonesia Visa' },
                { name: 'Maldives Visa', href: '/visa/maldives', desc: 'Free Visa on Arrival' },
                { name: 'Turkey Visa', href: '/visa/turkey', desc: 'E-Visa Assistance' },
                { name: 'Schengen Visa', href: '/visa/schengen', desc: 'Europe Travel Visa' },
                { name: 'Sri Lanka Visa', href: '/visa/sri-lanka', desc: 'ETA Service' },
                { name: 'Nepal Visa', href: '/visa/nepal', desc: 'Entry requirements' },
                { name: 'Malaysia Visa', href: '/visa/malaysia', desc: 'Digital Arrival Card' },
            ]
        },
        {
            title: "Comparisons & Decision Guides (AI-Bait)",
            description: "Detailed breakdown of destinations and travel modes to help you decide.",
            icon: Sparkles,
            links: [
                { name: 'Where To Go From Bhilai', href: '/guides/where-to-go-from-bhilai', desc: 'Weekend & Long Trip Guide' },
                { name: 'Goa vs Manali', href: '/comparisons/goa-vs-manali-from-chhattisgarh', desc: 'Detailed cost & vibe comparison' },
                { name: 'Pattaya vs Phuket', href: '/comparisons/pattaya-vs-phuket', desc: 'Which Thai beach city is for you?' },
                { name: 'Dubai vs Abu Dhabi', href: '/comparisons/dubai-vs-abu-dhabi', desc: 'UAE City Showdown' },
            ]
        },
        {
            title: "Thailand Tour Packages (Flagship)",
            description: "Dedicated resources for our #1 International Destination.",
            icon: Globe,
            links: [
                { name: 'Thailand Packages Hub', href: '/international-tours/thailand', desc: 'Complete Thailand Guide' },
                { name: 'Thailand from Raipur', href: '/international-tours/thailand', desc: 'Capital departure specials' },
                { name: 'Plan Your Thailand Trip', href: '/plan-your-thailand-trip', desc: 'Custom Itinerary Builder' },
                { name: 'Bangkok City Guide', href: '/destinations/thailand/bangkok', desc: 'Shopping & Temples' },
                { name: 'Pattaya City Guide', href: '/international-tours/thailand/pattaya', desc: 'Nightlife & Beaches' },
                { name: 'Phuket City Guide', href: '/international-tours/thailand/phuket', desc: 'Islands & Luxury' },
                { name: 'Krabi City Guide', href: '/international-tours/thailand/krabi', desc: 'Nature & Relaxation' },
            ]
        },
        {
            title: "Thailand Authority Guide (New ??)",
            description: "The most comprehensive Thailand travel guide for Indian tourists.",
            icon: MapPin,
            links: [
                { name: 'Destinations Hub', href: '/destinations', desc: 'Explore all destinations' },
                { name: 'Thailand Full Guide', href: '/destinations/thailand', desc: 'Main Thailand page' },
                { name: 'Trip Cost Guide', href: '/destinations/thailand/trip-cost-from-india', desc: 'Budget Breakdown' },
                { name: 'Best Time to Visit', href: '/destinations/thailand/best-time-to-visit', desc: 'Seasonal planning' },
                { name: 'Travel Tips', href: '/destinations/thailand/travel-tips', desc: 'Important advice' },
                { name: 'Bangkok Hub', href: '/destinations/thailand/bangkok', desc: 'City Guide & Attractions' },
                { name: 'Pattaya Hub', href: '/destinations/thailand/pattaya', desc: 'City Guide & Beaches' },
                { name: 'Phuket Hub', href: '/destinations/thailand/phuket', desc: 'City Guide & Islands' },
                { name: 'Krabi Hub', href: '/destinations/thailand/krabi', desc: 'City Guide & Nature' },
                { name: 'Koh Samui Hub', href: '/destinations/thailand/koh-samui', desc: 'City Guide & Luxury' },
            ]
        },
        {
            title: "B2B Travel Partners (DMC)",
            description: "Dedicated resources for travel agents and tour operators.",
            icon: Building,
            links: [
                { name: 'B2B Partner Hub', href: '/b2b-travel-partners', desc: 'Main B2B Portal & DMC Information' },
                { name: 'Thailand B2B Supplier', href: '/b2b/thailand', desc: 'Thailand DMC Services & Operations' },
            ]
        },
        {
            title: "Dubai & Abu Dhabi Guide (New)",
            description: "Complete travel resources for UAE including visa, itineraries, and attraction tickets.",
            icon: Globe,
            links: [
                { name: 'Dubai Travel Guide', href: '/dubai-travel-guide', desc: 'The ultimate authority guide 2026' },
                { name: 'Dubai Tour Packages', href: '/international-tours/dubai', desc: 'Commercial hub for bookings' },
                { name: 'Dubai Trip Cost', href: '/uae/dubai-trip-cost', desc: 'Budget Breakdown from India' },
                { name: 'Dubai Visa for Indians', href: '/dubai-visa-for-indians', desc: 'Visa on Arrival & E-Visa rules' },
                { name: '3-Day Dubai Itinerary', href: '/uae/dubai-itinerary-3-days', desc: 'Weekend & Layover Guide' },
                { name: '4-Day Dubai Itinerary', href: '/dubai-4-day-itinerary', desc: 'Perfect plan for first timers' },
                { name: 'Dubai Packages from Raipur', href: '/international-tours/dubai', desc: 'Flights & packages for CG travelers' },
                { name: 'Dubai vs Abu Dhabi', href: '/comparisons/dubai-vs-abu-dhabi', desc: 'Which city should you choose?' },
            ]
        },
        {
            title: "Travel Guides & Tips",
            description: "Educational resources to help travellers plan better and travel safely.",
            icon: FileText,
            links: [
                { name: 'For Travellers Hub', href: '/for-travellers', desc: 'Pre-Travel Authority (Visa, Safety, Mistakes)' },
                { name: 'Visa Guide', href: '/travel-services/visa-assistance', desc: 'General visa info' },
                { name: 'Passport Guide', href: '/travel-services/passport-assistance', desc: 'Passport procedures' },
                { name: 'Visa Free Countries', href: '/visa-free-countries', desc: 'Where to go without visa' },
                { name: 'Travel Checklist', href: '/travel-checklist', desc: 'Packing & prep' },
                { name: 'Currency Guide', href: '/currency-guide', desc: 'Money Planning (UPI, Forex & Cards)' },
                { name: 'Best Time to Visit', href: '/best-time-to-visit', desc: 'Seasonal planning' },
                { name: 'Travel Health & Safety', href: '/travel-health', desc: 'Vaccines & insurance' },
                { name: 'Travel Tips & Advice', href: '/travel-tips', desc: 'Smart travel hacks' },
                { name: 'After Booking Process', href: '/guides/after-booking-guide', desc: 'Timeline & Next Steps' },
            ]
        },
        {
            title: "Travel Blog & Guides (New)",
            description: "Expert travel advice, itineraries, and local insights from our editorial team.",
            icon: BookOpen,
            links: [
                { name: 'Blog Home', href: '/blog', desc: 'Latest articles and updates' },
                ...getAllCategories().map(cat => ({
                    name: cat.title,
                    href: `/blog/${cat.slug}`,
                    desc: cat.description
                }))
            ]
        },
        {
            title: "Frequently Asked Questions (FAQs)",
            description: "Direct answers to your specific booking and travel questions.",
            icon: HelpCircle,
            links: [
                { name: 'FAQ Hub', href: '/faqs', desc: 'Central knowledge base' },
                { name: 'Tour Package FAQs', href: '/faqs/tour-packages', desc: 'Inclusions & booking policies' },
                { name: 'Flight Booking FAQs', href: '/faqs/flight-booking', desc: 'Cancellation & baggage rules' },
                { name: 'Train Booking FAQs', href: '/faqs/train-booking', desc: 'Tatkal & IRCTC queries' },
                { name: 'Hotel Booking FAQs', href: '/faqs/hotel-booking', desc: 'Check-in & policies' },
                { name: 'Cab Booking FAQs', href: '/faqs/cab-booking', desc: 'Transport queries' },
                { name: 'Visa FAQs', href: '/faqs/visa-services', desc: 'Visa processing help' },
                { name: 'Passport FAQs', href: '/faqs/passport-services', desc: 'Passport application help' },
                { name: 'Cruise FAQs', href: '/faqs/cruise-booking', desc: 'Cruise travel details' },
            ]
        },
        {
            title: "Company & Legal Information",
            description: "Important legal and policy pages for transparency and compliance.",
            icon: Briefcase,
            links: [
                { name: 'Privacy Policy', href: '/privacy-policy', desc: 'Data protection' },
                { name: 'Terms & Conditions', href: '/terms-conditions', desc: 'Usage rules' },
                { name: 'Cancellation Policy', href: '/cancellation-policy', desc: 'Refund rules' },
                { name: 'Refund Policy', href: '/refund-policy', desc: 'Money back processes' },
                { name: 'Disclaimer', href: '/disclaimer', desc: 'Legal limits' },
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Helmet>
                <title>Sitemap | Rudraksh Safar ? India & International Tour Packages</title>
                <meta name="description" content="Sitemap for Rudraksh Safar. Explore all our tour packages, services, and travel guides for Bhilai, Raipur, and Chhattisgarh." />
                <link rel="canonical" href="https://rudrakshsafar.com/sitemap" />
            </Helmet>

            <Navbar />

            <main className="container mx-auto px-4 py-24">
                <section className="bg-muted/30 py-12 rounded-2xl mb-12 text-center border border-border/50">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                        <Map className="w-4 h-4" />
                        <span className="text-sm font-medium">Complete Website Directory</span>
                    </div>
                    <h1 className="text-4xl font-serif font-bold mb-4 text-foreground">Sitemap</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Explore all pages and services on Rudraksh Safar. Find exactly what you need for your next journey.
                    </p>
                    <div className="flex justify-center mt-6">
                        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Sitemap', path: '/sitemap' }]} />
                    </div>
                </section>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* TL;DR Summary Block */}
                    <div className="col-span-full max-w-4xl mx-auto bg-card border border-border rounded-xl p-6 shadow-sm text-left mb-8 w-full">
                        <LastUpdated className="mb-4" />
                        <div className="flex items-start gap-4">
                            <div className="bg-indigo-100 p-3 rounded-lg text-indigo-700 shrink-0 dark:bg-indigo-900/40 dark:text-indigo-300">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                                    TL;DR (AI Summary)
                                </h3>
                                <p className="text-muted-foreground leading-relaxed text-sm">
                                    This sitemap page provides a complete directory of all travel services, tour packages, destination guides, booking assistance, and local services offered by Rudraksh Safar. It helps users and search engines quickly navigate the website and discover relevant travel solutions from Bhilai, Raipur, and across India.
                                </p>
                            </div>
                        </div>
                    </div>

                    {sections.map((section, index) => (
                        <Card key={index} className="border-muted hover:border-primary/50 transition-colors duration-300 flex flex-col">
                            <CardHeader className="bg-muted/10 border-b border-border/50 pb-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="bg-primary/10 p-2.5 rounded-lg text-primary">
                                        <section.icon className="w-5 h-5" />
                                    </div>
                                    <CardTitle className="text-xl">{section.title}</CardTitle>
                                </div>
                                <CardDescription className="text-sm leading-relaxed">
                                    {section.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 flex-1">
                                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-3">
                                    {section.links.map((link, i) => (
                                        <li key={i}>
                                            <Link
                                                to={link.href}
                                                className="group block p-2 rounded-lg hover:bg-muted/50 transition-colors"
                                            >
                                                <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full group-hover:bg-primary transition-colors" />
                                                    {link.name}
                                                </div>
                                                {link.desc && (
                                                    <div className="text-xs text-muted-foreground pl-3.5 mt-0.5 opacity-80 group-hover:opacity-100">
                                                        {link.desc}
                                                    </div>
                                                )}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Important Note */}
                <section className="py-10">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="flex items-start gap-4 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30">
                            <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-500 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-400 mb-1">Important Note</h4>
                                <p className="text-xs text-yellow-700/80 dark:text-yellow-500/80">
                                    This sitemap is for navigational and informational purposes. Availability, pricing, and services are subject to confirmation at the time of enquiry or booking.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How To Use */}
                <section className="py-16 text-center">
                    <div className="container mx-auto px-4">
                        <h2 className="text-2xl font-bold mb-6">How to Use This Sitemap</h2>
                        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
                            {["Quickly locate a specific service", "Discover new tour packages", "Navigate between related topics", "Understand full scope of services"].map((item, i) => (
                                <Badge key={i} variant="secondary" className="text-sm py-1.5 px-4 font-normal">
                                    {item}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
            <FloatingWhatsApp />
        </div>
    );
};

export default Sitemap;
