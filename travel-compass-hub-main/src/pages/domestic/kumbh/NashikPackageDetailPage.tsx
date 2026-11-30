import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, CheckCircle2, XCircle, Download, MapPin, Hotel, Utensils } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import { NashikLeadForm } from '@/components/kumbh/NashikLeadForm';
import { NashikPackageListSchema } from '@/components/kumbh/seo/NashikSchemaHelpers';
import { NASHIK_PACKAGES } from '@/data/nashik';
import { trackNashikEvent } from '@/utils/nashikAnalytics';
import NotFound from '@/pages/NotFound';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
  slugOverride?: string;
}

const NashikPackageDetailPage: React.FC<Props> = ({ lang = 'en', slugOverride }) => {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = slugOverride || paramSlug;
  const isHi = lang === 'hi';

  const pkg = NASHIK_PACKAGES.find((p) => p.slug === slug);

  const routePath = isHi
    ? `/hi/kumbh-mela-2027/nashik/packages/${slug || ''}`
    : `/kumbh-mela-2027/nashik/packages/${slug || ''}`;

  useEffect(() => {
    if (pkg) {
      trackNashikEvent('package_view', {
        page: routePath,
        package: pkg.slug,
      });
    }
  }, [pkg, routePath]);

  if (!pkg) {
    return <NotFound />;
  }

  const title = isHi ? pkg.titleHi : pkg.titleEn;
  const shortTitle = `${title.slice(0, 38)} | Rudraksh Safar`;

  const faqs: SimpleFaqItem[] = [
    {
      id: `${pkg.id}-price`,
      questionEn: `How is the price for ${pkg.titleEn} confirmed?`,
      questionHi: `${pkg.titleHi} की कीमत कैसे तय होती है?`,
      answerEn:
        pkg.priceInr !== null
          ? `Confirmed starting tariff is ₹${pkg.priceInr.toLocaleString('en-IN')} per person*, subject to snan date and room category.`
          : 'Exact per-person tariff is confirmed in writing on enquiry based on your snan date, group size, and room category.',
      answerHi:
        pkg.priceInr !== null
          ? `पुष्ट शुरुआती दर ₹${pkg.priceInr.toLocaleString('en-IN')} प्रति व्यक्ति* है।`
          : 'सटीक प्रति-व्यक्ति दर आपकी स्नान तिथि, समूह संख्या और कमरे की श्रेणी के अनुसार पूछताछ पर लिखित रूप में पुष्ट की जाती है।',
    },
    {
      id: `${pkg.id}-ghat-walk`,
      questionEn: 'Do vehicles drop passengers right at the bathing ghat?',
      questionHi: 'क्या वाहन सीधे स्नान घाट तक जाते हैं?',
      answerEn:
        'During Simhastha Kumbh, the Mela administration controls ghat approach roads. Drop-off points and walking distances are confirmed on the day based on live traffic orders.',
      answerHi:
        'सिंहस्थ कुंभ के दौरान घाट के पास के मार्ग प्रशासन द्वारा नियंत्रित रहते हैं। ड्रॉप पॉइंट और पैदल दूरी उस दिन के यातायात आदेशों के अनुसार तय होती है।',
    },
    {
      id: `${pkg.id}-custom`,
      questionEn: 'Can this itinerary be customised for senior citizens or Raipur/Bhilai departures?',
      questionHi: 'क्या यह कार्यक्रम वरिष्ठ नागरिकों या रायपुर/भिलाई प्रस्थान के लिए बदला जा सकता है?',
      answerEn:
        'Yes. Our Bhilai desk can adjust pacing, add rail/flight tickets from Raipur, Durg, or Bilaspur, and prioritise ground-floor or lift-equipped rooms.',
      answerHi:
        'हाँ। हमारा भिलाई डेस्क गति को धीमा कर सकता है, रायपुर/दुर्ग/बिलासपुर से ट्रेन टिकट जोड़ सकता है और ग्राउंड फ्लोर या लिफ्ट वाले कमरों की प्राथमिकता दे सकता है।',
    },
  ];

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="packages"
      title={shortTitle}
      description={`${title} (${pkg.duration}). ${isHi ? 'दिन-वार यात्रा विवरण व समावेशन।' : 'Day-wise points, inclusions & exclusions.'}`.slice(0, 155)}
      h1={title}
      subtitle={`${pkg.duration} • ${isHi ? pkg.routeHi : pkg.routeEn}`}
      answerText={
        isHi
          ? `${pkg.titleHi} (${pkg.duration}) में ${pkg.routeHi} शामिल है। ठहराव और वाहन व्यवस्था आपकी स्नान तिथि व समूह संख्या के अनुसार पूछताछ पर पुष्ट की जाती है।`
          : `${pkg.titleEn} (${pkg.duration}) covers ${pkg.routeEn} with clear day-by-day planning, pure veg meal options, and on-ground Mela route guidance. Exact stay and tariff details are confirmed in writing on enquiry.`
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'पैकेज' : 'Packages', url: '/kumbh-mela-2027/nashik/packages' },
        { name: title, url: routePath },
      ]}
      faqs={faqs}
      relatedLinks={[
        {
          title: isHi ? 'सभी नासिक पैकेज' : 'All Nashik Packages',
          desc: isHi ? 'अन्य 2N/3D और 3N/4D विकल्प देखें।' : 'Compare all 2N/3D & 3N/4D plans.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
        {
          title: isHi ? 'अमृत स्नान तिथियां' : 'Amrut Snan Dates',
          desc: isHi ? '2027 की पक्की स्नान तिथियां।' : 'Verified NTKMA snan calendar.',
          to: '/kumbh-mela-2027/nashik/amrut-snan-dates',
        },
        {
          title: isHi ? 'कहां ठहरें' : 'Where to Stay',
          desc: isHi ? 'घाट के पास ठहरने की सलाह।' : 'Ghat-proximity stay guidance.',
          to: '/kumbh-mela-2027/nashik/stay',
        },
      ]}
      lang={lang}
      verifiedOn={pkg.verifiedOn}
      extraSchema={<NashikPackageListSchema packages={[pkg]} lang={lang} />}
    >
      {/* Brief Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{isHi ? 'अवधि' : 'Duration'}</span>
          </p>
          <p className="font-bold text-sm text-foreground mt-1">{pkg.duration}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
            <Hotel className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{isHi ? 'ठहराव' : 'Stay'}</span>
          </p>
          <p className="font-bold text-sm text-foreground mt-1">{isHi ? pkg.hotelCategoryHi : pkg.hotelCategoryEn}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
            <Utensils className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{isHi ? 'भोजन' : 'Meals'}</span>
          </p>
          <p className="font-bold text-sm text-foreground mt-1">{isHi ? pkg.mealsHi : pkg.mealsEn}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#F28C28]" />
            <span>{isHi ? 'पैकेज शुल्क' : 'Tariff'}</span>
          </p>
          <p className="font-bold text-sm text-foreground mt-1">
            {pkg.priceInr !== null
              ? `From ₹${pkg.priceInr.toLocaleString('en-IN')} per person*`
              : isHi
                ? pkg.priceNoteHi
                : pkg.priceNoteEn}
          </p>
        </div>
      </div>

      {pkg.pdfUrl && (
        <div>
          <a
            href={pkg.pdfUrl}
            download
            onClick={() => trackNashikEvent('pdf_download', { page: routePath, package: pkg.slug })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:border-[#0F766E] text-xs font-bold text-foreground transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{isHi ? 'विस्तृत PDF कार्यक्रम डाउनलोड करें' : 'Download PDF Itinerary'}</span>
          </a>
        </div>
      )}

      {/* Detailed Point-by-Point Day-Wise Itinerary */}
      {pkg.itinerary && pkg.itinerary.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            {isHi ? 'दिन-वार विस्तृत यात्रा कार्यक्रम' : 'Detailed Day-by-Day Itinerary'}
          </h2>
          <div className="space-y-4">
            {pkg.itinerary.map((day) => (
              <article key={day.day} className="rounded-2xl border border-border bg-card p-5 md:p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-foreground">
                    {isHi ? day.titleHi : day.titleEn}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                    {(isHi ? day.stayHi : day.stayEn) && (
                      <span className="px-2.5 py-0.5 rounded-full bg-muted">
                        {isHi ? day.stayHi : day.stayEn}
                      </span>
                    )}
                    {(isHi ? day.mealsHi : day.mealsEn) && (
                      <span className="px-2.5 py-0.5 rounded-full bg-muted">
                        {isHi ? day.mealsHi : day.mealsEn}
                      </span>
                    )}
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
                  {(isHi ? day.pointsHi : day.pointsEn).map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Inclusions & Exclusions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-3">
          <h2 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>{isHi ? 'क्या शामिल है' : "What's Included"}</span>
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {(isHi ? pkg.inclusionsHi : pkg.inclusionsEn).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">+</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-3">
          <h2 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
            <XCircle className="w-5 h-5 text-amber-600" />
            <span>{isHi ? 'क्या शामिल नहीं है' : "What's Excluded"}</span>
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {(isHi ? pkg.exclusionsHi : pkg.exclusionsEn).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">×</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Lead Form */}
      <NashikLeadForm lang={lang} defaultPackage={pkg.titleEn} pagePath={routePath} />

      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <Link to="/cancellation-policy" className="underline hover:text-[#0F766E]">
          {isHi ? 'रद्दीकरण नीति' : 'Cancellation Policy'}
        </Link>
        <Link to="/refund-policy" className="underline hover:text-[#0F766E]">
          {isHi ? 'रिफंड नीति' : 'Refund Policy'}
        </Link>
      </div>
    </NashikGuidePageShell>
  );
};

export default NashikPackageDetailPage;
