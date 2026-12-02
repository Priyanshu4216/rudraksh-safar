import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { KumbhLayout } from '@/components/kumbh/KumbhLayout';
import { KumbhArticleSchema } from '@/components/kumbh/seo/KumbhArticleSchema';
import { KumbhFAQSchema } from '@/components/kumbh/seo/KumbhFAQSchema';
import { KumbhPackageCardsGrid } from '@/components/kumbh/KumbhPackageCardsGrid';
import { FaqAccordion } from '@/components/kumbh/FaqAccordion';
import { CHHATTISGARH_CITIES } from '@/data/kumbh/cities';
import { KUMBH_PACKAGES } from '@/data/kumbh/packages';
import { SNAN_DATES_2027 } from '@/data/kumbh/kumbh2027';
import { KUMBH_SITE } from '@/data/kumbh/site';
import { CONTACT, telHref, waGenericHref } from '@/config/contact';
import {
  MapPin,
  Train,
  Plane,
  ShieldCheck,
  Calendar,
  Building2,
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';

interface ChhattisgarhStateLandingPageProps {
  lang?: 'en' | 'hi';
}

const ChhattisgarhStateLandingPage: React.FC<ChhattisgarhStateLandingPageProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  const breadcrumbs = [
    { name: isHi ? 'होम' : 'Home', url: '/' },
    { name: isHi ? 'हरिद्वार कुंभ 2027' : 'Haridwar Kumbh 2027', url: isHi ? '/hi/kumbh-mela-2027' : '/kumbh-mela-2027' },
    { name: isHi ? 'यात्रा पैकेज' : 'Packages', url: isHi ? '/hi/kumbh-mela-2027/packages' : '/kumbh-mela-2027/packages' },
    { name: isHi ? 'छत्तीसगढ़ प्रस्थान' : 'Chhattisgarh Departures', url: isHi ? '/hi/kumbh-mela-2027/packages/chhattisgarh' : '/kumbh-mela-2027/packages/chhattisgarh' }
  ];

  const canonicalUrl = isHi
    ? 'https://rudrakshsafar.com/hi/kumbh-mela-2027/packages/chhattisgarh'
    : 'https://rudrakshsafar.com/kumbh-mela-2027/packages/chhattisgarh';

  const pageTitle = isHi
    ? 'छत्तीसगढ़ से हरिद्वार कुंभ 2027 पैकेज | ₹4,199 से शुरू'
    : 'Haridwar Kumbh 2027 Packages from Chhattisgarh | ₹4,199+';

  const pageDescription = isHi
    ? 'छत्तीसगढ़ (रायपुर, भिलाई, बिलासपुर, दुर्ग, राजनांदगांव) से हरिद्वार अर्ध कुंभ 2027 पैकेज मात्र ₹4,199 से। ट्रेन, फ्लाइट, होटल, सात्विक भोजन व भिलाई कार्यालय सहायता।'
    : 'Haridwar Ardh Kumbh 2027 tour packages from Chhattisgarh (Raipur, Bhilai, Bilaspur, Durg, Rajnandgaon) starting ₹4,199. Train/flight, hotels, sattvic meals & Bhilai office.';

  const pageKeywords = isHi
    ? 'छत्तीसगढ़ से कुंभ मेला 2027 पैकेज, रायपुर से हरिद्वार कुंभ यात्रा, भिलाई से कुंभ टूर पैकेज, बिलासपुर से हरिद्वार ट्रेन कुंभ, दुर्ग से कुंभ मेला 2027, राजनांदगांव कुंभ पैकेज, रुद्राक्ष सफ़र भिलाई'
    : 'kumbh mela 2027 packages from chhattisgarh, haridwar kumbh 2027 tour from raipur, kumbh mela package from bhilai, bilaspur to haridwar kumbh 2027, durg to haridwar kumbh yatra, rajnandgaon kumbh package, rudraksh safar chhattisgarh';

  const ogImage = `${KUMBH_SITE.canonicalBase}/assets/kumbh-mela-2027-haridwar.jpg`;

  const amritSnans = SNAN_DATES_2027.filter((s) => s.type === 'amrit');

  const chhattisgarhFaqs = [
    {
      id: 'cg-faq-1',
      questionEn: 'How can pilgrims from Chhattisgarh travel to Haridwar Kumbh Mela 2027?',
      questionHi: 'छत्तीसगढ़ के श्रद्धालु हरिद्वार कुंभ मेला 2027 की यात्रा कैसे कर सकते हैं?',
      answerEn: 'Pilgrims from Chhattisgarh can board express trains from Raipur Junction (R), Durg Junction (DURG), Bilaspur Junction (BSP), or Rajnandgaon (RJN) via Delhi/Hazrat Nizamuddin to Haridwar, or fly from Swami Vivekananda Airport Raipur (RPR) to Delhi (DEL) or Dehradun (DED) with coordinated road transfers to Haridwar.',
      answerHi: 'छत्तीसगढ़ के श्रद्धालु रायपुर जंक्शन (R), दुर्ग जंक्शन (DURG), बिलासपुर जंक्शन (BSP) या राजनांदगांव (RJN) से दिल्ली/हजरत निजामुद्दीन होते हुए हरिद्वार के लिए एक्सप्रेस ट्रेन ले सकते हैं, या रायपुर एयरपोर्ट (RPR) से दिल्ली/देहरादून की फ्लाइट द्वारा सुगम टैक्सी ट्रांसफर के साथ हरिद्वार पहुंच सकते हैं।'
    },
    {
      id: 'cg-faq-2',
      questionEn: 'What is the starting price of Haridwar Kumbh 2027 tour packages from Chhattisgarh?',
      questionHi: 'छत्तीसगढ़ से हरिद्वार कुंभ 2027 टूर पैकेज की शुरुआती कीमत क्या है?',
      answerEn: 'Rudraksh Safar Haridwar Kumbh 2027 land packages start at ₹4,199 per person (1N/2D Darshan) and go up to multi-day Haridwar–Rishikesh–Devprayag–Neelkanth itineraries with MAP sattvic meals, verified ashram/hotel stays, and 24/7 local assistance. Train/flight tickets from Chhattisgarh are quoted transparently as per travel dates.',
      answerHi: 'रुद्राक्ष सफ़र के हरिद्वार कुंभ 2027 लैंड पैकेज ₹4,199 प्रति व्यक्ति (1 रात्रि / 2 दिन दर्शन) से शुरू होते हैं। इनमें होटल/आश्रम प्रवास, शुद्ध सात्विक MAP भोजन और 24/7 स्थानीय सहायता शामिल है। छत्तीसगढ़ से ट्रेन या फ्लाइट टिकट यात्रा तिथि के अनुसार पारदर्शी रूप से जोड़े जाते हैं।'
    },
    {
      id: 'cg-faq-3',
      questionEn: 'Does Rudraksh Safar have a local office in Chhattisgarh for in-person booking?',
      questionHi: 'क्या छत्तीसगढ़ में रुद्राक्ष सफ़र का स्थानीय कार्यालय है जहाँ व्यक्तिगत रूप से बुकिंग कर सकें?',
      answerEn: `Yes. Our Chhattisgarh Head Office is located at ${CONTACT.headOffice.address}. Families from Bhilai, Durg, Raipur, Rajnandgaon, and Bilaspur can visit in person for itinerary consultation, senior citizen planning, and written booking confirmation.`,
      answerHi: `हाँ, हमारा छत्तीसगढ़ मुख्य कार्यालय ${CONTACT.headOffice.addressHi} में स्थित है। भिलाई, दुर्ग, रायपुर, राजनांदगांव और बिलासपुर के परिवार व्यक्तिगत परामर्श, वरिष्ठ नागरिक योजना और लिखित बुकिंग पुष्टि के लिए सीधे कार्यालय आ सकते हैं।`
    },
    {
      id: 'cg-faq-4',
      questionEn: 'Which are the official Amrit Snan dates for Haridwar Ardh Kumbh 2027?',
      questionHi: 'हरिद्वार अर्ध कुंभ 2027 की आधिकारिक अमृत स्नान तिथियां कौन-कौन सी हैं?',
      answerEn: 'As notified by the Uttarakhand Mela Administration, the three official Amrit Snan dates in Haridwar Ardh Kumbh 2027 are 6 March 2027 (Maha Shivratri), 8 March 2027 (Somvati Amavasya), and 14 April 2027 (Mesh Sankranti / Baisakhi). Senior citizens seeking calmer crowds can also choose Basant Panchami or Nav Samvatsar.',
      answerHi: 'उत्तराखंड मेला प्रशासन द्वारा घोषित आधिकारिक कार्यक्रम के अनुसार 2027 के तीन प्रमुख अमृत स्नान 6 मार्च 2027 (महाशिवरात्रि), 8 मार्च 2027 (सोमवती अमावस्या) और 14 अप्रैल 2027 (मेष संक्रांति / बैसाखी) को हैं। कम भीड़ चाहने वाले वरिष्ठ नागरिक बसंत पंचमी या नव संवत्सर तिथियां भी चुन सकते हैं।'
    },
    {
      id: 'cg-faq-5',
      questionEn: 'Are senior citizen and joint-family group departures available from Raipur and Bhilai?',
      questionHi: 'क्या रायपुर और भिलाई से वरिष्ठ नागरिकों और संयुक्त परिवारों के लिए विशेष समूह प्रस्थान उपलब्ध हैं?',
      answerEn: 'Yes. We organize dedicated Chhattisgarh group departures with ground-floor room requests, pure vegetarian sattvic meals, gentle daily pacing, and wheelchair coordination at vehicle checkpoints so elderly parents from Raipur, Bhilai, Durg, and Bilaspur can bathe comfortably.',
      answerHi: 'हाँ, हम रायपुर, भिलाई, दुर्ग और बिलासपुर के संयुक्त परिवारों एवं वरिष्ठ नागरिकों के लिए विशेष समूह यात्राएं आयोजित करते हैं, जिनमें भूतल कमरे, शुद्ध सात्विक भोजन, सहज गति और चेकपॉइंट्स पर व्हीलचेयर समन्वय की सुविधा रहती है।'
    },
    {
      id: 'cg-faq-6',
      questionEn: 'How early should Chhattisgarh families book Kumbh 2027 packages and train tickets?',
      questionHi: 'छत्तीसगढ़ के परिवारों को कुंभ 2027 पैकेज और ट्रेन टिकट कब तक बुक कर लेने चाहिए?',
      answerEn: 'We recommend confirming your Haridwar stay 4 to 6 months ahead of Amrit Snan dates, and locking Indian Railways tickets as soon as the 120-day advance reservation window opens for Durg, Raipur, and Bilaspur origin trains.',
      answerHi: 'अमृत स्नान तिथियों के लिए 4 से 6 माह पूर्व होटल/आश्रम प्रवास सुनिश्चित करने और दुर्ग, रायपुर व बिलासपुर से चलने वाली ट्रेनों में 120 दिन पहले आरक्षण खुलते ही टिकट बुक करने की सलाह दी जाती है।'
    }
  ];

  const packageCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isHi
      ? 'छत्तीसगढ़ से हरिद्वार कुंभ मेला 2027 यात्रा पैकेज'
      : 'Haridwar Kumbh Mela 2027 Tour Packages from Chhattisgarh',
    url: canonicalUrl,
    numberOfItems: KUMBH_PACKAGES.length,
    itemListElement: KUMBH_PACKAGES.map((pkg, idx) => {
      const numericPrice = pkg.priceStarting.replace(/[^0-9]/g, '');
      const pkgUrl = isHi
        ? `${KUMBH_SITE.canonicalBase}/hi/kumbh-mela-2027/packages/${pkg.slug}`
        : `${KUMBH_SITE.canonicalBase}/kumbh-mela-2027/packages/${pkg.slug}`;
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'TouristTrip',
          name: isHi ? pkg.titleHi : pkg.titleEn,
          description: `${pkg.duration} — ${isHi ? pkg.routeHi : pkg.routeEn}`,
          url: pkgUrl,
          touristType: 'Pilgrims & Families from Chhattisgarh',
          offers: {
            '@type': 'Offer',
            price: numericPrice || '4199',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: pkgUrl,
          },
        },
      };
    }),
  };

  const localTravelAgencySchema = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: CONTACT.brandName,
    url: KUMBH_SITE.canonicalBase,
    telephone: CONTACT.phoneE164,
    email: CONTACT.supportEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${CONTACT.headOffice.line1}, ${CONTACT.headOffice.line2}`,
      addressLocality: CONTACT.headOffice.city,
      addressRegion: CONTACT.headOffice.state,
      postalCode: CONTACT.headOffice.postalCode,
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'State',
      name: 'Chhattisgarh',
    },
    sameAs: [...CONTACT.sameAs],
  };

  return (
    <KumbhLayout breadcrumbs={breadcrumbs} lang={lang}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href="https://rudrakshsafar.com/kumbh-mela-2027/packages/chhattisgarh" />
        <link rel="alternate" hrefLang="hi" href="https://rudrakshsafar.com/hi/kumbh-mela-2027/packages/chhattisgarh" />
        <link rel="alternate" hrefLang="x-default" href="https://rudrakshsafar.com/kumbh-mela-2027/packages/chhattisgarh" />

        {/* Open Graph */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={CONTACT.brandName} />
        <meta property="og:locale" content={isHi ? 'hi_IN' : 'en_IN'} />
        <meta property="og:image" content={ogImage} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />

        {/* Package Catalog & Local Chhattisgarh Agency Schema */}
        <script type="application/ld+json">{JSON.stringify(packageCatalogSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(localTravelAgencySchema)}</script>
      </Helmet>

      <KumbhFAQSchema faqs={chhattisgarhFaqs} lang={lang} />
      <KumbhArticleSchema
        headline={pageTitle}
        description={pageDescription}
        url={canonicalUrl}
        lang={lang}
      />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-600/10 border border-orange-600/30 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>{isHi ? "छत्तीसगढ़ तीर्थ प्रस्थान केंद्र" : "Chhattisgarh Regional Pilgrimage Hub"}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
          {isHi
            ? "छत्तीसगढ़ से हरिद्वार अर्ध कुंभ 2027: संपूर्ण यात्रा पैकेज एवं प्रस्थान योजना"
            : "Haridwar Ardh Kumbh 2027 Tour Packages from Chhattisgarh"}
        </h1>

        <p className="text-muted-foreground text-sm md:text-base max-w-3xl leading-relaxed">
          {isHi
            ? "रुद्राक्ष सफ़र छत्तीसगढ़ के श्रद्धालुओं को हरिद्वार अर्ध कुंभ 2027 हेतु विशेष समूह प्रस्थान, सुरक्षित आवास, सात्विक भोजन और भिलाई मुख्य कार्यालय से स्थानीय परामर्श प्रदान करता है।"
            : "Rudraksh Safar coordinates dedicated pilgrimage departures from Chhattisgarh's primary railway, air, and commercial hubs—delivering verified Haridwar stays, sattvic meals, and in-person planning from our Bhilai Head Office."}
        </p>
      </header>

      {/* Quick Connectivity & Local Trust Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8" aria-label="Chhattisgarh Travel Highlights">
        <div className="p-4 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider mb-1.5">
            <Train className="w-4 h-4" />
            <span>{isHi ? 'प्रमुख रेलवे हब' : 'Rail Junctions'}</span>
          </div>
          <p className="text-xs md:text-sm font-medium text-foreground">
            {isHi ? 'रायपुर (R), दुर्ग (DURG), बिलासपुर (BSP), राजनांदगांव' : 'Raipur (R), Durg (DURG), Bilaspur (BSP), Rajnandgaon'}
          </p>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider mb-1.5">
            <Plane className="w-4 h-4" />
            <span>{isHi ? 'हवाई कनेक्टिविटी' : 'Air Connectivity'}</span>
          </div>
          <p className="text-xs md:text-sm font-medium text-foreground">
            {isHi ? 'स्वामी विवेकानंद एयरपोर्ट, रायपुर (RPR) → दिल्ली / देहरादून' : 'Raipur Airport (RPR) → Delhi (DEL) / Dehradun (DED)'}
          </p>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider mb-1.5">
            <Building2 className="w-4 h-4" />
            <span>{isHi ? 'छत्तीसगढ़ मुख्य कार्यालय' : 'Chhattisgarh Head Office'}</span>
          </div>
          <p className="text-xs md:text-sm font-medium text-foreground">
            {isHi ? 'सुपेला, भिलाई (सीधी कार्यालय भेंट उपलब्ध)' : 'Supela, Bhilai (Walk-in Consultation Desk)'}
          </p>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>{isHi ? 'शुरुआती पैकेज दर' : 'Starting Package Tariff'}</span>
          </div>
          <p className="text-xs md:text-sm font-bold text-foreground">
            {isHi ? '₹4,199* प्रति व्यक्ति से (सात्विक MAP भोजन सहित)' : '₹4,199* / person (Stay + Sattvic MAP Meals)'}
          </p>
        </div>
      </section>

      {/* Answer Box */}
      <section className="p-5 md:p-6 rounded-2xl border border-primary/20 bg-primary/5 mb-10">
        <h2 className="font-bold text-base md:text-lg text-foreground mb-2">
          {isHi ? "छत्तीसगढ़ से हरिद्वार कुंभ यात्रा की योजना कैसे बनाएं?" : "How do pilgrims from Chhattisgarh plan their Haridwar Kumbh trip?"}
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
          {isHi
            ? "छत्तीसगढ़ के तीर्थयात्री रायपुर जंक्शन, बिलासपुर जंक्शन, दुर्ग जंक्शन अथवा राजनांदगांव से चलने वाली सुपरफास्ट ट्रेनों अथवा रायपुर एयरपोर्ट से कनेक्टिंग उड़ानों द्वारा हरिद्वार पहुंच सकते हैं। रुद्राक्ष सफ़र सभी 5 प्रमुख शहरों से पूर्व-समन्वित समूह यात्राएं और भिलाई कार्यालय में व्यक्तिगत परामर्श सुविधा उपलब्ध कराता है।"
            : "Pilgrims from Chhattisgarh travel conveniently via direct long-distance trains originating from Durg, Raipur, and Bilaspur Junctions, or via scheduled flights from Raipur Airport. Rudraksh Safar provides scheduled group departures, verified ashram/tent accommodation in Haridwar, and in-person consultations at our Bhilai head office."}
        </p>
      </section>

      {/* City Departure Cards */}
      <section className="my-10">
        <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
          {isHi ? "अपने शहर के अनुसार कुंभ पैकेज चुनें" : "Select Your Departure City in Chhattisgarh"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHHATTISGARH_CITIES.map((city) => (
            <article key={city.slug} className="p-6 rounded-2xl border border-border bg-card flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    {isHi ? city.nameHi : city.nameEn}
                  </h3>
                  {city.hasOffice && (
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-green-600/10 text-green-700 dark:text-green-400 border border-green-600/30">
                      {isHi ? "मुख्य कार्यालय" : "Head Office"}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 text-xs text-muted-foreground mb-4">
                  <p>
                    <strong className="text-foreground">{isHi ? "मुख्य स्टेशन" : "Primary Rail Station"}:</strong> {city.railStations.join(', ')}
                  </p>
                  <p>
                    <strong className="text-foreground">{isHi ? "कैचमेंट क्षेत्र" : "Catchment Towns"}:</strong> {(isHi ? city.catchmentAreasHi : city.catchmentAreasEn).slice(0, 4).join(', ')}
                  </p>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                  {isHi ? city.localAngleHi : city.localAngleEn}
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between gap-2">
                <Link
                  to={isHi ? `/hi/kumbh-mela-2027/packages/${city.slug}` : `/kumbh-mela-2027/packages/${city.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  <span>{isHi ? `${city.nameHi} पैकेज देखें` : `View ${city.nameEn} Package`}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={waGenericHref(KUMBH_SITE.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-green-600/10 hover:bg-green-600/20 text-green-700 dark:text-green-400 transition-colors"
                  title="WhatsApp"
                  aria-label={`WhatsApp enquiry for ${city.nameEn}`}
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="my-12 pt-8 border-t border-border/60">
        <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
          {isHi ? "छत्तीसगढ़ प्रस्थान शहर तुलना तालिका" : "Chhattisgarh City Departure Comparison"}
        </h2>

        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-left text-xs md:text-sm">
            <thead className="bg-muted/60 text-foreground border-b border-border">
              <tr>
                <th className="p-3 font-semibold">{isHi ? "प्रस्थान शहर" : "Departure City"}</th>
                <th className="p-3 font-semibold">{isHi ? "निकटतम प्रमुख स्टेशन" : "Primary Boarding Station"}</th>
                <th className="p-3 font-semibold">{isHi ? "मार्ग विशेषताएं" : "Transit Feature"}</th>
                <th className="p-3 font-semibold">{isHi ? "परामर्श" : "Consultation"}</th>
                <th className="p-3 font-semibold">{isHi ? "कार्यवाही" : "Action"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CHHATTISGARH_CITIES.map((city) => (
                <tr key={city.slug} className="hover:bg-muted/20">
                  <td className="p-3 font-bold text-foreground">{isHi ? city.nameHi : city.nameEn}</td>
                  <td className="p-3 text-muted-foreground">{city.railStations[0]}</td>
                  <td className="p-3 text-muted-foreground">
                    {city.slug === 'from-raipur' ? 'Air & Express Rail' :
                     city.slug === 'from-bhilai' ? 'Retiree Township Coordination' :
                     city.slug === 'from-bilaspur' ? 'SECR Zonal Rail Network' :
                     city.slug === 'from-durg' ? 'Major Originating Terminal' : 'Howrah-Mumbai Trunk Route'}
                  </td>
                  <td className="p-3">
                    {city.hasOffice ? (
                      <span className="text-green-600 font-semibold">{isHi ? "सुपेला कार्यालय में" : "Head Office Walk-in"}</span>
                    ) : (
                      <span className="text-muted-foreground">{isHi ? "फोन / व्हाट्सएप" : "Phone / WhatsApp Desk"}</span>
                    )}
                  </td>
                  <td className="p-3">
                    <Link
                      to={isHi ? `/hi/kumbh-mela-2027/packages/${city.slug}` : `/kumbh-mela-2027/packages/${city.slug}`}
                      className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>{isHi ? "विवरण →" : "Details →"}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Official Amrit Snan Dates & Essential Guides */}
      <section className="my-12 pt-8 border-t border-border/60">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider mb-2">
              <Calendar className="w-4 h-4" />
              <span>{isHi ? 'प्रमुख स्नान तिथियां 2027' : '2027 Official Amrit Snan Dates'}</span>
            </div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3">
              {isHi ? 'हरिद्वार अर्ध कुंभ 2027 अमृत स्नान कैलेंडर' : 'Haridwar Ardh Kumbh 2027 Amrit Snan Schedule'}
            </h2>
            <ul className="space-y-2.5 text-xs md:text-sm text-muted-foreground mb-4">
              {amritSnans.map((snan) => (
                <li key={snan.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/50">
                  <span className="font-semibold text-foreground">{isHi ? snan.occasionHi : snan.occasionEn}</span>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-orange-600/10 text-orange-700 dark:text-orange-400 font-bold">
                    {snan.dateISO}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to={isHi ? '/hi/kumbh-mela-2027/snan-dates' : '/kumbh-mela-2027/snan-dates'}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
            >
              <span>{isHi ? 'सभी 10 स्नान तिथियां देखें' : 'View All 10 Bathing Dates'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>{isHi ? 'उपयोगी यात्रा मार्गदर्शिका' : 'Essential Planning Guides'}</span>
            </div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3">
              {isHi ? 'छत्तीसगढ़ परिवारों के लिए आवश्यक जानकारी' : 'Plan Smoothly for Seniors & Families'}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4">
              {isHi
                ? 'हरिद्वार पहुंचने के मार्ग, सुरक्षित टेंट व आश्रम प्रवास, और बुजुर्ग माता-पिता के लिए विशेष व्यवस्थाओं की पूरी जानकारी पढ़ें।'
                : 'Explore verified Haridwar route options, tent & ashram stays, and senior-friendly bathing recommendations before locking your Chhattisgarh departure.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-semibold">
              <Link
                to={isHi ? '/hi/kumbh-mela-2027/how-to-reach' : '/kumbh-mela-2027/how-to-reach'}
                className="p-3 rounded-xl border border-border hover:border-primary/50 hover:bg-muted/40 transition-colors flex items-center justify-between"
              >
                <span>{isHi ? 'हरिद्वार कैसे पहुंचें' : 'How to Reach Haridwar'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
              </Link>
              <Link
                to={isHi ? '/hi/kumbh-mela-2027/stay-and-tents' : '/kumbh-mela-2027/stay-and-tents'}
                className="p-3 rounded-xl border border-border hover:border-primary/50 hover:bg-muted/40 transition-colors flex items-center justify-between"
              >
                <span>{isHi ? 'आवास एवं टेंट विकल्प' : 'Haridwar Stay & Tents'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
              </Link>
              <Link
                to={isHi ? '/hi/kumbh-mela-2027/senior-citizen-family-guide' : '/kumbh-mela-2027/senior-citizen-family-guide'}
                className="p-3 rounded-xl border border-border hover:border-primary/50 hover:bg-muted/40 transition-colors flex items-center justify-between"
              >
                <span>{isHi ? 'वरिष्ठ नागरिक गाइड' : 'Senior Citizen Guide'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
              </Link>
              <Link
                to={isHi ? '/hi/kumbh-mela-2027' : '/kumbh-mela-2027'}
                className="p-3 rounded-xl border border-border hover:border-primary/50 hover:bg-muted/40 transition-colors flex items-center justify-between"
              >
                <span>{isHi ? 'कुंभ 2027 मुख्य पोर्टल' : 'Kumbh 2027 Main Hub'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chhattisgarh Kumbh 2027 FAQs */}
      <section className="my-12 pt-8 border-t border-border/60" aria-label="Chhattisgarh Kumbh 2027 FAQs">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
          {isHi ? 'छत्तीसगढ़ से कुंभ 2027 यात्रा: अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions: Kumbh 2027 from Chhattisgarh'}
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground mb-6">
          {isHi
            ? 'रायपुर, भिलाई, बिलासपुर, दुर्ग और राजनांदगांव के यात्रियों के प्रमुख प्रश्नों के उत्तर।'
            : 'Key answers for pilgrims travelling from Raipur, Bhilai, Bilaspur, Durg, and Rajnandgaon.'}
        </p>
        <FaqAccordion faqs={chhattisgarhFaqs} lang={lang} />
      </section>

      {/* Our Haridwar Kumbh 2027 Packages Auto Carousel */}
      <section className="my-12 pt-8 border-t border-border/60" aria-label="Our Kumbh 2027 Packages Carousel">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
              {isHi ? 'छत्तीसगढ़ से सभी प्रमुख यात्रा पैकेज' : 'Explore Our Kumbh 2027 Packages'}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              {isHi
                ? 'हरिद्वार कुंभ मेला 2027 के हमारे विशेष पैकेज'
                : 'Our Haridwar Kumbh Mela 2027 Tour Packages'}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              {isHi
                ? 'शुरुआती कीमत ₹4,199* प्रति व्यक्ति से। विस्तृत कार्यक्रम देखने या PDF डाउनलोड करने के लिए किसी भी पैकेज पर क्लिक करें।'
                : 'Starting from ₹4,199* per person. Swipe or hover to pause—click any package card for full day-wise itinerary and PDF.'}
            </p>
          </div>
          <Link
            to={isHi ? '/hi/kumbh-mela-2027/packages' : '/kumbh-mela-2027/packages'}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-card hover:border-primary/50 text-xs font-bold text-foreground transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>{isHi ? 'सभी पैकेज देखें' : 'View All Packages'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-primary" />
          </Link>
        </div>

        <KumbhPackageCardsGrid
          variant="carousel"
          lang={lang}
          cityName={isHi ? 'छत्तीसगढ़' : 'Chhattisgarh'}
        />
      </section>

      {/* Bhilai Head Office & Direct Consultation CTA */}
      <section className="my-10 p-6 md:p-8 rounded-2xl border border-orange-500/30 bg-orange-500/5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-foreground">
              {isHi ? 'भिलाई मुख्य कार्यालय से सीधे संपर्क करें' : 'Visit or Call Our Chhattisgarh Head Office (Bhilai)'}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              {isHi ? CONTACT.headOffice.addressHi : CONTACT.headOffice.address}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={telHref(CONTACT.phoneE164)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-xs md:text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={waGenericHref(KUMBH_SITE.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs md:text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isHi ? 'व्हाट्सएप पर कोटेशन लें' : 'Get Quote on WhatsApp'}</span>
            </a>
          </div>
        </div>
      </section>
    </KumbhLayout>
  );
};

export default ChhattisgarhStateLandingPage;
