const STEPS = [
  { num: 1, title: 'Tell us the vibe', desc: 'Who, where, when and budget.' },
  { num: 2, title: 'Get a custom quote', desc: 'Shortlisted ships and cabins in about 10 minutes.' },
  { num: 3, title: 'Sort the paperwork', desc: 'Passport, visa and documents guidance.' },
  { num: 4, title: 'Sail with support', desc: 'Port connections and help during travel.' },
];

const SCENES = [
  {
    emoji: '🎢',
    title: 'Adventure & activities',
    desc: 'Water slides, pools, live shows and games.',
    bg: 'linear-gradient(160deg, #d9f4ff, #7be8c4)',
  },
  {
    emoji: '🌅',
    title: 'Relaxation & sunsets',
    desc: 'Cocktails, spa time and golden-hour decks.',
    bg: 'linear-gradient(160deg, #ffd166, #ff6fae)',
  },
  {
    emoji: '🍽️',
    title: 'Food everywhere',
    desc: 'Buffets, themed dinners and late-night bites.',
    bg: 'linear-gradient(160deg, #e9e0ff, #6fd3ff)',
  },
];

const COMPARE_ROWS = [
  { label: 'Hotel changes', cruise: 'None, unpack once', land: 'Several' },
  { label: 'Meals', cruise: 'Main meals usually included', land: 'Often paid separately' },
  { label: 'Entertainment', cruise: 'Shows, pools, kids’ clubs onboard', land: 'Tickets extra' },
  { label: 'Destinations', cruise: 'Multiple ports in one trip', land: 'Depends on transport' },
  { label: 'Best for', cruise: 'Families, couples, seniors, first-timers', land: 'Deep single-city exploring' },
];

const CRUISE_LINES = [
  { name: 'Cordelia Cruises', desc: 'Made for Indian travellers, popular for short domestic sailings.' },
  { name: 'Royal Caribbean & Celebrity', desc: 'Large ships with big activity lineups, Asia and beyond.' },
  { name: 'MSC & Costa', desc: 'Family-friendly international sailings with value options.' },
  { name: 'Norwegian & Princess', desc: 'Flexible dining, longer voyages and scenic routes.' },
];

const CruiseCompareAndExperience = () => {
  return (
    <>
      {/* 4-Step Planning Flow */}
      <section className="cruise-section" aria-labelledby="voyage-steps-heading">
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Zero stress</span>
          <h2 id="voyage-steps-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            How we plan your <span className="cruise-grad">voyage</span>
          </h2>
          <p className="text-[#6b6a85] max-w-[620px] text-lg">
            From Raipur, Bhilai, Durg or anywhere in India. We handle the route, the port and the paperwork.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-11">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white border-2 border-[#1d1b3a] rounded-[28px] p-6 pt-8 relative shadow-[5px_5px_0_#1d1b3a]"
              >
                <span
                  className="absolute -top-4 left-5 w-9 h-9 rounded-full bg-[#ff6fae] border-2 border-[#1d1b3a] grid place-items-center font-extrabold text-[#1d1b3a]"
                  aria-hidden="true"
                >
                  {step.num}
                </span>
                <h3 className="text-xl font-bold mb-1.5 text-[#1d1b3a]">{step.title}</h3>
                <p className="text-[#3d3b5c] text-sm sm:text-base">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onboard Playground */}
      <section className="cruise-section pt-0" aria-labelledby="onboard-heading">
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">On board</span>
          <h2 id="onboard-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Your ship is the <span className="cruise-grad">playground</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-9">
            {SCENES.map((scene) => (
              <div
                key={scene.title}
                className="group min-h-[260px] border-2 border-[#1d1b3a] rounded-[28px] p-6 flex flex-col justify-end relative overflow-hidden shadow-[5px_5px_0_#1d1b3a]"
                style={{ background: scene.bg }}
              >
                <span
                  className="absolute top-2.5 right-4 text-[5rem] leading-none transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12 select-none"
                  aria-hidden="true"
                >
                  {scene.emoji}
                </span>
                <h3 className="text-2xl font-bold text-[#1d1b3a] relative z-10">{scene.title}</h3>
                <p className="text-[#1d1b3a]/90 relative z-10 mt-1">{scene.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cruise vs Land Trip */}
      <section id="compare" className="cruise-section pb-6" aria-labelledby="compare-heading">
        <div className="cruise-wrap">
          <span className="cruise-eyebrow">Cruise vs land trip</span>
          <h2 id="compare-heading" className="text-3xl sm:text-5xl font-extrabold mb-3">
            Is a cruise <span className="cruise-grad">worth it</span>?
          </h2>

          <div className="bg-[#fff3c4] border-2 border-[#1d1b3a] rounded-[28px] p-6 sm:p-7 shadow-[6px_6px_0_#1d1b3a] mt-6">
            <strong className="font-bricolage text-lg text-[#1d1b3a]">Short answer:</strong>{' '}
            <span className="text-[#1d1b3a]">
              Yes, if you want stay, meals, entertainment and multiple destinations in one booking with no
              repeated packing or hotel changes. Compare your total trip cost, not just the ticket price.
            </span>
          </div>

          <div className="overflow-x-auto mt-7 border-2 border-[#1d1b3a] rounded-[28px] bg-white shadow-[5px_5px_0_#1d1b3a]">
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr className="bg-[#b79cff] font-bricolage text-[#1d1b3a]">
                  <th className="py-3.5 px-5 text-left font-bold">What you get</th>
                  <th className="py-3.5 px-5 text-left font-bold">Cruise holiday</th>
                  <th className="py-3.5 px-5 text-left font-bold">Typical land tour</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-t-2 border-[#1d1b3a]/10 text-[#1d1b3a]">
                    <td className="py-3.5 px-5 font-semibold">{row.label}</td>
                    <td className="py-3.5 px-5">{row.cruise}</td>
                    <td className="py-3.5 px-5 text-[#6b6a85]">{row.land}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-11 text-2xl sm:text-3xl font-bold text-[#1d1b3a]">
            Which cruise line suits you?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {CRUISE_LINES.map((line) => (
              <div
                key={line.name}
                className="border-2 border-[#1d1b3a] rounded-[22px] p-5 bg-white transition-all duration-200 hover:-translate-y-1.5 hover:bg-[#7be8c4] shadow-[4px_4px_0_#1d1b3a]"
              >
                <b className="block font-bricolage text-lg text-[#1d1b3a] mb-1">{line.name}</b>
                <span className="text-sm text-[#3d3b5c]">{line.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CruiseCompareAndExperience;
