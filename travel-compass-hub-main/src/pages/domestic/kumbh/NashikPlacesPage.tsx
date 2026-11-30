import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { NashikGuidePageShell } from '@/components/kumbh/NashikGuidePageShell';
import type { SimpleFaqItem } from '@/components/kumbh/FaqAccordion';

interface Props {
  lang?: 'en' | 'hi';
  placeSlug?: 'ramtirth' | 'trimbakeshwar' | 'panchavati';
}

const PLACES = [
  {
    slug: 'ramtirth',
    nameEn: 'Ramtirth & Ramkund (Nashik)',
    nameHi: 'रामतीर्थ और रामकुंड (नासिक)',
    descEn:
      'Located along the Godavari in Panchavati, Ramtirth is the central Vaishnava bathing ghat during Simhastha Kumbh and is deeply linked in tradition to Lord Rama’s stay in Panchavati.',
    descHi:
      'पंचवटी में गोदावरी तट पर स्थित रामतीर्थ सिंहस्थ कुंभ का प्रमुख वैष्णव स्नान स्थल है और परंपरा में भगवान राम के पंचवटी प्रवास से जुड़ा है।',
  },
  {
    slug: 'kushavarta',
    nameEn: 'Kushavarta Tirth (Trimbakeshwar)',
    nameHi: 'कुशावर्त तीर्थ (त्र्यंबकेश्वर)',
    descEn:
      'The sacred stone-stepped kund in Trimbakeshwar associated with the Shaiva Akharas and the origin stream of the Godavari river, about 28 km from Nashik.',
    descHi:
      'त्र्यंबकेश्वर में स्थित पवित्र कुंड, जो शैव अखाड़ों और गोदावरी नदी के उद्गम से जुड़ा है और नासिक से लगभग 28 किमी दूर है।',
  },
  {
    slug: 'trimbakeshwar-jyotirlinga',
    nameEn: 'Trimbakeshwar Jyotirlinga Temple',
    nameHi: 'त्र्यंबकेश्वर ज्योतिर्लिंग मंदिर',
    descEn:
      'One of the twelve revered Jyotirlingas of Lord Shiva, situated at the foothills of Brahmagiri. Expect long darshan queues during Simhastha months.',
    descHi:
      'भगवान शिव के बारह पवित्र ज्योतिर्लिंगों में से एक, जो ब्रह्मगिरि की तलहटी में स्थित है। सिंहस्थ के दौरान दर्शन में अतिरिक्त समय लेकर चलें।',
  },
  {
    slug: 'panchavati',
    nameEn: 'Panchavati & Sita Gufa',
    nameHi: 'पंचवटी और सीता गुफा',
    descEn:
      'Historic sacred quarter on the northern bank of the Godavari in Nashik, known for ancient banyan trees, Sita Gufa, and Kapaleshwar Temple.',
    descHi:
      'नासिक में गोदावरी के उत्तरी तट पर स्थित प्राचीन तीर्थ क्षेत्र, जो वट वृक्षों, सीता गुफा और कपालेश्वर मंदिर के लिए प्रसिद्ध है।',
  },
  {
    slug: 'kalaram-mandir',
    nameEn: 'Kalaram Mandir',
    nameHi: 'कालाराम मंदिर',
    descEn:
      'Iconic black-stone temple dedicated to Lord Rama in Panchavati, a must-visit spiritual landmark during any Nashik pilgrimage.',
    descHi:
      'पंचवटी में काले पत्थर से निर्मित भगवान राम का प्रसिद्ध मंदिर, जो नासिक तीर्थ यात्रा का प्रमुख आध्यात्मिक केंद्र है।',
  },
  {
    slug: 'pandavleni',
    nameEn: 'Pandavleni Caves (Trirashmi)',
    nameHi: 'पांडवलेनी गुफाएं (त्रिरश्मि)',
    descEn:
      'Ancient rock-cut Buddhist caves on Trirashmi hill overlooking Nashik city, ideal for a calm half-day heritage visit outside peak snan hours.',
    descHi:
      'नासिक शहर के पास त्रिरश्मि पहाड़ी पर स्थित प्राचीन चट्टानों को काटकर बनाई गई गुफाएं, जो शांत समय में देखने योग्य हैं।',
  },
  {
    slug: 'brahmagiri',
    nameEn: 'Brahmagiri Hill (Trimbakeshwar)',
    nameHi: 'ब्रह्मगिरि पर्वत (त्र्यंबकेश्वर)',
    descEn:
      'The scenic Sahyadri hill range above Trimbakeshwar revered as the source region of the Godavari river, involving a steep climb for fit pilgrims.',
    descHi:
      'त्र्यंबकेश्वर के ऊपर स्थित सह्याद्रि पर्वत श्रृंखला, जिसे गोदावरी का उद्गम क्षेत्र माना जाता है। यहाँ चढ़ाई केवल स्वस्थ यात्रियों के लिए उपयुक्त है।',
  },
];

const FAQS: SimpleFaqItem[] = [
  {
    id: 'places-in-nashik-kumbh',
    questionEn: 'What are the main sacred places to visit during Nashik Kumbh 2027?',
    questionHi: 'नासिक कुंभ 2027 में दर्शन करने योग्य प्रमुख पवित्र स्थल कौन से हैं?',
    answerEn:
      'The core pilgrimage circuit covers Ramtirth and Ramkund, Panchavati (Kalaram Mandir, Sita Gufa, Kapaleshwar), Kushavarta Tirth, Trimbakeshwar Jyotirlinga, Brahmagiri foothills, and Pandavleni Caves.',
    answerHi:
      'प्रमुख तीर्थ स्थलों में रामतीर्थ व रामकुंड, पंचवटी (कालाराम मंदिर, सीता गुफा, कपालेश्वर), कुशावर्त तीर्थ, त्र्यंबकेश्वर ज्योतिर्लिंग, ब्रह्मगिरि और पांडवलेनी शामिल हैं।',
  },
  {
    id: 'how-many-days-places',
    questionEn: 'How many days are needed to cover Nashik and Trimbakeshwar places?',
    questionHi: 'नासिक और त्र्यंबकेश्वर के सभी प्रमुख स्थलों के दर्शन में कितने दिन लगते हैं?',
    answerEn:
      'Two nights / three days (2N/3D) covers Ramtirth, Panchavati temples, and Trimbakeshwar Jyotirlinga comfortably, while 3N/4D adds buffer time for Brahmagiri or Pandavleni.',
    answerHi:
      '2 रात/3 दिन में रामतीर्थ, पंचवटी मंदिर और त्र्यंबकेश्वर ज्योतिर्लिंग के दर्शन हो जाते हैं, जबकि 3 रात/4 दिन में ब्रह्मगिरि या पांडवलेनी के लिए अतिरिक्त समय मिलता है।',
  },
  {
    id: 'brahmagiri-climb-seniors',
    questionEn: 'Is Brahmagiri climb suitable for senior citizens?',
    questionHi: 'क्या ब्रह्मगिरि की चढ़ाई वरिष्ठ नागरिकों के लिए उपयुक्त है?',
    answerEn:
      'Brahmagiri involves steep stone steps and can be slippery during the Aug–Sep monsoon. Senior citizens are advised to do darshan at Trimbakeshwar Jyotirlinga and Kushavarta Tirth at the base instead.',
    answerHi:
      'ब्रह्मगिरि में खड़ी सीढ़ियाँ हैं और अगस्त-सितंबर के मानसून में फिसलन हो सकती है। वरिष्ठ नागरिकों के लिए तलहटी में त्र्यंबकेश्वर व कुशावर्त दर्शन अधिक सुरक्षित है।',
  },
  {
    id: 'panchavati-walking',
    questionEn: 'Are Panchavati temples walkable from Ramkund?',
    questionHi: 'क्या रामकुंड से पंचवटी के मंदिर पैदल दूरी पर हैं?',
    answerEn:
      'Yes. Kalaram Mandir, Sita Gufa, and Kapaleshwar sit within the compact Panchavati heritage quarter near Ramkund, making them easy to cover on foot.',
    answerHi:
      'हाँ। कालाराम मंदिर, सीता गुफा और कपालेश्वर मंदिर रामकुंड के पास ही पंचवटी क्षेत्र में स्थित हैं और पैदल आसानी से देखे जा सकते हैं।',
  },
  {
    id: 'trimbakeshwar-queue-time',
    questionEn: 'How long do Trimbakeshwar Jyotirlinga queues take during Kumbh?',
    questionHi: 'कुंभ के दौरान त्र्यंबकेश्वर ज्योतिर्लिंग दर्शन में कितना समय लगता है?',
    answerEn:
      'Darshan queues can be significantly longer than normal days during Simhastha. Start early in the morning and keep half a day free for the Trimbakeshwar leg.',
    answerHi:
      'सिंहस्थ के दौरान दर्शन कतारें सामान्य दिनों से काफी लंबी होती हैं। सुबह जल्दी निकलें और त्र्यंबकेश्वर के लिए आधा दिन आरक्षित रखें।',
  },
];

const NashikPlacesPage: React.FC<Props> = ({ lang = 'en', placeSlug }) => {
  const isHi = lang === 'hi';
  const basePath = isHi ? '/hi/kumbh-mela-2027/nashik/places' : '/kumbh-mela-2027/nashik/places';
  const routePath = placeSlug ? `${basePath}/${placeSlug}` : basePath;

  const focusMap = {
    ramtirth: {
      titleEn: 'Ramtirth & Ramkund, Nashik | Kumbh 2027 Guide | Rudraksh Safar',
      titleHi: 'रामतीर्थ और रामकुंड, नासिक | कुंभ 2027 | रुद्राक्ष सफ़र',
      h1En: 'Ramtirth & Ramkund (Panchavati, Nashik)',
      h1Hi: 'रामतीर्थ एवं रामकुंड (पंचवटी, नासिक)',
      ansEn:
        'Ramtirth at Panchavati in Nashik is the principal Vaishnava bathing site on the Godavari during Simhastha Kumbh 2027, hosting the Third Amrut Snan on Saturday, 11 Sep 2027.',
      ansHi:
        'नासिक के पंचवटी में स्थित रामतीर्थ सिंहस्थ कुंभ 2027 का प्रमुख वैष्णव स्नान स्थल है, जहाँ शनिवार 11 सितंबर 2027 को तृतीय अमृत स्नान होगा।',
    },
    trimbakeshwar: {
      titleEn: 'Trimbakeshwar & Kushavarta Tirth 2027 | Rudraksh Safar',
      titleHi: 'त्र्यंबकेश्वर और कुशावर्त तीर्थ 2027 | रुद्राक्ष सफ़र',
      h1En: 'Trimbakeshwar Jyotirlinga & Kushavarta Tirth',
      h1Hi: 'त्र्यंबकेश्वर ज्योतिर्लिंग एवं कुशावर्त तीर्थ',
      ansEn:
        'Kushavarta Tirth in Trimbakeshwar (~28 km from Nashik) is the sacred Shaiva bathing kund near Trimbakeshwar Jyotirlinga and the Godavari source, hosting its Third Amrut Snan on Sunday, 12 Sep 2027.',
      ansHi:
        'नासिक से ~28 किमी दूर त्र्यंबकेश्वर स्थित कुशावर्त तीर्थ शैव परंपरा का प्रमुख स्नान कुंड है, जहाँ रविवार 12 सितंबर 2027 को तृतीय अमृत स्नान होगा।',
    },
    panchavati: {
      titleEn: 'Panchavati, Kalaram & Sita Gufa 2027 | Rudraksh Safar',
      titleHi: 'पंचवटी, कालाराम मंदिर व सीता गुफा 2027 | रुद्राक्ष सफ़र',
      h1En: 'Panchavati, Kalaram Mandir & Sita Gufa',
      h1Hi: 'पंचवटी, कालाराम मंदिर एवं सीता गुफा',
      ansEn:
        'Panchavati is the historic sacred quarter on the Godavari in Nashik, home to Kalaram Mandir, Sita Gufa, Kapaleshwar Temple, and the Ramtirth bathing ghats within walking distance.',
      ansHi:
        'पंचवटी नासिक में गोदावरी तट का ऐतिहासिक तीर्थ क्षेत्र है, जहाँ कालाराम मंदिर, सीता गुफा, कपालेश्वर मंदिर और रामतीर्थ घाट पैदल दूरी पर स्थित हैं।',
    },
  };

  const focus = placeSlug ? focusMap[placeSlug] : null;

  return (
    <NashikGuidePageShell
      routePath={routePath}
      ogSlug="places"
      title={
        focus
          ? isHi
            ? focus.titleHi
            : focus.titleEn
          : isHi
            ? 'नासिक व त्र्यंबकेश्वर के प्रमुख तीर्थ स्थल | रुद्राक्ष सफ़र'
            : 'Sacred Places in Nashik & Trimbakeshwar | Rudraksh Safar'
      }
      description={
        isHi
          ? 'नासिक कुंभ 2027 में दर्शन करें: रामतीर्थ, कुशावर्त तीर्थ, त्र्यंबकेश्वर ज्योतिर्लिंग, पंचवटी, कालाराम मंदिर, पांडवलेनी और ब्रह्मगिरि।'
          : 'Explore Ramtirth, Kushavarta Tirth, Trimbakeshwar Jyotirlinga, Panchavati, Kalaram Mandir, Pandavleni Caves, and Brahmagiri during Nashik Kumbh 2027.'
      }
      h1={
        focus
          ? isHi
            ? focus.h1Hi
            : focus.h1En
          : isHi
            ? 'नासिक और त्र्यंबकेश्वर के प्रमुख पवित्र स्थल'
            : 'Sacred Places in Nashik & Trimbakeshwar (Kumbh 2027)'
      }
      subtitle={
        isHi
          ? 'स्नान घाटों, प्राचीन मंदिरों और ऐतिहासिक स्थलों का संक्षिप्त एवं स्पष्ट परिचय।'
          : 'Original pilgrim guide to the seven key spiritual and heritage landmarks of Nashik and Trimbakeshwar.'
      }
      answerText={
        focus
          ? isHi
            ? focus.ansHi
            : focus.ansEn
          : isHi
            ? 'नासिक–त्र्यंबकेश्वर कुंभ क्षेत्र में सात प्रमुख स्थल शामिल हैं: नासिक में रामतीर्थ/रामकुंड, पंचवटी, कालाराम मंदिर और पांडवलेनी गुफाएं, तथा त्र्यंबकेश्वर में कुशावर्त तीर्थ, त्र्यंबकेश्वर ज्योतिर्लिंग और ब्रह्मगिरि पर्वत।'
            : 'The Nashik–Trimbakeshwar Simhastha circuit centres on seven key landmarks: Ramtirth, Panchavati, Kalaram Mandir, and Pandavleni Caves in Nashik, alongside Kushavarta Tirth, Trimbakeshwar Jyotirlinga, and Brahmagiri Hill in Trimbakeshwar (~28 km apart).'
      }
      breadcrumbs={[
        { name: isHi ? 'होम' : 'Home', url: '/' },
        { name: isHi ? 'नासिक कुंभ 2027' : 'Nashik Kumbh 2027', url: '/kumbh-mela-2027/nashik' },
        { name: isHi ? 'पवित्र स्थल' : 'Places', url: routePath },
      ]}
      faqs={FAQS}
      relatedLinks={[
        {
          title: isHi ? 'रामतीर्थ या त्र्यंबकेश्वर?' : 'Ramtirth or Trimbakeshwar?',
          desc: isHi ? 'दोनों मुख्य स्नान स्थलों की तुलना।' : 'Compare the two primary bathing sites.',
          to: '/kumbh-mela-2027/nashik/ramtirth-or-trimbakeshwar',
        },
        {
          title: isHi ? '2N/3D नासिक कुंभ पैकेज' : '2N/3D Nashik Package',
          desc: isHi ? 'रामकुंड, पंचवटी और त्र्यंबकेश्वर दर्शन शामिल।' : 'Covers Ramkund, Panchavati & Trimbakeshwar.',
          to: '/kumbh-mela-2027/nashik/packages',
        },
        {
          title: isHi ? 'कहां ठहरें' : 'Where to Stay',
          desc: isHi ? 'तीर्थ स्थलों के पास ठहरने की सलाह।' : 'Stay proximity advice for pilgrims.',
          to: '/kumbh-mela-2027/nashik/stay',
        },
      ]}
      lang={lang}
    >
      <div className="flex flex-wrap gap-2">
        <Link
          to="/kumbh-mela-2027/nashik/places"
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
            !placeSlug ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-card border-border'
          }`}
        >
          {isHi ? 'सभी 7 स्थल' : 'All 7 Places'}
        </Link>
        {(['ramtirth', 'trimbakeshwar', 'panchavati'] as const).map((s) => (
          <Link
            key={s}
            to={`/kumbh-mela-2027/nashik/places/${s}`}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border capitalize ${
              placeSlug === s ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-card border-border'
            }`}
          >
            {s}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PLACES.map((pl) => (
          <article key={pl.slug} className="rounded-2xl border border-border bg-card p-5 space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span>{isHi ? pl.nameHi : pl.nameEn}</span>
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isHi ? pl.descHi : pl.descEn}
            </p>
          </article>
        ))}
      </div>
    </NashikGuidePageShell>
  );
};

export default NashikPlacesPage;
