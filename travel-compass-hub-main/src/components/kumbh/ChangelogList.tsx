import React from 'react';
import { ExternalLink, History } from 'lucide-react';
import { NASHIK_CHANGELOG } from '@/data/nashik';

interface ChangelogListProps {
  lang?: 'en' | 'hi';
}

export const ChangelogList: React.FC<ChangelogListProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';

  return (
    <div className="space-y-4">
      {NASHIK_CHANGELOG.map((entry) => (
        <article
          key={entry.id}
          className="rounded-2xl border border-border bg-card p-5 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-400">
              <History className="w-3.5 h-3.5" />
              <span>{entry.date}</span>
            </span>
            <a
              href={entry.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground underline underline-offset-2"
            >
              <span>{entry.sourceLabel}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <p className="text-sm text-foreground leading-relaxed">
            {isHi ? entry.whatChangedHi : entry.whatChangedEn}
          </p>
        </article>
      ))}
    </div>
  );
};
