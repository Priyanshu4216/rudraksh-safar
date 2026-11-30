import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Calendar,
  Compass,
  Train,
  Package,
  MapPin,
  ArrowRight,
  Phone,
  MessageCircle,
  Users,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { KumbhLayout } from '@/components/kumbh/KumbhLayout';
import { HubSwitcher } from '@/components/kumbh/HubSwitcher';
import { AnswerBlock } from '@/components/kumbh/AnswerBlock';
import { NashikCountdown } from '@/components/kumbh/NashikCountdown';
import { SnanCalendarCards } from '@/components/kumbh/SnanCalendarCards';
import { VerifiedStamp } from '@/components/kumbh/VerifiedStamp';
import { NashikDisclaimer } from '@/components/kumbh/NashikDisclaimer';
import { FaqAccordion, SimpleFaqItem } from '@/components/kumbh/FaqAccordion';
import { KumbhCityLinksSection } from '@/components/kumbh/KumbhCityLinksSection';
import { KumbhPackageCardsGrid } from '@/components/kumbh/KumbhPackageCardsGrid';
import { GodavariRiverMap } from '@/components/kumbh/GodavariRiverMap';
import { NashikAeoGlossary } from '@/components/kumbh/NashikAeoGlossary';
import { NashikBeforeYouTravel } from '@/components/kumbh/NashikBeforeYouTravel';
import { KumbhFAQSchema } from '@/components/kumbh/seo/KumbhFAQSchema';
import {
  NashikWebPageSchema,
  NashikAmrutSnanEventsSchema,
  NashikPackageListSchema,
} from '@/components/kumbh/seo/NashikSchemaHelpers';
import {
  NASHIK_GEOGRAPHY_FACTS,
  NASHIK_LOGISTICS_REFERENCE,
  NTKMA_PORTAL_URL,
  NASHIK_DATA_VERIFIED_ON,
} from '@/data/nashik';
import { CONTACT, telHref, waHref } from '@/config/contact';
import { buildCanonicalUrl, buildHreflangUrls, getNashikOgImageUrl, localizeKumbhPath } from '@/utils/nashikSeo';

interface NashikKumbhHubPageProps {
  lang?: 'en' | 'hi';
}

type PersonaKey = 'pilgrim' | 'family' | 'senior' | 'group';

const HUB_FAQS: SimpleFaqItem[] = [
  {
    id: 'when-is-nashik-kumbh-2027',
    questionEn: 'When is the Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027?',
    questionHi: 'नासिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला 2027 कब है?',
    answerEn:
      'According to the Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA), Dhwajarohan takes place on 31 Oct 2026 (12:02 PM), the major Mela period begins on 15 Jun 2027, and Amrut Snans are on 2 Aug, 31 Aug, 11 Sep (Nashik), and 12 Sep 2027 (Trimbakeshwar).',
    answerHi:
      'नासिक-त्र्यंबकेश्वर कुंभ मेला प्राधिकरण (NTKMA) के अनुसार ध्वजारोहण 31 अक्टूबर 2026 (दोपहर 12:02 बजे) को होगा, मुख्य मेला 15 जून 2027 से शुरू होगा और अमृत स्नान 2 अगस्त, 31 अगस्त, 11 सितंबर (नासिक) व 12 सितंबर 2027 (त्र्यंबकेश्वर) को हैं।',
  },
  {
    id: 'ramtirth-vs-trimbakeshwar-difference',
    questionEn: 'What is the difference between Ramtirth (Nashik) and Trimbakeshwar?',
    questionHi: 'रामतीर्थ (नासिक) और त्र्यंबकेश्वर में क्या अंतर है?',
    answerEn:
      'Both sacred sites are about 28 km apart. Ramtirth at Panchavati in Nashik is associated with the Vaishnava tradition and Lord Rama, while Kushavarta Tirth at Trimbakeshwar is associated with the Shaiva tradition and the source of the Godavari river.',
    answerHi:
      'दोनों पवित्र स्थल लगभग 28 किमी की दूरी पर हैं। नासिक के पंचवटी में स्थित रामतीर्थ वैष्णव परंपरा और भगवान राम से जुड़ा है, जबकि त्र्यंबकेश्वर का कुशावर्त तीर्थ शैव परंपरा और गोदावरी नदी के उद्गम से जुड़ा है।',
  },
  {
    id: 'what-is-amrut-snan',
    questionEn: 'What does Amrut Snan mean during Simhastha Kumbh?',
    questionHi: 'सिंहस्थ कुंभ में अमृत स्नान का क्या अर्थ है?',
    answerEn:
      'Amrut Snan (also traditionally called Shahi Snan) refers to the principal ceremonial bathing dates when Akharas and pilgrims take a sacred dip in the Godavari at designated ghats. Crowd-control and pedestrian routing are strictest on these dates.',
    answerHi:
      'अमृत स्नान (जिसे पारंपरिक रूप से शाही स्नान भी कहा जाता है) वे प्रमुख तिथियां हैं जब अखाड़े और श्रद्धालु गोदावरी के निर्धारित घाटों पर पवित्र स्नान करते हैं। इन तिथियों पर भीड़ और यातायात नियंत्रण सबसे सख्त रहता है।',
  },
  {
    id: 'how-to-reach-from-chhattisgarh',
    questionEn: 'How can pilgrims from Raipur, Bhilai, and Bilaspur reach Nashik?',
    questionHi: 'रायपुर, भिलाई और बिलासपुर से श्रद्धालु नासिक कैसे पहुंच सकते हैं?',
    answerEn:
      'Pilgrims from Chhattisgarh and Central India typically travel by rail to Nashik Road railway station (or nearby stations listed by NTKMA: Deolali, Odha, Kherwadi, Kasbe Sukene) or by road via major corridors. Rudraksh Safar assists with rail/road planning from Bhilai, Raipur, Durg, and Bilaspur.',
    answerHi:
      'छत्तीसगढ़ और मध्य भारत के श्रद्धालु सामान्यतः ट्रेन से नासिक रोड रेलवे स्टेशन (या NTKMA द्वारा सूचीबद्ध देवलाली, ओढ़ा, खेरवाड़ी, कसबे सुकेने) या सड़क मार्ग से आते हैं। रुद्राक्ष सफ़र भिलाई, रायपुर, दुर्ग और बिलासपुर से यात्रा योजना में सहायता करता है।',
  },
  {
    id: 'stay-options-nashik-kumbh',
    questionEn: 'Where should families and seniors stay during Nashik Kumbh 2027?',
    questionHi: 'नासिक कुंभ 2027 में परिवारों और वरिष्ठ नागरिकों को कहां ठहरना चाहिए?',
    answerEn:
      'Choose accommodation near the ghat you plan to bathe at — Panchavati / Nashik Road for Ramtirth, or Trimbakeshwar side for Kushavarta — because cross-city vehicle access is restricted on peak snan days.',
    answerHi:
      'जिस घाट पर आप स्नान करना चाहते हैं, उसी के पास ठहरें — रामतीर्थ के लिए पंचवटी/नासिक रोड या कुशावर्त के लिए त्र्यंबकेश्वर क्षेत्र, क्योंकि मुख्य स्नान के दिनों में शहर के भीतर वाहनों का आवागमन सीमित रहता है।',
  },
  {
    id: 'is-rudraksh-safar-official',
    questionEn: 'Is Rudraksh Safar an official government body for Kumbh 2027?',
    questionHi: 'क्या रुद्राक्ष सफ़र कुंभ 2027 की कोई सरकारी संस्था है?',
    answerEn:
      'No. Rudraksh Safar is an independent pilgrimage travel agency based in Bhilai, Chhattisgarh. We are not affiliated with the Government of Maharashtra or the NTKMA. All ghat access, passes, and crowd rules are decided solely by the authorities.',
    answerHi:
      'नहीं। रुद्राक्ष सफ़र भिलाई, छत्तीसगढ़ में स्थित एक स्वतंत्र तीर्थ यात्रा एजेंसी है। हम महाराष्ट्र सरकार या NTKMA से संबद्ध नहीं हैं। घाट प्रवेश, पास और भीड़ के नियम केवल प्रशासन द्वारा तय किए जाते हैं।',
  },
  {
    id: 'what-is-nagar-pradakshina',
    questionEn: 'What is Nagar Pradakshina on 29 Jul 2027 in Nashik?',
    questionHi: 'नासिक में 29 जुलाई 2027 को नगर प्रदक्षिणा क्या है?',
    answerEn:
      'Nagar Pradakshina is a traditional circumambulation walk around Nashik’s sacred temple and ghat circuit before the Amrut Snans begin. The NTKMA calendar confirms the date as 29 Jul 2027 with exact timings to be notified.',
    answerHi:
      'नगर प्रदक्षिणा अमृत स्नान से पहले नासिक के पवित्र मंदिरों और घाटों की पारंपरिक पैदल परिक्रमा है। NTKMA कैलेंडर में इसकी तिथि 29 जुलाई 2027 दर्ज है और समय की घोषणा होना शेष है।',
  },
  {
    id: 'monsoon-weather-nashik-kumbh',
    questionEn: 'What is the weather like during the August–September 2027 Amrut Snans?',
    questionHi: 'अगस्त–सितंबर 2027 के अमृत स्नान के दौरान मौसम कैसा रहता है?',
    answerEn:
      'August and September fall in Maharashtra’s monsoon season, with rain showers and humid conditions around Nashik and the Brahmagiri hills. Pilgrims should pack light rainwear, waterproof phone pouches, and non-slip footwear.',
    answerHi:
      'अगस्त और सितंबर महाराष्ट्र में मानसून के महीने हैं, जब नासिक व ब्रह्मगिरि क्षेत्र में बारिश और नमी रहती है। श्रद्धालुओं को रेनकोट, वाटरप्रूफ मोबाइल पाउच और बिना फिसलने वाले जूते साथ रखने चाहिए।',
  },
];

const NashikKumbhHubPage: React.FC<NashikKumbhHubPageProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const [persona, setPersona] = useState<PersonaKey>('pilgrim');
  const prefersReduced = useReducedMotion();
  const isSaveData =
    typeof navigator !== 'undefined' &&
    Boolean((navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData);

  const routePath = isHi ? '/hi/kumbh-mela-2027/nashik' : '/kumbh-mela-2027/nashik';
  const canonicalUrl = buildCanonicalUrl(routePath);
  const { enUrl, hiUrl, xDefaultUrl } = buildHreflangUrls(routePath);
  const ogImageUrl = getNashikOgImageUrl('hub');

  const pageTitle = isHi
    ? 'नासिक कुंभ मेला 2027 गाइड: तिथियां, ठहराव व पैकेज | रुद्राक्ष सफ़र'
    : 'Nashik Kumbh 2027 Guide: Dates & Stay | Rudraksh Safar';

  const pageDescription = isHi
    ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ कुंभ 2027 की अमृत स्नान तिथियां, रामतीर्थ बनाम त्र्यंबकेश्वर, पहुंचने के मार्ग और रायपुर-भिलाई से पैकेज।'
    : 'Amrut Snan dates for Nashik-Trimbakeshwar Simhastha 2027, Ramtirth vs Trimbakeshwar, how to reach and packages from Raipur and Bhilai.';

  const breadcrumbs = [
    { name: isHi ? 'होम' : 'Home', url: '/' },
    { name: isHi ? 'कुंभ मेला 2027' : 'Kumbh Mela 2027', url: isHi ? '/hi/kumbh-mela-2027' : '/kumbh-mela-2027' },
    { name: isHi ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ' : 'Nashik–Trimbakeshwar', url: routePath },
  ];

  const startHereCards = [
    {
      title: isHi ? 'अमृत स्नान तिथियां' : 'Amrut Snan Dates',
      desc: isHi
        ? 'ध्वजारोहण से ध्वजावतरण तक NTKMA द्वारा जारी सभी तिथियां।'
        : 'All verified NTKMA dates from Dhwajarohan to Amrut Snans.',
      to: '/kumbh-mela-2027/nashik/amrut-snan-dates',
      icon: Calendar,
    },
    {
      title: isHi ? 'रामतीर्थ या त्र्यंबकेश्वर?' : 'Which Snan Site?',
      desc: isHi
        ? 'वैष्णव (रामतीर्थ) बनाम शैव (कुशावर्त) परंपरा और भीड़ की तुलना।'
        : 'Compare Ramtirth (Nashik) vs Kushavarta (Trimbakeshwar).',
      to: '/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar',
      icon: Compass,
    },
    {
      title: isHi ? 'कैसे पहुंचें' : 'How to Reach',
      desc: isHi
        ? 'छत्तीसगढ़ व मध्य भारत से ट्रेन स्टेशन, सड़क मार्ग व अंतिम दूरी।'
        : 'Rail stations, 7 road corridors & last-mile Mela tips.',
      to: '/kumbh-mela-2027/nashik/how-to-reach',
      icon: Train,
    },
    {
      title: isHi ? 'यात्रा पैकेज' : 'Tour Packages',
      desc: isHi
        ? '2 रात/3 दिन व 3 रात/4 दिन की सुगम तीर्थ योजनाएं।'
        : '2N/3D & 3N/4D guided plans with point-by-point itineraries.',
      to: '/kumbh-mela-2027/nashik/packages',
      icon: Package,
    },
  ];

  const personaOptions: { key: PersonaKey; labelEn: string; labelHi: string; tipEn: string; tipHi: string }[] = [
    {
      key: 'pilgrim',
      labelEn: 'Solo / Pilgrim',
      labelHi: 'एकल श्रद्धालु',
      tipEn: 'Focus on confirmed Amrut Snan dates and pedestrian ghat routes.',
      tipHi: 'प्रमुख अमृत स्नान तिथियों और पैदल घाट मार्गों पर ध्यान दें।',
    },
    {
      key: 'family',
      labelEn: 'Family',
      labelHi: 'परिवार सहित',
      tipEn: 'Plan 2N/3D stays near Panchavati or Trimbakeshwar with buffer days.',
      tipHi: 'पंचवटी या त्र्यंबकेश्वर के पास 2-3 रात के ठहराव की योजना बनाएं।',
    },
    {
      key: 'senior',
      labelEn: 'Senior Citizens',
      labelHi: 'वरिष्ठ नागरिक',
      tipEn: 'Prefer non-Amrut Snan dates for shorter walks and calmer darshan queues.',
      tipHi: 'कम पैदल दूरी और शांत दर्शन के लिए सामान्य स्नान तिथियां चुनें।',
    },
    {
      key: 'group',
      labelEn: 'Group / Samaj',
      labelHi: 'समूह / समाज यात्रा',
      tipEn: 'Coordinate rail arrival at Nashik Road with dedicated Tempo Traveller transfers.',
      tipHi: 'नासिक रोड स्टेशन से समूह वाहन और एक साथ ठहरने की बुकिंग पहले करें।',
    },
  ];

  const activePersona = personaOptions.find((p) => p.key === persona) || personaOptions[0];

  const sectionOrder: ('dates' | 'compare' | 'logistics' | 'packages')[] =
    persona === 'senior'
      ? ['compare', 'packages', 'dates', 'logistics']
      : persona === 'group'
        ? ['packages', 'logistics', 'dates', 'compare']
        : persona === 'family'
          ? ['dates', 'packages', 'compare', 'logistics']
          : ['dates', 'compare', 'logistics', 'packages'];

  const renderSection = (key: 'dates' | 'compare' | 'logistics' | 'packages') => {
    switch (key) {
      case 'dates':
        return (
          <section key="dates" id="snan-calendar" className="my-10">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                  {isHi ? 'नासिक सिंहस्थ कुंभ 2027 स्नान कैलेंडर' : 'Verified Simhastha 2027 Snan Calendar'}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {isHi
                    ? 'स्रोत: नासिक-त्र्यंबकेश्वर कुंभ मेला प्राधिकरण (NTKMA) पोर्टल'
                    : 'Source: Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA) portal'}
                </p>
              </div>
              <Link
                to={localizeKumbhPath('/kumbh-mela-2027/nashik/amrut-snan-dates', isHi)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] dark:text-teal-400 hover:underline"
              >
                <span>{isHi ? 'पूरा कैलेंडर व .ics देखें' : 'Full calendar & .ics downloads'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <SnanCalendarCards lang={lang} />
          </section>
        );

      case 'compare':
        return (
          <section key="compare" id="ramtirth-vs-trimbakeshwar" className="my-10 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
              {isHi ? 'रामतीर्थ (नासिक) बनाम कुशावर्त (त्र्यंबकेश्वर)' : 'Ramtirth (Nashik) vs Kushavarta (Trimbakeshwar)'}
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              {isHi
                ? `दोनों प्रमुख तीर्थ लगभग ${NASHIK_GEOGRAPHY_FACTS.distanceBetweenSitesKm.value} किमी दूर हैं। दोनों की परंपरा और स्नान अनुभव अलग-अलग हैं।`
                : `The two sacred bathing centres sit about ${NASHIK_GEOGRAPHY_FACTS.distanceBetweenSitesKm.value} km apart. Each carries its own tradition and crowd character.`}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-[#F28C28]/35 bg-[#F28C28]/5 p-5">
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                  {NASHIK_GEOGRAPHY_FACTS.ramtirth.value.name} ({NASHIK_GEOGRAPHY_FACTS.ramtirth.value.area})
                </h3>
                <p className="text-xs font-semibold text-[#6B3E26] dark:text-[#FFC857] mb-2">
                  {NASHIK_GEOGRAPHY_FACTS.ramtirth.value.tradition}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {NASHIK_GEOGRAPHY_FACTS.ramtirth.value.note}
                </p>
              </div>
              <div className="rounded-2xl border border-[#0F766E]/35 bg-[#0F766E]/5 p-5">
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                  {NASHIK_GEOGRAPHY_FACTS.kushavarta.value.name} ({NASHIK_GEOGRAPHY_FACTS.kushavarta.value.area})
                </h3>
                <p className="text-xs font-semibold text-[#0F766E] dark:text-teal-400 mb-2">
                  {NASHIK_GEOGRAPHY_FACTS.kushavarta.value.tradition}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {NASHIK_GEOGRAPHY_FACTS.kushavarta.value.note}
                </p>
              </div>
            </div>
          </section>
        );

      case 'logistics':
        return (
          <section key="logistics" id="reach-and-mobility" className="my-10 rounded-3xl border border-border bg-muted/20 p-6 md:p-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
              {isHi ? 'प्रमुख रेलवे स्टेशन और सड़क मार्ग (NTKMA संदर्भ)' : 'Rail Stations & Road Corridors (NTKMA Reference)'}
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              {isHi
                ? 'मेला प्राधिकरण द्वारा चिन्हित प्रमुख प्रवेश मार्ग। पार्किंग क्षमता और शटल समय मेला दिवस पर प्रशासन द्वारा जारी किए जाते हैं।'
                : 'Primary arrival corridors listed on the NTKMA portal. Live parking capacities and shuttle timings are issued by authorities closer to snan days.'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-sm text-foreground flex items-center gap-2 mb-3">
                  <Train className="w-4 h-4 text-[#0F766E]" />
                  <span>{isHi ? 'प्रमुख रेलवे स्टेशन' : 'Listed Rail Stations'}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {NASHIK_LOGISTICS_REFERENCE.railStations.value.map((st) => (
                    <span key={st} className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-foreground">
                      {st}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-sm text-foreground flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-[#F28C28]" />
                  <span>{isHi ? 'सड़क पार्क-एंड-राइड कॉरिडोर' : 'Road Park-and-Ride Corridors'}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {NASHIK_LOGISTICS_REFERENCE.roadCorridors.value.map((rd) => (
                    <span key={rd} className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-foreground">
                      {rd}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      case 'packages':
        return (
          <section key="packages" id="nashik-packages" className="my-10">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                  {isHi ? 'नासिक कुंभ मेला 2027 यात्रा पैकेज' : 'Nashik Simhastha Kumbh 2027 Packages'}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {isHi
                    ? 'रायपुर, भिलाई, दुर्ग और बिलासपुर से सुगम यात्रा योजनाएं (अंतिम दरें पूछताछ पर पुष्ट)।'
                    : 'Guided yatra plans tailored for Chhattisgarh & Central India (tariffs confirmed on enquiry).'}
                </p>
              </div>
            </div>
            <KumbhPackageCardsGrid hub="nashik" lang={lang} />
          </section>
        );
    }
  };

  return (
    <KumbhLayout hub="nashik" breadcrumbs={breadcrumbs} lang={lang}>
      <Helmet>
        <html lang={isHi ? 'hi' : 'en'} />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="theme-color" content="#0B1026" />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href={enUrl} />
        <link rel="alternate" hrefLang="hi" href={hiUrl} />
        <link rel="alternate" hrefLang="x-default" href={xDefaultUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImageUrl} />
      </Helmet>

      <NashikWebPageSchema
        type="WebPage"
        name={pageTitle}
        description={pageDescription}
        url={canonicalUrl}
        lang={lang}
        dateModified={NASHIK_DATA_VERIFIED_ON}
      />
      <NashikAmrutSnanEventsSchema lang={lang} />
      <NashikPackageListSchema lang={lang} />
      <KumbhFAQSchema faqs={HUB_FAQS} lang={lang} />

      {/* Godavari Dawn Hero */}
      <header className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B1026] via-[#0F766E]/90 to-[#F28C28]/85 text-[#FFF8EC] p-6 sm:p-10 md:p-12 shadow-xl border border-[#FFC857]/20">
        {!prefersReduced && !isSaveData && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="godavari-diya-glow absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#FFC857]/25 blur-3xl" />
            <span className="godavari-petal absolute bottom-6 left-[12%] w-2 h-2 rounded-full bg-[#FFC857]/70" />
            <span className="godavari-petal absolute bottom-10 left-[38%] w-1.5 h-1.5 rounded-full bg-[#F28C28]/75" style={{ animationDelay: '1.5s' }} />
            <span className="godavari-petal absolute bottom-8 right-[24%] w-2 h-2 rounded-full bg-[#FFC857]/60" style={{ animationDelay: '3s' }} />
            <span className="godavari-petal absolute bottom-12 right-[10%] w-1.5 h-1.5 rounded-full bg-[#F28C28]/70" style={{ animationDelay: '4.2s' }} />
          </div>
        )}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-[#FFC857]/40 text-[#FFC857] text-[11px] font-bold uppercase tracking-wider">
                {isHi ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ 2027' : 'Nashik–Trimbakeshwar Simhastha 2027'}
              </span>
              <HubSwitcher activeHub="nashik" lang={lang} />
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              {isHi
                ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला 2027 गाइड'
                : 'Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027 Guide'}
            </h1>

            <p className="text-sm sm:text-base text-[#FFF8EC]/90 leading-relaxed max-w-2xl">
              {isHi
                ? 'छत्तीसगढ़ और मध्य भारत के श्रद्धालुओं के लिए सत्यापित अमृत स्नान तिथियां, रामतीर्थ बनाम त्र्यंबकेश्वर मार्गदर्शन, ठहरने के विकल्प और यात्रा पैकेज।'
                : 'Verified Amrut Snan dates, Ramtirth vs Trimbakeshwar planning, stay guidance, and pilgrimage packages for Chhattisgarh and Central India.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={waHref(
                  isHi
                    ? 'नमस्ते रुद्राक्ष सफ़र, मुझे नासिक-त्र्यंबकेश्वर कुंभ 2027 की जानकारी चाहिए।'
                    : 'Hi Rudraksh Safar, I want planning help for Nashik-Trimbakeshwar Simhastha Kumbh 2027.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F28C28] hover:bg-[#F28C28]/90 text-[#0B1026] font-bold text-sm shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isHi ? 'व्हाट्सएप पर योजना बनाएं' : 'Plan on WhatsApp'}</span>
              </a>
              <a
                href={telHref(CONTACT.phoneE164)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <NashikCountdown lang={lang} />
          </div>
        </div>
      </header>

      {/* Answer-First Block (40-60 words) */}
      <AnswerBlock heading={isHi ? 'संक्षिप्त उत्तर' : 'Quick Answer'} accent="nashik">
        {isHi ? (
          <p>
            नासिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला 2027 गोदावरी नदी के तट पर लगभग हर 12 वर्ष में होता है। आधिकारिक NTKMA कैलेंडर के अनुसार ध्वजारोहण 31 अक्टूबर 2026 को, मुख्य मेला 15 जून 2027 से, तथा अमृत स्नान 2 अगस्त, 31 अगस्त, 11 सितंबर (रामतीर्थ, नासिक) और 12 सितंबर 2027 (कुशावर्त, त्र्यंबकेश्वर) को निर्धारित हैं।
          </p>
        ) : (
          <p>
            The Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027 takes place along the Godavari river once every 12 years when Jupiter enters Leo. Per the NTKMA portal, Dhwajarohan is on 31 Oct 2026, the major Mela begins 15 Jun 2027, and Amrut Snans fall on 2 Aug, 31 Aug, 11 Sep (Nashik), and 12 Sep 2027 (Trimbakeshwar).
          </p>
        )}
      </AnswerBlock>

      {/* Verified Stamp */}
      <div className="my-4">
        <VerifiedStamp
          verifiedDate={NASHIK_DATA_VERIFIED_ON}
          sourceName="Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA)"
          sourceUrl={NTKMA_PORTAL_URL}
          lang={lang}
        />
      </div>

      {/* Four Start-Here Cards */}
      <section className="my-8" aria-label={isHi ? 'यहाँ से शुरू करें' : 'Start Here'}>
        <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-4">
          {isHi ? 'यहाँ से योजना शुरू करें' : 'Start Here'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {startHereCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={localizeKumbhPath(card.to, isHi)}
                className="group rounded-2xl border border-border bg-card p-5 hover:border-[#0F766E] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#0F766E]/10 text-[#0F766E] dark:text-teal-400 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-foreground group-hover:text-[#0F766E] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{card.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] dark:text-teal-400 mt-4">
                  <span>{isHi ? 'खोलें' : 'Explore'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Persona Selector */}
      <section className="my-8 rounded-2xl border border-border bg-muted/30 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Users className="w-4 h-4 text-[#0F766E]" />
            <span>{isHi ? 'अपनी यात्रा शैली चुनें:' : 'Tailor this page for your yatra:'}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {personaOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setPersona(opt.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  persona === opt.key
                    ? 'bg-[#0F766E] text-white border-[#0F766E]'
                    : 'bg-background text-foreground border-border hover:border-[#0F766E]'
                }`}
              >
                {isHi ? opt.labelHi : opt.labelEn}
              </button>
            ))}
          </div>
        </div>
        <motion.p
          key={activePersona.key}
          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-xs text-muted-foreground flex items-center gap-2"
        >
          <HeartHandshake className="w-4 h-4 text-[#F28C28] shrink-0" />
          <span>{isHi ? activePersona.tipHi : activePersona.tipEn}</span>
        </motion.p>
      </section>

      {/* Reordered Hub Sections */}
      {sectionOrder.map((key) => renderSection(key))}

      {/* Interactive Godavari River Corridor Map */}
      <GodavariRiverMap lang={lang} />

      {/* AEO Glossary & Definitions */}
      <NashikAeoGlossary lang={lang} />

      {/* Practical Before-You-Travel Checklist */}
      <NashikBeforeYouTravel lang={lang} />

      {/* About-the-Team & Bhilai Planning Desk */}
      <section className="my-10 rounded-3xl border border-border bg-card p-6 md:p-8">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
          {isHi ? 'हमारी टीम और संपादकीय नीति के बारे में' : 'About the Rudraksh Safar Planning Desk'}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {isHi
            ? `हमारा मुख्य कार्यालय ${CONTACT.headOffice.addressHi} में स्थित है। हम छत्तीसगढ़ और मध्य भारत के परिवारों व वरिष्ठ नागरिकों के लिए केवल आधिकारिक स्रोतों से सत्यापित तिथियों के आधार पर यात्रा योजना बनाते हैं।`
            : `Headquartered at ${CONTACT.headOffice.address}, Rudraksh Safar specialises in pilgrimage planning for Chhattisgarh and Central India families. Every date and corridor on this hub is verified directly against the NTKMA portal, and unconfirmed tariffs are never guessed.`}
        </p>
        <div className="flex flex-wrap gap-3 text-xs">
          <Link to={localizeKumbhPath('/kumbh-mela-2027/nashik/live-updates', isHi)} className="font-bold text-[#0F766E] dark:text-teal-400 underline">
            {isHi ? 'सार्वजनिक तिथि चेंजलॉग देखें' : 'View Public Verification Changelog'}
          </Link>
          <span aria-hidden="true">·</span>
          <Link to={localizeKumbhPath('/kumbh-mela-2027/double-yatra', isHi)} className="font-bold text-[#0F766E] dark:text-teal-400 underline">
            {isHi ? '2027 डबल कुंभ गाइड (हरिद्वार + नासिक)' : '2027 Double Yatra Guide (Haridwar + Nashik)'}
          </Link>
        </div>
      </section>

      {/* Chhattisgarh & Central India Departure Helper (Non-indexed) */}
      <KumbhCityLinksSection hub="nashik" lang={lang} />

      {/* FAQs */}
      <section className="my-12" id="faq">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
          {isHi ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}
        </h2>
        <FaqAccordion faqs={HUB_FAQS} lang={lang} />
      </section>

      {/* Independence Disclaimer & Emergency 112 */}
      <div className="space-y-4 my-8">
        <NashikDisclaimer lang={lang} />
        <p className="text-xs text-muted-foreground flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
          <span>
            {isHi
              ? `आपातकालीन सहायता (पुलिस/एम्बुलेंस/मेला हेल्पलाइन): ${112}`
              : `Emergency helpline across Maharashtra during the Mela: 112.`}
          </span>
        </p>
      </div>
    </KumbhLayout>
  );
};

export default NashikKumbhHubPage;
