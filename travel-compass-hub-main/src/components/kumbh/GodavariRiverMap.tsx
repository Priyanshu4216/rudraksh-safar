import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass, MapPin, Sparkles } from 'lucide-react';

interface GodavariRiverMapProps {
  lang?: 'en' | 'hi';
}

interface RiverStop {
  id: string;
  nameEn: string;
  nameHi: string;
  tagEn: string;
  tagHi: string;
  descEn: string;
  descHi: string;
  cx: number;
  cy: number;
}

const RIVER_STOPS: RiverStop[] = [
  {
    id: 'brahmagiri',
    nameEn: 'Brahmagiri Hills',
    nameHi: 'ब्रह्मगिरि पर्वत',
    tagEn: 'Origin Region',
    tagHi: 'उद्गम क्षेत्र',
    descEn: 'Sacred Sahyadri hill range above Trimbakeshwar revered as the source of the Godavari river.',
    descHi: 'त्र्यंबकेश्वर के ऊपर स्थित सह्याद्रि पर्वत, जिसे गोदावरी नदी का उद्गम स्थल माना जाता है।',
    cx: 120,
    cy: 75,
  },
  {
    id: 'trimbakeshwar',
    nameEn: 'Trimbakeshwar & Kushavarta',
    nameHi: 'त्र्यंबकेश्वर एवं कुशावर्त',
    tagEn: 'Shaiva Tradition',
    tagHi: 'शैव परंपरा',
    descEn: 'Jyotirlinga town and Kushavarta Tirth, hosting the Shaiva Amrut Snan (12 Sep 2027 Third Amrut Snan).',
    descHi: 'ज्योतिर्लिंग नगरी और कुशावर्त तीर्थ, जहाँ शैव अखाड़ों का अमृत स्नान (तृतीय अमृत स्नान 12 सितंबर 2027) होता है।',
    cx: 390,
    cy: 125,
  },
  {
    id: 'panchavati',
    nameEn: 'Panchavati & Ramtirth (Nashik)',
    nameHi: 'पंचवटी एवं रामतीर्थ (नासिक)',
    tagEn: 'Vaishnava Tradition • ~28 km',
    tagHi: 'वैष्णव परंपरा • ~28 किमी',
    descEn: 'Ramtirth, Ramkund & Kalaram Mandir in Nashik, hosting the Vaishnava Amrut Snan (11 Sep 2027 Third Amrut Snan).',
    descHi: 'नासिक में रामतीर्थ, रामकुंड व कालाराम मंदिर, जहाँ वैष्णव अखाड़ों का अमृत स्नान (तृतीय अमृत स्नान 11 सितंबर 2027) होता है।',
    cx: 680,
    cy: 75,
  },
];

export const GodavariRiverMap: React.FC<GodavariRiverMapProps> = ({ lang = 'en' }) => {
  const isHi = lang === 'hi';
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [activeStop, setActiveStop] = useState<string>('panchavati');

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const isDesktop = window.innerWidth >= 768;
    const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!isDesktop || saveData) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    (async () => {
      try {
        const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (cancelled || !pathRef.current || !containerRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const pathEl = pathRef.current;
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });

        ctx = gsap.context(() => {
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              once: true,
            },
          });
        }, containerRef);
      } catch {
        // Fallback: keep SVG path visible
      }
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [prefersReduced]);

  const selected = RIVER_STOPS.find((s) => s.id === activeStop) || RIVER_STOPS[2];

  return (
    <section
      ref={containerRef}
      className="my-12 rounded-3xl border border-[#0F766E]/30 bg-gradient-to-br from-[#0B1026] via-[#0B1026] to-[#0F766E]/40 text-[#FFF8EC] p-6 sm:p-8 shadow-xl overflow-hidden"
      aria-label={isHi ? 'गोदावरी तीर्थ मानचित्र' : 'Godavari Sacred River Corridor Map'}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FFC857]">
            <Compass className="w-3.5 h-3.5" />
            <span>{isHi ? 'गोदावरी नदी मार्ग (~28 किमी)' : 'The Sacred Godavari Corridor (~28 km)'}</span>
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mt-1">
            {isHi ? 'ब्रह्मगिरि से त्र्यंबकेश्वर व पंचवटी' : 'Brahmagiri to Trimbakeshwar & Panchavati'}
          </h2>
        </div>
        <span className="text-xs text-[#FFF8EC]/75">
          {isHi ? 'विवरण देखने के लिए किसी पड़ाव पर क्लिक करें' : 'Click any stop to inspect tradition & role'}
        </span>
      </div>

      {/* Interactive SVG River Path */}
      <div className="relative w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 800 180"
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label="Godavari river flow from Brahmagiri through Trimbakeshwar Kushavarta to Panchavati Ramtirth"
        >
          <defs>
            <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#F28C28" />
            </linearGradient>
          </defs>

          {/* Background guide curve */}
          <path
            d="M 120 75 C 230 25, 290 155, 390 125 C 490 95, 560 40, 680 75"
            fill="none"
            stroke="rgba(255,248,236,0.16)"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Animated river draw path */}
          <path
            ref={pathRef}
            d="M 120 75 C 230 25, 290 155, 390 125 C 490 95, 560 40, 680 75"
            fill="none"
            stroke="url(#riverGrad)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {RIVER_STOPS.map((stop) => {
            const isActive = stop.id === activeStop;
            return (
              <g
                key={stop.id}
                onClick={() => setActiveStop(stop.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveStop(stop.id);
                  }
                }}
              >
                <circle
                  cx={stop.cx}
                  cy={stop.cy}
                  r={isActive ? 16 : 11}
                  fill={isActive ? '#FFC857' : '#0F766E'}
                  stroke="#FFF8EC"
                  strokeWidth="3"
                />
                <text
                  x={stop.cx}
                  y={stop.cy + 34}
                  textAnchor="middle"
                  fill="#FFF8EC"
                  fontSize="13"
                  fontWeight={isActive ? '700' : '500'}
                >
                  {isHi ? stop.nameHi : stop.nameEn}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Stop Detail Card */}
      <motion.div
        key={selected.id}
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-4 rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FFC857]">
            <MapPin className="w-3.5 h-3.5" />
            <span>{isHi ? selected.tagHi : selected.tagEn}</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-white">
            {isHi ? selected.nameHi : selected.nameEn}
          </h3>
          <p className="text-xs sm:text-sm text-[#FFF8EC]/85 leading-relaxed max-w-2xl">
            {isHi ? selected.descHi : selected.descEn}
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F28C28]/20 border border-[#F28C28]/40 text-[#FFC857] text-xs font-semibold shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isHi ? 'गोदावरी तीर्थ' : 'Godavari Tirth'}</span>
        </div>
      </motion.div>
    </section>
  );
};
