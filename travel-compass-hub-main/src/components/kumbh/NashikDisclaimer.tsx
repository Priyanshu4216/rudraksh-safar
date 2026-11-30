import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { NASHIK_DISCLAIMERS } from '@/data/nashik';

interface NashikDisclaimerProps {
  lang?: 'en' | 'hi';
}

export const NashikDisclaimer: React.FC<NashikDisclaimerProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  return (
    <aside
      aria-label={isHi ? 'स्वतंत्र एजेंसी सूचना' : 'Independent Agency Disclaimer'}
      className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs md:text-sm text-amber-950 dark:text-amber-200 flex items-start gap-3"
    >
      <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <p className="leading-relaxed">
        {isHi ? NASHIK_DISCLAIMERS.independenceHi : NASHIK_DISCLAIMERS.independenceEn}
      </p>
    </aside>
  );
};
