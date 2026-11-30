import React from 'react';
import { Hotel, Home, Tent } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'golden-rule-stay-nashik',
    questionEn: 'What is the most important rule for choosing a stay in Nashik Kumbh 2027?',
    questionHi: 'नासिक कुंभ 2027 में ठहरने की जगह चुनने का सबसे मुख्य नियम क्या है?',
    answerEn:
      'Stay near the ghat where you plan to bathe. Choose Panchavati or Nashik Road side if your snan is at Ramtirth, and Trimbakeshwar side if your snan is at Kushavarta Tirth, as cross-city road travel is restricted on snan days.',
    answerHi:
      'जिस घाट पर आपको स्नान करना है, उसी के पास ठहरें। रामतीर्थ स्नान के लिए पंचवटी/नासिक रोड क्षेत्र और कुशावर्त तीर्थ के लिए त्र्यंबकेश्वर क्षेत्र चुनें।',
  },
  {
    id: 'stay-categories-nashik',
    questionEn: 'What accommodation categories are available during Simhastha?',
    questionHi: 'सिंहस्थ के दौरान किस तरह के आवास विकल्प उपलब्ध रहते हैं?',
    answerEn:
      'Options typically fall into three categories: dharamshalas and community trusts, standard/budget hotels, and Mela-zone tent or camp clusters if announced by authorities or licensed operators.',
    answerHi:
      'आवास विकल्प सामान्यतः तीन श्रेणियों में होते हैं: धर्मशालाएं व समाज भवन, मानक/बजट होटल, तथा प्रशासन या पंजीकृत आयोजकों द्वारा घोषित मेला टेंट शिविर।',
  },
  {
    id: 'why-no-hotel-tariffs-listed',
    questionEn: 'Why are exact hotel names and room prices not listed here?',
    questionHi: 'यहां होटलों के नाम और कमरे की पक्की कीमतें क्यों नहीं लिखी हैं?',
    answerEn:
      'Room tariffs and inventory for 2027 snan windows fluctuate with Mela allocations and local regulations. We confirm verified property names and written tariffs only at the time of your enquiry rather than guessing.',
    answerHi:
      '2027 की स्नान तिथियों के लिए कमरे की दरें और उपलब्धता मेला आवंटन के अनुसार बदलती हैं। अनुमान लगाने के बजाय हम पूछताछ के समय सत्यापित होटल नाम और लिखित दरें साझा करते हैं।',
  },
  {
    id: 'senior-stay-tip',
    questionEn: 'What should families with senior citizens check before booking a room?',
    questionHi: 'वरिष्ठ नागरिकों वाले परिवार कमरा बुक करते समय क्या जांचें?',
    answerEn:
      'Confirm ground-floor or working lift access, hot water availability, proximity to your arrival road corridor, and realistic walking distance to the nearest Mela shuttle drop point.',
    answerHi:
      'ग्राउंड फ्लोर या लिफ्ट की सुविधा, गर्म पानी, मुख्य सड़क कॉरिडोर से निकटता और नजदीकी मेला शटल ड्रॉप पॉइंट से पैदल दूरी की पुष्टि अवश्य करें।',
  },
  {
    id: 'tent-city-status',
    questionEn: 'Have official 2027 tent city bookings opened yet?',
    questionHi: 'क्या 2027 की टेंट सिटी बुकिंग अभी शुरू हो गई है?',
    answerEn:
      'Any government-run tent accommodation or Mela camp allocation is announced on the NTKMA portal closer to the Mela. Check our live updates page for verified announcements.',
    answerHi:
      'सरकारी टेंट या मेला शिविर आवंटन की घोषणा मेला तिथि के करीब NTKMA पोर्टल पर की जाती है। सत्यापित जानकारी के लिए हमारा लाइव अपडेट्स पेज देखें।',
  },
];

const NashikStayPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi ? '/hi/kumbh-mela-2027/nashik/stay' : '/kumbh-mela-2027/nashik/stay';

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="stay"
      title={
        isHi
          ? 'नासिक कुंभ 2027 में कहां ठहरें: होटल व धर्मशाला | रुद्राक्ष सफ़र'
          : 'Where to Stay in Nashik Kumbh 2027 | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ 2027 के लिए धर्मशाला, होटल और टेंट विकल्प। स्नान घाट के अनुसार ठहरने की सही लोकेशन चुनें।'
          : 'Stay guide for Nashik-Trimbakeshwar Simhastha 2027: dharamshalas, hotels, tent camps (if announced), and why staying near your snan ghat matters.'
      }
      h1={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर कुंभ 2027 में कहां ठहरें'
          : 'Where to Stay for Nashik–Trimbakeshwar Kumbh 2027'
      }
      subtitle={
        isHi
          ? 'सबसे जरूरी नियम: जिस घाट पर आपको स्नान करना है, उसी के पास ठहरें। धर्मशाला, होटल और शिविर श्रेणियों की जानकारी।'
          : 'Core distance rule: stay near the ghat you plan to bathe at. Overview of dharamshala, hotel, and camp categories.'
      }
      answerText={
        isHi
          ? 'नासिक कुंभ 2027 में ठहरने के लिए मुख्य रूप से धर्मशालाएं, होटल और (घोषित होने पर) मेला टेंट शिविर उपलब्ध रहते हैं। स्नान के दिनों में शहर के भीतर वाहन सीमित होने के कारण, रामतीर्थ स्नान के लिए पंचवटी/नासिक रोड और कुशावर्त के लिए त्र्यंबकेश्वर के पास ठहरना सबसे व्यावहारिक है।'
          : 'Stay options during Nashik Simhastha 2027 include dharamshalas, hotels, and Mela tent camps (when announced). Because snan-day traffic is heavily restricted, stay near the ghat you will bathe at — Panchavati or Nashik Road for Ramtirth, and Trimbakeshwar side for Kushavarta Tirth.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'कहां ठहरें' : 'Stay Guide', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'रामतीर्थ या त्र्यंबकेश्वर?' : 'Ramtirth or Trimbakeshwar?',
          desc: isHi ? 'तय करें कि किस घाट के पास ठहरना है।' : 'Decide which bathing site fits your trip.',
          to: '/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar',
        },
        {
          title: isHi ? 'वरिष्ठ व परिवार गाइड' : 'Senior & Family Guide',
          desc: isHi ? 'एक्सेसिबिलिटी और कम पैदल दूरी के सुझाव।' : 'Accessibility and pacing advice for families.',
          to: '/kumbh-mela-2027/nashik/senior-family-guide',
        },
        {
          title: isHi ? 'नासिक कुंभ पैकेज' : 'Nashik Kumbh Packages',
          desc: isHi ? 'ठहरने व वाहन सहित 2N/3D व 3N/4D योजनाएं।' : 'Guided 2N/3D & 3N/4D stay + transfer plans.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
      ]}
      lang={lang}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="rounded-2xl border border-border bg-card p-5 space-y-2.5">
          <Home className="w-6 h-6 text-[#F28C28]" />
          <h2 className="font-serif text-xl font-bold text-foreground">
            {isHi ? 'धर्मशालाएं एवं समाज भवन' : 'Dharamshalas & Samaj Bhavans'}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isHi
              ? 'पंचवटी और त्र्यंबकेश्वर में पारंपरिक धर्मशालाएं सादा और किफायती ठहराव देती हैं। बुकिंग के समय गर्म पानी व कमरे की मंजिल अवश्य पूछें।'
              : 'Traditional dharamshalas in Panchavati and Trimbakeshwar offer simple, community-oriented stays. Always confirm floor access and basic amenities in advance.'}
          </p>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 space-y-2.5">
          <Hotel className="w-6 h-6 text-[#0F766E]" />
          <h2 className="font-serif text-xl font-bold text-foreground">
            {isHi ? 'होटल एवं गेस्ट हाउस' : 'Hotels & Guest Houses'}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isHi
              ? 'परिवारों और बुजुर्गों के लिए निजी बाथरूम, लिफ्ट और निश्चित चेक-इन वाले होटल बेहतर रहते हैं। दरें व उपलब्धता पूछताछ पर पुष्ट की जाती हैं।'
              : 'Hotels around Nashik Road, Panchavati, and outer corridors provide private rooms and lift access for families. Verified property names and rates are confirmed on enquiry.'}
          </p>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 space-y-2.5">
          <Tent className="w-6 h-6 text-[#2563EB]" />
          <h2 className="font-serif text-xl font-bold text-foreground">
            {isHi ? 'मेला टेंट एवं शिविर (घोषणा अनुसार)' : 'Tent & Camp Zones (If Announced)'}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isHi
              ? 'मेला प्रशासन द्वारा अस्थायी टेंट और शिविर क्षेत्रों की घोषणा तिथि के निकट की जाती है। केवल सत्यापित व अधिकृत आवंटन पर ही भरोसा करें।'
              : 'Temporary tent clusters and Mela camps depend on NTKMA land allocation closer to 2027. Wait for official announcements before committing.'}
          </p>
        </article>
      </div>
    </NashikGuidePageShell>
  );
};

export default NashikStayPage;
