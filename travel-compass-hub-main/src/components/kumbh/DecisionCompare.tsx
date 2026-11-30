import React from 'react';

interface DecisionCompareProps {
  lang?: 'en' | 'hi';
}

export const DecisionCompare: React.FC<DecisionCompareProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  const rows = [
    {
      aspectEn: 'Tradition',
      aspectHi: 'परंपरा',
      ramtirthEn: 'Vaishnava tradition (linked to Lord Rama)',
      ramtirthHi: 'वैष्णव परंपरा (भगवान राम से जुड़ाव)',
      trimbakEn: 'Shaiva tradition (source of the Godavari river)',
      trimbakHi: 'शैव परंपरा (गोदावरी नदी का उद्गम स्थल)',
    },
    {
      aspectEn: 'Primary Ghat / Kund',
      aspectHi: 'प्रमुख घाट / कुंड',
      ramtirthEn: 'Ramtirth & Ramkund, Panchavati (Nashik)',
      ramtirthHi: 'रामतीर्थ एवं रामकुंड, पंचवटी (नासिक)',
      trimbakEn: 'Kushavarta Tirth, Trimbakeshwar',
      trimbakHi: 'कुशावर्त तीर्थ, त्र्यंबकेश्वर',
    },
    {
      aspectEn: 'Distance Between Sites',
      aspectHi: 'दोनों स्थलों की दूरी',
      ramtirthEn: '~28 km from Trimbakeshwar',
      ramtirthHi: 'त्र्यंबकेश्वर से लगभग 28 किमी',
      trimbakEn: '~28 km from Panchavati, Nashik',
      trimbakHi: 'पंचवटी, नासिक से लगभग 28 किमी',
    },
    {
      aspectEn: 'Third Amrut Snan (Sep 2027)',
      aspectHi: 'तृतीय अमृत स्नान (सितंबर 2027)',
      ramtirthEn: '11 Sep 2027 (Saturday)',
      ramtirthHi: '11 सितंबर 2027 (शनिवार)',
      trimbakEn: '12 Sep 2027 (Sunday)',
      trimbakHi: '12 सितंबर 2027 (रविवार)',
    },
    {
      aspectEn: 'Rail Access',
      aspectHi: 'रेल संपर्क',
      ramtirthEn: 'Closer to Nashik Road & Panchavati side',
      ramtirthHi: 'नासिक रोड व पंचवटी के अधिक निकट',
      trimbakEn: 'Requires onward road/shuttle leg beyond Nashik city',
      trimbakHi: 'नासिक शहर से आगे सड़क / शटल मार्ग की आवश्यकता',
    },
    {
      aspectEn: 'Who It Suits',
      aspectHi: 'किसके लिए उपयुक्त',
      ramtirthEn: 'Pilgrims wanting Ramayana / Panchavati temples nearby',
      ramtirthHi: 'पंचवटी और रामायण से जुड़े मंदिर दर्शन चाहने वाले श्रद्धालु',
      trimbakEn: 'Pilgrims prioritising Jyotirlinga & Kushavarta Tirth',
      trimbakHi: 'ज्योतिर्लिंग और कुशावर्त तीर्थ को प्राथमिकता देने वाले श्रद्धालु',
    },
  ];

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-left text-xs sm:text-sm border-collapse">
        <thead className="bg-muted/50 border-b border-border">
          <tr>
            <th className="p-3.5 font-bold text-foreground">{isHi ? 'तुलना बिंदु' : 'Aspect'}</th>
            <th className="p-3.5 font-bold text-[#6B3E26] dark:text-[#FFC857]">
              {isHi ? 'रामतीर्थ (नासिक)' : 'Ramtirth (Nashik)'}
            </th>
            <th className="p-3.5 font-bold text-[#0F766E] dark:text-teal-400">
              {isHi ? 'कुशावर्त (त्र्यंबकेश्वर)' : 'Kushavarta (Trimbakeshwar)'}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/70">
          {rows.map((r) => (
            <tr key={r.aspectEn} className="hover:bg-muted/20">
              <td className="p-3.5 font-semibold text-foreground">{isHi ? r.aspectHi : r.aspectEn}</td>
              <td className="p-3.5 text-muted-foreground">{isHi ? r.ramtirthHi : r.ramtirthEn}</td>
              <td className="p-3.5 text-muted-foreground">{isHi ? r.trimbakHi : r.trimbakEn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
