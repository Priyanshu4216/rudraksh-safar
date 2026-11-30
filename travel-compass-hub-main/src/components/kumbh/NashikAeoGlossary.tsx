import React from 'react';
import { BookOpen } from 'lucide-react';

interface NashikAeoGlossaryProps {
  lang?: 'en' | 'hi';
}

const TERMS = [
  {
    termEn: 'Simhastha Kumbh',
    termHi: 'सिंहस्थ कुंभ',
    defEn:
      'The Nashik–Trimbakeshwar Kumbh Mela is called Simhastha because it occurs approximately every 12 years when Jupiter (Brihaspati) enters Leo (Simha Rashi).',
    defHi:
      'नासिक–त्र्यंबकेश्वर कुंभ मेले को सिंहस्थ कहा जाता है क्योंकि यह लगभग हर 12 वर्ष में तब होता है जब बृहस्पति ग्रह सिंह राशि में प्रवेश करता है।',
  },
  {
    termEn: 'Amrut Snan',
    termHi: 'अमृत स्नान',
    defEn:
      'The principal ceremonial bathing days of the Simhastha Mela (traditionally known as Shahi Snan) when Akharas and pilgrims take a sacred dip at Ramtirth and Kushavarta.',
    defHi:
      'सिंहस्थ मेले की प्रमुख स्नान तिथियां (जिन्हें पारंपरिक रूप से शाही स्नान भी कहा जाता है), जब अखाड़े और श्रद्धालु रामतीर्थ व कुशावर्त में पवित्र स्नान करते हैं।',
  },
  {
    termEn: 'Parikrama',
    termHi: 'परिक्रमा / नगर प्रदक्षिणा',
    defEn:
      'A sacred circumambulation walk around Nashik’s temple and ghat circuit (such as Nagar Pradakshina on 29 Jul 2027) performed in devotion before the main Amrut Snans.',
    defHi:
      'मुख्य अमृत स्नान से पहले नासिक के पवित्र मंदिरों व घाटों की श्रद्धापूर्वक की जाने वाली पैदल परिक्रमा (जैसे 29 जुलाई 2027 को नगर प्रदक्षिणा)।',
  },
  {
    termEn: 'Dhwajarohan & Dhwajavatarana',
    termHi: 'ध्वजारोहण एवं ध्वजावतरण',
    defEn:
      'The ceremonial flag hoisting (31 Oct 2026, 12:02 PM) that opens Simhastha Mahakumbh and the flag lowering (24 Jul 2028, 3:36 PM) that concludes the Mela.',
    defHi:
      'सिंहस्थ महाकुंभ के शुभारंभ का ध्वजारोहण (31 अक्टूबर 2026, दोपहर 12:02 बजे) और समापन का ध्वजावतरण (24 जुलाई 2028, दोपहर 3:36 बजे)।',
  },
];

export const NashikAeoGlossary: React.FC<NashikAeoGlossaryProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  return (
    <section className="my-12 rounded-3xl border border-border bg-muted/20 p-6 md:p-8" id="kumbh-glossary">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-teal-400 mb-2">
        <BookOpen className="w-4 h-4" />
        <span>{isHi ? 'कुंभ शब्दावली' : 'Key Simhastha Terms Explained'}</span>
      </div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-5">
        {isHi
          ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ कुंभ 2027: प्रमुख शब्दों का अर्थ'
          : 'Essential Terms for Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027'}
      </h2>

      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TERMS.map((t) => (
          <div key={t.termEn} className="rounded-2xl border border-border bg-card p-5">
            <dt className="font-serif font-bold text-lg text-foreground mb-1.5">
              {isHi ? t.termHi : t.termEn}
            </dt>
            <dd className="text-sm text-muted-foreground leading-relaxed">
              {isHi ? t.defHi : t.defEn}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
