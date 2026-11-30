import React from 'react';

interface AnswerBlockProps {
  heading?: string;
  children: React.ReactNode;
  accent?: 'nashik' | 'haridwar';
}

export const AnswerBlock: React.FC<AnswerBlockProps> = ({
  heading = 'Quick Answer',
  children,
  accent = 'nashik',
}) => {
  const borderClass = accent === 'nashik' ? 'border-[#0F766E]/40 bg-[#0F766E]/5' : 'border-[#2563EB]/40 bg-[#2563EB]/5';
  const labelClass = accent === 'nashik' ? 'text-[#0F766E] dark:text-teal-400' : 'text-[#2563EB] dark:text-blue-400';

  return (
    <section
      aria-label={heading}
      className={`rounded-2xl border ${borderClass} p-5 md:p-6 my-6`}
    >
      <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${labelClass}`}>
        {heading}
      </p>
      <div className="text-sm md:text-base text-foreground leading-relaxed font-medium">
        {children}
      </div>
    </section>
  );
};
