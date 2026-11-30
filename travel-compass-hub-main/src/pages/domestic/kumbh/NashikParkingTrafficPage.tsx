import React from 'react';
import { ExternalLink, Car, Footprints } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { NASHIK_LOGISTICS_REFERENCE, NTKMA_PORTAL_URL } from '@/data/nashik';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'how-park-and-ride-works',
    questionEn: 'How does park-and-ride work during Nashik Kumbh 2027?',
    questionHi: 'नासिक कुंभ 2027 में पार्क-एंड-राइड व्यवस्था कैसे काम करती है?',
    answerEn:
      'Outside vehicles are stopped at outer holding/parking zones along major approach highways, and pilgrims board designated Mela shuttles or walk along marked pedestrian corridors to reach the bathing ghats.',
    answerHi:
      'बाहरी वाहनों को शहर के बाहरी पार्किंग क्षेत्रों में रोका जाता है, जहाँ से श्रद्धालु निर्धारित मेला शटल या पैदल मार्गों से स्नान घाट तक जाते हैं।',
  },
  {
    id: 'which-roads-have-zones',
    questionEn: 'Which road corridors are listed for park-and-ride zones?',
    questionHi: 'पार्क-एंड-राइड के लिए कौन से सड़क मार्ग सूचीबद्ध हैं?',
    answerEn:
      'The NTKMA portal lists seven road entry corridors: Mumbai Road, Pune Road, Dhule Road, Chh. Sambhajinagar Road, Peth Road, Dindori Road, and Gangapur Road.',
    answerHi:
      'NTKMA पोर्टल पर सात सड़क मार्ग सूचीबद्ध हैं: मुंबई रोड, पुणे रोड, धुले रोड, छत्रपति संभाजीनगर रोड, पेठ रोड, दिंडोरी रोड और गंगापुर रोड।',
  },
  {
    id: 'do-rules-change-on-snan-days',
    questionEn: 'Do traffic and parking rules change on Amrut Snan days?',
    questionHi: 'क्या अमृत स्नान के दिनों में यातायात और पार्किंग नियम बदलते हैं?',
    answerEn:
      'Yes. Arrangements change on snan days: inner city vehicle rings close earlier, drop-off points shift outward, and one-way pedestrian loops are enforced by police and Mela authorities.',
    answerHi:
      'हाँ। स्नान के दिनों में व्यवस्थाएं बदल जाती हैं: शहर के भीतरी वाहन मार्ग पहले बंद हो जाते हैं, ड्रॉप पॉइंट बाहर कर दिए जाते हैं और एकतरफा पैदल मार्ग लागू होते हैं।',
  },
  {
    id: 'why-no-shuttle-timings',
    questionEn: 'Are exact parking capacities and shuttle timings confirmed yet?',
    questionHi: 'क्या पार्किंग क्षमता और शटल का समय अभी तय हो चुका है?',
    answerEn:
      'No. Exact parking capacities, shuttle frequencies, and pass rules are published by the NTKMA and Nashik Police closer to the Mela. Always check the official portal before departure.',
    answerHi:
      'नहीं। सटीक पार्किंग क्षमता, शटल समय और पास नियम मेला तिथि के निकट NTKMA और नासिक पुलिस द्वारा जारी किए जाते हैं।',
  },
  {
    id: 'emergency-traffic-help',
    questionEn: 'What number should pilgrims call in a road or crowd emergency?',
    questionHi: 'यातायात या भीड़ से जुड़ी आपात स्थिति में किस नंबर पर कॉल करें?',
    answerEn:
      'Dial 112 for police, ambulance, or emergency assistance across Maharashtra, and follow on-ground Mela police and volunteer directions.',
    answerHi:
      'आपात स्थिति में 112 डायल करें और मौके पर मौजूद मेला पुलिस व स्वयंसेवकों के निर्देशों का पालन करें।',
  },
];

const NashikParkingTrafficPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi
    ? '/hi/kumbh-mela-2027/nashik/parking-and-traffic'
    : '/kumbh-mela-2027/nashik/parking-and-traffic';

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="parking-and-traffic"
      title={
        isHi
          ? 'नासिक कुंभ 2027 पार्किंग, शटल व यातायात | रुद्राक्ष सफ़र'
          : 'Nashik Kumbh 2027 Parking & Traffic Guide | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक कुंभ 2027 के लिए पार्क-एंड-राइड, पैदल मार्ग और 7 सड़क कॉरिडोर। स्नान के दिनों में यातायात बदलाव की जानकारी।'
          : 'Plain-language guide to park-and-ride zones, walking routes, and 7 NTKMA road corridors for Nashik Kumbh 2027. Traffic rules change on snan days.'
      }
      h1={
        isHi
          ? 'पार्किंग, शटल और यातायात व्यवस्था (नासिक कुंभ 2027)'
          : 'Parking, Park-and-Ride & Traffic Rules (Nashik Kumbh 2027)'
      }
      subtitle={
        isHi
          ? 'स्नान के दिनों में निजी वाहन घाट तक नहीं जाते। जानिए पार्क-एंड-राइड और पैदल व्यवस्था कैसे काम करती है।'
          : 'Arrangements change on snan days. Understand outer park-and-ride zones and pedestrian corridors in plain language.'
      }
      answerText={
        isHi
          ? 'नासिक कुंभ मेले में बाहरी वाहनों को सात प्रमुख सड़क कॉरिडोर (मुंबई, पुणे, धुले, छत्रपति संभाजीनगर, पेठ, दिंडोरी और गंगापुर रोड) के पार्क-एंड-राइड क्षेत्रों में रोका जाता है। स्नान के दिनों में नियम सख्त होते हैं और अंतिम दूरी शटल व पैदल तय करनी होती है।'
          : 'During Nashik Simhastha 2027, outer vehicles are held at park-and-ride zones along seven road corridors (Mumbai, Pune, Dhule, Chh. Sambhajinagar, Peth, Dindori, and Gangapur Roads). Arrangements change on snan days, with Mela shuttles and marked walking corridors serving the final stretch.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'पार्किंग व यातायात' : 'Parking & Traffic', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'कैसे पहुंचें (How to Reach)' : 'How to Reach',
          desc: isHi ? 'रेल स्टेशन और सड़क मार्ग की जानकारी।' : 'Listed rail stations & road corridors.',
          to: '/kumbh-mela-2027/nashik/how-to-reach',
        },
        {
          title: isHi ? 'वरिष्ठ व परिवार गाइड' : 'Senior & Family Guide',
          desc: isHi ? 'पैदल दूरी और विश्राम की योजना।' : 'Walking pacing & mobility planning.',
          to: '/kumbh-mela-2027/nashik/senior-family-guide',
        },
        {
          title: isHi ? 'लाइव अपडेट्स' : 'Live Updates',
          desc: isHi ? 'आधिकारिक पोर्टल से ताज़ा एडवाइजरी।' : 'Verified advisories and date changelog.',
          to: '/kumbh-mela-2027/nashik/live-updates',
        },
      ]}
      lang={lang}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="rounded-2xl border border-border bg-card p-5 space-y-3">
          <div className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
            <Car className="w-5 h-5 text-[#0F766E]" />
            <h2>{isHi ? 'पार्क-एंड-राइड कॉरिडोर (NTKMA)' : 'Park-and-Ride Corridors (NTKMA)'}</h2>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
            {NASHIK_LOGISTICS_REFERENCE.roadCorridors.value.map((rd) => (
              <li key={rd}>{rd}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 space-y-3">
          <div className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
            <Footprints className="w-5 h-5 text-[#F28C28]" />
            <h2>{isHi ? 'स्नान दिवस पर पैदल चलने की तैयारी' : 'Walking & Snan-Day Changes'}</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isHi
              ? 'स्नान के दिनों में भीड़ नियंत्रण के कारण वाहन ड्रॉप पॉइंट घाट से काफी पहले हो सकते हैं। पार्किंग क्षमता और शटल समय केवल आधिकारिक पोर्टल पर जारी किए जाते हैं।'
              : 'On snan days, drop-off points shift outward and pedestrian loops are enforced. Exact parking capacities and shuttle timings are published live on the NTKMA portal.'}
          </p>
          <a
            href={NTKMA_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-400 underline underline-offset-2"
          >
            <span>{isHi ? 'NTKMA आधिकारिक पोर्टल देखें' : 'Check live advisories on NTKMA Portal'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>
      </div>
    </NashikGuidePageShell>
  );
};

export default NashikParkingTrafficPage;
