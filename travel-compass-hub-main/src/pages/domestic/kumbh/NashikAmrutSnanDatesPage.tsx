import React from 'react';
import { Link } from 'react-router-dom';
import { Download, AlertTriangle, History } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { SnanCalendarCards } from '@/components/kumbh/SnanCalendarCards';
import { NashikAeoGlossary } from '@/components/kumbh/NashikAeoGlossary';
import { NashikAmrutSnanEventsSchema } from '@/components/kumbh/seo/NashikSchemaHelpers';
import {
  NASHIK_CONFIRMED_EVENTS,
  tentativeDates,
  TENTATIVE_LABEL_EN,
  TENTATIVE_LABEL_HI,
} from '@/data/nashik';
import { downloadEventIcs } from '@/utils/icsGenerator';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'amrut-snan-2027-dates',
    questionEn: 'What are the confirmed Amrut Snan dates for Nashik Kumbh 2027?',
    questionHi: 'नासिक कुंभ 2027 की पक्की अमृत स्नान तिथियां क्या हैं?',
    answerEn:
      'Per the NTKMA portal, the confirmed Amrut Snan dates are 2 Aug 2027 (First Amrut Snan), 31 Aug 2027 (Second Amrut Snan), 11 Sep 2027 (Third Amrut Snan at Ramtirth, Nashik), and 12 Sep 2027 (Third Amrut Snan at Kushavarta Tirth, Trimbakeshwar).',
    answerHi:
      'NTKMA पोर्टल के अनुसार पक्की अमृत स्नान तिथियां 2 अगस्त 2027 (प्रथम), 31 अगस्त 2027 (द्वितीय), 11 सितंबर 2027 (तृतीय, रामतीर्थ नासिक) और 12 सितंबर 2027 (तृतीय, कुशावर्त तीर्थ त्र्यंबकेश्वर) हैं।',
  },
  {
    id: 'when-does-simhastha-start-end',
    questionEn: 'When does Simhastha Kumbh 2027 begin and end?',
    questionHi: 'सिंहस्थ कुंभ 2027 कब शुरू और समाप्त होता है?',
    answerEn:
      'Dhwajarohan (flag hoisting) is on 31 Oct 2026 at 12:02 PM, the major Mela period starts on 15 Jun 2027, and Dhwajavatarana (flag lowering) marks the end on 24 Jul 2028 at 3:36 PM.',
    answerHi:
      'ध्वजारोहण 31 अक्टूबर 2026 को दोपहर 12:02 बजे होगा, मुख्य मेला अवधि 15 जून 2027 से शुरू होगी और ध्वजावतरण 24 जुलाई 2028 को दोपहर 3:36 बजे समापन का प्रतीक है।',
  },
  {
    id: 'why-separate-third-amrut-snan',
    questionEn: 'Why are Nashik and Trimbakeshwar Third Amrut Snan on different days?',
    questionHi: 'नासिक और त्र्यंबकेश्वर का तृतीय अमृत स्नान अलग-अलग दिन क्यों है?',
    answerEn:
      'On the Third Amrut Snan, the NTKMA calendar schedules Nashik (Ramtirth) on Saturday 11 Sep 2027 and Trimbakeshwar (Kushavarta Tirth) on Sunday 12 Sep 2027, reflecting the distinct Vaishnava and Shaiva traditions.',
    answerHi:
      'तृतीय अमृत स्नान पर NTKMA कैलेंडर में नासिक (रामतीर्थ) का स्नान शनिवार 11 सितंबर 2027 और त्र्यंबकेश्वर (कुशावर्त तीर्थ) का स्नान रविवार 12 सितंबर 2027 को निर्धारित है।',
  },
  {
    id: 'why-tentative-dates-separate',
    questionEn: 'Why are some Parva Snan dates marked tentative?',
    questionHi: 'कुछ पर्व स्नान तिथियों को अस्थायी क्यों लिखा गया है?',
    answerEn:
      'Third-party sites often disagree on festival dates not yet published on the NTKMA portal (such as Maha Shivratri 2028). We list unconfirmed dates separately with a clear tentative warning until NTKMA publishes them.',
    answerHi:
      'कई वेबसाइटें उन पर्व तिथियों पर अलग-अलग तारीखें लिखती हैं जो अभी NTKMA पोर्टल पर जारी नहीं हुई हैं। जब तक आधिकारिक पोर्टल पुष्टि नहीं करता, हम उन्हें स्पष्ट चेतावनी के साथ अलग रखते हैं।',
  },
  {
    id: 'can-i-bathe-non-amrut-dates',
    questionEn: 'Can pilgrims take a holy snan on non-Amrut Snan days?',
    questionHi: 'क्या श्रद्धालु अमृत स्नान के अलावा अन्य दिनों में स्नान कर सकते हैं?',
    answerEn:
      'Yes. Throughout the major Mela period (from 15 Jun 2027 onwards), pilgrims can bathe at designated ghats with significantly shorter queues and easier vehicle access, which many families and seniors prefer.',
    answerHi:
      'हाँ। 15 जून 2027 से मुख्य मेला अवधि के दौरान श्रद्धालु निर्धारित घाटों पर स्नान कर सकते हैं। सामान्य दिनों में भीड़ कम रहती है और बुजुर्गों व परिवारों के लिए पहुंच अधिक सुगम होती है।',
  },
];

const NashikAmrutSnanDatesPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi
    ? '/hi/kumbh-mela-2027/nashik/amrut-snan-dates'
    : '/kumbh-mela-2027/nashik/amrut-snan-dates';

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="amrut-snan-dates"
      title={
        isHi
          ? 'नासिक कुंभ 2027 अमृत स्नान तिथियां | रुद्राक्ष सफ़र'
          : 'Nashik Kumbh 2027 Amrut Snan Dates | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ 2027 की सत्यापित अमृत स्नान तिथियां, कैलेंडर डाउनलोड (.ics) और अस्थायी पर्व तिथियों की सूची।'
          : 'Verified Amrut Snan dates for Nashik-Trimbakeshwar Simhastha 2027 (2 Aug, 31 Aug, 11 Sep & 12 Sep), .ics calendar downloads, and tentative date alerts.'
      }
      h1={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ 2027 अमृत स्नान तिथियां'
          : 'Nashik–Trimbakeshwar Simhastha 2027 Amrut Snan Dates'
      }
      subtitle={
        isHi
          ? 'आधिकारिक NTKMA स्नान कैलेंडर से सत्यापित तिथियां और गूगल/एप्पल कैलेंडर के लिए .ics डाउनलोड।'
          : 'Confirmed dates from the NTKMA portal with one-click .ics calendar downloads.'
      }
      answerText={
        isHi
          ? 'NTKMA पोर्टल के अनुसार 2027 में प्रथम अमृत स्नान 2 अगस्त, द्वितीय 31 अगस्त, तृतीय (नासिक रामतीर्थ) 11 सितंबर और तृतीय (त्र्यंबकेश्वर कुशावर्त) 12 सितंबर 2027 को है। ध्वजारोहण 31 अक्टूबर 2026 को और मुख्य मेला 15 जून 2027 से प्रारंभ होगा।'
          : 'Per the NTKMA portal, the 2027 Amrut Snan dates are 2 Aug (First), 31 Aug (Second), 11 Sep (Third at Ramtirth, Nashik), and 12 Sep 2027 (Third at Kushavarta, Trimbakeshwar). Dhwajarohan is on 31 Oct 2026 and the major Mela begins 15 Jun 2027.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'अमृत स्नान तिथियां' : 'Amrut Snan Dates', url: routePath },
      ]}
      tocItems={[
        { id: 'confirmed-table', label: isHi ? 'सत्यापित तिथि तालिका' : 'Confirmed Dates Table' },
        { id: 'snan-cards', label: isHi ? 'स्नान कार्ड्स' : 'Snan Cards' },
        { id: 'tentative-dates', label: isHi ? 'अस्थायी तिथियां' : 'Tentative Dates' },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'रामतीर्थ या त्र्यंबकेश्वर?' : 'Ramtirth or Trimbakeshwar?',
          desc: isHi ? 'दोनों स्थलों की परंपरा और भीड़ की तुलना।' : 'Compare both bathing sites neutrally.',
          to: '/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar',
        },
        {
          title: isHi ? 'पार्किंग और यातायात नियम' : 'Parking & Traffic Rules',
          desc: isHi ? 'स्नान के दिनों में पार्क-एंड-राइड और पैदल मार्ग।' : 'How snan-day traffic restrictions work.',
          to: '/kumbh-mela-2027/nashik/parking-and-traffic',
        },
        {
          title: isHi ? 'लाइव अपडेट्स व चेंजलॉग' : 'Live Updates & Changelog',
          desc: isHi ? 'तिथियों में हुए हर बदलाव का रिकॉर्ड देखें।' : 'See our public date verification log.',
          to: '/kumbh-mela-2027/nashik/live-updates',
        },
      ]}
      lang={lang}
      extraSchema={<NashikAmrutSnanEventsSchema lang={lang} />}
    >
      <section id="confirmed-table" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            {isHi ? 'आधिकारिक NTKMA स्नान कैलेंडर (2026–2028)' : 'Confirmed NTKMA Snan & Mela Calendar (2026–2028)'}
          </h2>
          <Link
            to="/kumbh-mela-2027/nashik/live-updates"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-400 hover:underline"
          >
            <History className="w-3.5 h-3.5" />
            <span>{isHi ? 'चेंजलॉग देखें' : 'View date changelog'}</span>
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="p-3.5 font-bold">{isHi ? 'पर्व / अवसर' : 'Event'}</th>
                <th className="p-3.5 font-bold">{isHi ? 'तिथि (IST)' : 'Date (IST)'}</th>
                <th className="p-3.5 font-bold">{isHi ? 'स्थान / विवरण' : 'Place / Note'}</th>
                <th className="p-3.5 font-bold text-right">{isHi ? 'कैलेंडर' : 'Add to Calendar'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {NASHIK_CONFIRMED_EVENTS.map((ev) => (
                <tr key={ev.id} className="hover:bg-muted/20">
                  <td className="p-3.5 font-semibold text-foreground">
                    {isHi ? ev.nameHi : ev.nameEn}
                  </td>
                  <td className="p-3.5 text-[#0F766E] dark:text-teal-400 font-medium">
                    {isHi ? ev.displayDateHi : ev.displayDateEn}
                  </td>
                  <td className="p-3.5 text-muted-foreground">
                    {isHi ? ev.locationHi : ev.locationEn} — {isHi ? ev.timeNoteHi : ev.timeNoteEn}
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => downloadEventIcs(ev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background hover:border-[#0F766E] text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      <span>.ics</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="snan-cards" className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-foreground">
          {isHi ? 'स्नान सारांश कार्ड्स' : 'Snan Summary Cards'}
        </h2>
        <SnanCalendarCards lang={lang} />
      </section>

      <NashikAeoGlossary lang={lang} />

      <section id="tentative-dates" className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <h2 className="font-serif text-2xl font-bold text-foreground">
            {isHi ? 'अस्थायी / अपुष्ट पर्व तिथियां' : 'Tentative Dates (Not Yet on NTKMA Portal)'}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {isHi
            ? 'अन्य वेबसाइटों पर इन तिथियों को लेकर मतभेद हैं। इन्हें मेला प्राधिकरण की पुष्टि के बिना अंतिम न मानें।'
            : 'Third-party websites disagree on these festival dates. Do not book non-refundable travel around them until NTKMA confirms.'}
        </p>
        <div className="overflow-x-auto rounded-2xl border border-amber-500/40 bg-amber-500/5">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="border-b border-amber-500/30">
              <tr>
                <th className="p-3.5 font-bold">{isHi ? 'पर्व' : 'Festival / Parva'}</th>
                <th className="p-3.5 font-bold">{isHi ? 'संभावित तिथि' : 'Reported Date'}</th>
                <th className="p-3.5 font-bold">{isHi ? 'स्थिति' : 'Status'}</th>
              </tr>
            </thead>
            <tbody>
              {tentativeDates.map((ev) => (
                <tr key={ev.id}>
                  <td className="p-3.5 font-semibold text-foreground">{isHi ? ev.nameHi : ev.nameEn}</td>
                  <td className="p-3.5 text-muted-foreground">{isHi ? ev.displayDateHi : ev.displayDateEn}</td>
                  <td className="p-3.5 font-semibold text-amber-800 dark:text-amber-300">
                    {isHi ? TENTATIVE_LABEL_HI : TENTATIVE_LABEL_EN}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </NashikGuidePageShell>
  );
};

export default NashikAmrutSnanDatesPage;
