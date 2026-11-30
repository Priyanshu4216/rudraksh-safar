import React from 'react';
import { Link } from 'react-router-dom';
import type { KumbhHub } from '@/data/nashik/types';

interface HubSwitcherProps {
  activeHub: KumbhHub;
  lang?: 'en' | 'hi';
}

export const HubSwitcher: React.FC<HubSwitcherProps> = ({ activeHub, lang = 'en' }) => {
  const isHi = lang === 'hi';
  const haridwarUrl = isHi ? '/hi/kumbh-mela-2027' : '/kumbh-mela-2027';
  const nashikUrl = isHi ? '/hi/kumbh-mela-2027/nashik' : '/kumbh-mela-2027/nashik';

  return (
    <div
      className="inline-flex items-center rounded-full border border-border bg-background p-0.5 text-xs shadow-xs"
      role="navigation"
      aria-label={isHi ? 'कुंभ मेला केंद्र चुनें' : 'Switch Kumbh Mela Hub'}
    >
      <Link
        to={haridwarUrl}
        aria-current={activeHub === 'haridwar' ? 'page' : undefined}
        className={`px-3 py-1 rounded-full font-semibold transition-colors ${
          activeHub === 'haridwar'
            ? 'bg-[#2563EB] text-white'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {isHi ? 'हरिद्वार' : 'Haridwar'}
      </Link>
      <Link
        to={nashikUrl}
        aria-current={activeHub === 'nashik' ? 'page' : undefined}
        className={`px-3 py-1 rounded-full font-semibold transition-colors ${
          activeHub === 'nashik'
            ? 'bg-[#0F766E] text-white'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {isHi ? 'नासिक–त्र्यंबकेश्वर' : 'Nashik'}
      </Link>
    </div>
  );
};
