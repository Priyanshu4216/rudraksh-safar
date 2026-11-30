import React from 'react';
import { HeartHandshake, ShieldAlert } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { NashikBeforeYouTravel } from '@/components/kumbh/NashikBeforeYouTravel';
import { NASHIK_DISCLAIMERS } from '@/data/nashik';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'best-dates-for-seniors-nashik',
    questionEn: 'Which dates are easiest for senior citizens at Nashik Kumbh 2027?',
    questionHi: 'वरिष्ठ नागरिकों के लिए नासिक कुंभ 2027 की कौन सी तिथियां सबसे सुगम हैं?',
    answerEn:
      'Non-Amrut Snan dates during the Mela period (after 15 Jun 2027) generally have lighter crowds, shorter walking distances, and easier road access compared to peak Amrut Snan days.',
    answerHi:
      '15 जून 2027 के बाद की सामान्य (गैर-अमृत स्नान) तिथियों में भीड़ कम रहती है, पैदल दूरी घटती है और बुजुर्गों के लिए यात्रा अधिक आरामदायक होती है।',
  },
  {
    id: 'what-to-carry-medicines',
    questionEn: 'What essentials should seniors and families carry to the ghats?',
    questionHi: 'वरिष्ठ नागरिकों और परिवारों को घाट पर क्या जरूरी सामान साथ रखना चाहिए?',
    answerEn:
      'Carry regular prescription medicines, drinking water, light dry snacks, comfortable non-slip footwear, a basic sun cap or rain layer (Aug–Sep is monsoon season), and written emergency contact slips.',
    answerHi:
      'नियमित दवाएं, पीने का पानी, हल्का सूखा नाश्ता, आरामदायक बिना फिसलने वाले जूते/चप्पल, छाता/रेनकोट (अगस्त-सितंबर मानसून मौसम है) और जेब में आपातकालीन संपर्क पर्ची रखें।',
  },
  {
    id: 'lost-person-plan-children',
    questionEn: 'How should families prepare a lost-person plan for children and elders?',
    questionHi: 'बच्चों और बुजुर्गों के बिछड़ने से बचने के लिए परिवार क्या तैयारी करें?',
    answerEn:
      'Place a waterproof card with the pilgrim’s name, hotel address, and two family phone numbers in every pocket, agree on a fixed meeting landmark away from the water’s edge, and save emergency number 112.',
    answerHi:
      'हर सदस्य की जेब में नाम, होटल का पता और दो फोन नंबर वाली वाटरप्रूफ पर्ची रखें, घाट से थोड़ा दूर एक तय मिलन बिंदु चुनें और आपातकालीन नंबर 112 सेव रखें।',
  },
  {
    id: 'wheelchair-accessibility-nashik',
    questionEn: 'Are wheelchairs practical near the ghats on snan days?',
    questionHi: 'क्या स्नान के दिनों में घाट के पास व्हीलचेयर ले जाना संभव है?',
    answerEn:
      'Wheelchair access depends on crowd density and police barricading on the day. On peak Amrut Snan days, dense crowds and steps near Ramkund make wheelchairs difficult; plan calmer dates if wheelchair support is essential.',
    answerHi:
      'व्हीलचेयर की सुविधा उस दिन की भीड़ और पुलिस बैरिकेडिंग पर निर्भर करती है। मुख्य अमृत स्नान के दिनों में भारी भीड़ व सीढ़ियों के कारण कठिनाई हो सकती है, इसलिए शांत तिथियां चुनें।',
  },
  {
    id: 'is-this-medical-advice',
    questionEn: 'Is this guide a substitute for medical advice?',
    questionHi: 'क्या यह गाइड किसी चिकित्सकीय सलाह का विकल्प है?',
    answerEn:
      'No. This page offers general travel and comfort planning tips only. Pilgrims with heart, respiratory, or mobility conditions should consult their doctor before planning snan travel.',
    answerHi:
      'नहीं। यह केवल सामान्य यात्रा योजना की जानकारी है। हृदय, श्वसन या चलने-फिरने से जुड़ी समस्या वाले श्रद्धालु यात्रा से पहले अपने डॉक्टर से सलाह जरूर लें।',
  },
];

const NashikSeniorFamilyGuidePage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi
    ? '/hi/kumbh-mela-2027/nashik/senior-family-guide'
    : '/kumbh-mela-2027/nashik/senior-family-guide';

  const sections = [
    {
      titleEn: '1. Pacing & Date Selection',
      titleHi: '1. गति और सही तिथि का चयन',
      pointsEn: [
        'Choose non-Amrut Snan dates if elders or young children cannot walk long distances.',
        'Schedule only one major site per day (Ramtirth/Panchavati on one day, Trimbakeshwar on another).',
      ],
      pointsHi: [
        'यदि बुजुर्ग या छोटे बच्चे लंबी दूरी नहीं चल सकते, तो गैर-अमृत स्नान तिथियां चुनें।',
        'एक दिन में एक ही प्रमुख स्थल रखें (एक दिन रामतीर्थ/पंचवटी, दूसरे दिन त्र्यंबकेश्वर)।',
      ],
    },
    {
      titleEn: '2. Hydration, Monsoon & Medicines',
      titleHi: '2. पानी, मानसून मौसम और दवाइयां',
      pointsEn: [
        'August and September in Nashik fall in the monsoon season — pack light rainwear and non-slip footwear.',
        'Keep regular prescription medicines, ORS/water, and light snacks in a small daypack.',
      ],
      pointsHi: [
        'नासिक में अगस्त और सितंबर मानसून के महीने हैं — हल्का रेनकोट और बिना फिसलने वाले जूते साथ रखें।',
        'नियमित दवाएं, पानी की बोतल/ORS और हल्का नाश्ता छोटे बैग में रखें।',
      ],
    },
    {
      titleEn: '3. Mobility, Wheelchairs & Lost-Person Plan',
      titleHi: '3. व्हीलचेयर, सहायता और बिछड़ने से बचाव योजना',
      pointsEn: [
        'Put a written ID & family phone slip in the pocket of every elder and child.',
        'Note the Maharashtra emergency helpline 112 and follow official Lost & Found booths on site.',
      ],
      pointsHi: [
        'हर बुजुर्ग और बच्चे की जेब में नाम व परिवार के फोन नंबर वाली पर्ची रखें।',
        'आपातकालीन हेल्पलाइन 112 याद रखें और मेला क्षेत्र के खोया-पाया केंद्रों की जानकारी रखें।',
      ],
    },
  ];

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="senior-family-guide"
      title={
        isHi
          ? 'नासिक कुंभ 2027: वरिष्ठ नागरिक व परिवार गाइड | रुद्राक्ष सफ़र'
          : 'Senior & Family Guide: Nashik Kumbh 2027 | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक कुंभ 2027 में बुजुर्गों और परिवारों के लिए सामान्य योजना सुझाव: शांत तिथियां, मानसून तैयारी, दवाइयां और हेल्पलाइन 112।'
          : 'Practical planning advice for seniors and families at Nashik Kumbh 2027: pacing, hydration, medicines, children, lost-person plan, accessibility, and 112 helpline.'
      }
      h1={
        isHi
          ? 'वरिष्ठ नागरिक एवं परिवार गाइड (नासिक कुंभ 2027)'
          : 'Senior Citizen & Family Planning Guide (Nashik Kumbh 2027)'
      }
      subtitle={
        isHi
          ? 'बुजुर्गों और बच्चों के साथ सुरक्षित व सहज तीर्थ यात्रा के लिए सामान्य व्यावहारिक सुझाव।'
          : 'General travel comfort, pacing, and safety planning tips for families travelling with elders and children.'
      }
      answerText={
        isHi
          ? 'वरिष्ठ नागरिकों और परिवारों के लिए सबसे अच्छा तरीका है कि वे गैर-अमृत स्नान तिथियां चुनें, अपने स्नान घाट के पास ठहरें, मानसून के अनुसार जूते व रेनकोट रखें, नियमित दवाएं साथ लें और हर सदस्य के पास पहचान पर्ची व आपातकालीन नंबर 112 रखें।'
          : 'Families and senior citizens have the smoothest experience by choosing non-Amrut Snan dates, staying near their chosen snan ghat, packing monsoon-ready non-slip footwear and regular medicines, carrying written family contact slips, and keeping emergency number 112 handy.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'वरिष्ठ व परिवार गाइड' : 'Senior & Family Guide', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'कहां ठहरें (Stay Guide)' : 'Where to Stay',
          desc: isHi ? 'लिफ्ट और ग्राउंड फ्लोर प्राथमिकता के सुझाव।' : 'Ground-floor & ghat-proximity stay tips.',
          to: '/kumbh-mela-2027/nashik/stay',
        },
        {
          title: isHi ? 'वरिष्ठ विशेष 3N/4D पैकेज' : 'Senior & Family 3N/4D Plan',
          desc: isHi ? 'धीमी गति और सुगम तिथियों के लिए पैकेज।' : 'Paced itinerary built for comfort.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
        {
          title: isHi ? 'पार्किंग और यातायात' : 'Parking & Traffic',
          desc: isHi ? 'पैदल दूरी और शटल व्यवस्था को जानें।' : 'Plan for outer drop-offs and walks.',
          to: '/kumbh-mela-2027/nashik/parking-and-traffic',
        },
      ]}
      lang={lang}
    >
      <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p>{isHi ? NASHIK_DISCLAIMERS.medicalAdvisoryHi : NASHIK_DISCLAIMERS.medicalAdvisoryEn}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {sections.map((sec) => (
          <article key={sec.titleEn} className="rounded-2xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center gap-2 font-serif text-lg font-bold text-foreground">
              <HeartHandshake className="w-5 h-5 text-[#0F766E] shrink-0" />
              <h2>{isHi ? sec.titleHi : sec.titleEn}</h2>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
              {(isHi ? sec.pointsHi : sec.pointsEn).map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <NashikBeforeYouTravel lang={lang} />
    </NashikGuidePageShell>
  );
};

export default NashikSeniorFamilyGuidePage;
