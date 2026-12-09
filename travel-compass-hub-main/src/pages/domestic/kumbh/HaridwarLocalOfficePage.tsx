import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Clock,
  ExternalLink,
  Tent,
  FileCheck2,
  AlertTriangle,
  Users,
  MessageCircle,
} from 'lucide-react';
import { KumbhLayout } from '@/components/kumbh/KumbhLayout';
import { KumbhFAQSchema } from '@/components/kumbh/seo/KumbhFAQSchema';
import { OFFICIAL_SOURCES, HARIDWAR_KUMBH_FACTS } from '@/data/kumbh/kumbh2027';
import { CONTACT } from '@/config/contact';

interface HaridwarLocalOfficePageProps {
  lang?: 'en' | 'hi';
}

const HaridwarLocalOfficePage: React.FC<HaridwarLocalOfficePageProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const canonicalUrl = isHi
    ? 'https://rudrakshsafar.com/hi/kumbh-mela-2027/haridwar-local-office'
    : 'https://rudrakshsafar.com/kumbh-mela-2027/haridwar-local-office';

  const breadcrumbs = [
    { name: isHi ? 'होम' : 'Home', url: '/' },
    { name: isHi ? 'हरिद्वार कुंभ 2027' : 'Haridwar Kumbh 2027', url: isHi ? '/hi/kumbh-mela-2027' : '/kumbh-mela-2027' },
    { name: isHi ? 'हरिद्वार सहायता कार्यालय' : 'Haridwar Support Office', url: canonicalUrl },
  ];

  const faqs = isHi
    ? [
        {
          id: 'safe-from-raipur-bhilai',
          questionEn: 'Is it safe to book a Kumbh package from Raipur or Bhilai?',
          questionHi: 'क्या रायपुर या भिलाई से कुंभ पैकेज बुक करना सुरक्षित है?',
          answerEn:
            'Yes, booking from Raipur or Bhilai is safe because Rudraksh Safar operates a physical head office in Supela, Bhilai (GSTIN 22AGBPC7350G1ZZ) and a Haridwar support office in Bhupatwala, giving families face-to-face consultation before departure and on-ground assistance on arrival.',
          answerHi:
            'हाँ, रायपुर या भिलाई से कुंभ पैकेज बुक करना सुरक्षित है क्योंकि रुद्राक्ष सफ़र का मुख्य कार्यालय सुपेला, भिलाई (GSTIN 22AGBPC7350G1ZZ) में और सहायता कार्यालय भूपतवाला, हरिद्वार में स्थित है। परिवार बुकिंग से पहले कार्यालय आकर जानकारी और लिखित वाउचर प्राप्त कर सकते हैं।',
        },
        {
          id: 'haridwar-office-exists',
          questionEn: 'Does Rudraksh Safar have a Haridwar office?',
          questionHi: 'क्या रुद्राक्ष सफ़र का हरिद्वार में कार्यालय है?',
          answerEn:
            'Yes, Rudraksh Safar has a Haridwar support office at Gate No. 4, Main Haridwar-Rishikesh Highway, Bhupatwala, Haridwar, Uttarakhand. Pilgrims can coordinate arrival check-ins and on-ground assistance by calling +91 92036 50311.',
          answerHi:
            'हाँ, रुद्राक्ष सफ़र का हरिद्वार सहायता कार्यालय गेट नं. 4, मुख्य हरिद्वार-ऋषिकेश हाईवे, भूपतवाला, हरिद्वार में स्थित है। यात्री आगमन समन्वय और सहायता के लिए +91 92036 50311 पर संपर्क कर सकते हैं।',
        },
        {
          id: 'help-during-snan',
          questionEn: 'What happens if I need help during snan?',
          questionHi: 'यदि स्नान के दौरान सहायता की आवश्यकता हो तो क्या होता है?',
          answerEn:
            'During snan days, our Haridwar helpline (+91 92036 50311) coordinates checkpoint guidance, walking route updates around police diversions, and emergency medical liaison with Mela zone medical posts.',
          answerHi:
            'स्नान के दिनों में हमारी हरिद्वार हेल्पलाइन (+91 92036 50311) पुलिस डायवर्जन के अनुसार पैदल मार्ग मार्गदर्शन, चेकपॉइंट समन्वय और मेला क्षेत्र चिकित्सा केंद्रों से त्वरित सहायता में मदद करती है।',
        },
        {
          id: 'whats-included-kumbh',
          questionEn: "What's included in the Haridwar Kumbh package?",
          questionHi: 'हरिद्वार कुंभ पैकेज में क्या शामिल होता है?',
          answerEn:
            'Standard Haridwar Kumbh packages include pre-booked ashram, hotel, or Swiss cottage accommodation, pure vegetarian sattvic breakfast and dinner (MAP), agreed highway transfers outside pedestrian cordons, and Haridwar desk coordination. Lunch, personal puja dakshina, and government VIP passes are excluded unless specified in writing.',
          answerHi:
            'सामान्य हरिद्वार कुंभ पैकेज में पूर्व-आरक्षित आश्रम, होटल या स्विस कॉटेज आवास, शुद्ध सात्विक नाश्ता व रात्रि भोजन (MAP), पैदल क्षेत्र के बाहर तक वाहन समन्वय और हरिद्वार डेस्क सहायता शामिल है। दोपहर का भोजन, व्यक्तिगत पूजा दक्षिणा व विशेष पास अलग से उल्लेखित न होने पर शामिल नहीं हैं।',
        },
        {
          id: 'amrit-snan-final',
          questionEn: 'Are the Amrit Snan dates final?',
          questionHi: 'क्या अमृत स्नान की तिथियां अंतिम हैं?',
          answerEn:
            'The three official Amrit Snan dates (6 March, 8 March, and 14 April 2027) and 10 major bathing days were published by the Uttarakhand Mela Administration on 15 April 2026 via haridwarkumbhmela2027.uk.gov.in. Always recheck the official government portal for any administrative updates.',
          answerHi:
            'उत्तराखंड मेला प्रशासन द्वारा 15 अप्रैल 2026 को घोषित कार्यक्रम (haridwarkumbhmela2027.uk.gov.in) के अनुसार 3 अमृत स्नान (6 मार्च, 8 मार्च, 14 अप्रैल 2027) और 10 प्रमुख स्नान निर्धारित हैं। किसी भी प्रशासनिक संशोधन के लिए आधिकारिक पोर्टल देखें।',
        },
      ]
    : [
        {
          id: 'safe-from-raipur-bhilai',
          questionEn: 'Is it safe to book a Kumbh package from Raipur or Bhilai?',
          questionHi: '',
          answerEn:
            'Yes, booking from Raipur or Bhilai is safe because Rudraksh Safar has a physical head office in Supela, Bhilai (GSTIN 22AGBPC7350G1ZZ) and a Haridwar support office in Bhupatwala, allowing families to verify documents in person before departure and receive local coordination in Haridwar.',
          answerHi: '',
        },
        {
          id: 'haridwar-office-exists',
          questionEn: 'Does Rudraksh Safar have a Haridwar office?',
          questionHi: '',
          answerEn:
            'Yes, Rudraksh Safar operates a Haridwar support office at Gate No. 4, Main Haridwar-Rishikesh Highway, Bhupatwala, Haridwar, Uttarakhand. You can confirm arrival check-in timing and local support on +91 92036 50311.',
          answerHi: '',
        },
        {
          id: 'help-during-snan',
          questionEn: 'What happens if I need help during snan?',
          questionHi: '',
          answerEn:
            'During snan days, our Haridwar helpline (+91 92036 50311) provides real-time guidance on outer parking drop-offs, police pedestrian corridors, camp check-in, and coordination with official Mela medical posts in case of senior citizen fatigue or separation.',
          answerHi: '',
        },
        {
          id: 'whats-included-kumbh',
          questionEn: "What's included in the Haridwar Kumbh package?",
          questionHi: '',
          answerEn:
            'Packages typically include confirmed room or Swiss cottage tent stays, sattvic breakfast and dinner (MAP), highway vehicle transfers up to permitted checkpoints, and Haridwar ground desk assistance. Lunch, ropeway tickets, personal priest dakshina, and government VIP passes are excluded unless quoted in writing.',
          answerHi: '',
        },
        {
          id: 'amrit-snan-final',
          questionEn: 'Are the Amrit Snan dates final?',
          questionHi: '',
          answerEn:
            'Yes, the three Amrit Snan dates (6 March, 8 March, and 14 April 2027) and 10 major bathing days were published by the Uttarakhand Mela Administration on 15 April 2026 on haridwarkumbhmela2027.uk.gov.in, subject only to official government notifications.',
          answerHi: '',
        },
      ];

  const haridwarLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://rudrakshsafar.com/kumbh-mela-2027/haridwar-local-office#localbusiness',
    name: 'Rudraksh Safar - Haridwar Support Office',
    url: canonicalUrl,
    telephone: CONTACT.phoneE164,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gate No. 4, Main Haridwar-Rishikesh Highway, Bhupatwala',
      addressLocality: 'Haridwar',
      addressRegion: 'Uttarakhand',
      addressCountry: 'IN',
    },
    parentOrganization: {
      '@type': 'TravelAgency',
      '@id': 'https://rudrakshsafar.com/#organization',
      name: 'Rudraksh Safar',
    },
    areaServed: ['Haridwar', 'Rishikesh', 'Uttarakhand', 'India'],
  };

  const chhattisgarhLinks = [
    { nameEn: 'Raipur', nameHi: 'रायपुर', slug: 'from-raipur' },
    { nameEn: 'Bhilai', nameHi: 'भिलाई', slug: 'from-bhilai' },
    { nameEn: 'Durg', nameHi: 'दुर्ग', slug: 'from-durg' },
    { nameEn: 'Bilaspur', nameHi: 'बिलासपुर', slug: 'from-bilaspur' },
    { nameEn: 'Rajnandgaon', nameHi: 'राजनांदगांव', slug: 'from-rajnandgaon' },
  ];

  return (
    <KumbhLayout breadcrumbs={breadcrumbs} lang={lang}>
      <Helmet>
        <title>
          {isHi
            ? 'हरिद्वार सहायता कार्यालय | कुंभ मेला 2027 ग्राउंड सपोर्ट - रुद्राक्ष सफ़र'
            : 'Haridwar Support Office | Kumbh Mela 2027 Ground Desk & Booking Safety'}
        </title>
        <meta
          name="description"
          content={
            isHi
              ? 'रुद्राक्ष सफ़र का हरिद्वार सहायता कार्यालय (भूपतवाला, गेट नं. 4)। कुंभ 2027 कैंप सत्यापन, बुकिंग सुरक्षा, शटल व स्नान मार्गदर्शन की स्पष्ट जानकारी।'
              : 'Rudraksh Safar Haridwar support office at Gate No. 4, Bhupatwala. Verify camp locations, Swiss cottage inclusions, Mela shuttle rules, and Kumbh 2027 booking safety.'
          }
        />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href="https://rudrakshsafar.com/kumbh-mela-2027/haridwar-local-office" />
        <link rel="alternate" hrefLang="hi" href="https://rudrakshsafar.com/hi/kumbh-mela-2027/haridwar-local-office" />
        <link rel="alternate" hrefLang="x-default" href="https://rudrakshsafar.com/kumbh-mela-2027/haridwar-local-office" />
        <script type="application/ld+json">{JSON.stringify(haridwarLocalBusinessSchema)}</script>
      </Helmet>

      <KumbhFAQSchema faqs={faqs} lang={lang} />

      <header className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>{isHi ? 'हरिद्वार स्थानीय सहायता केंद्र' : 'Local Travel Partner with a Haridwar Support Office'}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
          {isHi
            ? 'रुद्राक्ष सफ़र हरिद्वार सहायता कार्यालय (कुंभ मेला 2027)'
            : 'Rudraksh Safar Haridwar Support Office (Kumbh 2027)'}
        </h1>

        <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5">
          <p className="text-sm md:text-base leading-relaxed text-foreground">
            {isHi
              ? 'रुद्राक्ष सफ़र एक स्वतंत्र स्थानीय यात्रा भागीदार है (मेला प्राधिकरण नहीं), जिसका हरिद्वार सहायता कार्यालय गेट नं. 4, मुख्य हरिद्वार-ऋषिकेश हाईवे, भूपतवाला में स्थित है। तीर्थयात्री आगमन पर समन्वय, आश्रम/टेंट चेक-इन सहायता और स्नान मार्ग मार्गदर्शन के लिए हमारे +91 92036 50311 नंबर पर संपर्क कर सकते हैं।'
              : 'Rudraksh Safar is an independent travel partner (not the Mela authority) operating a Haridwar support office at Gate No. 4, Main Haridwar-Rishikesh Highway, Bhupatwala. Pilgrims arriving for Ardh Kumbh 2027 can verify camp locations, coordinate arrival check-ins, and reach our helpline on +91 92036 50311.'}
          </p>
        </div>
      </header>

      {/* Office Address, Helpline & Arrival Visit */}
      <section className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
          <h2 className="text-xl font-serif font-bold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-600" />
            <span>{isHi ? 'कार्यालय का पता एवं संपर्क' : 'Haridwar Office Address & Helpline'}</span>
          </h2>
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">{isHi ? 'पता:' : 'Address:'}</strong>{' '}
            {isHi
              ? 'गेट नं. 4, मुख्य हरिद्वार-ऋषिकेश हाईवे, भूपतवाला, हरिद्वार, उत्तराखंड, भारत'
              : 'Gate No. 4, Main Haridwar-Rishikesh Highway, Bhupatwala, Haridwar, Uttarakhand, India'}
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary shrink-0" />
            <span>
              <strong>{isHi ? 'हेल्पलाइन:' : 'Helpline:'}</strong> {CONTACT.phoneDisplay}
            </span>
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary shrink-0" />
            <span>
              <strong>Email:</strong> {CONTACT.email}
            </span>
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <span>
              {isHi
                ? 'आगमन पर मिलने के लिए कृपया पहले व्हाट्सएप या कॉल द्वारा समय की पुष्टि करें।'
                : 'To visit on arrival in Haridwar, confirm your arrival window on WhatsApp or phone so a coordinator meets you at the Bhupatwala desk.'}
            </span>
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="https://maps.google.com/?q=Bhupatwala+Haridwar+Uttarakhand"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90"
            >
              <span>{isHi ? 'Google Maps पिन खोलें' : 'Open Bhupatwala Map Pin'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link
              to={isHi ? '/hi/is-rudraksh-safar-trustworthy' : '/is-rudraksh-safar-trustworthy'}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg border border-border hover:border-primary/50"
            >
              <span>{isHi ? 'भिलाई मुख्यालय व GST सत्यापन' : 'Verify Bhilai HQ & GSTIN'}</span>
            </Link>
          </div>
        </div>

        {/* Official Primary Source Card */}
        <div className="p-6 rounded-2xl border border-border bg-card space-y-3">
          <h2 className="text-xl font-serif font-bold flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-emerald-600" />
            <span>{isHi ? 'आधिकारिक सरकारी स्रोत (Primary Sources)' : 'Official Mela Administration Sources'}</span>
          </h2>
          <p className="text-sm text-muted-foreground">
            {isHi ? HARIDWAR_KUMBH_FACTS.discrepancyNoteHi : HARIDWAR_KUMBH_FACTS.discrepancyNoteEn}
          </p>
          <ul className="space-y-2 text-xs">
            {OFFICIAL_SOURCES.map((src) => (
              <li key={src.url} className="p-2.5 rounded-lg bg-muted/40 border border-border/60">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>{src.name}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <p className="text-muted-foreground mt-0.5">{src.details}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Making Tents, Stays, VIP Access & Shuttles Plain & Verifiable */}
      <section className="mb-12 p-6 rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-2.5 mb-4">
          <Tent className="w-6 h-6 text-orange-600" />
          <h2 className="text-2xl font-serif font-bold">
            {isHi
              ? 'टेंट, आवास, "VIP एक्सेस" और शटल का वास्तविक अर्थ'
              : 'Plain-Language Guide: Camps, "VIP Access" & "Shuttle" Reality'}
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5 text-sm text-muted-foreground">
          <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
            <h3 className="font-bold text-foreground mb-2">
              {isHi ? 'स्विस कॉटेज व आश्रम स्थान' : 'Swiss Cottages & Camp Location'}
            </h3>
            <p>
              {isHi
                ? 'स्विस कॉटेज कैंप और भूपतवाला आश्रम हर की पौड़ी से लगभग 3.5–5.0 किमी दूर हरिद्वार-ऋषिकेश मार्ग पर स्थित होते हैं। इनमें बेड, अटैच्ड वेस्टर्न बाथरूम, गर्म पानी और सात्विक भोजन शामिल रहता है। बुकिंग से पहले व्हाट्सएप पर वास्तविक प्रॉपर्टी की फोटो/वीडियो देखें।'
                : 'Swiss cottage camps and Bhoopatwala ashrams sit along the Haridwar-Rishikesh corridor, roughly 3.5–5.0 km from Har Ki Pauri. They include proper beds, attached western washrooms, hot water arrangements, and sattvic dining halls. Request live property walkthrough photos on WhatsApp before confirming.'}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
            <h3 className="font-bold text-foreground mb-2">
              {isHi ? '"VIP एक्सेस" की वास्तविक स्थिति' : 'What "VIP Access" Actually Means'}
            </h3>
            <p>
              {isHi
                ? 'अमृत स्नान के दिनों में हर की पौड़ी व प्रमुख घाटों का नियंत्रण पूरी तरह उत्तराखंड मेला पुलिस के पास रहता है। जब तक प्रशासन स्वयं पास जारी न करे, सामान्य पैकेज में सरकारी VIP घाट प्रवेश शामिल नहीं होता; हमारा सहायता डेस्क केवल वैध पैदल मार्ग और समय मार्गदर्शन प्रदान करता है।'
                : 'Inner-cordon ghat entry on Amrit Snan days is strictly controlled by Uttarakhand Mela Police. Standard packages do not include government VIP passes; what our team provides is early-morning escort timing, route planning around crowd cordons, and nearby ghat alternatives.'}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
            <h3 className="font-bold text-foreground mb-2">
              {isHi ? 'शटल और ट्रैफिक डायवर्जन' : 'What "Shuttle" Means on Snan Days'}
            </h3>
            <p>
              {isHi
                ? 'प्रमुख स्नान तिथियों पर निजी वाहन आउटर पार्किंग/चेकपॉइंट पर रोक दिए जाते हैं। हमारे पैकेज वाहन अनुमत चेकपॉइंट तक छोड़ते हैं, जिसके बाद यात्रियों को प्रशासन द्वारा अनुमत ई-रिक्शा/शटल या पैदल कॉरिडोर से घाट तक जाना होता है।'
                : 'On peak snan days, private vehicles are halted at outer highway parking zones. Our package vehicles drop pilgrims at the nearest permitted checkpoint, after which travelers use government-authorized e-rickshaws/shuttles and marked pedestrian corridors to reach the ghats.'}
            </p>
          </div>
        </div>
      </section>

      {/* Kumbh Booking Safety */}
      <section className="mb-12 p-6 rounded-2xl border-2 border-amber-500/30 bg-amber-500/5">
        <div className="flex items-center gap-2.5 mb-4">
          <ShieldCheck className="w-6 h-6 text-amber-600" />
          <h2 className="text-2xl font-serif font-bold">
            {isHi ? 'कुंभ मेला 2027 बुकिंग सुरक्षा (Kumbh Booking Safety)' : 'Kumbh 2027 Booking Safety & Contingency Rules'}
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
          <ul className="space-y-2.5">
            <li>
              <strong className="text-foreground">{isHi ? 'लिखित वाउचर:' : 'Written confirmation voucher:'}</strong>{' '}
              {isHi
                ? 'टोकन भुगतान के बाद होटल/कैंप का नाम, कमरे की श्रेणी, भोजन योजना (MAP), वाहन विवरण और कैंसलेशन नियम वाला लिखित वाउचर जारी किया जाता है।'
                : 'Every booking receives a written voucher naming the proposed property/camp, room sharing, MAP meals, transport scope, and cancellation rules.'}
            </li>
            <li>
              <strong className="text-foreground">{isHi ? 'प्रशासनिक बदलाव / रोड क्लोजर:' : 'Road closures or schedule shifts:'}</strong>{' '}
              {isHi
                ? 'यदि मेला प्रशासन यातायात मार्ग बदलता है या तिथि संशोधित करता है, तो हमारा हरिद्वार डेस्क चेकपॉइंट पिकअप/ड्रॉप समायोजित करता है। रद्दीकरण की स्थिति में लिखित वाउचर और होटल/वाहन नीति के अनुसार रिफंड तय होता है।'
                : 'If the Mela administration closes roads or modifies traffic zones, our Haridwar desk adjusts pickup/drop to the nearest permitted checkpoint. Any cancellation due to schedule changes follows the written voucher and vendor terms.'}
            </li>
          </ul>
          <ul className="space-y-2.5">
            <li>
              <strong className="text-foreground">{isHi ? 'भुगतान अनुसूची:' : 'Token & stage-wise payment:'}</strong>{' '}
              {isHi
                ? 'टोकन राशि और शेष भुगतान की तिथियां आपके प्रोफॉर्मा चालान पर स्पष्ट लिखी होती हैं। भुगतान केवल रुद्राक्ष सफ़र के सत्यापित बैंक खाते में करें।'
                : 'Exact token amount and balance due dates are specified in writing on your proforma invoice prior to transfer. Pay only to verified Rudraksh Safar accounts.'}
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                {isHi
                  ? 'मेला क्षेत्र में किसी भी अनधिकृत एजेंट को नकद देने से बचें और हमेशा GST चालान (GSTIN 22AGBPC7350G1ZZ) लें।'
                  : 'Avoid paying cash to unverified touts at the Mela; always insist on a traceable bank/UPI receipt and GST invoice (GSTIN 22AGBPC7350G1ZZ).'}
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Kumbh Pilgrims from Chhattisgarh */}
      <section className="mb-12 p-6 rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-2.5 mb-3">
          <Users className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-serif font-bold">
            {isHi ? 'छत्तीसगढ़ के श्रद्धालुओं के लिए विशेष समन्वय' : 'Kumbh Pilgrims from Chhattisgarh'}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          {isHi
            ? 'छत्तीसगढ़ से आने वाले परिवारों और वरिष्ठ नागरिकों के लिए भिलाई मुख्यालय और हरिद्वार सहायता कार्यालय मिलकर रेल/फ्लाइट से लेकर घाट-कैंप प्रवास तक पूरा समन्वय संभालते हैं:'
            : 'Families and senior citizens traveling from Chhattisgarh work with our Bhilai head office before departure and are received by our Haridwar support office on arrival:'}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {chhattisgarhLinks.map((c) => (
            <Link
              key={c.slug}
              to={isHi ? `/hi/kumbh-mela-2027/packages/${c.slug}` : `/kumbh-mela-2027/packages/${c.slug}`}
              className="px-3.5 py-2 rounded-lg border border-border bg-muted/30 hover:border-primary/50 text-xs font-semibold transition-colors"
            >
              {isHi ? `${c.nameHi} से कुंभ पैकेज` : `Kumbh from ${c.nameEn}`}
            </Link>
          ))}
        </div>
      </section>

      {/* Visible FAQs */}
      <section className="mb-12">
        <h2 className="text-2xl font-serif font-bold mb-6">
          {isHi ? 'हरिद्वार सहायता कार्यालय एवं कुंभ बुकिंग प्रश्न' : 'Haridwar Office & Kumbh Booking FAQs'}
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-bold text-base mb-2">{isHi ? faq.questionHi : faq.questionEn}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{isHi ? faq.answerHi : faq.answerEn}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="p-6 rounded-2xl border-2 border-green-600/30 bg-green-600/5 text-center">
        <h2 className="text-xl font-serif font-bold mb-2">
          {isHi ? 'हरिद्वार डेस्क या भिलाई कार्यालय से सीधे बात करें' : 'Connect with Our Haridwar Support Office'}
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          {isHi
            ? 'कैंप फोटो, तिथि उपलब्धता या लिखित कोटेशन के लिए व्हाट्सएप पर संदेश भेजें।'
            : 'Request live camp photos, snan date availability, or a written quotation directly on WhatsApp.'}
        </p>
        <a
          href={`https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(
            'Hi Rudraksh Safar, I want details about your Haridwar support office and Kumbh 2027 packages.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{isHi ? 'व्हाट्सएप पर बात करें' : 'Message Haridwar Desk on WhatsApp'}</span>
        </a>
      </section>
    </KumbhLayout>
  );
};

export default HaridwarLocalOfficePage;
