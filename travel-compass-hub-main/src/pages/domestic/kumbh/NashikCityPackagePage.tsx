import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Train, Clock, MapPin, Calendar, IndianRupee } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { KumbhPackageCardsGrid } from '@/components/kumbh/KumbhPackageCardsGrid';
import { NashikLeadForm } from '@/components/kumbh/NashikLeadForm';
import {
  NASHIK_PHASE1_CITIES,
  isNashikCityIndexable,
  NASHIK_DATA_VERIFIED_ON,
} from '@/data/nashik';
import NotFound from '@/pages/NotFound';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
  citySlug?: string;
}

const NashikCityPackagePage: React.FC<Props> = ({ lang = 'en', citySlug }) => {
  const { city: rawCity } = useParams<{ city: string }>();
  const location = useLocation();
  const lastSeg = location.pathname.split('/').filter(Boolean).pop() || '';
  const slug = (citySlug || rawCity || lastSeg).replace(/^from-/, '').toLowerCase();
  const isHi = lang === 'hi';

  const cityData = NASHIK_PHASE1_CITIES.find((c) => c.slug === slug);
  if (!cityData) {
    return <NotFound />;
  }

  const indexable = isNashikCityIndexable(cityData);
  const cityName = isHi ? cityData.nameHi : cityData.nameEn;
  const stateName = isHi ? cityData.stateHi : cityData.stateEn;

  const routePath = isHi
    ? `/hi/kumbh-mela-2027/nashik/packages/from-${cityData.slug}`
    : `/kumbh-mela-2027/nashik/packages/from-${cityData.slug}`;

  const fallbackFaqs: SimpleFaqItem[] = [
    {
      id: `${cityData.slug}-travel-enquiry`,
      questionEn: `How can pilgrims from ${cityData.nameEn} book Nashik Kumbh 2027 packages?`,
      questionHi: `${cityData.nameHi} से श्रद्धालु नासिक कुंभ 2027 पैकेज कैसे बुक करें?`,
      answerEn: `Pilgrims from ${cityData.nameEn}, ${cityData.stateEn} can request a custom rail/road and stay quote using the enquiry form below. Exact train options and tariffs are confirmed in writing on enquiry.`,
      answerHi: `${cityData.nameHi}, ${cityData.stateHi} से श्रद्धालु नीचे दिए गए पूछताछ फ़ॉर्म से ट्रेन, सड़क व ठहरने का कस्टम कोटेशन प्राप्त कर सकते हैं।`,
    },
    {
      id: `${cityData.slug}-snan-dates`,
      questionEn: 'Which 2027 Amrut Snan dates should travellers plan around?',
      questionHi: 'यात्रियों को 2027 की किन अमृत स्नान तिथियों के अनुसार योजना बनानी चाहिए?',
      answerEn:
        'Confirmed NTKMA Amrut Snan dates are 2 Aug, 31 Aug, 11 Sep (Ramtirth, Nashik), and 12 Sep 2027 (Kushavarta, Trimbakeshwar), alongside calmer non-Amrut dates from 15 Jun 2027.',
      answerHi:
        'NTKMA की पक्की अमृत स्नान तिथियां 2 अगस्त, 31 अगस्त, 11 सितंबर (रामतीर्थ, नासिक) और 12 सितंबर 2027 (कुशावर्त, त्र्यंबकेश्वर) हैं।',
    },
    {
      id: `${cityData.slug}-stay-rule`,
      questionEn: 'Where should travellers stay in Nashik or Trimbakeshwar?',
      questionHi: 'नासिक या त्र्यंबकेश्वर में यात्रियों को कहां ठहरना चाहिए?',
      answerEn:
        'Stay near the ghat you plan to bathe at — Panchavati or Nashik Road for Ramtirth, and Trimbakeshwar side for Kushavarta Tirth — to minimise snan-day walking.',
      answerHi:
        'जिस घाट पर स्नान करना हो उसी के पास ठहरें — रामतीर्थ के लिए पंचवटी/नासिक रोड और कुशावर्त के लिए त्र्यंबकेश्वर क्षेत्र।',
    },
  ];

  const faqs: SimpleFaqItem[] = cityData.localFaqs && cityData.localFaqs.length >= 3
    ? cityData.localFaqs
    : fallbackFaqs;

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="packages"
      noindex={!indexable}
      verifiedOn={cityData.verifiedOn || NASHIK_DATA_VERIFIED_ON}
      title={
        isHi
          ? `${cityName} से नासिक कुंभ 2027 पैकेज | रुद्राक्ष सफ़र`
          : `Nashik Kumbh 2027 from ${cityData.nameEn} | Rudraksh Safar`
      }
      description={
        isHi
          ? `${cityName} (${stateName}) से नासिक–त्र्यंबकेश्वर सिंहस्थ कुंभ 2027 यात्रा योजना, ट्रेन व ठहराव पूछताछ।`
          : `Nashik-Trimbakeshwar Simhastha Kumbh 2027 travel planning and package enquiry from ${cityData.nameEn}, ${cityData.stateEn}.`
      }
      h1={
        isHi
          ? `${cityName} (${stateName}) से नासिक कुंभ मेला 2027 यात्रा`
          : `Nashik Simhastha Kumbh 2027 from ${cityData.nameEn}, ${cityData.stateEn}`
      }
      subtitle={
        indexable
          ? isHi
            ? `${cityName} से सत्यापित यात्रा विकल्प, बोर्डिंग बिंदु और दिन-वार योजना।`
            : `Verified travel modes, boarding points, and day-by-day planning from ${cityData.nameEn}.`
          : isHi
            ? `${cityName} से ट्रेन, बस और पैकेज विवरण प्रत्यक्ष पूछताछ पर पुष्ट किए जाते हैं।`
            : `Direct enquiry page for ${cityData.nameEn} departures. Verified train, road, and tariff details are confirmed on enquiry.`
      }
      answerText={
        indexable && cityData.journeyHours
          ? isHi
            ? `${cityName} से नासिक की यात्रा में सामान्यतः ${cityData.journeyHours.min}–${cityData.journeyHours.max} घंटे लगते हैं। नीचे सत्यापित मार्ग और पैकेज विकल्प देखें।`
            : `Travellers from ${cityData.nameEn} typically take ${cityData.journeyHours.min}–${cityData.journeyHours.max} hours to reach Nashik. Review verified transport modes, boarding points, and cost assumptions below.`
          : isHi
            ? `${cityName} (${stateName}) से नासिक–त्र्यंबकेश्वर कुंभ 2027 के लिए ट्रेन, सड़क मार्ग, बोर्डिंग बिंदु और पैकेज शुल्क आपकी स्नान तिथि के अनुसार प्रत्यक्ष पूछताछ पर पुष्ट किए जाते हैं।`
            : `For pilgrims departing from ${cityData.nameEn}, ${cityData.stateEn}, exact rail/road timings, boarding points, and per-person package tariffs for Nashik Simhastha Kumbh 2027 are confirmed on enquiry.`
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'पैकेज' : 'Packages', url: '/kumbh-mela-2027/nashik/packages' },
        { name: isHi ? `${cityName} से` : `From ${cityData.nameEn}`, url: routePath },
      ]}
      faqs={faqs}
      relatedLinks={[
        {
          title: isHi ? 'सभी नासिक पैकेज' : 'All Nashik Packages',
          desc: isHi ? '2N/3D और 3N/4D योजनाएं देखें।' : 'Compare all 2N/3D & 3N/4D plans.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
        {
          title: isHi ? 'कैसे पहुंचें (स्टेशन व मार्ग)' : 'How to Reach Nashik',
          desc: isHi ? 'NTKMA सूचीबद्ध स्टेशन और सड़क कॉरिडोर।' : 'Listed rail stations & 7 road corridors.',
          to: '/kumbh-mela-2027/nashik/how-to-reach',
        },
        {
          title: isHi ? 'अमृत स्नान तिथियां 2027' : 'Amrut Snan Dates 2027',
          desc: isHi ? '2 अगस्त, 31 अगस्त, 11 व 12 सितंबर।' : 'Confirmed NTKMA bathing calendar.',
          to: '/kumbh-mela-2027/nashik/amrut-snan-dates',
        },
      ]}
      lang={lang}
    >
      {/* Verified City Logistics (or Confirmed on Enquiry) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="rounded-2xl border border-border bg-card p-5 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
            <Train className="w-4 h-4 text-[#0F766E]" />
            <span>{isHi ? 'यात्रा मार्ग (Modes)' : 'Travel Modes'}</span>
          </div>
          {cityData.modes && cityData.modes.length > 0 ? (
            <ul className="space-y-2 text-xs text-muted-foreground">
              {cityData.modes.map((m, idx) => (
                <li key={idx}>
                  <strong className="uppercase text-foreground">{m.mode}:</strong>{' '}
                  {isHi ? m.summaryHi : m.summaryEn}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-muted-foreground">
              {isHi ? 'पूछताछ पर पुष्टि (Confirmed on enquiry)' : 'Confirmed on enquiry'}
            </p>
          )}
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
            <Clock className="w-4 h-4 text-[#0F766E]" />
            <span>{isHi ? 'यात्रा समय एवं बोर्डिंग' : 'Journey Hours & Boarding'}</span>
          </div>
          {cityData.journeyHours && cityData.boardingPoints ? (
            <div className="text-xs text-muted-foreground space-y-1">
              <p>
                {cityData.journeyHours.min}–{cityData.journeyHours.max} hrs
              </p>
              <p>{cityData.boardingPoints.join(', ')}</p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {isHi ? 'पूछताछ पर पुष्टि (Confirmed on enquiry)' : 'Confirmed on enquiry'}
            </p>
          )}
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-sm text-foreground">
            <IndianRupee className="w-4 h-4 text-[#F28C28]" />
            <span>{isHi ? 'अनुमानित बजट सीमा' : 'Cost Band'}</span>
          </div>
          {cityData.costBand ? (
            <div className="text-xs text-muted-foreground space-y-1">
              <p className="font-bold text-foreground">
                ₹{cityData.costBand.minInr.toLocaleString('en-IN')} – ₹{cityData.costBand.maxInr.toLocaleString('en-IN')}
              </p>
              <p>{isHi ? cityData.costBand.assumptionsHi : cityData.costBand.assumptionsEn}</p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {isHi ? 'पूछताछ पर पुष्टि (Confirmed on enquiry)' : 'Confirmed on enquiry'}
            </p>
          )}
        </article>
      </div>

      {cityData.sampleItinerary && cityData.sampleItinerary.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#0F766E]" />
            <span>{isHi ? `${cityName} से संभावित यात्रा क्रम` : `Sample Day-by-Day Plan from ${cityData.nameEn}`}</span>
          </h2>
          <div className="space-y-3">
            {cityData.sampleItinerary.map((d) => (
              <div key={d.day} className="rounded-2xl border border-border bg-card p-4">
                <h3 className="font-bold text-sm text-foreground">
                  Day {d.day}: {isHi ? d.titleHi : d.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {isHi ? d.descHi : d.descEn}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#0F766E]" />
          <span>{isHi ? `${cityName} से उपलब्ध नासिक पैकेज` : `Nashik Kumbh Packages from ${cityData.nameEn}`}</span>
        </h2>
        <KumbhPackageCardsGrid hub="nashik" lang={lang} cityName={cityData.nameEn} />
      </section>

      <NashikLeadForm lang={lang} defaultCity={cityData.nameEn} pagePath={routePath} />
    </NashikGuidePageShell>
  );
};

export default NashikCityPackagePage;
