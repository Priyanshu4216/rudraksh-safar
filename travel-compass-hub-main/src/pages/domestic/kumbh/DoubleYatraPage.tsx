import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'can-pilgrims-do-both-kumbhs-2027',
    questionEn: 'Can pilgrims attend both Haridwar Kumbh and Nashik Kumbh in 2027?',
    questionHi: 'क्या श्रद्धालु 2027 में हरिद्वार और नासिक दोनों कुंभ में जा सकते हैं?',
    answerEn:
      'Yes. In 2027, Haridwar Ardh Kumbh runs from January to April (winter/spring), while Nashik–Trimbakeshwar Simhastha Amrut Snans take place in August and September (monsoon), making both easy to plan separately.',
    answerHi:
      'हाँ। 2027 में हरिद्वार अर्ध कुंभ जनवरी से अप्रैल (सर्दियों/वसंत) में और नासिक–त्र्यंबकेश्वर सिंहस्थ के अमृत स्नान अगस्त व सितंबर (मानसून) में हैं, इसलिए दोनों यात्राएं अलग-अलग आसानी से की जा सकती हैं।',
  },
  {
    id: 'weather-difference-haridwar-nashik',
    questionEn: 'How does the weather differ between Haridwar and Nashik in 2027?',
    questionHi: '2027 में हरिद्वार और नासिक के मौसम में क्या अंतर रहेगा?',
    answerEn:
      'Haridwar (Jan–Apr) starts cold in January–February and turns pleasant by March–April, whereas Nashik (Aug–Sep) falls during the Sahyadri monsoon with rain showers and humid conditions.',
    answerHi:
      'हरिद्वार (जनवरी–अप्रैल) में शुरुआती महीनों में ठंड रहती है, जबकि नासिक (अगस्त–सितंबर) मानसून के मौसम में होता है जहाँ बारिश और नमी रहती है।',
  },
  {
    id: 'rivers-traditions-comparison',
    questionEn: 'Which rivers and traditions are associated with each Kumbh?',
    questionHi: 'दोनों कुंभ किन नदियों और परंपराओं से जुड़े हैं?',
    answerEn:
      'Haridwar takes place on the Ganga in Uttarakhand, while Nashik–Trimbakeshwar takes place on the Godavari in Maharashtra across Vaishnava (Ramtirth) and Shaiva (Kushavarta) traditions.',
    answerHi:
      'हरिद्वार उत्तराखंड में गंगा नदी के तट पर होता है, जबकि नासिक–त्र्यंबकेश्वर महाराष्ट्र में गोदावरी नदी के तट पर वैष्णव (रामतीर्थ) व शैव (कुशावर्त) परंपराओं के साथ होता है।',
  },
  {
    id: 'planning-from-chhattisgarh',
    questionEn: 'How does Rudraksh Safar help Central India families plan both yatras?',
    questionHi: 'रुद्राक्ष सफ़र मध्य भारत के परिवारों को दोनों यात्राओं में कैसे मदद करता है?',
    answerEn:
      'From Bhilai, Raipur, Durg, and Bilaspur, our team plans Haridwar rail/road trips in Q1 2027 and Nashik–Trimbakeshwar rail/road trips in Q3 2027 with separate senior-friendly pacing.',
    answerHi:
      'भिलाई, रायपुर, दुर्ग और बिलासपुर से हमारी टीम 2027 की पहली तिमाही में हरिद्वार और तीसरी तिमाही में नासिक यात्रा के लिए अलग-अलग आरामदायक योजना बनाती है।',
  },
  {
    id: 'which-kumbh-easier-for-seniors',
    questionEn: 'Which 2027 Kumbh is easier for elderly travellers?',
    questionHi: 'बुजुर्ग यात्रियों के लिए 2027 का कौन सा कुंभ अधिक सुगम है?',
    answerEn:
      'Both can be comfortable if you choose non-peak bathing dates and stay close to the ghat. Haridwar requires warm woollens in Jan–Feb, while Nashik requires rainwear and non-slip shoes in Aug–Sep.',
    answerHi:
      'सामान्य स्नान तिथियां चुनने पर दोनों ही सुगम हैं। हरिद्वार में जनवरी-फरवरी में ऊनी कपड़े और नासिक में अगस्त-सितंबर में रेनकोट व अच्छे जूते जरूरी होते हैं।',
  },
];

const DoubleYatraPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi ? '/hi/kumbh-mela-2027/double-yatra' : '/kumbh-mela-2027/double-yatra';

  const rows = [
    {
      fieldEn: 'Key 2027 Dates',
      fieldHi: 'प्रमुख 2027 तिथियां',
      haridwarEn: 'Jan – Apr 2027 (Ardh Kumbh)',
      haridwarHi: 'जनवरी – अप्रैल 2027 (अर्ध कुंभ)',
      nashikEn: 'Aug – Sep 2027 Amrut Snans (Mela Jun 2027 – Jul 2028)',
      nashikHi: 'अगस्त – सितंबर 2027 अमृत स्नान (मेला जून 2027 – जुलाई 2028)',
    },
    {
      fieldEn: 'Sacred River',
      fieldHi: 'पवित्र नदी',
      haridwarEn: 'Ganga (Har Ki Pauri)',
      haridwarHi: 'गंगा (हर की पौड़ी)',
      nashikEn: 'Godavari (Ramtirth & Kushavarta)',
      nashikHi: 'गोदावरी (रामतीर्थ एवं कुशावर्त)',
    },
    {
      fieldEn: 'Tradition',
      fieldHi: 'परंपरा',
      haridwarEn: 'Ardh Kumbh on the Ganga',
      haridwarHi: 'गंगा तट पर अर्ध कुंभ',
      nashikEn: 'Simhastha Mahakumbh (Vaishnava & Shaiva)',
      nashikHi: 'सिंहस्थ महाकुंभ (वैष्णव एवं शैव)',
    },
    {
      fieldEn: 'Season & Climate',
      fieldHi: 'मौसम एवं जलवायु',
      haridwarEn: 'Winter to pleasant spring (woollens in Jan–Feb)',
      haridwarHi: 'सर्दियों से सुहावना वसंत (जनवरी-फरवरी में ऊनी कपड़े)',
      nashikEn: 'Monsoon (rainwear & non-slip footwear needed)',
      nashikHi: 'मानसून (रेनकोट और बिना फिसलने वाले जूते जरूरी)',
    },
    {
      fieldEn: 'Crowd Character',
      fieldHi: 'भीड़ का स्वरूप',
      haridwarEn: 'Concentrated at Har Ki Pauri & nearby ghats',
      haridwarHi: 'हर की पौड़ी और आसपास के घाटों पर केंद्रित',
      nashikEn: 'Split across Nashik (Ramtirth) & Trimbakeshwar (~28 km)',
      nashikHi: 'नासिक (रामतीर्थ) और त्र्यंबकेश्वर (~28 किमी) में विभाजित',
    },
  ];

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="double-yatra"
      title={
        isHi
          ? '2027 डबल कुंभ यात्रा: हरिद्वार व नासिक | रुद्राक्ष सफ़र'
          : '2027 Double Kumbh Yatra: Haridwar & Nashik | Rudraksh Safar'
      }
      description={
        isHi
          ? '2027 में हरिद्वार अर्ध कुंभ (जनवरी–अप्रैल) और नासिक सिंहस्थ कुंभ (अगस्त–सितंबर) दोनों की तुलना और संयुक्त योजना।'
          : 'Compare Haridwar Kumbh (Jan-Apr 2027) and Nashik Simhastha Kumbh (Aug-Sep 2027) side by side: dates, river, tradition, crowd, season, and climate.'
      }
      h1={
        isHi
          ? '2027 डबल कुंभ यात्रा: हरिद्वार (जनवरी–अप्रैल) + नासिक (अगस्त–सितंबर)'
          : '2027 Double Kumbh Yatra: Haridwar + Nashik–Trimbakeshwar'
      }
      subtitle={
        isHi
          ? 'एक ही वर्ष 2027 में गंगा और गोदावरी दोनों पावन कुंभ स्नानों की तुलना और योजना।'
          : 'Side-by-side comparison to help families plan both the Ganga (Haridwar) and Godavari (Nashik) Kumbhs in 2027.'
      }
      answerText={
        isHi
          ? '2027 में श्रद्धालु दो प्रमुख कुंभ यात्राएं कर सकते हैं: जनवरी से अप्रैल 2027 तक हरिद्वार अर्ध कुंभ (गंगा तट, सर्दी/वसंत मौसम) और अगस्त–सितंबर 2027 में नासिक–त्र्यंबकेश्वर सिंहस्थ महाकुंभ (गोदावरी तट, मानसून मौसम)। दोनों के बीच 4 महीने का अंतर होने से योजना बनाना आसान है।'
          : 'In 2027, pilgrims can attend both Haridwar Ardh Kumbh (Jan–Apr 2027, Ganga, winter-spring) and Nashik–Trimbakeshwar Simhastha Kumbh (Aug–Sep 2027 Amrut Snans, Godavari, monsoon). Separated by four months, both journeys fit comfortably in one calendar year.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'कुंभ मेला 2027' : 'Kumbh Mela 2027', url: '/kumbh-mela-2027' },
        { name: isHi ? 'डबल यात्रा 2027' : 'Double Yatra 2027', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'हरिद्वार कुंभ 2027 हब' : 'Haridwar Kumbh 2027 Hub',
          desc: isHi ? 'जनवरी–अप्रैल 2027 की तिथियां व पैकेज।' : 'Explore Jan–Apr 2027 dates & packages.',
          to: '/kumbh-mela-2027',
        },
        {
          title: isHi ? 'नासिक कुंभ 2027 हब' : 'Nashik Kumbh 2027 Hub',
          desc: isHi ? 'अगस्त–सितंबर 2027 की तिथियां व गाइड।' : 'Explore Aug–Sep 2027 dates & guides.',
          to: '/kumbh-mela-2027/nashik',
        },
        {
          title: isHi ? 'नासिक कुंभ पैकेज' : 'Nashik Kumbh Packages',
          desc: isHi ? 'छत्तीसगढ़ से 2N/3D व 3N/4D योजनाएं।' : '2N/3D & 3N/4D plans from Central India.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
      ]}
      lang={lang}
    >
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-foreground">
          {isHi ? 'हरिद्वार बनाम नासिक कुंभ 2027 तुलना' : 'Haridwar vs Nashik Kumbh 2027 Comparison'}
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="p-3.5 font-bold">{isHi ? 'बिंदु' : 'Aspect'}</th>
                <th className="p-3.5 font-bold text-[#2563EB] dark:text-blue-400">
                  {isHi ? 'हरिद्वार (जनवरी–अप्रैल 2027)' : 'Haridwar (Jan–Apr 2027)'}
                </th>
                <th className="p-3.5 font-bold text-[#0F766E] dark:text-teal-400">
                  {isHi ? 'नासिक–त्र्यंबकेश्वर (अगस्त–सितंबर 2027)' : 'Nashik–Trimbakeshwar (Aug–Sep 2027)'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {rows.map((r) => (
                <tr key={r.fieldEn} className="hover:bg-muted/20">
                  <td className="p-3.5 font-semibold text-foreground">{isHi ? r.fieldHi : r.fieldEn}</td>
                  <td className="p-3.5 text-muted-foreground">{isHi ? r.haridwarHi : r.haridwarEn}</td>
                  <td className="p-3.5 text-muted-foreground">{isHi ? r.nashikHi : r.nashikEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/kumbh-mela-2027"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#2563EB]/40 text-xs font-bold text-[#2563EB] dark:text-blue-400"
          >
            <span>{isHi ? 'हरिद्वार हब देखें' : 'View Haridwar Hub'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/kumbh-mela-2027/nashik"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#0F766E]/40 text-xs font-bold text-[#0F766E] dark:text-teal-400"
          >
            <span>{isHi ? 'नासिक हब देखें' : 'View Nashik Hub'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </NashikGuidePageShell>
  );
};

export default DoubleYatraPage;
