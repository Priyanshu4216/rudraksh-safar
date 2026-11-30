import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { getNextEvent } from '@/data/nashik';

interface NashikCountdownProps {
  lang?: 'en' | 'hi';
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeParts(targetMs: number, nowMs: number): TimeParts {
  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const NashikCountdown: React.FC<NashikCountdownProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const [now, setNow] = useState<Date>(() => new Date());
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nextEvent = getNextEvent(now);

  if (!nextEvent) {
    return null;
  }

  const targetMs = Date.parse(nextEvent.dateISO);
  const parts = computeTimeParts(targetMs, now.getTime());

  const units = [
    { value: parts.days, labelEn: 'Days', labelHi: 'दिन' },
    { value: parts.hours, labelEn: 'Hours', labelHi: 'घंटे' },
    { value: parts.minutes, labelEn: 'Mins', labelHi: 'मिनट' },
    { value: parts.seconds, labelEn: 'Secs', labelHi: 'सेकंड' },
  ];

  return (
    <div
      className="rounded-2xl border border-[#FFC857]/30 bg-[#0B1026]/85 backdrop-blur-md p-5 md:p-6 text-[#FFF8EC] shadow-lg"
      aria-label={isHi ? 'आगामी सिंहस्थ तिथि काउंटडाउन' : 'Countdown to next Simhastha milestone'}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC857]">
          <Clock className="w-3.5 h-3.5" />
          <span>{isHi ? 'अगला प्रमुख पड़ाव (IST)' : 'Next Confirmed Milestone (IST)'}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-[#FFF8EC]/80">
          <Calendar className="w-3.5 h-3.5 text-[#F28C28]" />
          <span>{isHi ? nextEvent.displayDateHi : nextEvent.displayDateEn}</span>
        </span>
      </div>

      <h3 className="font-serif text-xl md:text-2xl font-bold text-white mb-1">
        {isHi ? nextEvent.nameHi : nextEvent.nameEn}
      </h3>
      <p className="text-xs text-[#FFF8EC]/75 flex items-center gap-1.5 mb-5">
        <MapPin className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
        <span>{isHi ? nextEvent.locationHi : nextEvent.locationEn}</span>
      </p>

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {units.map((u) => {
          const padded = String(u.value).padStart(2, '0');
          return (
            <div
              key={u.labelEn}
              className={`rounded-xl border border-white/15 bg-white/5 px-2 py-3 text-center ${
                reducedMotion ? '' : 'transition-transform duration-300'
              }`}
            >
              <div className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#FFC857]">
                {padded}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-[#FFF8EC]/75 mt-1">
                {isHi ? u.labelHi : u.labelEn}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
