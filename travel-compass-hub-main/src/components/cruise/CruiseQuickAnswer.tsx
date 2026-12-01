import { useEffect, useRef, useState } from 'react';

interface StatItem {
  target?: number;
  suffix?: string;
  staticValue?: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 15, suffix: '+', label: 'years planning trips (since 2010)' },
  { target: 7, label: 'cruise lines covered' },
  { staticValue: '4.9★', label: 'from 154 Google reviews' },
  { target: 10, label: 'min to a custom quote' },
];

const AnimatedCounter = ({ target, suffix = '', staticValue }: Omit<StatItem, 'label'>) => {
  const [display, setDisplay] = useState<string>(
    staticValue ?? `${target ?? 0}${suffix}`
  );
  const ref = useRef<HTMLElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (staticValue || target === undefined || hasAnimated.current) return;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        let current = 0;
        const step = Math.max(1, Math.ceil(target / 24));
        const timer = window.setInterval(() => {
          current += step;
          if (current >= target) {
            setDisplay(`${target}${suffix}`);
            window.clearInterval(timer);
          } else {
            setDisplay(`${current}${suffix}`);
          }
        }, 30);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, staticValue]);

  return (
    <b ref={ref} className="block font-bricolage text-4xl font-extrabold text-[#1d1b3a]">
      {display}
    </b>
  );
};

const CruiseQuickAnswer = () => {
  return (
    <section className="cruise-section" aria-labelledby="what-is-cruise">
      <div className="cruise-wrap">
        <span className="cruise-eyebrow">Quick answer</span>
        <h2
          id="what-is-cruise"
          className="text-3xl sm:text-5xl font-extrabold mb-4 text-[#1d1b3a]"
        >
          What is a <span className="cruise-grad">cruise holiday</span>?
        </h2>
        <p className="text-[#6b6a85] max-w-[680px] text-lg leading-relaxed">
          A cruise is a stay on a ship that sails to multiple destinations, with accommodation,
          meals, shows and activities built in. You unpack once and wake up in a new port. It
          suits families, honeymooners, seniors and anyone who wants a stress-free break.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="cruise-stat">
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                staticValue={stat.staticValue}
              />
              <span className="text-sm text-[#6b6a85]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CruiseQuickAnswer;
