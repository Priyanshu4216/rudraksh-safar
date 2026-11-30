import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, ShieldCheck } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { KumbhPackageCardsGrid } from '@/components/kumbh/KumbhPackageCardsGrid';
import { NashikLeadForm } from '@/components/kumbh/NashikLeadForm';
import { NashikBeforeYouTravel } from '@/components/kumbh/NashikBeforeYouTravel';
import { NashikPackageListSchema } from '@/components/kumbh/seo/NashikSchemaHelpers';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'nashik-packages-price-confirmed',
    questionEn: 'Why do Nashik Kumbh 2027 packages show "Confirmed on enquiry"?',
    questionHi: 'नासिक कुंभ 2027 पैकेज में कीमत "पूछताछ पर पुष्टि" क्यों लिखी है?',
    answerEn:
      'Hotel and vehicle tariffs during Simhastha 2027 vary by snan date, group size, and Mela traffic zones. Rather than guessing, we share a written per-person quote once you confirm your preferred dates and city.',
    answerHi:
      'सिंहस्थ 2027 के दौरान होटल और वाहन की दरें स्नान तिथि, समूह संख्या और मेला यातायात नियमों के अनुसार बदलती हैं। अनुमान के बजाय हम आपकी तिथि व शहर के अनुसार लिखित कोटेशन देते हैं।',
  },
  {
    id: 'whats-included-2n3d',
    questionEn: 'What does the 2 Nights / 3 Days Nashik Kumbh Mela package cover?',
    questionHi: '2 रात / 3 दिन के नासिक कुंभ मेला पैकेज में क्या शामिल है?',
    answerEn:
      'It covers 2 nights stay in Nashik, evening Godavari ghat visit, morning Kumbh snan at Ramkund/allotted ghat, Panchavati temples (Kalaram Mandir, Sita Gufa, Kapaleshwar), and Day 3 Trimbakeshwar Jyotirlinga darshan.',
    answerHi:
      'इसमें नासिक में 2 रात ठहराव, शाम गोदावरी घाट दर्शन, सुबह रामकुंड/निर्धारित घाट पर कुंभ स्नान, पंचवटी मंदिर (कालाराम मंदिर, सीता गुफा, कपालेश्वर) और तीसरे दिन त्र्यंबकेश्वर ज्योतिर्लिंग दर्शन शामिल है।',
  },
  {
    id: 'trains-included-or-addon',
    questionEn: 'Are train or flight tickets from Raipur and Bhilai included?',
    questionHi: 'क्या रायपुर और भिलाई से ट्रेन या फ्लाइट टिकट पैकेज में शामिल हैं?',
    answerEn:
      'Rail and flight tickets are not included in the base land plan because fares depend on travel class and booking window, but our Bhilai desk can add confirmed rail or air ticketing on request.',
    answerHi:
      'ट्रेन या फ्लाइट टिकट मूल पैकेज में शामिल नहीं हैं क्योंकि किराया श्रेणी और समय पर निर्भर करता है, लेकिन हमारा भिलाई डेस्क अनुरोध पर टिकट व्यवस्था जोड़ सकता है।',
  },
  {
    id: 'senior-friendly-package-option',
    questionEn: 'Which Nashik package is best for senior citizens?',
    questionHi: 'वरिष्ठ नागरिकों के लिए कौन सा नासिक पैकेज सबसे उपयुक्त है?',
    answerEn:
      'Our 3N/4D Senior & Family Comfort Simhastha Plan is paced around calmer non-Amrut Snan dates, prioritises ground-floor or lift-equipped stays, and avoids rushing between Nashik and Trimbakeshwar.',
    answerHi:
      'हमारी 3 रात/4 दिन की वरिष्ठ नागरिक एवं परिवार सहज योजना शांत तिथियों, ग्राउंड फ्लोर/लिफ्ट वाले कमरों और बिना भागदौड़ के कार्यक्रम के साथ बनाई गई है।',
  },
  {
    id: 'cancellation-refund-policy',
    questionEn: 'Where can I check the cancellation and refund policy?',
    questionHi: 'मैं रद्दीकरण और रिफंड नीति कहाँ देख सकता हूँ?',
    answerEn:
      'Full cancellation and refund terms are linked in the trust section below and are also attached in writing to every final Rudraksh Safar quotation.',
    answerHi:
      'पूरी रद्दीकरण और रिफंड नीति नीचे दिए गए ट्रस्ट लिंक में उपलब्ध है और हर अंतिम कोटेशन में लिखित रूप में दी जाती है।',
  },
];

const NashikPackagesPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi
    ? '/hi/kumbh-mela-2027/nashik/packages'
    : '/kumbh-mela-2027/nashik/packages';

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="packages"
      pageType="CollectionPage"
      title={
        isHi
          ? 'नासिक कुंभ 2027 टूर पैकेज | रुद्राक्ष सफ़र'
          : 'Nashik Kumbh 2027 Tour Packages | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ 2027 के 2N/3D और 3N/4D यात्रा पैकेज: रामकुंड स्नान, पंचवटी मंदिर और त्र्यंबकेश्वर ज्योतिर्लिंग।'
          : 'Explore Nashik-Trimbakeshwar Simhastha Kumbh 2027 packages: 2N/3D Ramkund & Trimbakeshwar plan, 3N/4D Twin Tirth, and Senior Comfort options.'
      }
      h1={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर कुंभ मेला 2027 टूर पैकेज'
          : 'Nashik–Trimbakeshwar Simhastha Kumbh 2027 Packages'
      }
      subtitle={
        isHi
          ? 'छत्तीसगढ़ और मध्य भारत के श्रद्धालुओं के लिए सरल, बिंदु-वार यात्रा कार्यक्रम। दरें और होटल विकल्प पूछताछ पर पुष्ट किए जाते हैं।'
          : 'Clear, point-by-point yatra plans for Central India pilgrims. Tariffs and verified stays are confirmed on enquiry.'
      }
      answerText={
        isHi
          ? 'रुद्राक्ष सफ़र नासिक कुंभ 2027 के लिए तीन प्रमुख यात्रा योजनाएं प्रदान करता है: 2 रात/3 दिन नासिक कुंभ पैकेज (रामकुंड, पंचवटी व त्र्यंबकेश्वर), 3 रात/4 दिन युगल तीर्थ यात्रा, और वरिष्ठ नागरिक सहज योजना। सभी पैकेज की दरें आपकी यात्रा तिथि और समूह के अनुसार पूछताछ पर पुष्ट की जाती हैं।'
          : 'Rudraksh Safar offers three structured plans for Nashik Simhastha 2027: the 2N/3D Nashik Kumbh Mela Package (Ramkund, Panchavati & Trimbakeshwar), the 3N/4D Twin Tirth Yatra, and the 3N/4D Senior & Family Comfort Plan. Exact tariffs are confirmed in writing on enquiry.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'यात्रा पैकेज' : 'Packages', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'अमृत स्नान तिथियां 2027' : 'Amrut Snan Dates 2027',
          desc: isHi ? 'अपनी यात्रा की तारीख चुनने से पहले देखें।' : 'Pick your dates from verified NTKMA calendar.',
          to: '/kumbh-mela-2027/nashik/amrut-snan-dates',
        },
        {
          title: isHi ? 'कहां ठहरें (Stay Guide)' : 'Where to Stay',
          desc: isHi ? 'स्नान घाट के पास ठहरने की रणनीति।' : 'Why staying near your snan ghat matters.',
          to: '/kumbh-mela-2027/nashik/stay',
        },
        {
          title: isHi ? 'कैसे पहुंचें' : 'How to Reach',
          desc: isHi ? 'रायपुर, भिलाई व बिलासपुर से रेल/सड़क मार्ग।' : 'Rail & road guidance from Central India.',
          to: '/kumbh-mela-2027/nashik/how-to-reach',
        },
      ]}
      lang={lang}
      extraSchema={<NashikPackageListSchema lang={lang} />}
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-foreground">
          {isHi ? 'उपलब्ध यात्रा योजनाएं' : 'Available Yatra Plans'}
        </h2>
        <KumbhPackageCardsGrid hub="nashik" lang={lang} />
      </section>

      <section id="enquire">
        <NashikLeadForm lang={lang} pagePath={routePath} />
      </section>

      <NashikBeforeYouTravel lang={lang} />

      <section className="rounded-2xl border border-border bg-muted/25 p-5 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-foreground font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
          <span>{isHi ? 'पारदर्शी बुकिंग नीतियां:' : 'Transparent Booking Policies:'}</span>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link to="/cancellation-policy" className="inline-flex items-center gap-1 underline hover:text-[#0F766E]">
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>{isHi ? 'रद्दीकरण नीति' : 'Cancellation Policy'}</span>
          </Link>
          <Link to="/refund-policy" className="inline-flex items-center gap-1 underline hover:text-[#0F766E]">
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>{isHi ? 'रिफंड नीति' : 'Refund Policy'}</span>
          </Link>
        </div>
      </section>
    </NashikGuidePageShell>
  );
};

export default NashikPackagesPage;
