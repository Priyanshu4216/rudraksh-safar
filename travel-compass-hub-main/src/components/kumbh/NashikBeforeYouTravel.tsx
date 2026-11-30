import React from 'react';
import { CloudRain, FileText, Footprints, PhoneCall } from 'lucide-react';

interface NashikBeforeYouTravelProps {
  lang?: 'en' | 'hi';
}

export const NashikBeforeYouTravel: React.FC<NashikBeforeYouTravelProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  const items = [
    {
      icon: CloudRain,
      titleEn: 'Aug–Sep Monsoon Kit',
      titleHi: 'अगस्त–सितंबर मानसून तैयारी',
      descEn:
        'Amrut Snans fall in the monsoon. Pack a light raincoat/poncho, waterproof phone pouch, quick-dry clothes, and non-slip sandals.',
      descHi:
        'अमृत स्नान मानसून के महीनों में हैं। हल्का रेनकोट, वाटरप्रूफ मोबाइल पाउच, जल्दी सूखने वाले कपड़े और बिना फिसलने वाली चप्पल रखें।',
    },
    {
      icon: Footprints,
      titleEn: 'Snan-Day Walking Readiness',
      titleHi: 'पैदल चलने की तैयारी',
      descEn:
        'Outer park-and-ride drop points mean 2–6+ km walks on busy dates. Carry a small daypack with water, ORS, and regular medicines.',
      descHi:
        'भीड़ वाले दिनों में ड्रॉप पॉइंट से कई किमी पैदल चलना पड़ सकता है। छोटे बैग में पानी, ORS और अपनी नियमित दवाएं रखें।',
    },
    {
      icon: FileText,
      titleEn: 'IDs & Emergency Slip',
      titleHi: 'पहचान पत्र व आपातकालीन पर्ची',
      descEn:
        'Carry government photo ID, printed hotel/train details, and put a waterproof family contact card in every elder’s and child’s pocket.',
      descHi:
        'सरकारी पहचान पत्र, होटल/ट्रेन की प्रिंटेड कॉपी और हर बुजुर्ग व बच्चे की जेब में परिवार के फोन नंबर वाली पर्ची जरूर रखें।',
    },
    {
      icon: PhoneCall,
      titleEn: 'Helpline 112 & Group Plan',
      titleHi: 'हेल्पलाइन 112 और मिलन बिंदु',
      descEn:
        'Agree on a fixed meeting landmark away from the water’s edge before entering crowded ghats, and save emergency number 112.',
      descHi:
        'भीड़ वाले घाट पर जाने से पहले पानी से दूर एक तय मिलन स्थान चुनें और आपातकालीन नंबर 112 सेव रखें।',
    },
  ];

  return (
    <section className="my-12 rounded-3xl border border-[#F28C28]/35 bg-[#F28C28]/5 p-6 md:p-8">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
        {isHi ? 'यात्रा से पहले जरूरी चेकलिस्ट' : 'Before You Travel: Practical Pilgrim Checklist'}
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        {isHi
          ? 'नासिक और त्र्यंबकेश्वर की सहज, सुरक्षित व व्यवस्थित यात्रा के लिए 4 मुख्य तैयारियां।'
          : 'Four practical essentials for a safe, well-paced Simhastha 2027 trip.'}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.titleEn} className="rounded-2xl border border-border bg-card p-5 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#F28C28]/15 text-[#6B3E26] dark:text-[#FFC857] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-foreground">
                {isHi ? item.titleHi : item.titleEn}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {isHi ? item.descHi : item.descEn}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
};
