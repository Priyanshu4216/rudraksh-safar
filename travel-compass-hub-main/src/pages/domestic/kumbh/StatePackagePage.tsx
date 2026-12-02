import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams, Navigate } from 'react-router-dom';
import { KumbhLayout } from '@/components/kumbh/KumbhLayout';
import { KumbhArticleSchema } from '@/components/kumbh/seo/KumbhArticleSchema';
import { KumbhFAQSchema } from '@/components/kumbh/seo/KumbhFAQSchema';
import { KumbhPackageCardsGrid } from '@/components/kumbh/KumbhPackageCardsGrid';
import { KumbhCityLinksSection } from '@/components/kumbh/KumbhCityLinksSection';
import { ALL_KUMBH_CITIES } from '@/data/kumbh/cities';
import { getStateBySlug, getCitiesForState } from '@/data/kumbh/allIndiaCities';
import { KUMBH_SITE } from '@/data/kumbh/site';
import { MapPin, Train, Plane, Calendar, MessageCircle, ArrowRight } from 'lucide-react';
import { waGenericHref } from '@/config/contact';

interface StatePackagePageProps {
  lang?: 'en' | 'hi';
}

const StatePackagePage: React.FC<StatePackagePageProps> = ({ lang = 'en' }) => {
  const { stateSlug } = useParams<{ stateSlug: string }>();
  const isHi = lang === 'hi';

  const state = stateSlug ? getStateBySlug(stateSlug) : undefined;

  if (!state) {
    return <Navigate to={isHi ? "/hi/kumbh-mela-2027/packages" : "/kumbh-mela-2027/packages"} replace />;
  }

  const stateCities = getCitiesForState(state, ALL_KUMBH_CITIES);

  const breadcrumbs = [
    { name: isHi ? 'होम' : 'Home', url: '/' },
    { name: isHi ? 'हरिद्वार कुंभ 2027' : 'Haridwar Kumbh 2027', url: isHi ? '/hi/kumbh-mela-2027' : '/kumbh-mela-2027' },
    { name: isHi ? 'यात्रा पैकेज' : 'Packages', url: isHi ? '/hi/kumbh-mela-2027/packages' : '/kumbh-mela-2027/packages' },
    { name: isHi ? state.nameHi : state.nameEn, url: isHi ? `/hi/kumbh-mela-2027/packages/state/${state.slug}` : `/kumbh-mela-2027/packages/state/${state.slug}` }
  ];

  const canonicalUrl = isHi
    ? `https://rudrakshsafar.com/hi/kumbh-mela-2027/packages/state/${state.slug}`
    : `https://rudrakshsafar.com/kumbh-mela-2027/packages/state/${state.slug}`;

  const stateKeywords = [
    `kumbh mela 2027 package from ${state.nameEn.toLowerCase()}`,
    `haridwar kumbh 2027 tour from ${state.nameEn.toLowerCase()}`,
    `${state.nameEn.toLowerCase()} to haridwar kumbh yatra`,
    `ardh kumbh 2027 packages ${state.nameEn.toLowerCase()}`,
    ...stateCities.slice(0, 6).map(c => `kumbh mela package from ${c.nameEn.toLowerCase()}`)
  ].join(', ');

  const stateFaqs = [
    {
      id: `faq-${state.slug}-1`,
      questionEn: `How can pilgrims from ${state.nameEn} travel to Haridwar Kumbh Mela 2027?`,
      questionHi: `${state.nameHi} के श्रद्धालु हरिद्वार कुंभ मेला 2027 की यात्रा कैसे करें?`,
      answerEn: `Pilgrims from ${state.nameEn} can travel via express trains from ${state.majorRailHub} or fly via ${state.majorAirport} to Delhi (DEL) / Dehradun (DED). Rudraksh Safar arranges complete Haridwar hotel stays, MAP meals, and Ganga Snan assistance starting at ₹4,199 per person.`,
      answerHi: `${state.nameHi} के यात्री ${state.majorRailHub} से एक्सप्रेस ट्रेन या ${state.majorAirport} से दिल्ली/देहरादून की फ्लाइट द्वारा आसानी से हरिद्वार पहुंच सकते हैं। रुद्राक्ष सफ़र मात्र ₹4,199 प्रति व्यक्ति से संपूर्ण यात्रा पैकेज प्रदान करता है।`
    },
    {
      id: `faq-${state.slug}-2`,
      questionEn: `Which cities in ${state.nameEn} are covered under Rudraksh Safar Kumbh 2027 packages?`,
      questionHi: `रुद्राक्ष सफ़र के कुंभ 2027 पैकेज में ${state.nameHi} के कौन-कौन से शहर शामिल हैं?`,
      answerEn: `We offer dedicated departure guidance and custom group packages for pilgrims from ${stateCities.length} major cities in ${state.nameEn}, including ${stateCities.slice(0, 5).map(c => c.nameEn).join(', ')}, and more.`,
      answerHi: `हम ${state.nameHi} के ${stateCities.length} प्रमुख शहरों (${stateCities.slice(0, 5).map(c => c.nameHi).join(', ')} आदि) के यात्रियों के लिए विशेष मार्गदर्शन और समूह पैकेज प्रदान करते हैं।`
    }
  ];

  const [groupSize, setGroupSize] = useState('4');

  const handleStateWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = isHi
      ? `नमस्ते रुद्राक्ष सफ़र, मैं ${state.nameHi} से हूँ। हमें ${state.nameHi} से हरिद्वार कुंभ 2027 के लिए (${groupSize} सदस्य) पैकेज की जानकारी चाहिए।`
      : `Hi Rudraksh Safar, I am enquiring from ${state.nameEn} for Haridwar Kumbh Mela 2027 packages for ${groupSize} people. Please share best rates.`;
    window.open(waGenericHref(KUMBH_SITE.whatsappNumber), '_blank');
  };

  return (
    <KumbhLayout breadcrumbs={breadcrumbs} lang={lang}>
      <Helmet>
        <title>
          {isHi
            ? `${state.nameHi} से हरिद्वार कुंभ मेला 2027 टूर पैकेज | ${stateCities.length} शहर`
            : `Kumbh Mela 2027 Tour Packages from ${state.nameEn} | ${stateCities.length} Cities`}
        </title>
        <meta
          name="description"
          content={
            isHi
              ? `${state.nameHi} के ${stateCities.length} प्रमुख शहरों से हरिद्वार कुंभ मेला 2027 टूर पैकेज मात्र ₹4,199 से शुरू। ट्रेन, फ्लाइट, होटल प्रवास एवं सात्विक भोजन सहित।`
              : `Haridwar Kumbh Mela 2027 tour packages from ${state.nameEn} starting at ₹4,199/person. Rail & flight connectivity across ${stateCities.length} cities, hotel stays, MAP meals & Ganga Snan.`
          }
        />
        <meta name="keywords" content={stateKeywords} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href={`https://rudrakshsafar.com/kumbh-mela-2027/packages/state/${state.slug}`} />
        <link rel="alternate" hrefLang="hi" href={`https://rudrakshsafar.com/hi/kumbh-mela-2027/packages/state/${state.slug}`} />
        <link rel="alternate" hrefLang="x-default" href={`https://rudrakshsafar.com/kumbh-mela-2027/packages/state/${state.slug}`} />
        <meta property="og:title" content={isHi ? `${state.nameHi} से कुंभ मेला 2027 पैकेज` : `Kumbh Mela 2027 Tour Packages from ${state.nameEn}`} />
        <meta property="og:description" content={`Verified Haridwar Kumbh 2027 packages from ${state.nameEn} starting ₹4,199 per person.`} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
      </Helmet>

      <KumbhFAQSchema faqs={stateFaqs} lang={lang} />
      <KumbhArticleSchema
        headline={isHi ? `${state.nameHi} से हरिद्वार कुंभ मेला 2027 यात्रा पैकेज` : `Haridwar Kumbh Mela 2027 Tour Packages from ${state.nameEn}`}
        description={`Complete state pilgrimage guide and package options from ${state.nameEn} to Haridwar Ardh Kumbh 2027.`}
        url={canonicalUrl}
        lang={lang}
      />

      {/* State Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/30 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>{isHi ? `${state.nameHi} राज्य प्रस्थान हब` : `${state.nameEn} State Pilgrimage Hub`}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
          {isHi
            ? `${state.nameHi} से हरिद्वार कुंभ मेला 2027 टूर पैकेज`
            : `Haridwar Kumbh Mela 2027 Packages from ${state.nameEn}`}
        </h1>

        <p className="text-sm md:text-base text-muted-foreground max-w-3xl leading-relaxed">
          {isHi
            ? `${state.nameHi} के ${stateCities.length} प्रमुख शहरों से पवित्र हरिद्वार अर्ध कुंभ 2027 के लिए विशेष रूप से तैयार यात्रा पैकेज।`
            : `Dedicated Haridwar Ardh Kumbh 2027 packages, train/flight guidance, and family group tours serving ${stateCities.length} cities across ${state.nameEn}.`}
        </p>
      </header>

      {/* Train & Flight Hub Details for State */}
      <section className="my-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Train className="w-4 h-4" />
            <span>{isHi ? "प्रमुख रेलवे जंक्शन" : "Major Rail Hubs"}</span>
          </div>
          <p className="text-sm font-medium text-foreground">{state.majorRailHub}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Plane className="w-4 h-4" />
            <span>{isHi ? "प्रमुख एयरपोर्ट कनेक्टिविटी" : "Major Airports"}</span>
          </div>
          <p className="text-sm font-medium text-foreground">{state.majorAirport}</p>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Calendar className="w-4 h-4" />
            <span>{isHi ? "हरिद्वार से औसत दूरी" : "Approx. Distance"}</span>
          </div>
          <p className="text-sm font-medium text-foreground">{state.approxDistanceKm} ({state.region} India)</p>
        </div>
      </section>

      {/* All 9 Modern Kumbh Package Cards */}
      <section className="my-10 pt-6 border-t border-border/60" aria-label="Kumbh Tour Packages Cards">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
            {isHi
              ? `${state.nameHi} के यात्रियों के लिए सभी 9 कुंभ पैकेज`
              : `All 9 Verified Kumbh 2027 Packages for ${state.nameEn} Pilgrims`}
          </h2>
          <p className="text-xs md:text-sm text-muted-foreground">
            {isHi
              ? "शुरुआती कीमत मात्र ₹4,199 प्रति व्यक्ति से। विस्तृत कार्यक्रम देखने के लिए किसी भी पैकेज कार्ड पर क्लिक करें:"
              : "Starting from ₹4,199 per person. Click any card below to inspect day-by-day point itineraries or download the PDF:"}
          </p>
        </div>

        <KumbhPackageCardsGrid lang={lang} cityName={isHi ? state.nameHi : state.nameEn} />
      </section>

      {/* Cities inside this State */}
      <section className="my-10 pt-6 border-t border-border/60">
        <h2 className="text-2xl font-serif font-bold text-foreground mb-3">
          {isHi
            ? `${state.nameHi} के शहर अनुसार कुंभ पैकेज (${stateCities.length} शहर)`
            : `Select Your City in ${state.nameEn} (${stateCities.length} Cities)`}
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground mb-5">
          {isHi
            ? "अपने शहर के लिए ट्रेन, फ्लाइट और कस्टम प्रस्थान विवरण देखने हेतु नीचे क्लिक करें:"
            : "Click your city below for dedicated train/flight connectivity and localized Kumbh 2027 departure details:"}
        </p>

        <div className="flex flex-wrap gap-2.5">
          {stateCities.map((c) => {
            const url = isHi
              ? `/hi/kumbh-mela-2027/packages/${c.slug}`
              : `/kumbh-mela-2027/packages/${c.slug}`;
            return (
              <Link
                key={c.slug}
                to={url}
                title={`Kumbh Mela 2027 Tour Package from ${c.nameEn}, ${state.nameEn} - Starting ₹4,199`}
                className="px-4 py-2 rounded-full border border-border/90 bg-card text-foreground/90 hover:border-orange-500 hover:bg-orange-500/5 hover:text-orange-600 dark:hover:text-orange-400 text-xs sm:text-sm font-medium transition-all shadow-xs inline-flex items-center gap-1.5"
              >
                <span>{isHi ? `${c.nameHi} से` : `From ${c.nameEn}`}</span>
                <ArrowRight className="w-3 h-3 opacity-60" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick State Enquiry Bar */}
      <section className="my-10 p-6 rounded-2xl border border-orange-500/30 bg-orange-500/5">
        <form onSubmit={handleStateWhatsApp} className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-foreground">
              {isHi ? `${state.nameHi} से समूह या परिवार बुकिंग?` : `Planning a Family or Group Yatra from ${state.nameEn}?`}
            </h3>
            <p className="text-xs text-muted-foreground">
              {isHi ? "10 मिनट के भीतर कस्टम कोटेशन प्राप्त करें।" : "Get an instant custom quotation with train/flight coordination on WhatsApp."}
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="number"
              min="1"
              max="100"
              value={groupSize}
              onChange={(e) => setGroupSize(e.target.value)}
              aria-label="Group Size"
              className="w-20 h-11 px-3 rounded-xl border border-border bg-background text-sm"
            />
            <button
              type="submit"
              className="flex-1 sm:flex-none h-11 px-5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isHi ? "व्हाट्सएप पर पूछें" : "Enquire on WhatsApp"}</span>
            </button>
          </div>
        </form>
      </section>

      {/* All 28 States & Cities Explorer */}
      <KumbhCityLinksSection lang={lang} currentStateSlug={state.slug} />
    </KumbhLayout>
  );
};

export default StatePackagePage;
