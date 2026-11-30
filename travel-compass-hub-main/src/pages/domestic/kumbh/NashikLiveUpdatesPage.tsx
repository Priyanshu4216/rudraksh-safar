import React from 'react';
import { ExternalLink } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { ChangelogList } from '@/components/kumbh/ChangelogList';
import { NTKMA_PORTAL_URL } from '@/data/nashik';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
}

const FAQS: SimpleFaqItem[] = [
  {
    id: 'how-updates-verified',
    questionEn: 'How are updates on this page verified?',
    questionHi: 'इस पेज पर दिए गए अपडेट्स कैसे सत्यापित किए जाते हैं?',
    answerEn:
      'Every date, rail station, and road corridor note is checked manually against the official Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA) portal and logged with an ISO verification date and source link.',
    answerHi:
      'हर तिथि, स्टेशन और सड़क मार्ग की जानकारी NTKMA के आधिकारिक पोर्टल से मैन्युअल रूप से जांची जाती है और स्रोत लिंक व तिथि के साथ चेंजलॉग में दर्ज की जाती है।',
  },
  {
    id: 'why-no-scraping',
    questionEn: 'Do you scrape third-party news sites for Kumbh dates?',
    questionHi: 'क्या आप अन्य समाचार वेबसाइटों से तारीखें कॉपी करते हैं?',
    answerEn:
      'No. Third-party sites often carry conflicting dates. We rely solely on the NTKMA portal and maintain a public changelog whenever official schedules change.',
    answerHi:
      'नहीं। कई वेबसाइटों पर अलग-अलग तिथियां होती हैं। हम केवल NTKMA पोर्टल को आधार मानते हैं और हर बदलाव को चेंजलॉग में दर्ज करते हैं।',
  },
  {
    id: 'whatsapp-alerts-nashik',
    questionEn: 'How can pilgrims receive verified date or package updates?',
    questionHi: 'श्रद्धालु सत्यापित तिथि या पैकेज अपडेट कैसे प्राप्त कर सकते हैं?',
    answerEn:
      'You can bookmark this page or message our Bhilai planning desk on WhatsApp to opt in for verified NTKMA schedule notices and Central India travel updates.',
    answerHi:
      'आप इस पेज को बुकमार्क कर सकते हैं या सत्यापित सूचनाओं के लिए हमारे भिलाई प्लानिंग डेस्क से व्हाट्सएप पर जुड़ सकते हैं।',
  },
  {
    id: 'official-portal-link',
    questionEn: 'Where is the official Nashik Kumbh Mela 2027 government portal?',
    questionHi: 'नासिक कुंभ मेला 2027 का आधिकारिक सरकारी पोर्टल कौन सा है?',
    answerEn:
      'The official portal is simhasthamahakumbh.maharashtra.gov.in operated by the Nashik-Trimbakeshwar Kumbh Mela Authority.',
    answerHi:
      'आधिकारिक पोर्टल simhasthamahakumbh.maharashtra.gov.in है, जिसे नासिक-त्र्यंबकेश्वर कुंभ मेला प्राधिकरण संचालित करता है।',
  },
  {
    id: 'last-verified-date',
    questionEn: 'When were the Nashik Simhastha 2027 dates last verified?',
    questionHi: 'नासिक सिंहस्थ 2027 की तिथियां अंतिम बार कब सत्यापित की गईं?',
    answerEn:
      'All confirmed Simhastha 2026–2028 dates and logistics corridors were last verified against the NTKMA portal on 30 November 2026.',
    answerHi:
      'सभी प्रमुख तिथियां और मार्ग संदर्भ अंतिम बार 30 नवंबर 2026 को NTKMA पोर्टल से सत्यापित किए गए थे।',
  },
];

const NashikLiveUpdatesPage: React.FC<Props> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const routePath = isHi
    ? '/hi/kumbh-mela-2027/nashik/live-updates'
    : '/kumbh-mela-2027/nashik/live-updates';

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="live-updates"
      title={
        isHi
          ? 'नासिक कुंभ 2027 लाइव अपडेट्स व चेंजलॉग | रुद्राक्ष सफ़र'
          : 'Nashik Kumbh 2027 Live Updates & Changelog | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक–त्र्यंबकेश्वर सिंहस्थ 2027 के सत्यापित अपडेट्स, NTKMA पोर्टल लिंक और सार्वजनिक तिथि चेंजलॉग।'
          : 'Verified dated notes, NTKMA portal references, and our public date-verification changelog for Nashik-Trimbakeshwar Simhastha Kumbh 2027.'
      }
      h1={
        isHi
          ? 'नासिक कुंभ 2027 लाइव अपडेट्स एवं सत्यापन चेंजलॉग'
          : 'Nashik Kumbh 2027 Live Updates & Public Changelog'
      }
      subtitle={
        isHi
          ? 'हर अपडेट आधिकारिक NTKMA पोर्टल से सत्यापित किया जाता है और नीचे चेंजलॉग में दर्ज होता है।'
          : 'Every schedule update is manually verified against the NTKMA portal and logged with its source.'
      }
      answerText={
        isHi
          ? 'यह पेज नासिक–त्र्यंबकेश्वर कुंभ 2027 के लिए हमारा सार्वजनिक सत्यापन लॉग है। 30 नवंबर 2026 को NTKMA पोर्टल से ध्वजारोहण (31 अक्टूबर 2026), मुख्य मेला प्रारंभ (15 जून 2027) और चारों अमृत स्नान तिथियां सत्यापित की गई हैं।'
          : 'This page serves as our public verification log for Nashik–Trimbakeshwar Simhastha 2027. As of 30 Nov 2026, Dhwajarohan (31 Oct 2026), Major Mela start (15 Jun 2027), and all four Amrut Snan dates have been verified directly on the NTKMA portal.'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'लाइव अपडेट्स' : 'Live Updates', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'अमृत स्नान तिथियां' : 'Amrut Snan Dates',
          desc: isHi ? 'पक्की तिथियां और .ics कैलेंडर डाउनलोड।' : 'Full date table & .ics downloads.',
          to: '/kumbh-mela-2027/nashik/amrut-snan-dates',
        },
        {
          title: isHi ? 'पार्किंग और यातायात' : 'Parking & Traffic',
          desc: isHi ? 'पार्क-एंड-राइड और सड़क कॉरिडोर।' : 'Road corridors & snan-day advisories.',
          to: '/kumbh-mela-2027/nashik/parking-and-traffic',
        },
        {
          title: isHi ? 'नासिक कुंभ हब' : 'Nashik Kumbh Hub',
          desc: isHi ? 'संपूर्ण योजना गाइड पर वापस जाएं।' : 'Return to the main Nashik hub.',
          to: '/kumbh-mela-2027/nashik',
        },
      ]}
      lang={lang}
    >
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            {isHi ? 'सार्वजनिक सत्यापन चेंजलॉग' : 'Public Verification Changelog'}
          </h2>
          <a
            href={NTKMA_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] dark:text-teal-400 underline underline-offset-2"
          >
            <span>{isHi ? 'NTKMA पोर्टल खोलें' : 'Open Official NTKMA Portal'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <ChangelogList lang={lang} />
      </section>
    </NashikGuidePageShell>
  );
};

export default NashikLiveUpdatesPage;
