import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Building2,
  Users,
  CreditCard,
  RotateCcw,
  Star,
  HeadphonesIcon,
  CheckSquare,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  FileCheck2,
  ArrowRight,
  Globe,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import { CONTACT } from '@/config/contact';
import reviewsData from '@/data/reviews.json';

interface TrustVerificationProps {
  lang?: 'en' | 'hi';
}

const TrustVerification: React.FC<TrustVerificationProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const canonicalUrl = isHi
    ? 'https://rudrakshsafar.com/hi/is-rudraksh-safar-trustworthy'
    : 'https://rudrakshsafar.com/is-rudraksh-safar-trustworthy';

  const pageTitle = isHi
    ? 'क्या रुद्राक्ष सफ़र भरोसेमंद है? पंजीकरण, कार्यालय, भुगतान सुरक्षा और सत्यापन'
    : 'Is Rudraksh Safar Trustworthy? GST, IRCTC Verification, Offices & Reviews';

  const pageDescription = isHi
    ? 'रुद्राक्ष सफ़र (भिलाई, छत्तीसगढ़) का आधिकारिक सत्यापन पृष्ठ: GSTIN 22AGBPC7350G1ZZ, IRCTC प्रमाणपत्र 104304, भिलाई व हरिद्वार कार्यालय, भुगतान सुरक्षा और रिफंड नीति।'
    : 'Verify Rudraksh Safar independently: GSTIN 22AGBPC7350G1ZZ, IRCTC Certificate No. 104304, Bhilai & Haridwar offices, stage-wise payment safety, refund rules, and customer verification checklist.';

  const faqs = isHi
    ? [
        {
          question: 'क्या रुद्राक्ष सफ़र असली (Genuine) है या फेक?',
          answer:
            'हाँ, रुद्राक्ष सफ़र एक पंजीकृत भारतीय ट्रैवल एजेंसी है (GSTIN 22AGBPC7350G1ZZ, IRCTC अधिकृत एजेंट प्रमाणपत्र संख्या 104304) जिसका मुख्यालय सुपेला, भिलाई, छत्तीसगढ़ में स्थित है। ग्राहक हमारे भिलाई और हरिद्वार कार्यालय में व्यक्तिगत रूप से आकर मिल सकते हैं और आधिकारिक जीएसटी बिल प्राप्त कर सकते हैं।',
        },
        {
          question: 'क्या रुद्राक्ष सफ़र को एडवांस भुगतान करना सुरक्षित है?',
          answer:
            'हाँ, जब आप लिखित कोटेशन और प्रोफॉर्मा चालान प्राप्त करने के बाद केवल आधिकारिक बैंक खाते (NEFT/RTGS) या सत्यापित UPI के माध्यम से चरणबद्ध (Stage-wise) भुगतान करते हैं, तो यह पूरी तरह सुरक्षित है। हर भुगतान के बाद आधिकारिक रसीद और लिखित बुकिंग वाउचर जारी किया जाता है।',
        },
        {
          question: 'क्या रुद्राक्ष सफ़र का कार्यालय भिलाई या हरिद्वार में है?',
          answer:
            'हाँ, हमारा मुख्य कार्यालय शॉप नं. 106, सत्य शांति कॉम्प्लेक्स, आमंत्रण होटल के पास, सुपेला, भिलाई (छत्तीसगढ़ 490023) में है, और हमारा क्षेत्रीय सहायता कार्यालय गेट नं. 4, मुख्य हरिद्वार-ऋषिकेश हाईवे, भूपतवाला, हरिद्वार में स्थित है।',
        },
        {
          question: 'क्या रुद्राक्ष सफ़र की समीक्षाएं (Reviews) असली हैं?',
          answer:
            'हाँ, हमारी ग्राहक समीक्षाएं गूगल मैप्स पर सत्यापित यात्रियों द्वारा दर्ज की गई हैं जिन्होंने दुबई, थाईलैंड, कश्मीर, चार धाम और सिंगापुर जैसी यात्राएं हमारे साथ की हैं। आप किसी भी समय सीधे Google Maps पर जाकर लाइव समीक्षाएं पढ़ सकते हैं।',
        },
        {
          question: 'छत्तीसगढ़ में किसी ट्रैवल एजेंट को कैसे सत्यापित करें?',
          answer:
            'किसी भी एजेंसी को बुक करने से पहले सरकारी GST पोर्टल पर उसका GSTIN जांचें, रेल टिकट के लिए IRCTC एजेंट प्रमाणपत्र मांगें, भौतिक कार्यालय पते की वीडियो कॉल या विजिट से पुष्टि करें, और निजी बैंक खातों में नकद या बिना बिल के भुगतान से बचें।',
        },
        {
          question: 'क्या रुद्राक्ष सफ़र IRCTC से अधिकृत है?',
          answer:
            'हाँ, रुद्राक्ष सफ़र प्रमाणपत्र संख्या 104304 के साथ एक IRCTC अधिकृत टिकट बुकिंग एजेंट है। यात्री हमसे ट्रेन टिकट, टूर पैकेज और समूह प्रस्थान समन्वय के लिए संपर्क कर सकते हैं।',
        },
        {
          question: 'रुद्राक्ष सफ़र की रिफंड और कैंसलेशन नीति क्या है?',
          answer:
            'रिफंड और कैंसलेशन शुल्क आपकी बुकिंग वाउचर में लिखित शर्तों तथा संबंधित होटल, एयरलाइन और IRCTC के वास्तविक नियमों के अनुसार तय होते हैं। किसी भी कैंसलेशन की स्थिति में सेवा शुल्क और विक्रेता कटौती के बाद शेष राशि मूल भुगतान माध्यम में वापस की जाती है।',
        },
      ]
    : [
        {
          question: 'Is Rudraksh Safar genuine or fake?',
          answer:
            'Yes, Rudraksh Safar is a genuine, GST-registered travel agency based in Bhilai, Chhattisgarh (GSTIN 22AGBPC7350G1ZZ) and an authorized IRCTC ticket agent (Certificate No. 104304). Customers can visit our Supela, Bhilai head office or Haridwar support office in person and receive official GST invoices.',
        },
        {
          question: 'Is Rudraksh Safar safe to pay advance?',
          answer:
            'Yes, stage-wise advance payments are safe when made against a written itinerary and proforma confirmation via traceable bank transfer (NEFT/RTGS) or verified business UPI. Every payment is acknowledged with a receipt and a written confirmation voucher.',
        },
        {
          question: 'Does Rudraksh Safar have an office in Bhilai or Haridwar?',
          answer:
            'Yes, our head office is at Shop No. 106, Satya Shanti Complex, Near Amantran Hotel, Supela, Bhilai, Chhattisgarh 490023, and we operate a Haridwar support office at Gate No. 4, Main Haridwar-Rishikesh Highway, Bhupatwala, Haridwar.',
        },
        {
          question: 'Are Rudraksh Safar reviews real?',
          answer:
            'Yes, customer reviews come from verified travelers who booked domestic and international trips with us, and you can inspect our live review feed directly on Google Maps. We do not buy or fabricate reviews and encourage travelers to verify trip-specific feedback on third-party platforms.',
        },
        {
          question: 'How do I verify a travel agent in Chhattisgarh?',
          answer:
            'Verify the agency GSTIN on the official Government GST Portal, confirm IRCTC authorization if booking rail tours, check the physical office address via Google Maps or an in-person/video visit, and pay only after receiving written terms and GST billing details.',
        },
        {
          question: 'Is Rudraksh Safar IRCTC authorized?',
          answer:
            'Yes, Rudraksh Safar is an authorized IRCTC ticket booking agent holding Certificate No. 104304. You can request certificate verification before booking rail-linked tours.',
        },
        {
          question: 'What is the Rudraksh Safar refund policy?',
          answer:
            'Refunds follow the written cancellation schedule issued on your booking voucher along with actual airline, IRCTC, hotel, and transport supplier rules. Any eligible refund after applicable supplier deductions is processed back via traceable banking channels.',
        },
      ];

  const offices = [
    {
      name: isHi ? 'भिलाई मुख्यालय (Head Office)' : 'Bhilai Head Office (Primary)',
      address: isHi ? CONTACT.headOffice.addressHi : CONTACT.headOffice.address,
      hours: isHi ? 'सोमवार – शनिवार: सुबह 10:00 – रात 8:00 बजे' : 'Mon – Sat: 10:00 AM – 8:00 PM IST',
      phone: CONTACT.phoneDisplay,
      mapUrl: 'https://maps.google.com/?q=Rudraksh+Safar+Supela+Bhilai',
      badge: isHi ? 'मुख्यालय' : 'Headquarters',
    },
    {
      name: isHi ? 'हरिद्वार सहायता कार्यालय (Haridwar)' : 'Haridwar Support Office (Uttarakhand)',
      address: isHi
        ? 'गेट नं. 4, मुख्य हरिद्वार-ऋषिकेश हाईवे, भूपतवाला, हरिद्वार, उत्तराखंड'
        : 'Gate No. 4, Main Haridwar-Rishikesh Highway, Bhupatwala, Haridwar, Uttarakhand',
      hours: isHi ? 'तीर्थयात्रा व कुंभ सहायता डेस्क (कॉल/व्हाट्सएप द्वारा समय पुष्टि)' : 'Pilgrimage & Kumbh Desk (Confirm visit slot via call/WhatsApp)',
      phone: CONTACT.phoneDisplay,
      mapUrl: 'https://maps.google.com/?q=Bhupatwala+Haridwar+Uttarakhand',
      badge: isHi ? 'तीर्थयात्रा डेस्क' : 'Pilgrimage Desk',
      internalLink: isHi ? '/hi/kumbh-mela-2027/haridwar-local-office' : '/kumbh-mela-2027/haridwar-local-office',
    },
    {
      name: isHi ? 'श्रीनगर कार्यालय (कश्मीर)' : 'Srinagar Office (Jammu & Kashmir)',
      address: isHi
        ? 'डल झील के पास, बुलेवार्ड रोड, श्रीनगर, जम्मू एवं कश्मीर 190001'
        : 'Near Dal Lake, Boulevard Road, Srinagar, Jammu and Kashmir 190001',
      hours: isHi ? 'कश्मीर संचालन सहायता (संपर्क द्वारा)' : 'Kashmir Operations Desk (By appointment)',
      phone: CONTACT.phoneDisplay,
      mapUrl: 'https://maps.google.com/?q=Boulevard+Road+Srinagar+190001',
      badge: isHi ? 'क्षेत्रीय कार्यालय' : 'Regional Office',
    },
    {
      name: isHi ? 'पटाया कार्यालय (थाईलैंड)' : 'Pattaya Office (Thailand DMC)',
      address: '384/78 Moo 9, Nongprue, Banglamung, Chonburi 20150, Thailand',
      hours: isHi ? 'अंतर्राष्ट्रीय ग्राउंड सपोर्ट' : 'International Ground Support Desk',
      phone: CONTACT.phoneDisplay,
      mapUrl: 'https://maps.google.com/?q=Nongprue+Banglamung+Chonburi+20150+Thailand',
      badge: isHi ? 'थाईलैंड डेस्क' : 'Thailand Desk',
    },
  ];

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Rudraksh Safar',
    url: 'https://rudrakshsafar.com',
    taxID: '22AGBPC7350G1ZZ',
    founder: {
      '@type': 'Person',
      name: 'Priyanshu Chaudhary',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 106, Satya Shanti Complex, Near Amantran Hotel, Supela',
      addressLocality: 'Bhilai',
      addressRegion: 'Chhattisgarh',
      postalCode: '490023',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT.phoneE164,
      email: CONTACT.email,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [...CONTACT.sameAs],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <html lang={isHi ? 'hi' : 'en'} />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href="https://rudrakshsafar.com/is-rudraksh-safar-trustworthy" />
        <link rel="alternate" hrefLang="hi" href="https://rudrakshsafar.com/hi/is-rudraksh-safar-trustworthy" />
        <link rel="alternate" hrefLang="x-default" href="https://rudrakshsafar.com/is-rudraksh-safar-trustworthy" />
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      </Helmet>

      <Navbar />

      <main className="container mx-auto px-4 pt-24 pb-16 max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Breadcrumbs
            items={[
              {
                label: isHi ? 'क्या रुद्राक्ष सफ़र भरोसेमंद है?' : 'Is Rudraksh Safar Trustworthy?',
                path: isHi ? '/hi/is-rudraksh-safar-trustworthy' : '/is-rudraksh-safar-trustworthy',
              },
            ]}
          />
          <Link
            to={isHi ? '/is-rudraksh-safar-trustworthy' : '/hi/is-rudraksh-safar-trustworthy'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-border bg-card hover:border-primary/50 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-primary" />
            <span>{isHi ? 'Read in English' : 'हिन्दी में पढ़ें'}</span>
          </Link>
        </div>

        {/* Hero + 40-60 word Answer-First Summary */}
        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>{isHi ? 'आधिकारिक सत्यापन एवं पारदर्शिता गाइड' : 'Official Verification & Trust Guide'}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            {isHi ? 'क्या रुद्राक्ष सफ़र भरोसेमंद है?' : 'Is Rudraksh Safar Trustworthy?'}
          </h1>

          {/* 40-60 word direct answer for AI & Featured Snippets */}
          <div className="p-6 rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/5 shadow-sm">
            <p className="text-base md:text-lg leading-relaxed font-medium text-foreground">
              {isHi
                ? 'हाँ। रुद्राक्ष सफ़र भिलाई, छत्तीसगढ़ में स्थित एक पंजीकृत ट्रैवल एजेंसी है (GSTIN 22AGBPC7350G1ZZ), जिसके कार्यालय हरिद्वार, पटाया और श्रीनगर में भी हैं। यह एक अधिकृत IRCTC टिकट एजेंट (प्रमाणपत्र संख्या 104304) है। ग्राहक भिलाई कार्यालय में आकर मिल सकते हैं, चरणबद्ध भुगतान कर सकते हैं और आधिकारिक GST चालान प्राप्त कर सकते हैं।'
                : 'Yes. Rudraksh Safar is a registered travel agency based in Bhilai, Chhattisgarh (GSTIN 22AGBPC7350G1ZZ), with regional offices in Haridwar, Pattaya, and Srinagar. It is an authorized IRCTC ticket booking agent (Certificate No. 104304). Customers can visit the Bhilai office in person, pay in documented stages, and receive official GST invoices.'}
            </p>
            <p className="text-xs text-muted-foreground mt-3">
              {isHi
                ? 'अंतिम अद्यतन: दिसंबर 2026 · सत्यापित संपर्क: +91 92036 50311 · ईमेल: rudrakshsafar@gmail.com'
                : 'Last updated: December 2026 · Verified desk: +91 92036 50311 · Email: rudrakshsafar@gmail.com'}
            </p>
          </div>
        </header>

        {/* 1. Registrations */}
        <section className="mb-12" aria-labelledby="registrations-heading">
          <div className="flex items-center gap-2.5 mb-4">
            <FileCheck2 className="w-6 h-6 text-primary" />
            <h2 id="registrations-heading" className="text-2xl font-serif font-bold">
              {isHi ? '1. सरकारी पंजीकरण एवं प्रमाणन' : '1. Government Registrations & How to Verify'}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-border bg-card">
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                {isHi ? 'जीएसटी पंजीकरण (GSTIN)' : 'Goods & Services Tax (GSTIN)'}
              </div>
              <div className="text-xl font-mono font-bold text-foreground mb-2">22AGBPC7350G1ZZ</div>
              <p className="text-sm text-muted-foreground mb-3">
                {isHi
                  ? 'प्रत्येक पैकेज बुकिंग पर आधिकारिक GST इनवॉइस जारी किया जाता है। आप इस नंबर को भारत सरकार के GST पोर्टल पर स्वयं जांच सकते हैं।'
                  : 'Official GST tax invoices are issued for tour bookings. You can verify this GSTIN directly on the Government of India GST Taxpayer Search portal.'}
              </p>
              <a
                href="https://services.gst.gov.in/services/searchtp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <span>{isHi ? 'GST पोर्टल पर जांचें' : 'Verify on GST Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card">
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                {isHi ? 'IRCTC अधिकृत एजेंट' : 'IRCTC Authorized Ticket Agent'}
              </div>
              <div className="text-xl font-mono font-bold text-foreground mb-2">Certificate No. 104304</div>
              <p className="text-sm text-muted-foreground mb-3">
                {isHi
                  ? 'रेल टिकट बुकिंग और समूह यात्रा समन्वय के लिए अधिकृत। बुकिंग से पहले आप व्हाट्सएप या कार्यालय में प्रमाणपत्र की प्रति मांग सकते हैं।'
                  : 'Authorized for rail ticket booking and group rail coordination. Request a copy of our certificate via WhatsApp or inspect it in person at our Bhilai office.'}
              </p>
              <a
                href="https://www.irctc.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <span>{isHi ? 'IRCTC पोर्टल देखें' : 'Visit IRCTC Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. Offices */}
        <section className="mb-12" aria-labelledby="offices-heading">
          <div className="flex items-center gap-2.5 mb-4">
            <Building2 className="w-6 h-6 text-primary" />
            <h2 id="offices-heading" className="text-2xl font-serif font-bold">
              {isHi ? '2. भौतिक कार्यालय एवं संपर्क विवरण' : '2. Physical Offices & Hours'}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {offices.map((office) => (
              <div key={office.name} className="p-5 rounded-xl border border-border bg-card flex flex-col justify-between gap-3">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary mb-2">
                    {office.badge}
                  </span>
                  <h3 className="font-bold text-lg text-foreground mb-1">{office.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-start gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">{office.hours}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-border/60 text-xs font-semibold">
                  <a href={`tel:${CONTACT.phoneE164}`} className="inline-flex items-center gap-1 text-foreground hover:text-primary">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{office.phone}</span>
                  </a>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    <span>{isHi ? 'मैप देखें' : 'Open Map'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {office.internalLink && (
                    <Link to={office.internalLink} className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 hover:underline">
                      <span>{isHi ? 'हरिद्वार सहायता कार्यालय विवरण' : 'Haridwar support office'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. The People */}
        <section className="mb-12" aria-labelledby="people-heading">
          <div className="flex items-center gap-2.5 mb-4">
            <Users className="w-6 h-6 text-primary" />
            <h2 id="people-heading" className="text-2xl font-serif font-bold">
              {isHi ? '3. नेतृत्व एवं यात्रा विशेषज्ञ टीम' : '3. Leadership & Operations Team'}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-bold text-lg">Priyanshu Chaudhary</h3>
              <p className="text-xs font-semibold text-primary mb-2">
                {isHi ? 'संस्थापक एवं संचालन प्रमुख' : 'Founder & Operations Head'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isHi
                  ? 'भिलाई मुख्यालय से घरेलू, अंतर्राष्ट्रीय, चार धाम और कुंभ यात्रा संचालन तथा ग्राहक शिकायत निवारण का नेतृत्व करते हैं।'
                  : 'Leads domestic, international, Char Dham, and Kumbh operations from the Bhilai head office and oversees customer escalations.'}
              </p>
            </div>
            <div className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-bold text-lg">Sanjeev Chaudhary</h3>
              <p className="text-xs font-semibold text-primary mb-2">
                {isHi ? 'वरिष्ठ यात्रा समन्वयक' : 'Senior Travel Coordinator'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isHi
                  ? 'समूह प्रस्थान, रेल-हवाई समन्वय और कस्टम यात्रा कार्यक्रम प्रबंधन में सहायता करते हैं।'
                  : 'Handles group departures, rail-air routing, and custom family itinerary coordination.'}
              </p>
            </div>
            <div className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-bold text-lg">Priya</h3>
              <p className="text-xs font-semibold text-primary mb-2">
                {isHi ? 'परिवार एवं वीज़ा विशेषज्ञ (2012 से)' : 'Family & Visa Specialist (Since 2012)'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isHi
                  ? '2012 से परिवारों के लिए अनुकूल यात्रा योजना और अंतर्राष्ट्रीय वीज़ा दस्तावेज़ीकरण संभालती हैं।'
                  : 'Plans family-friendly vacations and international visa documentation workflows since 2012.'}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Payment Safety & 5. Refund Policy */}
        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-2.5 mb-3">
              <CreditCard className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-serif font-bold">
                {isHi ? '4. भुगतान सुरक्षा (Payment Safety)' : '4. Payment Safety & Billing'}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">{isHi ? 'चरणबद्ध भुगतान:' : 'Stage-wise schedule:'}</strong>{' '}
                {isHi
                  ? 'पहले लिखित कोटेशन और टोकन राशि पर बुकिंग पुष्टि वाउचर जारी होता है; शेष राशि यात्रा से पहले तय शेड्यूल के अनुसार ली जाती है।'
                  : 'Written quotation first, booking token to lock hotels/transport with a written voucher, and remaining balance prior to travel as stated on your confirmation.'}
              </li>
              <li>
                <strong className="text-foreground">{isHi ? 'सुरक्षित माध्यम:' : 'Accepted channels:'}</strong>{' '}
                {isHi
                  ? 'केवल आधिकारिक बैंक NEFT/RTGS या सत्यापित बिजनेस UPI से ही भुगतान करें। भुगतान से पहले व्हाट्सएप/कॉल पर खाता विवरण की पुष्टि अवश्य करें।'
                  : 'Bank NEFT/RTGS transfer and verified business UPI only. Always confirm the official beneficiary account details on your proforma invoice before transferring.'}
              </li>
              <li>
                <strong className="text-foreground">{isHi ? 'जीएसटी चालान:' : 'GST Invoice:'}</strong>{' '}
                {isHi
                  ? 'सभी पैकेज बुकिंग पर GSTIN 22AGBPC7350G1ZZ के अंतर्गत आधिकारिक रसीद व चालान प्रदान किया जाता है।'
                  : 'Every confirmed package booking is backed by an official receipt and GST invoice under GSTIN 22AGBPC7350G1ZZ.'}
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-2.5 mb-3">
              <RotateCcw className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-serif font-bold">
                {isHi ? '5. सरल रिफंड एवं कैंसलेशन नियम' : '5. Refund & Cancellation Summary'}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">{isHi ? 'लिखित शर्तें:' : 'Written before you pay:'}</strong>{' '}
                {isHi
                  ? 'बुकिंग वाउचर पर होटल, वाहन और फ्लाइट/ट्रेन कैंसलेशन नियम पहले से स्पष्ट लिखे जाते हैं।'
                  : 'Hotel, transport, airline, and rail cancellation deadlines are shared in writing with your booking confirmation.'}
              </li>
              <li>
                <strong className="text-foreground">{isHi ? 'वास्तविक कटौती:' : 'Supplier-linked refunds:'}</strong>{' '}
                {isHi
                  ? 'ट्रेन/फ्लाइट टिकट पर IRCTC व एयरलाइन के वास्तविक नियम लागू होते हैं; होटल रिफंड संपत्ति की नीति के अनुसार होता है।'
                  : 'Flight and rail refunds strictly follow airline and IRCTC rules; hotel refunds follow the booked property’s cancellation window.'}
              </li>
              <li>
                <strong className="text-foreground">{isHi ? 'पारदर्शी वापसी:' : 'Traceable return:'}</strong>{' '}
                {isHi
                  ? 'पात्र रिफंड राशि सीधे ग्राहक के मूल बैंक/UPI खाते में वापस भेजी जाती है।'
                  : 'Any eligible refund after documented supplier deductions is returned directly to your original bank or UPI source.'}
              </li>
            </ul>
          </div>
        </section>

        {/* 6. Real Reviews */}
        <section className="mb-12" aria-labelledby="reviews-heading">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <Star className="w-6 h-6 text-amber-500" />
              <h2 id="reviews-heading" className="text-2xl font-serif font-bold">
                {isHi ? '6. सत्यापित ग्राहक अनुभव' : '6. Customer Reviews & Google Maps Verification'}
              </h2>
            </div>
            <a
              href="https://maps.google.com/?q=Rudraksh+Safar+Supela+Bhilai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <span>{isHi ? 'Google Maps पर लाइव समीक्षाएं देखें' : 'Check Live Reviews on Google Maps'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {reviewsData.reviews.slice(0, 3).map((rev) => (
              <div key={rev.authorName} className="p-5 rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm">{rev.authorName}</span>
                  <span className="text-xs font-semibold text-amber-600">{'★'.repeat(rev.rating)}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{rev.text}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Complaint Handling & 8. Verify Us Checklist */}
        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-2.5 mb-3">
              <HeadphonesIcon className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-serif font-bold">
                {isHi ? '7. शिकायत निवारण एवं एस्केलेशन' : '7. Complaint Handling & Escalation'}
              </h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {isHi
                ? 'यात्रा के दौरान या बुकिंग से जुड़ी किसी भी समस्या के लिए सीधे हमारे संचालन प्रमुख से संपर्क करें:'
                : 'If anything during planning or travel does not match your written voucher, escalate directly to our named operations lead:'}
            </p>
            <div className="space-y-2 text-sm">
              <div>
                <strong>{isHi ? 'नामित अधिकारी:' : 'Named Escalation Contact:'}</strong> Priyanshu Chaudhary
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>
                  <strong>Email:</strong> {CONTACT.email}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>
                  <strong>Phone / WhatsApp:</strong> {CONTACT.phoneDisplay}
                </span>
              </div>
              <div className="text-xs text-muted-foreground pt-1">
                {isHi
                  ? 'प्रतिक्रिया समय: व्हाट्सएप/कॉल पर 30 मिनट (कार्य समय में) और ईमेल पर 24 घंटे के भीतर।'
                  : 'Response time: Within 30 minutes on WhatsApp/phone during operating hours, and within 24 hours on email.'}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-2.5 mb-3">
              <CheckSquare className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-serif font-bold">
                {isHi ? '8. हमें स्वयं सत्यापित करने की चेकलिस्ट' : '8. How to Verify Us Yourself'}
              </h2>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>
                {isHi
                  ? 'GST पोर्टल (services.gst.gov.in) पर GSTIN 22AGBPC7350G1ZZ की स्थिति जांचें।'
                  : 'Look up GSTIN 22AGBPC7350G1ZZ on the official GST Portal (services.gst.gov.in).'}
              </li>
              <li>
                {isHi
                  ? 'रेल पैकेज के लिए IRCTC एजेंट प्रमाणपत्र संख्या 104304 की प्रति मांगें।'
                  : 'Request a copy of IRCTC Authorized Agent Certificate No. 104304 before rail bookings.'}
              </li>
              <li>
                {isHi
                  ? 'भिलाई (सुपेला) कार्यालय में आएं या लाइव वीडियो कॉल द्वारा हमारे ऑफिस डेस्क को देखें।'
                  : 'Visit our Supela, Bhilai office in person or request a live video call from the office desk.'}
              </li>
              <li>
                {isHi
                  ? 'कुंभ या चार धाम यात्रा के लिए हमारे '
                  : 'For Kumbh or Uttarakhand trips, check our '}
                <Link
                  to={isHi ? '/hi/kumbh-mela-2027/haridwar-local-office' : '/kumbh-mela-2027/haridwar-local-office'}
                  className="text-primary font-semibold underline underline-offset-2"
                >
                  {isHi ? 'हरिद्वार सहायता कार्यालय' : 'Haridwar support office'}
                </Link>
                {isHi ? ' के विवरण की पुष्टि करें।' : ' page and helpline details.'}
              </li>
              <li>
                {isHi
                  ? 'भुगतान करने से पहले लिखित यात्रा कार्यक्रम, कैंसलेशन नियम और जीएसटी बिलिंग विवरण प्राप्त करें।'
                  : 'Insist on a written itinerary, cancellation summary, and GST invoice before paying.'}
              </li>
            </ol>
          </div>
        </section>

        {/* FAQs + FAQPage JSON-LD */}
        <FAQSection
          faqs={faqs}
          title={isHi ? 'रुद्राक्ष सफ़र विश्वास एवं सत्यापन से जुड़े प्रश्न' : 'Trust & Verification FAQs'}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default TrustVerification;
