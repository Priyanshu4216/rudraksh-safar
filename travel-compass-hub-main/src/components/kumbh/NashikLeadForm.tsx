import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { NASHIK_CONFIRMED_EVENTS, NASHIK_PACKAGES } from '@/data/nashik';
import { waHref } from '@/config/contact';
import { trackNashikEvent } from '@/utils/nashikAnalytics';

interface NashikLeadFormProps {
  lang?: 'en' | 'hi';
  defaultCity?: string;
  defaultPackage?: string;
  pagePath: string;
}

const DEPARTURE_CITIES = [
  'Raipur',
  'Bhilai',
  'Durg',
  'Bilaspur',
  'Rajnandgaon',
  'Nagpur',
  'Jabalpur',
  'Other',
];

const RATE_LIMIT_KEY = 'rs_nashik_lead_ts';
const COOLDOWN_MS = 30_000;

export const NashikLeadForm: React.FC<NashikLeadFormProps> = ({
  lang = 'en',
  defaultCity = 'Raipur',
  defaultPackage = NASHIK_PACKAGES[0]?.titleEn || 'Nashik Kumbh Mela Package (2 Nights / 3 Days)',
  pagePath,
}) => {
  const isHi = lang === 'hi';
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [groupSize, setGroupSize] = useState('4');
  const [seniors, setSeniors] = useState<'yes' | 'no'>('yes');
  const [preferredSnan, setPreferredSnan] = useState(
    NASHIK_CONFIRMED_EVENTS.find((e) => e.isAmrutSnan)?.displayDateEn || '2 Aug 2027 (Monday)'
  );
  const [preferredPackage, setPreferredPackage] = useState(defaultPackage);
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (honeypot.trim() !== '') {
      return;
    }

    const cleanName = name.trim();
    const digits = whatsapp.replace(/\D/g, '');
    const sizeNum = Number(groupSize);

    if (cleanName.length < 2) {
      setError(isHi ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Please enter your full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setError(
        isHi
          ? 'कृपया 10 अंकों का सही व्हाट्सएप नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit WhatsApp number.'
      );
      return;
    }
    if (!Number.isFinite(sizeNum) || sizeNum < 1 || sizeNum > 200) {
      setError(isHi ? 'कृपया सही समूह संख्या दर्ज करें।' : 'Please enter a valid group size.');
      return;
    }

    try {
      const lastTs = Number(sessionStorage.getItem(RATE_LIMIT_KEY) || '0');
      if (Date.now() - lastTs < COOLDOWN_MS) {
        setError(
          isHi
            ? 'कृपया नया अनुरोध भेजने से पहले 30 सेकंड प्रतीक्षा करें।'
            : 'Please wait 30 seconds before submitting another enquiry.'
        );
        return;
      }
      sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
    } catch {
      // sessionStorage unavailable in restricted contexts
    }

    trackNashikEvent('lead_submit', {
      page: pagePath,
      city,
      package: preferredPackage,
    });

    const msg = isHi
      ? `नमस्ते रुद्राक्ष सफ़र, नासिक–त्र्यंबकेश्वर कुंभ 2027 पूछताछ:\nनाम: ${cleanName}\nव्हाट्सएप: ${digits}\nशहर: ${city}\nसदस्य: ${sizeNum}\nवरिष्ठ नागरिक: ${seniors === 'yes' ? 'हाँ' : 'नहीं'}\nपसंदीदा स्नान: ${preferredSnan}\nपैकेज: ${preferredPackage}\nव्हाट्सएप अपडेट सहमति: ${whatsappOptIn ? 'हाँ' : 'नहीं'}`
      : `Hi Rudraksh Safar, Nashik Simhastha Kumbh 2027 Enquiry:\nName: ${cleanName}\nWhatsApp: ${digits}\nDeparture City: ${city}\nGroup Size: ${sizeNum}\nSeniors Included: ${seniors}\nPreferred Snan: ${preferredSnan}\nPreferred Package: ${preferredPackage}\nWhatsApp Updates Opt-in: ${whatsappOptIn ? 'Yes' : 'No'}`;

    trackNashikEvent('whatsapp_click', {
      page: pagePath,
      city,
      package: preferredPackage,
    });

    setSubmitted(true);
    window.open(waHref(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm space-y-4"
      noValidate
    >
      <div>
        <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground">
          {isHi ? 'कस्टम यात्रा एवं दर पूछताछ फ़ॉर्म' : 'Request Custom Itinerary & Confirmed Tariff'}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          {isHi
            ? 'अपना शहर, समूह संख्या और स्नान तिथि चुनें। अंतिम पैकेज दर और होटल विकल्प पूछताछ के बाद पुष्ट किए जाते हैं।'
            : 'Share your departure city, group size, and preferred snan. Exact hotel options and tariffs are confirmed on enquiry.'}
        </p>
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {submitted && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 flex items-start gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            {isHi
              ? 'आपकी पूछताछ व्हाट्सएप पर तैयार है। हमारी टीम विवरण देखकर आपसे संपर्क करेगी।'
              : 'Your enquiry has been prepared for our WhatsApp planning desk. Our team will review your dates and respond with confirmed options.'}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1">
            {isHi ? 'पूरा नाम *' : 'Full Name *'}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isHi ? 'आपका नाम' : 'Your full name'}
            className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-[#0F766E]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-foreground mb-1">
            {isHi ? 'व्हाट्सएप नंबर *' : 'WhatsApp Number *'}
          </label>
          <input
            type="tel"
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="98XXXXXXXX"
            className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-[#0F766E]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-foreground mb-1">
            {isHi ? 'प्रस्थान शहर' : 'Departure City'}
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-[#0F766E]"
          >
            {DEPARTURE_CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-foreground mb-1">
            {isHi ? 'समूह संख्या' : 'Group Size'}
          </label>
          <input
            type="number"
            min={1}
            max={200}
            value={groupSize}
            onChange={(e) => setGroupSize(e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-[#0F766E]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-foreground mb-1">
            {isHi ? 'वरिष्ठ नागरिक शामिल हैं?' : 'Senior Citizens Included?'}
          </label>
          <select
            value={seniors}
            onChange={(e) => setSeniors(e.target.value as 'yes' | 'no')}
            className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-[#0F766E]"
          >
            <option value="yes">{isHi ? 'हाँ (वरिष्ठ सदस्य साथ हैं)' : 'Yes'}</option>
            <option value="no">{isHi ? 'नहीं' : 'No'}</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-foreground mb-1">
            {isHi ? 'पसंदीदा स्नान तिथि' : 'Preferred Snan / Window'}
          </label>
          <select
            value={preferredSnan}
            onChange={(e) => setPreferredSnan(e.target.value)}
            className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-[#0F766E]"
          >
            {NASHIK_CONFIRMED_EVENTS.map((ev) => (
              <option key={ev.id} value={ev.displayDateEn}>
                {isHi ? `${ev.nameHi} (${ev.displayDateHi})` : `${ev.nameEn} (${ev.displayDateEn})`}
              </option>
            ))}
            <option value="Flexible / Non-Amrut Snan Date">
              {isHi ? 'लचीली / सामान्य स्नान तिथि' : 'Flexible / Non-Amrut Snan Date'}
            </option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-foreground mb-1">
          {isHi ? 'पसंदीदा पैकेज' : 'Preferred Package'}
        </label>
        <select
          value={preferredPackage}
          onChange={(e) => setPreferredPackage(e.target.value)}
          className="w-full h-10 px-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-[#0F766E]"
        >
          {NASHIK_PACKAGES.map((pkg) => (
            <option key={pkg.id} value={pkg.titleEn}>
              {isHi ? pkg.titleHi : pkg.titleEn}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={whatsappOptIn}
          onChange={(e) => setWhatsappOptIn(e.target.checked)}
          className="mt-0.5 rounded border-border"
        />
        <span>
          {isHi
            ? 'हाँ, मुझे नासिक कुंभ 2027 की सत्यापित तिथियों, ट्रेन और यात्रा अपडेट्स व्हाट्सएप पर भेजने की सहमति है।'
            : 'Yes, I consent to receive verified Nashik Kumbh 2027 date advisories and travel updates from Rudraksh Safar on WhatsApp.'}
        </span>
      </label>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0F766E]/90 text-white font-bold text-sm transition-colors shadow-sm"
      >
        <MessageCircle className="w-4 h-4" />
        <span>{isHi ? 'व्हाट्सएप पर कोटेशन प्राप्त करें' : 'Send Enquiry via WhatsApp'}</span>
      </button>
    </form>
  );
};
