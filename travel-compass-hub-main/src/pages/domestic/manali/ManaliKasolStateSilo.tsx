import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams, Navigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import AEOManaliKasolBox from '@/components/seo/AEOManaliKasolBox';
import { ManaliCityLinksSection } from '@/components/manali/ManaliCityLinksSection';
import { getStateBySlug } from '@/data/kumbh/allIndiaCities';
import { getManaliCitiesForState } from '@/data/manaliKasolSiloData';
import {
  MapPin,
  Train,
  Plane,
  Calendar,
  CheckCircle2,
  Download,
  MessageCircle,
  ArrowRight,
  Flame,
  Mountain,
  Bus,
  Utensils,
  Bed,
  Users
} from 'lucide-react';
import { CONTACT } from '@/config/contact';

const ManaliKasolStateSilo: React.FC = () => {
  const { stateSlug } = useParams<{ stateSlug: string }>();
  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    return <Navigate to="/manali-kasol-strangers-trip" replace />;
  }

  const stateCities = getManaliCitiesForState(state.slug, state.nameEn);
  const canonicalUrl = `https://rudrakshsafar.com/manali-kasol-strangers-trip/state/${state.slug}`;
  const officialPdfUrl = '/Pdf/Rudraksh_Safar_Manali_Kasol_5999.pdf';
  const contactPhone = `${CONTACT.secondaryPhoneCompact}`;

  const [groupSize, setGroupSize] = useState('1');

  const metaKeywords = [
    `Manali Kasol strangers trip from ${state.nameEn}`,
    `Manali Kasol package 5999 ${state.nameEn}`,
    `solo trip to Manali from ${state.nameEn}`,
    `cheapest Manali trip from ${state.nameEn}`,
    `budget Himachal group tour ${state.nameEn}`,
    ...stateCities.slice(0, 6).map(c => `Manali Kasol trip from ${c.cityName}`)
  ].join(', ');

  const breadcrumbItems = [
    { label: 'Manali × Kasol Strangers Trip', path: '/manali-kasol-strangers-trip' },
    { label: state.nameEn, path: `/manali-kasol-strangers-trip/state/${state.slug}` }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `How do solo travellers from ${state.nameEn} join the ₹5,999 Manali × Kasol Strangers Trip?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Our Manali × Kasol Strangers Trip starts every Friday evening from Delhi (Majnu Ka Tila / RK Ashram) at ₹5,999 per person. Travellers from ${state.nameEn} can reach Delhi via express train from ${state.majorRailHub} or fly via ${state.majorAirport} to Delhi (DEL).`
        }
      },
      {
        "@type": "Question",
        "name": `Which cities in ${state.nameEn} are covered for group coordination?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We coordinate train/flight arrival timings and squad WhatsApp groups for travellers across ${stateCities.length} cities in ${state.nameEn}, including ${stateCities.slice(0, 5).map(c => c.cityName).join(', ')}, and more.`
        }
      }
    ]
  };

  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": `Manali × Kasol Strangers Trip from ${state.nameEn} ₹5,999`,
    "description": `3 Nights / 4 Days Delhi-Kasol-Manali-Solang Valley strangers group tour for travellers from ${state.nameEn}. Includes AC Tempo Traveller, riverside camp, hotel, MAP meals & bonfire.`,
    "url": canonicalUrl,
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": "5999",
      "availability": "https://schema.org/InStock"
    }
  };

  const handleWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello Rudraksh Safar, I am from ${state.nameEn} and want to book the Manali × Kasol Strangers Trip (₹5,999) for ${groupSize} person(s). Please share train/flight guidance and upcoming Friday batch slots.`;
    window.open(`https://wa.me/91${contactPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Helmet>
        <title>{`Manali × Kasol Strangers Trip from ${state.nameEn} ₹5,999 | ${stateCities.length} Cities`}</title>
        <meta
          name="description"
          content={`Book Manali & Kasol Strangers Group Trip from ${state.nameEn} for ₹5,999! Come solo, meet your squad. Train/flight coordination across ${stateCities.length} cities, Kasol riverside camp, Solang Valley & bonfire.`}
        />
        <meta name="keywords" content={metaKeywords} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={`Manali × Kasol Strangers Trip from ${state.nameEn} ₹5,999`} />
        <meta property="og:description" content={`Curated 3N/4D Himachal group trip from ${state.nameEn}. AC Tempo Traveller, Kasol camp, Manali hotel & MAP meals at ₹5,999.`} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(tripSchema)}</script>
      </Helmet>

      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <Breadcrumbs items={breadcrumbItems} />

          {/* Header */}
          <header className="mt-6 mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>{state.nameEn} State Departure Hub · ₹5,999</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 leading-tight">
              Manali × Kasol Strangers Trip from {state.nameEn}
            </h1>

            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              Come solo, leave with a squad! Complete train & flight transit guidance from {stateCities.length} cities across {state.nameEn} to our Friday evening Delhi departure hub.
            </p>
          </header>

          {/* AEO Answer Box */}
          <AEOManaliKasolBox cityName={state.nameEn} citySlug={`/manali-kasol-strangers-trip/state/${state.slug}`} />

          {/* Transit Summary Cards */}
          <section className="my-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-wider mb-2">
                <Train className="w-4 h-4" />
                <span>Major Rail Hubs ({state.nameEn})</span>
              </div>
              <p className="text-sm font-medium">{state.majorRailHub}</p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-wider mb-2">
                <Plane className="w-4 h-4" />
                <span>Airport Connectivity</span>
              </div>
              <p className="text-sm font-medium">{state.majorAirport}</p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-wider mb-2">
                <Calendar className="w-4 h-4" />
                <span>Batch Reporting</span>
              </div>
              <p className="text-sm font-medium">Every Friday 6:00 PM · Delhi (Majnu Ka Tila / RK Ashram)</p>
            </div>
          </section>

          {/* Featured Package Card for this State */}
          <section className="my-10 p-6 md:p-8 rounded-3xl border-2 border-amber-500/40 bg-white dark:bg-slate-900 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
                  <span>MOST POPULAR YOUTH & SOLO TRIP</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold">
                  Manali × Kasol Strangers Group Trip (3 Nights / 4 Days)
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Delhi → Kasol Riverside Camp → Chalal Trek → Manali → Solang Valley → Mall Road → Delhi
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-medium">
                  <div className="flex items-center gap-2"><Bus className="w-4 h-4 text-amber-600" /> AC Tempo Traveller</div>
                  <div className="flex items-center gap-2"><Bed className="w-4 h-4 text-amber-600" /> Camp + Hotel Stay</div>
                  <div className="flex items-center gap-2"><Utensils className="w-4 h-4 text-amber-600" /> Breakfast + Dinner</div>
                  <div className="flex items-center gap-2"><Flame className="w-4 h-4 text-amber-600" /> Bonfire & DJ Night</div>
                  <div className="flex items-center gap-2"><Mountain className="w-4 h-4 text-amber-600" /> Solang Snow Point</div>
                  <div className="flex items-center gap-2"><Users className="w-4 h-4 text-amber-600" /> Verified Solo Squad</div>
                </div>
              </div>

              <div className="lg:w-72 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 shrink-0">
                <div>
                  <span className="text-xs text-slate-500 block">Special Squad Price</span>
                  <div className="text-3xl font-bold font-serif text-amber-600">₹5,999 <span className="text-xs font-normal text-slate-500">/ person</span></div>
                </div>

                <Link
                  to="/manali-kasol-strangers-trip"
                  className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <span>View Full Itinerary & Book</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={officialPdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF Itinerary</span>
                </a>
              </div>
            </div>
          </section>

          {/* Cities inside this State */}
          <section className="my-10 pt-6 border-t border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-serif font-bold mb-2">
              Departures from Cities in {state.nameEn} ({stateCities.length} Cities)
            </h2>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-5">
              Select your city below to view exact train/flight transit timings, squad WhatsApp meetup info, and local FAQs:
            </p>

            <div className="flex flex-wrap gap-2.5">
              {stateCities.map((c) => (
                <Link
                  key={c.cityKey}
                  to={c.slug}
                  title={`Manali Kasol Strangers Trip ₹5,999 from ${c.cityName}, ${state.nameEn}`}
                  className="px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-500 hover:text-amber-600 text-xs sm:text-sm font-medium transition-all shadow-xs inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>From {c.cityName}</span>
                </Link>
              ))}
            </div>
          </section>

          {/* Quick WhatsApp Form */}
          <section className="my-10 p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
            <form onSubmit={handleWhatsAppEnquiry} className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-serif font-bold text-lg">Joining from {state.nameEn}?</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Message our coordinators for train/flight timing sync & upcoming Friday batch seat availability.
                </p>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={groupSize}
                  onChange={(e) => setGroupSize(e.target.value)}
                  aria-label="Travelers count"
                  className="w-20 h-11 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
                <button
                  type="submit"
                  className="flex-1 sm:flex-none h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book / Enquire on WhatsApp</span>
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* All 28 States + 690 Cities Silo Navigator */}
        <ManaliCityLinksSection currentStateSlug={state.slug} />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default ManaliKasolStateSilo;
