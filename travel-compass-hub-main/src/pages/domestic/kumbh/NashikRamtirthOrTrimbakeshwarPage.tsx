import React from 'react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { DecisionCompare } from '@/components/kumbh/DecisionCompare';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'which-site-is-better',
    questionEn: 'Is Ramtirth or Trimbakeshwar better for Kumbh snan?',
    questionHi: 'कुंभ स्नान के लिए रामतीर्थ बेहतर है या त्र्यंबकेश्वर?',
    answerEn:
      'Neither site is objectively better; they represent two distinct traditions. Ramtirth in Panchavati, Nashik follows the Vaishnava tradition linked to Lord Rama, while Kushavarta Tirth in Trimbakeshwar follows the Shaiva tradition near the Godavari source.',
    answerHi:
      'दोनों में कोई एक बेहतर नहीं है; दोनों अलग-अलग परंपराओं के केंद्र हैं। नासिक के पंचवटी में रामतीर्थ वैष्णव परंपरा से और त्र्यंबकेश्वर का कुशावर्त तीर्थ शैव परंपरा व गोदावरी उद्गम से जुड़ा है।',
  },
  {
    id: 'distance-nashik-trimbakeshwar',
    questionEn: 'How far apart are Ramtirth (Nashik) and Trimbakeshwar?',
    questionHi: 'रामतीर्थ (नासिक) और त्र्यंबकेश्वर के बीच कितनी दूरी है?',
    answerEn:
      'Ramtirth in Panchavati, Nashik and Kushavarta Tirth in Trimbakeshwar are approximately 28 km apart by road. During major snan days, traffic restrictions and park-and-ride shuttles increase travel time between the two.',
    answerHi:
      'नासिक के पंचवटी स्थित रामतीर्थ और त्र्यंबकेश्वर स्थित कुशावर्त तीर्थ के बीच सड़क मार्ग से लगभग 28 किमी की दूरी है। मुख्य स्नान के दिनों में यातायात नियंत्रण के कारण समय अधिक लग सकता है।',
  },
  {
    id: 'how-to-do-both',
    questionEn: 'Can pilgrims visit both Ramtirth and Trimbakeshwar in one trip?',
    questionHi: 'क्या श्रद्धालु एक ही यात्रा में रामतीर्थ और त्र्यंबकेश्वर दोनों जा सकते हैं?',
    answerEn:
      'Yes. A 2N/3D or 3N/4D itinerary allows you to visit Ramtirth and Panchavati on one day and Trimbakeshwar Jyotirlinga plus Kushavarta on a separate day, avoiding same-day cross-city congestion.',
    answerHi:
      'हाँ। 2 रात/3 दिन या 3 रात/4 दिन की यात्रा में आप एक दिन रामतीर्थ व पंचवटी और अगले दिन त्र्यंबकेश्वर ज्योतिर्लिंग व कुशावर्त तीर्थ के दर्शन कर सकते हैं।',
  },
  {
    id: 'senior-choice-site',
    questionEn: 'Which site is easier for senior citizens?',
    questionHi: 'वरिष्ठ नागरिकों के लिए कौन सा स्थल अधिक सुगम है?',
    answerEn:
      'Ease depends more on your travel date than the site itself. Non-Amrut Snan dates offer shorter walking distances at both sites; Ramtirth is closer to Nashik Road railway station, reducing road transfer time.',
    answerHi:
      'सुगमता स्थान से अधिक आपकी यात्रा तिथि पर निर्भर करती है। सामान्य दिनों में दोनों स्थानों पर पैदल दूरी कम रहती है, हालांकि नासिक रोड स्टेशन के पास होने से रामतीर्थ पहुंचना थोड़ा कम समय लेता है।',
  },
  {
    id: 'third-snan-split',
    questionEn: 'Why are the Third Amrut Snan dates split between 11 Sep and 12 Sep 2027?',
    questionHi: 'तृतीय अमृत स्नान 11 और 12 सितंबर 2027 को अलग-अलग क्यों हैं?',
    answerEn:
      'Per the NTKMA calendar, the Third Amrut Snan at Ramtirth (Nashik) is scheduled for Saturday, 11 Sep 2027, and at Kushavarta Tirth (Trimbakeshwar) for Sunday, 12 Sep 2027.',
    answerHi:
      'NTKMA कैलेंडर के अनुसार तृतीय अमृत स्नान नासिक (रामतीर्थ) में शनिवार 11 सितंबर 2027 को और त्र्यंबकेश्वर (कुशावर्त तीर्थ) में रविवार 12 सितंबर 2027 को निर्धारित है।',
  },
];

const NashikRamtirthOrTrimbakeshwarPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi
    ? '/hi/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar'
    : '/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar';

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="ramtirth-or-trimbakeshwar"
      title={
        isHi
          ? 'रामतीर्थ या त्र्यंबकेश्वर: कौन सा चुनें? | रुद्राक्ष सफ़र'
          : 'Ramtirth or Trimbakeshwar: Decision Guide | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक के रामतीर्थ और त्र्यंबकेश्वर के कुशावर्त तीर्थ की निष्पक्ष तुलना: परंपरा, दूरी (~28 किमी), भीड़, पहुंच और दोनों की योजना।'
          : 'Neutral comparison of Ramtirth (Nashik) and Kushavarta Tirth (Trimbakeshwar): tradition, ~28 km distance, crowd character, access, and how to visit both.'
      }
      h1={
        isHi
          ? 'रामतीर्थ (नासिक) या कुशावर्त (त्र्यंबकेश्वर): किसे चुनें?'
          : 'Ramtirth (Nashik) or Trimbakeshwar: Which Snan Site Fits Your Yatra?'
      }
      subtitle={
        isHi
          ? 'दोनों पवित्र तीर्थ लगभग 28 किमी की दूरी पर हैं। परंपरा, पहुंच और भीड़ के आधार पर संतुलित निर्णय लें।'
          : 'Both bathing centres lie about 28 km apart. Compare traditions, access, and logistics neutrally.'
      }
      answerText={
        isHi
          ? 'रामतीर्थ (पंचवटी, नासिक) वैष्णव परंपरा और भगवान राम से जुड़ा है तथा नासिक रोड स्टेशन के अधिक निकट है। कुशावर्त तीर्थ (त्र्यंबकेश्वर) शैव परंपरा, ज्योतिर्लिंग और गोदावरी उद्गम से जुड़ा है। 2–3 रात की यात्रा में दोनों के दर्शन आसानी से किए जा सकते हैं।'
          : 'Ramtirth in Panchavati, Nashik is rooted in the Vaishnava tradition and sits closer to Nashik Road railway station. Kushavarta Tirth in Trimbakeshwar is rooted in the Shaiva tradition near the Jyotirlinga and Godavari source. With 2–3 nights, pilgrims can comfortably visit both.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'रामतीर्थ या त्र्यंबकेश्वर' : 'Ramtirth or Trimbakeshwar', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'अमृत स्नान तिथियां 2027' : 'Amrut Snan Dates 2027',
          desc: isHi ? 'सभी पक्की तिथियां और .ics डाउनलोड।' : 'Confirmed NTKMA dates & .ics files.',
          to: '/kumbh-mela-2027/nashik/amrut-snan-dates',
        },
        {
          title: isHi ? 'कहां ठहरें (Stay Guide)' : 'Where to Stay',
          desc: isHi ? 'अपने स्नान घाट के पास ठहरने की रणनीति।' : 'Stay near the ghat you plan to bathe at.',
          to: '/kumbh-mela-2027/nashik/stay',
        },
        {
          title: isHi ? 'नासिक कुंभ पैकेज' : 'Nashik Kumbh Packages',
          desc: isHi ? '2N/3D और 3N/4D में दोनों तीर्थ शामिल।' : '2N/3D & 3N/4D plans covering both sites.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
      ]}
      lang={lang}
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-foreground">
          {isHi ? 'आमने-सामने तुलना' : 'Side-by-Side Comparison'}
        </h2>
        <DecisionCompare lang={lang} />
      </section>

      <section className="rounded-2xl border border-border bg-muted/20 p-6 space-y-3">
        <h2 className="font-serif text-2xl font-bold text-foreground">
          {isHi ? 'एक ही यात्रा में दोनों तीर्थ कैसे करें?' : 'How to Visit Both Sites in One Trip'}
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
          <li>
            {isHi
              ? 'दोनों स्थलों को अलग-अलग दिनों में रखें: पहले दिन पंचवटी और रामतीर्थ, और अगले दिन सुबह त्र्यंबकेश्वर (लगभग 28 किमी)।'
              : 'Split them across separate days: cover Ramtirth and Panchavati on one day, and travel ~28 km to Trimbakeshwar the next morning.'}
          </li>
          <li>
            {isHi
              ? 'अमृत स्नान के दिन दोनों शहरों के बीच आवागमन कठिन होता है, इसलिए गैर-अमृत स्नान या बफर दिन जोड़ें।'
              : 'Avoid crossing between Nashik and Trimbakeshwar on peak Amrut Snan days when road corridors are heavily regulated.'}
          </li>
        </ul>
      </section>
    </NashikGuidePageShell>
  );
};

export default NashikRamtirthOrTrimbakeshwarPage;
