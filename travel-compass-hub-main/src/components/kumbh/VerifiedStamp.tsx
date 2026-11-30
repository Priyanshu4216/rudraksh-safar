import React from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { NTKMA_PORTAL_URL, NASHIK_DATA_VERIFIED_ON } from '@/data/nashik';

interface VerifiedStampProps {
  verifiedDate?: string;
  sourceName?: string;
  sourceUrl?: string;
  lang?: 'en' | 'hi';
}

export const VerifiedStamp: React.FC<VerifiedStampProps> = ({
  verifiedDate = NASHIK_DATA_VERIFIED_ON,
  sourceName = 'Nashik-Trimbakeshwar Kumbh Mela Authority (NTKMA)',
  sourceUrl = NTKMA_PORTAL_URL,
  lang = 'en',
}) => {
  const isHi = lang === 'hi';

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-border bg-muted/30 px-3.5 py-2 text-xs text-muted-foreground">
      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
      <span>
        <strong className="text-foreground">{isHi ? 'अंतिम सत्यापन:' : 'Last verified:'}</strong>{' '}
        {verifiedDate}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        <strong className="text-foreground">{isHi ? 'स्रोत:' : 'Source:'}</strong>{' '}
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 underline underline-offset-2 text-foreground hover:text-[#0F766E] transition-colors"
        >
          <span>{sourceName}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </span>
    </div>
  );
};
