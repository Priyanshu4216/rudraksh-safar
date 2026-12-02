import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Cookie } from 'lucide-react';
import { CONTACT, telHref, waHref , waGenericHref} from '@/config/contact';
import type { KumbhHub } from '@/data/nashik/types';

interface KumbhStickyMobileCTAProps {
  hub?: KumbhHub;
  lang?: 'en' | 'hi';
  city?: string;
  preferredSnan?: string;
}

export const KumbhStickyMobileCTA: React.FC<KumbhStickyMobileCTAProps> = ({
  hub = 'haridwar',
  lang = 'en',
  city,
  preferredSnan,
}) => {
  const isHi = lang === 'hi';
  const isNashik = hub === 'nashik';
  const [showCookieRow, setShowCookieRow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem('cookieConsent')) {
        setShowCookieRow(true);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const acceptCookies = () => {
    try {
      localStorage.setItem('cookieConsent', 'accepted');
      localStorage.setItem('cookieConsentDate', new Date().toISOString());
    } catch {
      // ignore
    }
    setShowCookieRow(false);
  };

  const defaultMsgEn = isNashik
    ? city
      ? `Hi Rudraksh Safar, I am in ${city}. I want details for Nashik-Trimbakeshwar Simhastha Kumbh 2027 from ${city}. Group size: __, Preferred snan date: ${preferredSnan || '__'}.`
      : `Hi Rudraksh Safar, I want details and planning advice for Nashik-Trimbakeshwar Simhastha Kumbh 2027. Preferred snan date: ${preferredSnan || '__'}.`
    : city
      ? `Hi Rudraksh Safar, I am in ${city}. I want details for Haridwar Kumbh Mela 2027 from ${city}. Group size: __, Preferred snan date: ${preferredSnan || '__'}.`
      : `Hi Rudraksh Safar, I want details and planning advice for Haridwar Ardh Kumbh Mela 2027. Preferred snan date: ${preferredSnan || '__'}.`;

  const defaultMsgHi = isNashik
    ? city
      ? `नमस्ते रुद्राक्ष सफ़र, मैं ${city} से हूँ। मुझे नासिक-त्र्यंबकेश्वर सिंहस्थ कुंभ 2027 के लिए पैकेज विवरण चाहिए। सदस्यों की संख्या: __, स्नान तिथि: ${preferredSnan || '__'}।`
      : `नमस्ते रुद्राक्ष सफ़र, मुझे नासिक-त्र्यंबकेश्वर सिंहस्थ कुंभ 2027 की यात्रा एवं ठहरने के विकल्पों की जानकारी चाहिए। स्नान तिथि: ${preferredSnan || '__'}।`
    : city
      ? `नमस्ते रुद्राक्ष सफ़र, मैं ${city} से हूँ। मुझे हरिद्वार कुंभ मेला 2027 के लिए पैकेज विवरण चाहिए। सदस्यों की संख्या: __, स्नान तिथि: ${preferredSnan || '__'}।`
      : `नमस्ते रुद्राक्ष सफ़र, मुझे हरिद्वार अर्ध कुंभ 2027 की यात्रा एवं आश्रम/टेंट विवरण चाहिए। स्नान तिथि: ${preferredSnan || '__'}।`;

  const message = isHi ? defaultMsgHi : defaultMsgEn;
  const hubLabel = isNashik ? 'Nashik Hub' : 'Haridwar Hub';

  const handleWhatsApp = () => {
    if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'whatsapp_click', {
        event_category: 'Kumbh 2027 CTA',
        event_label: city || hubLabel,
      });
    }
    window.open(waGenericHref(), '_blank');
  };

  const handleCall = () => {
    if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', 'call_click', {
        event_category: 'Kumbh 2027 CTA',
        event_label: city || hubLabel,
      });
    }
    window.open(telHref(CONTACT.phoneE164), '_self');
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-md border-t border-border px-4 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.15)]"
      role="region"
      aria-label="Kumbh 2027 Mobile Helpline"
    >
      {showCookieRow && (
        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-border/60 text-[11px] text-muted-foreground max-w-md mx-auto">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Cookie className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">{isHi ? 'हम कुकीज़ का उपयोग करते हैं' : 'We use cookies for site analytics.'}</span>
          </span>
          <button
            type="button"
            onClick={acceptCookies}
            className="px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground font-semibold text-[10px] shrink-0"
          >
            {isHi ? 'स्वीकारें' : 'Accept'}
          </button>
        </div>
      )}
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <button
          onClick={handleCall}
          className="flex-1 flex items-center justify-center gap-2 h-12 min-h-[44px] rounded-xl border border-primary/30 bg-primary/10 text-primary font-semibold text-sm active:scale-95 transition-transform"
          aria-label={isHi ? 'कुंभ हेल्पलाइन पर कॉल करें' : 'Call Kumbh Helpline'}
        >
          <Phone className="w-4 h-4 text-primary" />
          <span>{isHi ? 'कॉल करें' : 'Call Desk'}</span>
        </button>

        <button
          onClick={handleWhatsApp}
          className="flex-1 flex items-center justify-center gap-2 h-12 min-h-[44px] rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-md active:scale-95 transition-transform"
          aria-label={isHi ? 'व्हाट्सएप पर जानकारी लें' : 'Enquire on WhatsApp'}
        >
          <MessageCircle className="w-4 h-4" />
          <span>{isHi ? 'व्हाट्सएप पूछताछ' : 'WhatsApp Desk'}</span>
        </button>
      </div>
    </div>
  );
};
