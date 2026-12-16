import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, Navigate, useParams } from "react-router-dom";

const UaeToDubaiRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/dubai/${slug}` : "/international-tours/dubai"} replace />;
};
import { ThemeProvider } from "./components/ThemeProvider";
import { CurrencyProvider } from "./contexts/CurrencyContext";
import ScrollToTop from "./components/ScrollToTop";
import SecurityProvider from "./components/SecurityProvider";
import PWAInstallPrompt from "./components/PWAInstallPrompt";
import AutoUpdateController from "./components/AutoUpdateController";
import StickyMobileCTA from "./components/StickyMobileCTA";
const Index = lazy(() => import("./pages/Index"));
import HomeRedesign from "./pages/HomeRedesign";
import { HotelsHub } from "./pages/HotelsHub";
import { HotelDetails } from "./pages/HotelDetails";
import { HotelSiloDispatcher } from "./pages/HotelSiloDispatcher";
import { Checkout } from './pages/Checkout';
import { BookingConfirmation } from './pages/BookingConfirmation';
const SearchExperience = lazy(() => import("./pages/SearchExperience"));
const FlightSearch = lazy(() => import("./pages/FlightSearch"));
import CookieConsent from "./components/CookieConsent";
import ScrollProgressBar from "./components/ScrollProgressBar";
import GlobalLoader from "./components/GlobalLoader"; // Fixed loader path
import HomeLoader from "./components/HomeLoader";
import GlobalError from "./components/GlobalError";
import GlobalSchema from "./components/seo/GlobalSchema";
import RouteBasedSchema from "./components/seo/RouteBasedSchema";
import { Bookings } from "./pages/Bookings";
const AuthorPage = lazy(() => import('./pages/blog/AuthorPage'));
const Contact = lazy(() => import('./pages/Contact'));
// Traveller Guide Pages

// Route-level code splitting (improves initial load on slow networks)
const DomesticPackages = lazy(() => import("./pages/DomesticPackages"));
const InternationalPackages = lazy(() => import("./pages/InternationalPackages"));

// Where To Go SEO Ecosystem (Phase 1 & 2)
const WhereToGoHub = lazy(() => import("./pages/where-to-go/WhereToGoHub"));
const AdventureSpots = lazy(() => import("./pages/where-to-go/AdventureSpots"));
const HiddenGems = lazy(() => import("./pages/where-to-go/HiddenGems"));
const HillsAndMountains = lazy(() => import("./pages/where-to-go/HillsAndMountains"));
const BeachDestinations = lazy(() => import("./pages/where-to-go/BeachDestinations"));
const UmlingLa = lazy(() => import("./pages/destinations/UmlingLa"));
const GurezValley = lazy(() => import("./pages/destinations/GurezValley"));
const UmlingLaBikeTrip = lazy(() => import("./pages/guides/UmlingLaBikeTrip"));

const LadakhMaster = lazy(() => import("./pages/domestic/ladakh/LadakhMaster"));
const FamilyTourPackages = lazy(() => import("./pages/domestic/ladakh/FamilyTourPackages"));
const InnerLinePermitGuide = lazy(() => import("./pages/guides/ladakh/InnerLinePermitGuide"));
const HoneymoonPackages = lazy(() => import("./pages/HoneymoonPackages"));
const FamilyPackages = lazy(() => import("./pages/FamilyPackages"));
const AdventurePackages = lazy(() => import("./pages/AdventurePackages"));
const LuxuryPackages = lazy(() => import("./pages/LuxuryPackages"));
const KashmirMaster = lazy(() => import("./pages/domestic/kashmir/KashmirMaster"));
const ManaliMaster = lazy(() => import("./pages/domestic/manali/ManaliMaster"));
const ManaliKasolStrangersTrip = lazy(() => import("./pages/domestic/manali/ManaliKasolStrangersTrip"));
const ManaliKasolCitySilo = lazy(() => import("./pages/domestic/manali/ManaliKasolCitySilo"));
const ManaliKasolStateSilo = lazy(() => import("./pages/domestic/manali/ManaliKasolStateSilo"));
const KeralaMaster = lazy(() => import("./pages/domestic/kerala/KeralaMaster"));
const ThailandMaster = lazy(() => import("./pages/international/thailand/ThailandMaster"));
const DubaiMaster = lazy(() => import("./pages/international/dubai/DubaiMaster"));
const SingaporeMaster = lazy(() => import('./pages/international/singapore/SingaporeMaster'));
const BaliMaster = lazy(() => import('./pages/international/bali/BaliMaster'));
const SriLankaMaster = lazy(() => import('./pages/international/srilanka/SriLankaMaster'));
const AndamanMaster = lazy(() => import('./pages/domestic/andaman/AndamanMaster'));
const GoaMaster = lazy(() => import('./pages/domestic/goa/GoaMaster'));
const PackageDetails = lazy(() => import("./pages/PackageDetails"));
const ForTravellers = lazy(() => import("./pages/ForTravellers"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Traveller Guide Pages
// Traveller Guide Pages - Moved to Services
const VisaGuide = lazy(() => import("./pages/services/VisaGuide"));
const PassportGuide = lazy(() => import("./pages/services/PassportGuide"));
const VisaFreeCountries = lazy(() => import("./pages/VisaFreeCountries"));
const TravelChecklist = lazy(() => import("./pages/TravelChecklist"));
const CurrencyGuide = lazy(() => import("./pages/CurrencyGuide"));
const BestTimeToVisit = lazy(() => import("./pages/BestTimeToVisit"));
const TravelHealth = lazy(() => import("./pages/TravelHealth"));
const TravelTips = lazy(() => import("./pages/TravelTips"));
const HotDeals = lazy(() => import("./pages/HotDeals"));
const DestinationContent = lazy(() => import("./pages/DestinationContent"));

// Visa Country Pages
const CountryVisaPage = lazy(() => import("./pages/visa/CountryVisaPage"));
const DubaiVisa = lazy(() => import("./pages/visa/DubaiVisa"));
const ThailandVisa = lazy(() => import("./pages/visa/ThailandVisa"));
const SingaporeVisa = lazy(() => import("./pages/visa/SingaporeVisa"));
const BaliVisa = lazy(() => import("./pages/visa/BaliVisa"));
const MaldivesVisa = lazy(() => import("./pages/visa/MaldivesVisa"));
const TurkeyVisa = lazy(() => import("./pages/visa/TurkeyVisa"));
const SchengenVisa = lazy(() => import("./pages/visa/SchengenVisa"));
const SriLankaVisa = lazy(() => import("./pages/visa/SriLankaVisa"));
const NepalVisa = lazy(() => import("./pages/visa/NepalVisa"));
const MalaysiaVisa = lazy(() => import("./pages/visa/MalaysiaVisa"));

// Legal Pages
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/legal/TermsConditions"));
const CancellationPolicy = lazy(() => import("./pages/legal/CancellationPolicy"));
const RefundPolicy = lazy(() => import("./pages/legal/RefundPolicy"));
const Disclaimer = lazy(() => import("./pages/legal/Disclaimer"));

// Local SEO Pages
const TravelAgentBhilai = lazy(() => import("./pages/local/TravelAgentBhilai"));
const VisaAgentBhilai = lazy(() => import("./pages/local/VisaAgentBhilai"));
const TourPackagesBhilai = lazy(() => import("./pages/local/TourPackagesBhilai"));
const IndiaPackagesBhilai = lazy(() => import("./pages/local/IndiaPackagesBhilai"));
const WeekendGetawaysBhilai = lazy(() => import("./pages/local/WeekendGetawaysBhilai"));
const TicketBookingBhilai = lazy(() => import("./pages/local/TicketBookingBhilai"));
const TrainBookingBhilai = lazy(() => import("./pages/local/TrainBookingBhilai"));
const FlightBookingBhilai = lazy(() => import("./pages/local/FlightBookingBhilai"));
const CheapestTripsFromBhilai = lazy(() => import("./pages/local/CheapestTripsFromBhilai"));
const BusBookingBhilai = lazy(() => import("./pages/local/BusBookingBhilai"));
const PicnicSpotsBhilai = lazy(() => import("./pages/local/PicnicSpotsBhilai"));
const WaterfallsNearBhilai = lazy(() => import("./pages/local/WaterfallsNearBhilai"));
const DamsAndLakesNearBhilai = lazy(() => import("./pages/local/DamsAndLakesNearBhilai"));
const HiddenGemsChhattisgarh = lazy(() => import("./pages/local/HiddenGemsChhattisgarh"));
const PassportAgentBhilai = lazy(() => import("./pages/local/PassportAgentBhilai"));
const TravelAgentRaipur = lazy(() => import("./pages/local/TravelAgentRaipur"));
const TravelAgentDurg = lazy(() => import("./pages/local/TravelAgentDurg"));
const TravelAgentBilaspur = lazy(() => import("./pages/local/TravelAgentBilaspur"));
const TourPackagesBilaspur = lazy(() => import("./pages/local/TourPackagesBilaspur"));
const TourPackagesRaipur = lazy(() => import("./pages/local/TourPackagesRaipur"));
const WeekendGetawaysRaipur = lazy(() => import("./pages/local/WeekendGetawaysRaipur"));
const CorporateTourPackagesBhilai = lazy(() => import("./pages/local/CorporateTourPackagesBhilai"));

const CabRental = lazy(() => import("./pages/services/CabRental"));
const CruiseBooking = lazy(() => import("./pages/services/CruiseBooking"));
const DestinationEventsHub = lazy(() => import("./pages/destination-events/DestinationEventsHub"));
const DestinationWeddingService = lazy(() => import("./pages/destination-events/DestinationWeddingService"));
const PreWeddingShootService = lazy(() => import("./pages/destination-events/PreWeddingShootService"));
const GoaWeddingPage = lazy(() => import("./pages/destination-events/GoaWeddingPage"));
const UdaipurWeddingPage = lazy(() => import("./pages/destination-events/UdaipurWeddingPage"));
const BhilaiDestinationEventsPage = lazy(() => import("./pages/destination-events/BhilaiDestinationEventsPage"));
const DestinationWeddingCostIndia = lazy(() => import("./pages/destination-events/DestinationWeddingCostIndia"));
const EngagementProposalPage = lazy(() => import("./pages/destination-events/EngagementProposalPage"));
const BirthdayPartyPage = lazy(() => import("./pages/destination-events/BirthdayPartyPage"));
const HaldiMehendiSangeetPage = lazy(() => import("./pages/destination-events/HaldiMehendiSangeetPage"));
const BachelorPartyPage = lazy(() => import("./pages/destination-events/BachelorPartyPage"));
const Phase2DestinationPage = lazy(() => import("./pages/destination-events/Phase2DestinationPage"));
const EventStoriesPage = lazy(() => import("./pages/destination-events/EventStoriesPage"));
const AboutDestinationEventsPage = lazy(() => import("./pages/destination-events/AboutDestinationEventsPage"));
const BookingTermsPage = lazy(() => import("./pages/destination-events/BookingTermsPage"));
const DestinationEventsPrivacyPage = lazy(() => import("./pages/destination-events/DestinationEventsPrivacyPage"));
const HowItWorks = lazy(() => import("./pages/HowItWorks"));
const TravelDocuments = lazy(() => import("./pages/TravelDocuments"));
const TravelSafety = lazy(() => import("./pages/TravelSafety"));
const TravelInspiration = lazy(() => import("./pages/TravelInspiration"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const WhyRudrakshSafar = lazy(() => import("./pages/about/WhyRudrakshSafar"));
const TravelGuideBhilai = lazy(() => import("./pages/local/TravelGuideBhilai"));
const LegalDisclaimer = lazy(() => import("./pages/LegalDisclaimer"));
const HotelBooking = lazy(() => import("./pages/services/HotelBooking"));

// High Reach SEO Pages & Redirections
const TourPackagesFromBhilai = lazy(() => import("./pages/local/TourPackagesFromBhilai"));
const TourPackagesFromRaipur = lazy(() => import("./pages/local/TourPackagesFromRaipur"));
const InternationalToursFromRaipur = lazy(() => import("./pages/local/InternationalToursFromRaipur"));
const InternationalToursFromBhilai = lazy(() => import("./pages/local/InternationalToursFromBhilai"));
const HoneymoonPackagesFromBhilai = lazy(() => import("./pages/local/HoneymoonPackagesFromBhilai"));
const GoaTripUnder10000 = lazy(() => import('./pages/domestic/goa/GoaTripUnder10000'));
const GoaCheapTripGuide = lazy(() => import('./pages/domestic/goa/GoaCheapTripGuide'));
const GoaBudgetItinerary = lazy(() => import('./pages/domestic/goa/GoaBudgetItinerary'));
const NorthVsSouthGoa = lazy(() => import('./pages/domestic/goa/NorthVsSouthGoa'));
const TrainVsFlightGoa = lazy(() => import('./pages/domestic/goa/TrainVsFlightGoa'));
const ChardhamYatraPackageFromBhilai = lazy(() => import("./pages/local/ChardhamYatraPackageFromBhilai"));

// Blog System (Top-1% Architecture)
const BlogIndex = lazy(() => import("./pages/blog/BlogIndex"));
const CategoryPage = lazy(() => import("./pages/blog/CategoryPage"));
const BlogPost = lazy(() => import("./pages/blog/BlogPost"));

const BudgetTourPackages = lazy(() => import("./pages/BudgetTourPackages"));
const ProgrammaticPackage = lazy(() => import("./pages/ProgrammaticPackage"));

// Trust Pillars (Case Studies)
const DubaiCorporate = lazy(() => import("./pages/trust-pillars/DubaiCorporate"));
const ChardhamVIP = lazy(() => import("./pages/trust-pillars/ChardhamVIP"));
const ThailandHoneymoon = lazy(() => import("./pages/trust-pillars/ThailandHoneymoon"));

// FAQ Hub & Silos
const FAQHub = lazy(() => import("./pages/faqs/index"));
const TrainBookingFAQ = lazy(() => import("./pages/faqs/train-booking/index"));
const FlightBookingFAQ = lazy(() => import("./pages/faqs/flight-booking/index"));
const TourPackageFAQ = lazy(() => import("./pages/faqs/tour-packages/index"));
const InternationalToursFAQ = lazy(() => import("./pages/faqs/international-tours/index"));
const HotelBookingFAQ = lazy(() => import("./pages/faqs/hotel-booking/index"));
const CabBookingFAQ = lazy(() => import("./pages/faqs/cab-booking/index"));
const VisaServicesFAQ = lazy(() => import("./pages/faqs/visa-services/index"));
const PassportServicesFAQ = lazy(() => import("./pages/faqs/passport-services/index"));
const CruiseBookingFAQ = lazy(() => import("./pages/faqs/cruise-booking/index"));
const CruiseBookingBhilaiFAQ = lazy(() => import("./pages/faqs/cruise-booking-bhilai/index"));
// const VisaServicesFAQ = lazy(() => import("./pages/faqs/services/VisaServicesFAQ"));
// const PassportServicesFAQ = lazy(() => import("./pages/faqs/passport-services/index"));
// const InternationalToursFAQ = lazy(() => import("./pages/faqs/services/InternationalToursFAQ"));
// const DomesticToursFAQ = lazy(() => import("./pages/faqs/services/DomesticToursFAQ"));
// const CruiseBookingFAQ = lazy(() => import("./pages/faqs/services/CruiseBookingFAQ"));
const BhilaiFAQ = lazy(() => import("./pages/faqs/local/BhilaiFAQ"));
const RaipurFAQ = lazy(() => import("./pages/faqs/local/RaipurFAQ"));
const DurgFAQ = lazy(() => import("./pages/faqs/local/DurgFAQ"));
const SummerHolidayPackages = lazy(() => import("./pages/SummerHolidayPackages"));
const GroupTourPackages = lazy(() => import("./pages/GroupTourPackages"));
const BeachHolidayPackages = lazy(() => import("./pages/BeachHolidayPackages"));
const MountainHolidayPackages = lazy(() => import("./pages/MountainHolidayPackages"));
const SummerSpecialPackages = lazy(() => import("./pages/SummerSpecialPackages"));
const WhyChooseUs = lazy(() => import("./pages/WhyChooseUs"));
const Sitemap = lazy(() => import("./pages/Sitemap"));
const WhereToGoFromBhilai = lazy(() => import("./pages/guides/WhereToGoFromBhilai"));
const AfterBookingGuide = lazy(() => import("./pages/guides/AfterBookingGuide"));
const ManaliInWinter = lazy(() => import("./pages/guides/ManaliInWinter"));
const AtalTunnelSolangGuide = lazy(() => import("./pages/guides/AtalTunnelSolangGuide"));
const ManaliWeatherByMonth = lazy(() => import("./pages/guides/ManaliWeatherByMonth"));
const ManaliSnowPackingList = lazy(() => import("./pages/guides/ManaliSnowPackingList"));
const HaridwarRishikeshMaster = lazy(() => import("./pages/domestic/haridwar/HaridwarRishikeshMaster"));
const CantonFairMaster = lazy(() => import("./pages/international/canton/CantonFairMaster"));
const CantonFairVisaGuide = lazy(() => import("./pages/guides/CantonFairVisaGuide"));
const CantonFairDatesGuide = lazy(() => import("./pages/guides/CantonFairDatesGuide"));
const CantonFairBuyerBadgeGuide = lazy(() => import("./pages/guides/CantonFairBuyerBadgeGuide"));
const VietnamMaster = lazy(() => import("./pages/international/vietnam/VietnamMaster"));
const AlmatyMaster = lazy(() => import("./pages/international/almaty/AlmatyMaster"));
const RajasthanMaster = lazy(() => import("./pages/domestic/rajasthan/RajasthanMaster"));
const PuriMaster = lazy(() => import("./pages/domestic/puri/PuriMaster"));
const PilgrimagePackages = lazy(() => import("./pages/PilgrimagePackages"));
const SeniorCitizenTourPackages = lazy(() => import("./pages/SeniorCitizenTourPackages"));
const TravelInsurance = lazy(() => import("./pages/services/TravelInsurance"));
const GoaVsManali = lazy(() => import("./pages/comparisons/GoaVsManali"));
const PattayaVsPhuket = lazy(() => import("./pages/comparisons/PattayaVsPhuket"));
const CharDhamPillar = lazy(() => import("./pages/CharDhamPillar"));
const KedarnathTemple = lazy(() => import("./pages/chardham/KedarnathTemple"));
const BadrinathTemple = lazy(() => import("./pages/chardham/BadrinathTemple"));
const GangotriTemple = lazy(() => import("./pages/chardham/GangotriTemple"));
const YamunotriTemple = lazy(() => import("./pages/chardham/YamunotriTemple"));
const IsCharDhamSafe = lazy(() => import("./pages/chardham/IsCharDhamSafe"));
const CharDhamRouteMap = lazy(() => import("./pages/chardham/CharDhamRouteMap"));
const CharDhamPrice = lazy(() => import("./pages/chardham/CharDhamPrice"));
const CharDhamSeniors = lazy(() => import("./pages/chardham/CharDhamSeniors"));
const CharDhamFromBhilai = lazy(() => import('./pages/chardham/CharDhamFromBhilai'));
const CharDhamFromRaipur = lazy(() => import('./pages/chardham/CharDhamFromRaipur'));
const CharDhamPacking = lazy(() => import("./pages/chardham/CharDhamPacking"));
const CharDhamRegistration = lazy(() => import("./pages/chardham/CharDhamRegistration"));
const CharDhamPackageBuilder = lazy(() => import("./pages/chardham/CharDhamPackageBuilder"));
const BhilaiToKedarnath = lazy(() => import("./pages/chardham/BhilaiToKedarnath"));

// Phase 7: Thailand Prominence
// Phase 7: Thailand Prominence
const ThailandCityGuide = lazy(() => import('./pages/international/thailand/ThailandCityGuide'));
const ThailandPlanner = lazy(() => import('./pages/international/thailand/ThailandPlanner'));
const KrabiDestinationAuthority = lazy(() => import('./pages/international/thailand/KrabiDestinationAuthority'));
const PattayaDestinationAuthority = lazy(() => import('./pages/international/thailand/PattayaDestinationAuthority'));
const PhuketDestinationAuthority = lazy(() => import('./pages/international/thailand/PhuketDestinationAuthority'));

// Panch Kedar Pages
const Tungnath = lazy(() => import("./pages/chardham/Tungnath"));
const Rudranath = lazy(() => import("./pages/chardham/Rudranath"));
const Madhyamaheshwar = lazy(() => import("./pages/chardham/Madhyamaheshwar"));
const Kalpeshwar = lazy(() => import("./pages/chardham/Kalpeshwar"));

// UAE
const AttractionPage = lazy(() => import("./pages/uae/AttractionPage"));
const DubaiTravelGuide = lazy(() => import("./pages/uae/DubaiTravelGuide"));
const DubaiPackages = lazy(() => import("./pages/uae/DubaiPackages"));
const DubaiVisaGuide = lazy(() => import("./pages/uae/DubaiVisaGuide"));
const DubaiItinerary3Days = lazy(() => import("./pages/uae/DubaiItinerary3Days"));
const DubaiItinerary4Days = lazy(() => import("./pages/uae/DubaiItinerary4Days"));
const DubaiItinerary5Days = lazy(() => import("./pages/uae/DubaiItinerary5Days"));
const DubaiTripCost = lazy(() => import("./pages/uae/DubaiTripCost"));
const DubaiVsAbuDhabi = lazy(() => import("./pages/comparisons/DubaiVsAbuDhabi"));

// Ladakh SEO Pages - Lazy Loaded
const LadakhOpeningDate = lazy(() => import("./pages/ladakh/LadakhOpeningDate"));
const LadakhPillar = lazy(() => import("./pages/ladakh/LadakhPillar"));
const LadakhViaSrinagar = lazy(() => import("./pages/ladakh/LadakhViaSrinagar"));
const LadakhViaManali = lazy(() => import("./pages/ladakh/LadakhViaManali"));
const ManaliVsSrinagar = lazy(() => import("./pages/ladakh/ManaliVsSrinagar"));
const LadakhTripCost = lazy(() => import("./pages/ladakh/LadakhTripCost"));
const BestTimeLadakh = lazy(() => import("./pages/ladakh/BestTimeLadakh"));
const LadakhBikePackages = lazy(() => import("./pages/ladakh/LadakhBikePackages"));
const LadakhUltimateExpedition = lazy(() => import("./pages/ladakh/LadakhUltimateExpedition"));
// Summer Specials
const KashmirSummerSpecial = lazy(() => import("./pages/domestic/kashmir/KashmirSummerSpecial"));
const KashmirTripCost = lazy(() => import("./pages/domestic/kashmir/KashmirTripCost"));
const ManaliSummerSpecial = lazy(() => import("./pages/domestic/manali/ManaliSummerSpecial"));
const SpitiSummerSpecial = lazy(() => import("./pages/summer/SpitiSummerSpecial"));
const SikkimSummerSpecial = lazy(() => import("./pages/summer/SikkimSummerSpecial"));
const MunsiyariSummerSpecial = lazy(() => import("./pages/summer/MunsiyariSummerSpecial"));
const LadakhFromChhattisgarh = lazy(() => import("./pages/ladakh/LadakhFromChhattisgarh"));
const LadakhSafety = lazy(() => import("./pages/ladakh/LadakhSafety"));
const LadakhPackingList = lazy(() => import("./pages/ladakh/LadakhPackingList"));
const PangongLake = lazy(() => import("./pages/ladakh/PangongLake"));

// Destinations Hub & Silos
// Bilaspur SEO Domination
const BilaspurHub = lazy(() => import("./pages/bilaspur/BilaspurHub").then(m => ({ default: m.BilaspurHub })));
const BilaspurToGoa = lazy(() => import("./pages/bilaspur/destinations/BilaspurToGoa").then(m => ({ default: m.BilaspurToGoa })));
const BilaspurToKashmir = lazy(() => import("./pages/bilaspur/destinations/BilaspurToKashmir").then(m => ({ default: m.BilaspurToKashmir })));
const BilaspurToManali = lazy(() => import("./pages/bilaspur/destinations/BilaspurToManali").then(m => ({ default: m.BilaspurToManali })));
const BilaspurToThailand = lazy(() => import("./pages/bilaspur/destinations/BilaspurToThailand").then(m => ({ default: m.BilaspurToThailand })));
const BilaspurToDubai = lazy(() => import("./pages/bilaspur/destinations/BilaspurToDubai").then(m => ({ default: m.BilaspurToDubai })));
const BilaspurToKerala = lazy(() => import("./pages/bilaspur/destinations/BilaspurToKerala").then(m => ({ default: m.BilaspurToKerala })));
const BilaspurToAndaman = lazy(() => import("./pages/bilaspur/destinations/BilaspurToAndaman").then(m => ({ default: m.BilaspurToAndaman })));
const BilaspurToBali = lazy(() => import("./pages/bilaspur/destinations/BilaspurToBali").then(m => ({ default: m.BilaspurToBali })));
const BilaspurToShimla = lazy(() => import("./pages/bilaspur/destinations/BilaspurToShimla").then(m => ({ default: m.BilaspurToShimla })));
const BilaspurToLadakh = lazy(() => import("./pages/bilaspur/destinations/BilaspurToLadakh").then(m => ({ default: m.BilaspurToLadakh })));
const BilaspurToRajasthan = lazy(() => import("./pages/bilaspur/destinations/BilaspurToRajasthan").then(m => ({ default: m.BilaspurToRajasthan })));
const BilaspurToSingapore = lazy(() => import("./pages/bilaspur/destinations/BilaspurToSingapore").then(m => ({ default: m.BilaspurToSingapore })));
const BilaspurToMalaysia = lazy(() => import("./pages/bilaspur/destinations/BilaspurToMalaysia").then(m => ({ default: m.BilaspurToMalaysia })));
const BilaspurToVietnam = lazy(() => import("./pages/bilaspur/destinations/BilaspurToVietnam").then(m => ({ default: m.BilaspurToVietnam })));

const Destinations = lazy(() => import("./pages/destinations/index"));
const ThailandHub = lazy(() => import("./pages/destinations/thailand/index"));
const UAEHub = lazy(() => import("./pages/destinations/uae/index"));
const ThailandItinerary = lazy(() => import("./pages/destinations/thailand/guides/ThailandItinerary"));
const TripCostFromIndia = lazy(() => import("./pages/destinations/thailand/guides/TripCostFromIndia"));
const ThailandBudgetGuide = lazy(() => import("./pages/destinations/thailand/guides/ThailandBudgetGuide"));
const BestTimeToVisitThailand = lazy(() => import("./pages/destinations/thailand/guides/BestTimeToVisitThailand"));
const ThailandTravelTips = lazy(() => import("./pages/destinations/thailand/guides/ThailandTravelTips"));
const ThailandPackingGuide = lazy(() => import("./pages/destinations/thailand/guides/ThailandPackingGuide"));
const FirstTimeThailandGuide = lazy(() => import("./pages/destinations/thailand/guides/FirstTimeThailandGuide"));

// Thailand City Pages
const PattayaCity = lazy(() => import("./pages/destinations/thailand/pattaya/index"));
const BangkokCity = lazy(() => import("./pages/destinations/thailand/bangkok/index"));
const PhuketCity = lazy(() => import("./pages/destinations/thailand/phuket/index"));
const KrabiCity = lazy(() => import("./pages/destinations/thailand/krabi/index"));
const KohSamuiCity = lazy(() => import("./pages/destinations/thailand/koh-samui/index"));

// B2B Partner Silos
const B2BHub = lazy(() => import("./pages/b2b/B2BHub"));
const B2BThailand = lazy(() => import("./pages/b2b/B2BThailand"));
const B2BChardham = lazy(() => import("./pages/b2b/B2BChardham"));
const B2BKashmir = lazy(() => import("./pages/b2b/B2BKashmir"));
const B2BLadakh = lazy(() => import("./pages/b2b/B2BLadakh"));
const B2BManali = lazy(() => import("./pages/b2b/B2BManali"));
const B2BNainital = lazy(() => import("./pages/b2b/B2BNainital"));
const B2BMussoorie = lazy(() => import("./pages/b2b/B2BMussoorie"));
const B2BPuri = lazy(() => import("./pages/b2b/B2BPuri"));
const B2BAndaman = lazy(() => import("./pages/b2b/B2BAndaman"));
const B2BDubai = lazy(() => import("./pages/b2b/B2BDubai"));
const B2BVietnam = lazy(() => import("./pages/b2b/B2BVietnam"));


// Thailand Attractions
const CoralIsland = lazy(() => import("./pages/destinations/thailand/attractions/pattaya/coral-island"));
const NongNoochGarden = lazy(() => import("./pages/destinations/thailand/attractions/pattaya/nong-nooch-garden"));
const TigerPark = lazy(() => import("./pages/destinations/thailand/attractions/pattaya/tiger-park"));
const AlcazarShow = lazy(() => import("./pages/destinations/thailand/attractions/pattaya/alcazar-show"));
const UnderwaterWorld = lazy(() => import("./pages/destinations/thailand/attractions/pattaya/underwater-world"));
const TiffanyShow = lazy(() => import("./pages/destinations/thailand/attractions/pattaya/tiffany-show"));
const RamayanaWaterPark = lazy(() => import("./pages/destinations/thailand/attractions/pattaya/ramayana-water-park"));

const SafariWorld = lazy(() => import("./pages/destinations/thailand/attractions/bangkok/safari-world"));
const ChaoPhrayaCruise = lazy(() => import("./pages/destinations/thailand/attractions/bangkok/chao-phraya-cruise"));
const TempleTour = lazy(() => import("./pages/destinations/thailand/attractions/bangkok/temple-tour"));
const DreamWorld = lazy(() => import("./pages/destinations/thailand/attractions/bangkok/dream-world"));
const SkyWalk = lazy(() => import("./pages/destinations/thailand/attractions/bangkok/sky-walk"));
const SeaLife = lazy(() => import("./pages/destinations/thailand/attractions/bangkok/sea-life"));

const FourIslandsTour = lazy(() => import("./pages/destinations/thailand/attractions/krabi/4-islands-tour"));
const SevenIslandsTour = lazy(() => import("./pages/destinations/thailand/attractions/krabi/7-islands-tour"));
const JungleTour = lazy(() => import("./pages/destinations/thailand/attractions/krabi/jungle-tour"));
const KrabiCityTour = lazy(() => import("./pages/destinations/thailand/attractions/krabi/krabi-city-tour"));
const ElephantTrekking = lazy(() => import("./pages/destinations/thailand/attractions/krabi/elephant-trekking"));

const PhiPhiIsland = lazy(() => import("./pages/destinations/thailand/attractions/phuket/phi-phi-island"));
const JamesBondIsland = lazy(() => import("./pages/destinations/thailand/attractions/phuket/james-bond-island"));
const FantaSeaShow = lazy(() => import("./pages/destinations/thailand/attractions/phuket/fantasea-show"));
const DolphinShow = lazy(() => import("./pages/destinations/thailand/attractions/phuket/dolphin-show"));
const TigerKingdom = lazy(() => import("./pages/destinations/thailand/attractions/phuket/tiger-kingdom"));

const JungleSafari = lazy(() => import("./pages/destinations/thailand/attractions/koh-samui/jungle-safari"));
const KohSamuiCityTour = lazy(() => import("./pages/destinations/thailand/attractions/koh-samui/koh-samui-city-tour"));
const AngThongMarinePark = lazy(() => import("./pages/destinations/thailand/attractions/koh-samui/ang-thong-marine-park"));
const SafariTour = lazy(() => import("./pages/destinations/thailand/attractions/koh-samui/safari-tour"));
const GrandPalace = lazy(() => import("./pages/destinations/thailand/attractions/bangkok/grand-palace"));

// Haridwar Ardh Kumbh 2027 Ecosystem
const KumbhMela2027Pillar = lazy(() => import("./pages/domestic/kumbh/KumbhMela2027Pillar"));
const SnanDatesPage = lazy(() => import("./pages/domestic/kumbh/SnanDatesPage"));
const LiveUpdatesPage = lazy(() => import("./pages/domestic/kumbh/LiveUpdatesPage"));
const HowToReachPage = lazy(() => import("./pages/domestic/kumbh/HowToReachPage"));
const StayAndTentsPage = lazy(() => import("./pages/domestic/kumbh/StayAndTentsPage"));
const ParkingTrafficPage = lazy(() => import("./pages/domestic/kumbh/ParkingTrafficPage"));
const SeniorFamilyGuidePage = lazy(() => import("./pages/domestic/kumbh/SeniorFamilyGuidePage"));
const ArdhKumbhExplainedPage = lazy(() => import("./pages/domestic/kumbh/ArdhKumbhExplainedPage"));
const DosAndDontsPage = lazy(() => import("./pages/domestic/kumbh/DosAndDontsPage"));
const PackagesPage = lazy(() => import("./pages/domestic/kumbh/PackagesPage"));
const KumbhPackageDetailPage = lazy(() => import("./pages/domestic/kumbh/KumbhPackageDetailPage"));
const ChhattisgarhStateLandingPage = lazy(() => import("./pages/domestic/kumbh/ChhattisgarhStateLandingPage"));
const CityPackagePage = lazy(() => import("./pages/domestic/kumbh/CityPackagePage"));
const StatePackagePage = lazy(() => import("./pages/domestic/kumbh/StatePackagePage"));
const NashikKumbhHubPage = lazy(() => import("./pages/domestic/kumbh/NashikKumbhHubPage"));
const NashikAmrutSnanDatesPage = lazy(() => import("./pages/domestic/kumbh/NashikAmrutSnanDatesPage"));
const NashikRamtirthOrTrimbakeshwarPage = lazy(() => import("./pages/domestic/kumbh/NashikRamtirthOrTrimbakeshwarPage"));
const NashikHowToReachPage = lazy(() => import("./pages/domestic/kumbh/NashikHowToReachPage"));
const NashikStayPage = lazy(() => import("./pages/domestic/kumbh/NashikStayPage"));
const NashikParkingTrafficPage = lazy(() => import("./pages/domestic/kumbh/NashikParkingTrafficPage"));
const NashikSeniorFamilyGuidePage = lazy(() => import("./pages/domestic/kumbh/NashikSeniorFamilyGuidePage"));
const NashikPlacesPage = lazy(() => import("./pages/domestic/kumbh/NashikPlacesPage"));
const NashikLiveUpdatesPage = lazy(() => import("./pages/domestic/kumbh/NashikLiveUpdatesPage"));
const DoubleYatraPage = lazy(() => import("./pages/domestic/kumbh/DoubleYatraPage"));
const NashikPackagesPage = lazy(() => import("./pages/domestic/kumbh/NashikPackagesPage"));
const NashikPackageDetailPage = lazy(() => import("./pages/domestic/kumbh/NashikPackageDetailPage"));
const NashikCityPackagePage = lazy(() => import("./pages/domestic/kumbh/NashikCityPackagePage"));
const queryClient = new QueryClient();


import CopyWatermark from "@/components/CopyWatermark";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CurrencyProvider>
      <ThemeProvider defaultTheme="light" storageKey="rudraksh-safar-theme">
        <SecurityProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Sonner />
            <AutoUpdateController />
            <CopyWatermark />
            <BrowserRouter>
              <ScrollProgressBar />
              <HomeLoader />
              <ScrollToTop />
              <GlobalSchema />
              <RouteBasedSchema />
              <GlobalError>
                <Suspense fallback={<GlobalLoader />}>
                  <Routes>
                    <Route path="/" element={<HomeRedesign />} />
                    <Route path="/hotels" element={<HotelsHub />} />
                    <Route path="/hotels/:slug" element={<HotelSiloDispatcher />} />
                    <Route path="/hotel/:id" element={<HotelDetails />} />
                    <Route path="/checkout/:offerId" element={<Checkout />} />
                    <Route path="/booking/confirm" element={<BookingConfirmation />} />
                    <Route path="/bookings" element={<Bookings />} />
                    <Route path="/destinations" element={<Destinations />} />
                    <Route path="/search" element={<SearchExperience />} />
                    <Route path="/flights" element={<FlightSearch />} />
                    <Route path="/old-home" element={<Index />} />
                    <Route path="/domestic-packages" element={<DomesticPackages />} />
                    <Route path="/international-packages" element={<InternationalPackages />} />
                    <Route path="/honeymoon-packages" element={<HoneymoonPackages />} />
                    <Route path="/family-packages" element={<FamilyPackages />} />
                    <Route path="/adventure-packages" element={<AdventurePackages />} />
                    <Route path="/luxury-packages" element={<LuxuryPackages />} />
                    <Route path="/for-travellers" element={<ForTravellers />} />
                    <Route path="/package/:packageId" element={<PackageDetails />} />

                    {/* Haridwar Ardh Kumbh 2027 Ecosystem (English) */}
                    <Route path="/kumbh-mela-2027" element={<KumbhMela2027Pillar lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik" element={<NashikKumbhHubPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/amrut-snan-dates" element={<NashikAmrutSnanDatesPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar" element={<NashikRamtirthOrTrimbakeshwarPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/how-to-reach" element={<NashikHowToReachPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/stay" element={<NashikStayPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/parking-and-traffic" element={<NashikParkingTrafficPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/senior-family-guide" element={<NashikSeniorFamilyGuidePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/places" element={<NashikPlacesPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/places/ramtirth" element={<NashikPlacesPage lang="en" placeSlug="ramtirth" />} />
                    <Route path="/kumbh-mela-2027/nashik/places/trimbakeshwar" element={<NashikPlacesPage lang="en" placeSlug="trimbakeshwar" />} />
                    <Route path="/kumbh-mela-2027/nashik/places/panchavati" element={<NashikPlacesPage lang="en" placeSlug="panchavati" />} />
                    <Route path="/kumbh-mela-2027/nashik/live-updates" element={<NashikLiveUpdatesPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages" element={<NashikPackagesPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/from-raipur" element={<NashikCityPackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/from-bhilai" element={<NashikCityPackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/from-durg" element={<NashikCityPackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/from-bilaspur" element={<NashikCityPackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/from-rajnandgaon" element={<NashikCityPackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/from-nagpur" element={<NashikCityPackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/from-jabalpur" element={<NashikCityPackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/nashik/packages/:slug" element={<NashikPackageDetailPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/double-yatra" element={<DoubleYatraPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/snan-dates" element={<SnanDatesPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/live-updates" element={<LiveUpdatesPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/how-to-reach" element={<HowToReachPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/stay" element={<StayAndTentsPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/parking-and-traffic" element={<ParkingTrafficPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/senior-family-guide" element={<SeniorFamilyGuidePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/ardh-kumbh-explained" element={<ArdhKumbhExplainedPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/dos-and-donts" element={<DosAndDontsPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages" element={<PackagesPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/chhattisgarh" element={<ChhattisgarhStateLandingPage lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/state/:stateSlug" element={<StatePackagePage lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/haridwar-kumbh-darshan-1n-2d" element={<KumbhPackageDetailPage slug="haridwar-kumbh-darshan-1n-2d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/haridwar-kumbh-mela-2n-3d" element={<KumbhPackageDetailPage slug="haridwar-kumbh-mela-2n-3d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/kumbh-devprayag-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-devprayag-3n-4d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/kumbh-mussoorie-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-mussoorie-3n-4d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/kumbh-neelkanth-mahadev-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-neelkanth-mahadev-3n-4d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/kumbh-senior-citizen-special-2n-3d" element={<KumbhPackageDetailPage slug="kumbh-senior-citizen-special-2n-3d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/kumbh-rishikesh-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-rishikesh-3n-4d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/kumbh-neem-karoli-nainital-4n-5d" element={<KumbhPackageDetailPage slug="kumbh-neem-karoli-nainital-4n-5d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/kumbh-rishikesh-mussoorie-4n-5d" element={<KumbhPackageDetailPage slug="kumbh-rishikesh-mussoorie-4n-5d" lang="en" />} />
                    <Route path="/kumbh-mela-2027/packages/:slug" element={<CityPackagePage lang="en" />} />

                    {/* Haridwar Ardh Kumbh 2027 Ecosystem (Hindi - /hi/...) */}
                    <Route path="/hi/kumbh-mela-2027" element={<KumbhMela2027Pillar lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik" element={<NashikKumbhHubPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/amrut-snan-dates" element={<NashikAmrutSnanDatesPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar" element={<NashikRamtirthOrTrimbakeshwarPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/how-to-reach" element={<NashikHowToReachPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/stay" element={<NashikStayPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/parking-and-traffic" element={<NashikParkingTrafficPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/senior-family-guide" element={<NashikSeniorFamilyGuidePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/places" element={<NashikPlacesPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/places/ramtirth" element={<NashikPlacesPage lang="hi" placeSlug="ramtirth" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/places/trimbakeshwar" element={<NashikPlacesPage lang="hi" placeSlug="trimbakeshwar" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/places/panchavati" element={<NashikPlacesPage lang="hi" placeSlug="panchavati" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/live-updates" element={<NashikLiveUpdatesPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages" element={<NashikPackagesPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/from-raipur" element={<NashikCityPackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/from-bhilai" element={<NashikCityPackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/from-durg" element={<NashikCityPackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/from-bilaspur" element={<NashikCityPackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/from-rajnandgaon" element={<NashikCityPackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/from-nagpur" element={<NashikCityPackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/from-jabalpur" element={<NashikCityPackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/nashik/packages/:slug" element={<NashikPackageDetailPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/double-yatra" element={<DoubleYatraPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/snan-dates" element={<SnanDatesPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/live-updates" element={<LiveUpdatesPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/how-to-reach" element={<HowToReachPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/stay" element={<StayAndTentsPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/parking-and-traffic" element={<ParkingTrafficPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/senior-family-guide" element={<SeniorFamilyGuidePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/ardh-kumbh-explained" element={<ArdhKumbhExplainedPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/dos-and-donts" element={<DosAndDontsPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages" element={<PackagesPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/chhattisgarh" element={<ChhattisgarhStateLandingPage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/state/:stateSlug" element={<StatePackagePage lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/haridwar-kumbh-darshan-1n-2d" element={<KumbhPackageDetailPage slug="haridwar-kumbh-darshan-1n-2d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/haridwar-kumbh-mela-2n-3d" element={<KumbhPackageDetailPage slug="haridwar-kumbh-mela-2n-3d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/kumbh-devprayag-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-devprayag-3n-4d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/kumbh-mussoorie-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-mussoorie-3n-4d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/kumbh-neelkanth-mahadev-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-neelkanth-mahadev-3n-4d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/kumbh-senior-citizen-special-2n-3d" element={<KumbhPackageDetailPage slug="kumbh-senior-citizen-special-2n-3d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/kumbh-rishikesh-3n-4d" element={<KumbhPackageDetailPage slug="kumbh-rishikesh-3n-4d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/kumbh-neem-karoli-nainital-4n-5d" element={<KumbhPackageDetailPage slug="kumbh-neem-karoli-nainital-4n-5d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/kumbh-rishikesh-mussoorie-4n-5d" element={<KumbhPackageDetailPage slug="kumbh-rishikesh-mussoorie-4n-5d" lang="hi" />} />
                    <Route path="/hi/kumbh-mela-2027/packages/:slug" element={<CityPackagePage lang="hi" />} />

                    {/* Where To Go Master Ecosystem */}
                    <Route path="/where-to-go" element={<WhereToGoHub />} />
                    <Route path="/where-to-go/adventure-spots" element={<AdventureSpots />} />
                    <Route path="/where-to-go/hidden-gems" element={<HiddenGems />} />
                    <Route path="/where-to-go/hills-and-mountains" element={<HillsAndMountains />} />
                    <Route path="/where-to-go/beach-destinations" element={<BeachDestinations />} />
                    <Route path="/destinations/umling-la" element={<UmlingLa />} />
                    <Route path="/destinations/gurez-valley" element={<GurezValley />} />
                    <Route path="/travel-guides/umling-la-bike-trip" element={<UmlingLaBikeTrip />} />

                    {/* Destinations Hub (New Silo) */}
                    <Route path="/destinations" element={<Destinations />} />
                    <Route path="/destinations/thailand" element={<ThailandHub />} />
                    <Route path="/destinations/uae" element={<UAEHub />} />

                    {/* Where To Go Destinations Fallbacks (Redirect to existing master/package pages) */}
                    <Route path="/destinations/spiti-valley" element={<Navigate to="/spiti-valley-tour-package" replace />} />
                    <Route path="/destinations/manali" element={<Navigate to="/domestic-tours/manali" replace />} />
                    <Route path="/destinations/gulmarg" element={<Navigate to="/domestic-tours/kashmir" replace />} />
                    <Route path="/destinations/chitkul" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/destinations/kalpa" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/destinations/jibhi" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/destinations/andaman" element={<Navigate to="/domestic-tours/andaman" replace />} />
                    <Route path="/destinations/gokarna" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/destinations/lakshadweep" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/destinations/hanle" element={<Navigate to="/domestic-tours/ladakh" replace />} />
                    <Route path="/destinations/chadar-trek" element={<Navigate to="/domestic-tours/ladakh" replace />} />

                    {/* UAE Missing Attractions Fallback */}
                    <Route path="/destinations/uae/:cityId" element={<Navigate to="/destinations/uae" replace />} />
                    <Route path="/destinations/uae/:cityId/:attractionId" element={<Navigate to="/destinations/uae" replace />} />

                    {/* B2B Partner Silos */}
                    <Route path="/b2b-travel-partners" element={<B2BHub />} />
                    <Route path="/b2b/thailand" element={<B2BThailand />} />
                    <Route path="/b2b/chardham" element={<B2BChardham />} />
                    <Route path="/b2b/kashmir" element={<B2BKashmir />} />
                    <Route path="/b2b/ladakh" element={<B2BLadakh />} />
                    <Route path="/b2b/manali" element={<B2BManali />} />
                    <Route path="/b2b/nainital" element={<B2BNainital />} />
                    <Route path="/b2b/mussoorie" element={<B2BMussoorie />} />
                    <Route path="/b2b/puri" element={<B2BPuri />} />
                    <Route path="/b2b/andaman" element={<B2BAndaman />} />
                    <Route path="/b2b/dubai" element={<B2BDubai />} />
                    <Route path="/b2b/vietnam" element={<B2BVietnam />} />


                    {/* Thailand Supporting Guides */}
                    <Route path="/destinations/thailand/itinerary" element={<ThailandItinerary />} />
                    <Route path="/destinations/thailand/trip-cost-from-india" element={<TripCostFromIndia />} />
                    <Route path="/destinations/thailand/budget-guide" element={<ThailandBudgetGuide />} />
                    <Route path="/destinations/thailand/best-time-to-visit" element={<BestTimeToVisitThailand />} />
                    <Route path="/destinations/thailand/travel-tips" element={<ThailandTravelTips />} />
                    <Route path="/destinations/thailand/packing-guide" element={<ThailandPackingGuide />} />
                    <Route path="/destinations/thailand/first-time-guide" element={<FirstTimeThailandGuide />} />

                    {/* Thailand City Silos */}
                    <Route path="/destinations/thailand/pattaya" element={<PattayaCity />} />
                    <Route path="/destinations/thailand/bangkok" element={<BangkokCity />} />
                    <Route path="/destinations/thailand/phuket" element={<PhuketCity />} />
                    <Route path="/destinations/thailand/krabi" element={<KrabiCity />} />
                    <Route path="/destinations/thailand/koh-samui" element={<KohSamuiCity />} />

                    {/* Thailand Attractions */}
                    <Route path="/destinations/thailand/attractions/pattaya/coral-island" element={<CoralIsland />} />
                    <Route path="/destinations/thailand/attractions/pattaya/nong-nooch-garden" element={<NongNoochGarden />} />
                    <Route path="/destinations/thailand/attractions/pattaya/tiger-park" element={<TigerPark />} />
                    <Route path="/destinations/thailand/attractions/pattaya/alcazar-show" element={<AlcazarShow />} />
                    <Route path="/destinations/thailand/attractions/pattaya/underwater-world" element={<UnderwaterWorld />} />
                    <Route path="/destinations/thailand/attractions/pattaya/tiffany-show" element={<TiffanyShow />} />
                    <Route path="/destinations/thailand/attractions/pattaya/ramayana-water-park" element={<RamayanaWaterPark />} />

                    <Route path="/destinations/thailand/attractions/bangkok/safari-world" element={<SafariWorld />} />
                    <Route path="/destinations/thailand/attractions/bangkok/chao-phraya-cruise" element={<ChaoPhrayaCruise />} />
                    <Route path="/destinations/thailand/attractions/bangkok/temple-tour" element={<TempleTour />} />
                    <Route path="/destinations/thailand/attractions/bangkok/dream-world" element={<DreamWorld />} />
                    <Route path="/destinations/thailand/attractions/bangkok/sky-walk" element={<SkyWalk />} />
                    <Route path="/destinations/thailand/attractions/bangkok/sea-life" element={<SeaLife />} />
                    <Route path="/destinations/thailand/attractions/bangkok/grand-palace" element={<GrandPalace />} />

                    <Route path="/destinations/thailand/attractions/krabi/4-islands-tour" element={<FourIslandsTour />} />
                    <Route path="/destinations/thailand/attractions/krabi/7-islands-tour" element={<SevenIslandsTour />} />
                    <Route path="/destinations/thailand/attractions/krabi/jungle-tour" element={<JungleTour />} />
                    <Route path="/destinations/thailand/attractions/krabi/krabi-city-tour" element={<KrabiCityTour />} />
                    <Route path="/destinations/thailand/attractions/krabi/elephant-trekking" element={<ElephantTrekking />} />

                    <Route path="/destinations/thailand/attractions/phuket/phi-phi-island" element={<PhiPhiIsland />} />
                    <Route path="/destinations/thailand/attractions/phuket/james-bond-island" element={<JamesBondIsland />} />
                    <Route path="/destinations/thailand/attractions/phuket/fantasea-show" element={<FantaSeaShow />} />
                    <Route path="/destinations/thailand/attractions/phuket/dolphin-show" element={<DolphinShow />} />
                    <Route path="/destinations/thailand/attractions/phuket/tiger-kingdom" element={<TigerKingdom />} />

                    <Route path="/destinations/thailand/attractions/koh-samui/jungle-safari" element={<JungleSafari />} />
                    <Route path="/destinations/thailand/attractions/koh-samui/koh-samui-city-tour" element={<KohSamuiCityTour />} />
                    <Route path="/destinations/thailand/attractions/koh-samui/ang-thong-marine-park" element={<AngThongMarinePark />} />
                    <Route path="/destinations/thailand/attractions/koh-samui/safari-tour" element={<SafariTour />} />

                    {/* Traveller Guide Routes */}
                    <Route path="/travel-services/visa-assistance" element={<VisaGuide />} />
                    <Route path="/travel-services/passport-assistance" element={<PassportGuide />} />

                    <Route path="/visa-free-countries" element={<VisaFreeCountries />} />
                    <Route path="/travel-checklist" element={<TravelChecklist />} />
                    <Route path="/currency-guide" element={<CurrencyGuide />} />
                    <Route path="/best-time-to-visit" element={<BestTimeToVisit />} />

                    {/* FAQ Silos - Phase 29 */}
                    <Route path="/faqs" element={<FAQHub />} />
                    <Route path="/faqs/train-booking" element={<TrainBookingFAQ />} />
                    <Route path="/faqs/flight-booking" element={<FlightBookingFAQ />} />
                    <Route path="/faqs/tour-packages" element={<TourPackageFAQ />} />
                    <Route path="/faqs/international-tours" element={<InternationalToursFAQ />} />
                    <Route path="/faqs/hotel-booking" element={<HotelBookingFAQ />} />
                    <Route path="/faqs/cab-booking" element={<CabBookingFAQ />} />
                    <Route path="/faqs/visa-services" element={<VisaServicesFAQ />} />
                    <Route path="/faqs/passport-services" element={<PassportServicesFAQ />} />
                    <Route path="/faqs/cruise-booking" element={<CruiseBookingFAQ />} />
                    {/* <Route path="/faqs/passport-services" element={<PassportServicesFAQ />} />
                    <Route path="/faqs/international-tours" element={<InternationalToursFAQ />} />
                    <Route path="/faqs/domestic-tours" element={<DomesticToursFAQ />} />
                    <Route path="/faqs/cruise-booking" element={<CruiseBookingFAQ />} /> */}
                    <Route path="/faqs/bhilai" element={<BhilaiFAQ />} />
                    <Route path="/faqs/raipur" element={<RaipurFAQ />} />
                    <Route path="/faqs/durg" element={<DurgFAQ />} />

                    <Route path="/travel-health" element={<TravelHealth />} />
                    <Route path="/travel-tips" element={<TravelTips />} />
                    <Route path="/hot-deals" element={<HotDeals />} />

                    {/* Destination SEO Pages moved to bottom */}

                    {/* Visa Country Routes */}
                    <Route path="/visa/:countrySlug" element={<CountryVisaPage />} />
                    <Route path="/visa/dubai" element={<DubaiVisa />} />
                    <Route path="/visa/thailand" element={<ThailandVisa />} />
                    <Route path="/visa/singapore" element={<SingaporeVisa />} />
                    <Route path="/visa/bali" element={<BaliVisa />} />
                    <Route path="/visa/maldives" element={<MaldivesVisa />} />
                    <Route path="/visa/turkey" element={<TurkeyVisa />} />
                    <Route path="/visa/schengen" element={<SchengenVisa />} />
                    <Route path="/visa/sri-lanka" element={<SriLankaVisa />} />

                    {/* Local SEO Pages - Raipur & Bhilai */}
                    <Route path="/travel-agent-raipur" element={<TravelAgentRaipur />} />
                    <Route path="/travel-agent-durg" element={<TravelAgentDurg />} />
                    <Route path="/travel-agent-bilaspur" element={<TravelAgentBilaspur />} />
                    <Route path="/tour-packages-from-bilaspur" element={<TourPackagesBilaspur />} />
                    <Route path="/tour-packages-raipur" element={<TourPackagesRaipur />} />

                    <Route path="/tour-packages-from-raipur/weekend-getaways" element={<WeekendGetawaysRaipur />} />
                    <Route path="/tour-packages-from-bhilai/corporate-tours" element={<CorporateTourPackagesBhilai />} />

                    {/* Thematic SEO Pages */}
                    <Route path="/budget-tour-packages" element={<BudgetTourPackages />} />
                    <Route path="/summer-holiday-packages" element={<SummerHolidayPackages />} />
                    <Route path="/group-tour-packages" element={<GroupTourPackages />} />
                    <Route path="/beach-holiday-packages" element={<BeachHolidayPackages />} />
                    <Route path="/mountain-holiday-packages" element={<MountainHolidayPackages />} />
                    <Route path="/summer-special-packages" element={<SummerSpecialPackages />} />
                    <Route path="/why-choose-us" element={<WhyChooseUs />} />
                    <Route path="/visa/nepal" element={<NepalVisa />} />
                    <Route path="/visa/malaysia" element={<MalaysiaVisa />} />
                    <Route path="/travel-services/cab-rental" element={<CabRental />} />
                    <Route path="/travel-services/cruise-booking" element={<CruiseBooking />} />
                    <Route path="/destination-events" element={<DestinationEventsHub />} />
                    <Route path="/destination-events/destination-wedding" element={<DestinationWeddingService />} />
                    <Route path="/destination-events/pre-wedding-shoot" element={<PreWeddingShootService />} />
                    <Route path="/destination-events/goa-wedding" element={<GoaWeddingPage />} />
                    <Route path="/destination-events/udaipur-wedding" element={<UdaipurWeddingPage />} />
                    <Route path="/destination-events/chhattisgarh/bhilai" element={<BhilaiDestinationEventsPage />} />
                    <Route path="/destination-events/destination-wedding-cost-india" element={<DestinationWeddingCostIndia />} />
                    <Route path="/destination-events/engagement-proposal" element={<EngagementProposalPage />} />
                    <Route path="/destination-events/birthday-party" element={<BirthdayPartyPage />} />
                    <Route path="/destination-events/haldi-mehendi-sangeet" element={<HaldiMehendiSangeetPage />} />
                    <Route path="/destination-events/bachelor-party" element={<BachelorPartyPage />} />
                    <Route path="/destination-events/jaipur-wedding" element={<Phase2DestinationPage slug="jaipur-wedding" />} />
                    <Route path="/destination-events/rishikesh-wedding" element={<Phase2DestinationPage slug="rishikesh-wedding" />} />
                    <Route path="/destination-events/jim-corbett-wedding" element={<Phase2DestinationPage slug="jim-corbett-wedding" />} />
                    <Route path="/destination-events/thailand-wedding" element={<Phase2DestinationPage slug="thailand-wedding" />} />
                    <Route path="/destination-events/bali-wedding" element={<Phase2DestinationPage slug="bali-wedding" />} />
                    <Route path="/destination-events/sri-lanka-wedding" element={<Phase2DestinationPage slug="sri-lanka-wedding" />} />
                    <Route path="/destination-events/event-stories" element={<EventStoriesPage />} />
                    <Route path="/destination-events/about" element={<AboutDestinationEventsPage />} />
                    <Route path="/destination-events/booking-and-cancellation-terms" element={<BookingTermsPage />} />
                    <Route path="/destination-events/privacy-policy" element={<DestinationEventsPrivacyPage />} />
                    <Route path="/travel-services/destination-events" element={<Navigate to="/destination-events" replace />} />
                    <Route path="/cruise-booking" element={<Navigate to="/travel-services/cruise-booking" replace />} />
                    <Route path="/visa-guide" element={<Navigate to="/travel-services/visa-assistance" replace />} />
                    <Route path="/visa" element={<VisaGuide />} />
                    <Route path="/cab-rental" element={<Navigate to="/travel-services/cab-rental" replace />} />
                    <Route path="/hotel-booking" element={<Navigate to="/travel-services/hotel-booking" replace />} />

                    <Route path="/how-it-works" element={<HowItWorks />} />
                    <Route path="/travel-documents" element={<TravelDocuments />} />
                    <Route path="/travel-safety" element={<TravelSafety />} />
                    <Route path="/travel-inspiration" element={<TravelInspiration />} />
                    <Route path="/about-rudraksh-safar" element={<AboutUs />} />
                    <Route path="/about-us" element={<Navigate to="/about-rudraksh-safar" replace />} />
                    <Route path="/about/why-rudraksh-safar" element={<WhyRudrakshSafar />} />
                    <Route path="/travel-guide-from-bhilai" element={<TravelGuideBhilai />} />
                    <Route path="/legal-disclaimer" element={<LegalDisclaimer />} />
                    <Route path="/travel-services/hotel-booking" element={<HotelBooking />} />

                    {/* Char Dham Yatra Pillar (Phase 1) */}
                    <Route path="/chardham-yatra-package" element={<CharDhamPillar />} />
                    <Route path="/kedarnath-temple" element={<KedarnathTemple />} />
                    <Route path="/badrinath-temple" element={<BadrinathTemple />} />
                    <Route path="/gangotri-temple" element={<GangotriTemple />} />
                    <Route path="/yamunotri-temple" element={<YamunotriTemple />} />

                    {/* Panch Kedar */}
                    <Route path="/tungnath-temple" element={<Tungnath />} />
                    <Route path="/rudranath-temple" element={<Rudranath />} />
                    <Route path="/madhyamaheshwar-temple" element={<Madhyamaheshwar />} />
                    <Route path="/kalpeshwar-temple" element={<Kalpeshwar />} />
                    <Route path="/is-chardham-yatra-safe" element={<IsCharDhamSafe />} />
                    <Route path="/chardham-yatra-route-map" element={<CharDhamRouteMap />} />
                    <Route path="/chardham-yatra-price" element={<CharDhamPrice />} />
                    <Route path="/chardham-yatra-for-seniors" element={<CharDhamSeniors />} />
                    <Route path="/chardham-yatra-from-bhilai" element={<CharDhamFromBhilai />} />
                    <Route path="/chardham-yatra-from-raipur" element={<CharDhamFromRaipur />} />
                    <Route path="/what-to-pack-for-chardham-yatra" element={<CharDhamPacking />} />
                    <Route path="/chardham-yatra-registration-process" element={<CharDhamRegistration />} />
                    <Route path="/plan-your-yatra" element={<CharDhamPackageBuilder />} />
                    <Route path="/bhilai-to-kedarnath-yatra-package-2026" element={<BhilaiToKedarnath />} />

                    {/* Thailand Dominance - MOVED TO MASTER SILO */}
                    <Route path="/thailand-tour-packages" element={<Navigate to="/international-tours/thailand" replace />} />
                    <Route path="/thailand-tour-packages-from-raipur" element={<Navigate to="/international-tours/thailand-from-raipur" replace />} />
                    <Route path="/thailand-tour-packages/bangkok" element={<Navigate to="/international-tours/thailand/bangkok" replace />} />
                    <Route path="/thailand-tour-packages/pattaya" element={<Navigate to="/international-tours/thailand/pattaya" replace />} />
                    <Route path="/thailand-tour-packages/phuket" element={<Navigate to="/international-tours/thailand/phuket" replace />} />
                    <Route path="/thailand-tour-packages/krabi" element={<Navigate to="/international-tours/thailand/krabi" replace />} />
                    <Route path="/thailand-tour-packages/:cityId" element={<Navigate to="/international-tours/thailand" replace />} />
                    {/* <Route path="/plan-your-thailand-trip" element={<ThailandPlanner />} /> */}

                    {/* Phase 10: UAE Domination (Attraction Engine) */}
                    <Route path="/dubai-travel-guide" element={<DubaiTravelGuide />} />

                    <Route path="/dubai-all-packages" element={<DubaiPackages />} />
                    <Route path="/dubai-visa-for-indians" element={<DubaiVisaGuide />} />
                    <Route path="/uae/dubai-itinerary-3-days" element={<DubaiItinerary3Days />} />
                    <Route path="/dubai-3-day-itinerary" element={<DubaiItinerary3Days />} />
                    <Route path="/dubai-4-day-itinerary" element={<DubaiItinerary4Days />} />
                    <Route path="/dubai-5-day-itinerary" element={<DubaiItinerary5Days />} />
                    <Route path="/uae/dubai-trip-cost" element={<DubaiTripCost />} />
                    <Route path="/destinations/uae/dubai-trip-cost" element={<Navigate to="/uae/dubai-trip-cost" replace />} />
                    <Route path="/dubai-tour-packages-from-raipur" element={<Navigate to="/international-tours/dubai" replace />} />
                    <Route path="/dubai/:slug" element={<AttractionPage />} />
                    <Route path="/abu-dhabi/:slug" element={<AttractionPage />} />
                    {/* Redirect Legacy if needed or just keep /uae as fallback if links exist */}
                    <Route path="/uae/:slug" element={<UaeToDubaiRedirect />} />

                    {/* Bilaspur Master Silo */}
                    <Route path="/bilaspur" element={<BilaspurHub />} />
                    <Route path="/bilaspur/goa-package" element={<BilaspurToGoa />} />
                    <Route path="/bilaspur/kashmir-package" element={<BilaspurToKashmir />} />
                    <Route path="/bilaspur/manali-package" element={<BilaspurToManali />} />
                    <Route path="/bilaspur/thailand-package" element={<BilaspurToThailand />} />
                    <Route path="/bilaspur/dubai-package" element={<BilaspurToDubai />} />
                    <Route path="/bilaspur/kerala-package" element={<BilaspurToKerala />} />
                    <Route path="/bilaspur/andaman-package" element={<BilaspurToAndaman />} />
                    <Route path="/bilaspur/bali-package" element={<BilaspurToBali />} />
                    <Route path="/bilaspur/shimla-package" element={<BilaspurToShimla />} />
                    <Route path="/bilaspur/ladakh-package" element={<BilaspurToLadakh />} />
                    <Route path="/bilaspur/rajasthan-package" element={<BilaspurToRajasthan />} />
                    <Route path="/bilaspur/singapore-package" element={<BilaspurToSingapore />} />
                    <Route path="/bilaspur/malaysia-package" element={<BilaspurToMalaysia />} />
                    <Route path="/bilaspur/vietnam-package" element={<BilaspurToVietnam />} />


                    {/* Missing sitemap routes — Weekend Getaways Bhilai + Passport Guide */}
                    <Route path="/weekend-getaways-bhilai" element={<WeekendGetawaysBhilai />} />
                    <Route path="/passport-guide" element={<Navigate to="/travel-services/passport-assistance" replace />} />

                    {/* Ladakh SEO Pages */}
                    <Route path="/ladakh-opening-date-2026" element={<LadakhOpeningDate />} />
                    {/* NEW MASTER SILO */}
                    <Route path="/domestic-tours/ladakh" element={<LadakhMaster />} />
                    <Route path="/domestic/ladakh/family-tour-packages" element={<FamilyTourPackages />} />
                    <Route path="/guides/ladakh/inner-line-permits" element={<InnerLinePermitGuide />} />

                    {/* Kashmir Master Silo */}
                    <Route path="/domestic-tours/kashmir" element={<KashmirMaster />} />
                    <Route path="/domestic-tours/kashmir-from-bhilai" element={<Navigate to="/domestic-tours/kashmir" replace />} />
                    <Route path="/domestic-tours/kashmir-from-bilaspur" element={<Navigate to="/bilaspur/kashmir-package" replace />} />
                    <Route path="/domestic/kashmir/kashmir-trip-cost" element={<KashmirTripCost />} />

                    {/* Manali Master Silo */}
                    <Route path="/domestic-tours/manali" element={<ManaliMaster />} />
                    <Route path="/domestic-tours/manali-from-bhilai" element={<Navigate to="/domestic-tours/manali" replace />} />
                    <Route path="/domestic-tours/manali-from-bilaspur" element={<Navigate to="/bilaspur/manali-package" replace />} />
                    <Route path="/manali-kasol-strangers-trip" element={<ManaliKasolStrangersTrip />} />
                    <Route path="/manali-kasol-group-trip" element={<Navigate to="/manali-kasol-strangers-trip" replace />} />
                    <Route path="/packages/manali-kasol-strangers-trip" element={<Navigate to="/manali-kasol-strangers-trip" replace />} />
                    {/* Manali Kasol Local SEO Silos */}
                    <Route path="/manali-kasol-strangers-trip/from-bhilai" element={<ManaliKasolCitySilo forcedCityKey="bhilai" />} />
                    <Route path="/manali-kasol-strangers-trip/from-raipur" element={<ManaliKasolCitySilo forcedCityKey="raipur" />} />
                    <Route path="/manali-kasol-strangers-trip/from-durg" element={<ManaliKasolCitySilo forcedCityKey="durg" />} />
                    <Route path="/manali-kasol-strangers-trip/from-bilaspur" element={<ManaliKasolCitySilo forcedCityKey="bilaspur" />} />
                    <Route path="/manali-kasol-strangers-trip/from-rajnandgaon" element={<ManaliKasolCitySilo forcedCityKey="rajnandgaon" />} />
                    <Route path="/manali-kasol-strangers-trip/state/:stateSlug" element={<ManaliKasolStateSilo />} />
                    <Route path="/manali-kasol-strangers-trip/:cityParam" element={<ManaliKasolCitySilo />} />

                    {/* Kerala Master Silo */}
                    <Route path="/domestic-tours/kerala" element={<KeralaMaster />} />
                    <Route path="/domestic-tours/kerala-from-bhilai" element={<Navigate to="/domestic-tours/kerala" replace />} />
                    <Route path="/domestic-tours/kerala-from-bilaspur" element={<Navigate to="/bilaspur/kerala-package" replace />} />

                    {/* Thailand Master Silo */}
                    <Route path="/international-tours/thailand" element={<ThailandMaster />} />
                    <Route path="/international-tours/thailand-from-raipur" element={<Navigate to="/international-tours/thailand" replace />} />
                    <Route path="/international-tours/thailand-from-bhilai" element={<Navigate to="/international-tours/thailand" replace />} />
                    <Route path="/international-tours/thailand-from-bilaspur" element={<Navigate to="/bilaspur/thailand-package" replace />} />

                    {/* Thailand Prominence Routes */}
                    <Route path="/international-tours/thailand/krabi" element={<KrabiDestinationAuthority />} />
                    <Route path="/international-tours/thailand/pattaya" element={<PattayaDestinationAuthority />} />
                    <Route path="/international-tours/thailand/phuket" element={<PhuketDestinationAuthority />} />
                    <Route path="/international-tours/thailand/:cityId" element={<ThailandCityGuide />} />
                    <Route path="/plan-your-thailand-trip" element={<ThailandPlanner />} />

                    {/* Dubai Master Silo */}
                    <Route path="/international-tours/dubai" element={<DubaiMaster />} />
                    <Route path="/dubai-tour-packages" element={<Navigate to="/international-tours/dubai" replace />} />
                    <Route path="/international-tours/dubai-from-raipur" element={<Navigate to="/international-tours/dubai" replace />} />
                    <Route path="/international-tours/dubai-from-bhilai" element={<Navigate to="/international-tours/dubai" replace />} />
                    <Route path="/international-tours/dubai-from-bilaspur" element={<Navigate to="/bilaspur/dubai-package" replace />} />

                    {/* Singapore Master Silo */}
                    <Route path="/international-tours/singapore" element={<SingaporeMaster />} />
                    <Route path="/international-tours/singapore-from-bhilai" element={<Navigate to="/international-tours/singapore" replace />} />
                    <Route path="/international-tours/singapore-from-bilaspur" element={<Navigate to="/bilaspur/singapore-package" replace />} />

                    {/* Bali Master Silo */}
                    <Route path="/international-tours/bali" element={<BaliMaster />} />
                    <Route path="/international-tours/bali-from-raipur" element={<Navigate to="/international-tours/bali" replace />} />
                    <Route path="/international-tours/bali-from-bhilai" element={<Navigate to="/international-tours/bali" replace />} />
                    <Route path="/international-tours/bali-from-bilaspur" element={<Navigate to="/bilaspur/bali-package" replace />} />

                    {/* Sri Lanka Master Silo */}
                    <Route path="/international-tours/srilanka" element={<SriLankaMaster />} />
                    <Route path="/international-tours/srilanka-from-raipur" element={<Navigate to="/international-tours/srilanka" replace />} />
                    <Route path="/international-tours/srilanka-from-bhilai" element={<Navigate to="/international-tours/srilanka" replace />} />
                    <Route path="/international-tours/srilanka-from-bilaspur" element={<Navigate to="/international-tours/srilanka" replace />} />

                    {/* Andaman Master Silo */}
                    <Route path="/domestic-tours/andaman" element={<AndamanMaster />} />
                    <Route path="/domestic-tours/andaman-from-bhilai" element={<Navigate to="/domestic-tours/andaman" replace />} />
                    <Route path="/domestic-tours/andaman-from-bilaspur" element={<Navigate to="/bilaspur/andaman-package" replace />} />

                    {/* Goa Master Silo */}
                    <Route path="/domestic-tours/goa" element={<GoaMaster />} />
                    <Route path="/domestic-tours/goa-from-bhilai" element={<Navigate to="/domestic-tours/goa" replace />} />
                    <Route path="/domestic-tours/goa-from-raipur" element={<Navigate to="/domestic-tours/goa" replace />} />
                    <Route path="/domestic-tours/goa-from-durg" element={<Navigate to="/domestic-tours/goa" replace />} />

                    <Route path="/domestic-tours/goa-trip-from-supela" element={<Navigate to="/domestic-tours/goa" replace />} />

                    <Route path="/domestic-tours/goa-trip-under-10000" element={<GoaTripUnder10000 />} />
                    <Route path="/goa-trip-under-10000-from-bhilai" element={<GoaTripUnder10000 />} />

                    <Route path="/domestic-tours/goa-cheap-trip-guide" element={<GoaCheapTripGuide />} />

                    <Route path="/domestic-tours/goa-budget-itinerary" element={<GoaBudgetItinerary />} />
                    <Route path="/goa-budget-itinerary-from-bhilai" element={<GoaBudgetItinerary />} />

                    <Route path="/domestic-tours/north-vs-south-goa" element={<NorthVsSouthGoa />} />
                    <Route path="/north-vs-south-goa-from-cg" element={<NorthVsSouthGoa />} />

                    <Route path="/domestic-tours/train-vs-flight-goa" element={<TrainVsFlightGoa />} />
                    <Route path="/train-vs-flight-goa-from-cg" element={<TrainVsFlightGoa />} />

                    {/* Goa Specials (from Sitemap) */}
                    <Route path="/goa-tour-package-from-bhilai" element={<GoaMaster />} />
                    <Route path="/goa-package-from-raipur" element={<GoaMaster />} />
                    <Route path="/goa-package-from-durg" element={<GoaMaster />} />
                    <Route path="/goa-trip-from-supela" element={<GoaMaster />} />
                    <Route path="/goa-cheap-trip-guide" element={<GoaCheapTripGuide />} />

                    <Route path="/ladakh-tour-via-srinagar" element={<LadakhViaSrinagar />} />
                    <Route path="/ladakh-tour-via-manali" element={<LadakhViaManali />} />
                    <Route path="/manali-vs-srinagar-route-ladakh" element={<ManaliVsSrinagar />} />
                    <Route path="/ladakh-trip-cost" element={<LadakhTripCost />} />
                    <Route path="/best-time-to-visit-ladakh" element={<BestTimeLadakh />} />
                    <Route path="/ladakh-bike-trip-packages" element={<LadakhBikePackages />} />
                    <Route path="/ladakh-ultimate-expedition" element={<LadakhUltimateExpedition />} />
                    <Route path="/domestic-tours/ladakh-from-raipur" element={<Navigate to="/domestic-tours/ladakh" replace />} />

                    <Route path="/domestic-tours/ladakh-from-bhilai" element={<Navigate to="/domestic-tours/ladakh" replace />} />

                    <Route path="/ladakh-tour-packages-from-chhattisgarh" element={<LadakhFromChhattisgarh />} />
                    <Route path="/ladakh-tour-package-from-bhilai" element={<LadakhFromChhattisgarh />} />
                    <Route path="/ladakh-tour-package-from-raipur" element={<LadakhFromChhattisgarh />} />

                    <Route path="/is-ladakh-safe" element={<LadakhSafety />} />

                    <Route path="/ladakh-packing-list" element={<LadakhPackingList />} />

                    <Route path="/pangong-lake-guide" element={<PangongLake />} />

                    {/* Summer Special Routes */}
                    <Route path="/kashmir-tour-package-from-bhilai" element={<KashmirSummerSpecial />} />
                    <Route path="/manali-tour-package-from-bhilai" element={<ManaliSummerSpecial />} />
                    <Route path="/spiti-valley-tour-package" element={<SpitiSummerSpecial />} />
                    <Route path="/sikkim-tour-package" element={<SikkimSummerSpecial />} />
                    <Route path="/munsiyari-tour-package" element={<MunsiyariSummerSpecial />} />

                    {/* Local Destination Routes (from Sitemap) */}
                    <Route path="/kerala-tour-package-from-bhilai" element={<KeralaMaster />} />
                    <Route path="/rajasthan-tour-package-from-bhilai" element={<RajasthanMaster />} />
                    <Route path="/andaman-tour-package-from-bhilai" element={<AndamanMaster />} />
                    <Route path="/thailand-tour-package-from-bhilai" element={<ThailandMaster />} />
                    <Route path="/dubai-tour-package-from-bhilai" element={<DubaiMaster />} />
                    <Route path="/singapore-tour-package-from-bhilai" element={<SingaporeMaster />} />
                    <Route path="/nepal-tour-package-from-bhilai" element={<Navigate to="/international-packages" replace />} />
                    <Route path="/sri-lanka-tour-package-from-bhilai" element={<SriLankaMaster />} />
                    <Route path="/bali-tour-package-from-bhilai" element={<BaliMaster />} />
                    <Route path="/bali-tour-package-from-raipur" element={<BaliMaster />} />
                    <Route path="/sri-lanka-tour-package-from-raipur" element={<SriLankaMaster />} />

                    {/* Legal Routes */}
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-conditions" element={<TermsConditions />} />
                    <Route path="/cancellation-policy" element={<CancellationPolicy />} />
                    <Route path="/refund-policy" element={<RefundPolicy />} />
                    <Route path="/disclaimer" element={<Disclaimer />} />

                    {/* Local SEO Routes */}
                    <Route path="/travel-agent-bhilai" element={<TravelAgentBhilai />} />
                    <Route path="/visa-agent-bhilai" element={<VisaAgentBhilai />} />
                    <Route path="/passport-agent-bhilai" element={<Navigate to="/travel-services/passport-assistance" replace />} />
                    <Route path="/tour-packages-bhilai" element={<Navigate to="/tour-packages-from-bhilai" replace />} />
                    <Route path="/india-tour-packages-bhilai" element={<IndiaPackagesBhilai />} />
                    <Route path="/tour-packages-from-bhilai/weekend-getaways" element={<WeekendGetawaysBhilai />} />
                    <Route path="/ticket-booking-bhilai" element={<TicketBookingBhilai />} />
                    <Route path="/train-booking-bhilai" element={<TrainBookingBhilai />} />
                    <Route path="/flight-booking-bhilai" element={<FlightBookingBhilai />} />
                    <Route path="/tour-packages-from-bhilai/cheapest-trips" element={<CheapestTripsFromBhilai />} />
                    <Route path="/bus-booking-bhilai" element={<BusBookingBhilai />} />
                    <Route path="/tour-packages-from-bhilai/picnic-spots" element={<PicnicSpotsBhilai />} />
                    <Route path="/tour-packages-from-bhilai/waterfalls" element={<WaterfallsNearBhilai />} />
                    <Route path="/tour-packages-from-bhilai/dams-and-lakes" element={<DamsAndLakesNearBhilai />} />
                    <Route path="/tour-packages-from-bhilai/hidden-gems" element={<HiddenGemsChhattisgarh />} />

                    {/* BLOG SYSTEM ROUTES */}
                    <Route path="/blog" element={<BlogIndex />} />
                    <Route path="/blog/:category" element={<CategoryPage />} />
                    <Route path="/blog/:category/:slug" element={<BlogPost />} />
                    <Route path="/authors/:slug" element={<AuthorPage />} />

                    <Route path="/tour-packages-from-bhilai" element={<TourPackagesFromBhilai />} />
                    <Route path="/tour-packages-from-raipur" element={<TourPackagesFromRaipur />} />
                    <Route path="/dubai-tour-packages-from-bhilai" element={<Navigate to="/international-tours/dubai" replace />} />

                    {/* Raipur Silo Children */}
                    <Route path="/tour-packages-from-raipur/international-tours" element={<InternationalToursFromRaipur />} />
                    <Route path="/tour-packages-from-raipur/weekend-getaways" element={<WeekendGetawaysRaipur />} />

                    {/* Bhilai Silo Children */}
                    <Route path="/tour-packages-from-bhilai/international-tours" element={<InternationalToursFromBhilai />} />
                    <Route path="/tour-packages-from-bhilai/honeymoon-packages" element={<HoneymoonPackagesFromBhilai />} />

                    {/* Phase 1: Goa Search Monopoly */}
                    <Route path="/chardham-yatra-package-from-bhilai" element={<ChardhamYatraPackageFromBhilai />} />
                    <Route path="/rajasthan-tour-package-from-bhilai" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/nepal-tour-package-from-bhilai" element={<Navigate to="/international-packages" replace />} />

                    {/* Bilaspur Legacy Redirects */}
                    <Route path="/domestic-tours/goa-from-bilaspur" element={<Navigate to="/bilaspur/goa-package" replace />} />
                    <Route path="/domestic-tours/shimla-from-bilaspur" element={<Navigate to="/bilaspur/shimla-package" replace />} />
                    <Route path="/domestic-tours/ladakh-from-bilaspur" element={<Navigate to="/bilaspur/ladakh-package" replace />} />
                    <Route path="/domestic-tours/rajasthan-from-bilaspur" element={<Navigate to="/bilaspur/rajasthan-package" replace />} />
                    <Route path="/international-tours/malaysia-from-bilaspur" element={<Navigate to="/bilaspur/malaysia-package" replace />} />
                    <Route path="/international-tours/vietnam-from-bilaspur" element={<Navigate to="/bilaspur/vietnam-package" replace />} />
                    <Route path="/domestic-tours/darjeeling-from-bilaspur" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/domestic-tours/uttarakhand-from-bilaspur" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/domestic-tours/meghalaya-from-bilaspur" element={<Navigate to="/domestic-packages" replace />} />
                    <Route path="/international-tours/maldives-from-bilaspur" element={<Navigate to="/international-packages" replace />} />
                    <Route path="/international-tours/europe-from-bilaspur" element={<Navigate to="/international-packages" replace />} />

                    {/* Sitemap */}
                    <Route path="/sitemap" element={<Sitemap />} />

                    {/* New Content Hub Routes - Phase 9 */}
                    <Route path="/guides/where-to-go-from-bhilai" element={<WhereToGoFromBhilai />} />
                    <Route path="/guides/after-booking-guide" element={<AfterBookingGuide />} />
                    <Route path="/guides/manali-in-winter" element={<ManaliInWinter />} />
                    <Route path="/guides/atal-tunnel-solang-guide" element={<AtalTunnelSolangGuide />} />
                    <Route path="/guides/manali-weather-by-month" element={<ManaliWeatherByMonth />} />
                    <Route path="/guides/manali-snow-packing-list" element={<ManaliSnowPackingList />} />
                    <Route path="/domestic-tours/haridwar-rishikesh" element={<HaridwarRishikeshMaster />} />
                    <Route path="/international-tours/canton-fair-china" element={<CantonFairMaster />} />
                    <Route path="/guides/canton-fair-visa-for-indians" element={<CantonFairVisaGuide />} />
                    <Route path="/guides/canton-fair-dates-and-phases" element={<CantonFairDatesGuide />} />
                    <Route path="/guides/canton-fair-buyer-registration-guide" element={<CantonFairBuyerBadgeGuide />} />
                    <Route path="/international-tours/vietnam" element={<VietnamMaster />} />
                    <Route path="/international-tours/almaty-kazakhstan" element={<AlmatyMaster />} />
                    <Route path="/domestic-tours/rajasthan" element={<RajasthanMaster />} />
                    <Route path="/domestic-tours/puri-jagannath-dham" element={<PuriMaster />} />
                    <Route path="/pilgrimage-packages" element={<PilgrimagePackages />} />
                    <Route path="/senior-citizen-tour-packages" element={<SeniorCitizenTourPackages />} />
                    <Route path="/travel-services/travel-insurance" element={<TravelInsurance />} />
                    <Route path="/corporate-tours" element={<CorporateTourPackagesBhilai />} />
                    <Route path="/mice-tours" element={<CorporateTourPackagesBhilai />} />
                    <Route path="/travel-services/forex-assistance" element={<CurrencyGuide />} />
                    <Route path="/comparisons/goa-vs-manali-from-chhattisgarh" element={<GoaVsManali />} />
                    <Route path="/comparisons/pattaya-vs-phuket" element={<PattayaVsPhuket />} />
                    <Route path="/comparisons/dubai-vs-abu-dhabi" element={<DubaiVsAbuDhabi />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* FAQ Silos - Phase 29 */}
                    <Route path="/faqs/train-booking" element={<TrainBookingFAQ />} />

                    {/* Generic Package Route */}
                    <Route path="/package/:packageId" element={<PackageDetails />} />

                    <Route path="/:destinationSlug/:pageSlug" element={<DestinationContent />} />

                    {/* Programmatic Scale Route (Phase 2 SEO) */}
                    <Route path="/packages/from-:origin/:destination" element={<ProgrammaticPackage />} />

                    {/* Trust Pillars (Case Studies) */}
                    <Route path="/case-studies/dubai-corporate-tour" element={<DubaiCorporate />} />
                    <Route path="/case-studies/chardham-vip-yatra" element={<ChardhamVIP />} />
                    <Route path="/case-studies/thailand-honeymoon" element={<ThailandHoneymoon />} />

                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </GlobalError>
              <CookieConsent />
              <PWAInstallPrompt />
              <StickyMobileCTA />
            </BrowserRouter >
          </TooltipProvider >
        </SecurityProvider >
      </ThemeProvider >
    </CurrencyProvider>
  </QueryClientProvider >
);

export default App;
