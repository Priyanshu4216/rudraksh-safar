import React from 'react';
import { Calendar, MapPin, Sparkles } from 'lucide-react';
import { NASHIK_CONFIRMED_EVENTS } from '@/data/nashik';

interface SnanCalendarCardsProps {
  lang?: 'en' | 'hi';
  onlyAmrutSnan?: boolean;
}

export const SnanCalendarCards: React.FC<SnanCalendarCardsProps> = ({
  lang = 'en',
  onlyAmrutSnan = false,
}) => {
  const isHi = lang === 'hi';
  const events = onlyAmrutSnan
    ? NASHIK_CONFIRMED_EVENTS.filter((e) => e.isAmrutSnan)
    : NASHIK_CONFIRMED_EVENTS;

  return (
    <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto pb-2 md:pb-0 snap-x snap-mandatory">
      {events.map((ev) => (
        <article
          key={ev.id}
          className={`min-w-[260px] md:min-w-0 snap-start rounded-2xl border p-4 flex flex-col justify-between transition-shadow hover:shadow-md ${
            ev.isAmrutSnan
              ? 'border-[#F28C28]/45 bg-[#F28C28]/5'
              : 'border-border bg-card'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  ev.isAmrutSnan
                    ? 'bg-[#F28C28]/20 text-[#6B3E26] dark:text-[#FFC857]'
                    : 'bg-[#0F766E]/15 text-[#0F766E] dark:text-teal-300'
                }`}
              >
                {ev.isAmrutSnan
                  ? isHi
                    ? 'अमृत स्नान'
                    : 'Amrut Snan'
                  : isHi
                    ? 'मुख्य तिथि'
                    : 'Simhastha Milestone'}
              </span>
              {ev.isAmrutSnan && <Sparkles className="w-3.5 h-3.5 text-[#F28C28]" />}
            </div>

            <h3 className="font-serif font-bold text-base md:text-lg text-foreground leading-snug mb-2">
              {isHi ? ev.nameHi : ev.nameEn}
            </h3>

            <p className="text-xs font-semibold text-[#0F766E] dark:text-teal-400 flex items-center gap-1.5 mb-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>{isHi ? ev.displayDateHi : ev.displayDateEn}</span>
            </p>

            <p className="text-xs text-muted-foreground flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-muted-foreground" />
              <span>{isHi ? ev.locationHi : ev.locationEn}</span>
            </p>
          </div>

          <p className="text-[11px] text-muted-foreground mt-3 pt-2.5 border-t border-border/60">
            {isHi ? ev.timeNoteHi : ev.timeNoteEn}
          </p>
        </article>
      ))}
    </div>
  );
};
