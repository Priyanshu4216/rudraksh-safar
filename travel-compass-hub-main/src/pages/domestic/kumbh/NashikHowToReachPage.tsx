import React from 'react';
import { Train, MapPin, Plane } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { NASHIK_LOGISTICS_REFERENCE } from '@/data/nashik';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'nearest-railway-station-nashik',
    questionEn: 'Which railway stations are listed for Nashik Kumbh 2027?',
    questionHi: 'नासिक कुंभ 2027 के लिए कौन से रेलवे स्टेशन सूचीबद्ध हैं?',
    answerEn:
      'The NTKMA portal lists five rail stations for Simhastha arrivals: Nashik Road, Deolali, Odha, Kherwadi, and Kasbe Sukene. Check your train’s exact halt and Mela shuttle notices before travel.',
    answerHi:
      'NTKMA पोर्टल पर सिंहस्थ आगमन के लिए पांच रेलवे स्टेशन सूचीबद्ध हैं: नासिक रोड, देवलाली, ओढ़ा, खेरवाड़ी और कसबे सुकेने। यात्रा से पहले अपनी ट्रेन का ठहराव अवश्य जांचें।',
  },
  {
    id: 'road-corridors-nashik',
    questionEn: 'Which road corridors have Mela park-and-ride zones?',
    questionHi: 'किन सड़क मार्गों पर मेला पार्क-एंड-राइड क्षेत्र बनाए जाते हैं?',
    answerEn:
      'The NTKMA logistics reference lists seven road corridors: Mumbai Road, Pune Road, Dhule Road, Chh. Sambhajinagar Road, Peth Road, Dindori Road, and Gangapur Road.',
    answerHi:
      'NTKMA संदर्भ में सात प्रमुख सड़क मार्ग सूचीबद्ध हैं: मुंबई रोड, पुणे रोड, धुले रोड, छत्रपति संभाजीनगर रोड, पेठ रोड, दिंडोरी रोड और गंगापुर रोड।',
  },
  {
    id: 'how-to-reach-from-raipur-bhilai',
    questionEn: 'How do pilgrims from Raipur, Bhilai, and Bilaspur reach Nashik?',
    questionHi: 'रायपुर, भिलाई और बिलासपुर से श्रद्धालु नासिक कैसे पहुंचें?',
    answerEn:
      'Rail is the primary mode from Chhattisgarh (Durg, Bhilai Power House, Raipur, Bilaspur) towards Nashik Road on the Howrah–Mumbai trunk line, or road/air via Nagpur or Mumbai/Pune. Confirm exact train timings closer to your travel date.',
    answerHi:
      'छत्तीसगढ़ (दुर्ग, भिलाई, रायपुर, बिलासपुर) से हावड़ा–मुंबई मुख्य रेल मार्ग पर नासिक रोड के लिए ट्रेन सबसे प्रमुख विकल्प है। सड़क या हवाई मार्ग से नागपुर, मुंबई या पुणे होकर भी पहुंचा जा सकता है।',
  },
  {
    id: 'last-mile-during-amrut-snan',
    questionEn: 'Can private cabs go up to Ramkund or Trimbakeshwar temple on snan days?',
    questionHi: 'क्या स्नान के दिनों में निजी कैब रामकुंड या त्र्यंबकेश्वर मंदिर तक जा सकती हैं?',
    answerEn:
      'No. On peak snan days, authorities enforce vehicle-free pedestrian zones and park-and-ride outer parking. Expect to use Mela shuttles and walk the final stretch.',
    answerHi:
      'नहीं। मुख्य स्नान के दिनों में प्रशासन वाहन-मुक्त पैदल क्षेत्र और बाहरी पार्किंग लागू करता है। अंतिम दूरी के लिए मेला शटल और पैदल चलने की तैयारी रखें।',
  },
  {
    id: 'nearest-airport-nashik',
    questionEn: 'What are the air travel options for Nashik Kumbh 2027?',
    questionHi: 'नासिक कुंभ 2027 के लिए हवाई यात्रा के क्या विकल्प हैं?',
    answerEn:
      'Nashik (Ozar) airport handles regional flights, while Mumbai and Pune airports offer broader domestic connectivity followed by a road or rail leg. Exact flight schedules depend on airline timetables for 2027.',
    answerHi:
      'नासिक (ओझर) हवाई अड्डा क्षेत्रीय उड़ानों के लिए है, जबकि मुंबई और पुणे हवाई अड्डों से अधिक उड़ानें उपलब्ध रहती हैं और वहां से सड़क या ट्रेन द्वारा नासिक आया जा सकता है।',
  },
];

const NashikHowToReachPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi
    ? '/hi/kumbh-mela-2027/nashik/how-to-reach'
    : '/kumbh-mela-2027/nashik/how-to-reach';

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="how-to-reach"
      title={
        isHi
          ? 'नासिक कुंभ 2027 कैसे पहुंचें: रेल व सड़क मार्ग | रुद्राक्ष सफ़र'
          : 'How to Reach Nashik Kumbh 2027 | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर कुंभ 2027 के लिए NTKMA द्वारा सूचीबद्ध रेलवे स्टेशन, 7 सड़क मार्ग और अंतिम दूरी की जानकारी।'
          : 'Verified NTKMA rail stations (Nashik Road, Deolali, Odha, Kherwadi, Kasbe Sukene), 7 road entry corridors, and last-mile advice for Nashik Kumbh 2027.'
      }
      h1={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर कुंभ 2027 कैसे पहुंचें'
          : 'How to Reach Nashik–Trimbakeshwar Kumbh 2027'
      }
      subtitle={
        isHi
          ? 'NTKMA पोर्टल पर सूचीबद्ध रेलवे स्टेशन, सड़क प्रवेश मार्ग और स्नान दिवस पर अंतिम दूरी की व्यावहारिक जानकारी।'
          : 'Verified rail stations, road entry corridors from the NTKMA portal, and practical last-mile guidance.'
      }
      answerText={
        isHi
          ? 'NTKMA पोर्टल के अनुसार रेल से आने वाले श्रद्धालुओं के लिए नासिक रोड, देवलाली, ओढ़ा, खेरवाड़ी और कसबे सुकेने प्रमुख स्टेशन हैं। सड़क मार्ग से मुंबई, पुणे, धुले, छत्रपति संभाजीनगर, पेठ, दिंडोरी और गंगापुर रोड प्रमुख प्रवेश कॉरिडोर हैं।'
          : 'Per the NTKMA portal, rail arrivals are served by Nashik Road, Deolali, Odha, Kherwadi, and Kasbe Sukene stations. Road arrivals connect via seven corridors: Mumbai, Pune, Dhule, Chh. Sambhajinagar, Peth, Dindori, and Gangapur Roads, with outer park-and-ride zones on snan days.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'कैसे पहुंचें' : 'How to Reach', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'पार्किंग और यातायात नियम' : 'Parking & Traffic Rules',
          desc: isHi ? 'पार्क-एंड-राइड और शटल व्यवस्था को समझें।' : 'How park-and-ride and walking zones work.',
          to: '/kumbh-mela-2027/nashik/parking-and-traffic',
        },
        {
          title: isHi ? 'कहां ठहरें (Stay Guide)' : 'Where to Stay',
          desc: isHi ? 'अपने स्टेशन और घाट के अनुसार ठहरने का चयन।' : 'Choose stays near your arrival & snan ghat.',
          to: '/kumbh-mela-2027/nashik/stay',
        },
        {
          title: isHi ? 'नासिक कुंभ पैकेज' : 'Nashik Kumbh Packages',
          desc: isHi ? 'छत्तीसगढ़ से यात्रा के लिए 2N/3D व 3N/4D योजनाएं।' : '2N/3D & 3N/4D guided yatra packages.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
      ]}
      lang={lang}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <section className="rounded-2xl border border-border bg-card p-5 space-y-3">
          <div className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
            <Train className="w-5 h-5 text-[#0F766E]" />
            <h2>{isHi ? 'रेल मार्ग (NTKMA सूचीबद्ध स्टेशन)' : 'By Rail (NTKMA Listed Stations)'}</h2>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
            {NASHIK_LOGISTICS_REFERENCE.railStations.value.map((st) => (
              <li key={st}>{st}</li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground pt-1">
            {isHi
              ? 'रायपुर, भिलाई, दुर्ग व बिलासपुर से हावड़ा–मुंबई मुख्य रेल मार्ग द्वारा सीधा संपर्क।'
              : 'Direct trunk-line connectivity from Raipur, Bhilai, Durg & Bilaspur towards Nashik Road.'}
          </p>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 space-y-3">
          <div className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
            <MapPin className="w-5 h-5 text-[#F28C28]" />
            <h2>{isHi ? 'सड़क मार्ग (7 कॉरिडोर)' : 'By Road (7 Entry Corridors)'}</h2>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
            {NASHIK_LOGISTICS_REFERENCE.roadCorridors.value.map((rd) => (
              <li key={rd}>{rd}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 space-y-3">
          <div className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
            <Plane className="w-5 h-5 text-[#2563EB]" />
            <h2>{isHi ? 'हवाई मार्ग और अंतिम दूरी' : 'By Air & Last-Mile Advice'}</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isHi
              ? 'नासिक (ओझर) के अलावा मुंबई और पुणे प्रमुख हवाई अड्डे हैं। मेला दिनों में अंतिम दूरी के लिए प्रशासन द्वारा निर्धारित शटल और पैदल मार्ग ही मान्य होते हैं।'
              : 'Beyond Nashik (Ozar), Mumbai and Pune serve as major air gateways. On snan days, expect outer drop-offs followed by official shuttles and pedestrian walkways.'}
          </p>
        </section>
      </div>
    </NashikGuidePageShell>
  );
};

export default NashikHowToReachPage;
