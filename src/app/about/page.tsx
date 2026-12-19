import { ABOUT_CONFIG, LEADERS, PROCESS_STEPS } from '@/config/about';
import { SectionBadge } from '@/components/ui';

export default function AboutPage() {
  const { hero, roots, processHeading } = ABOUT_CONFIG;

  return (
    <>
      <section className="relative bg-brand-darkbg text-white py-16 sm:py-24 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src={hero.bgImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-darkbg via-brand-darkbg/85 to-brand-darkbg/50" />
        <div className="relative max-w-[1240px] mx-auto px-4 sm:px-8 space-y-6">
          <SectionBadge variant="lime">{hero.badge}</SectionBadge>
          <h1 className="text-[36px] sm:text-[54px] lg:text-[64px] font-display font-extrabold leading-[1.06] tracking-[-0.03em] max-w-[780px]">
            {hero.headlinePrefix}
            <span className="text-brand-lime">{hero.headlineHighlight}</span>
          </h1>
          <p className="text-[15.5px] sm:text-[17px] text-white/75 max-w-[600px] leading-[1.65]">
            {hero.description}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#0B0E0C] text-white border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="text-center max-w-[680px] mx-auto space-y-4 mb-12">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
              {roots.badge}
            </div>
            <h2 className="text-[30px] sm:text-[44px] font-display font-extrabold leading-[1.12]">
              <span className="text-brand-lime">{roots.headlineHighlight}</span>
              {roots.headlineEnd}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 max-w-[980px] mx-auto">
            {LEADERS.map((l) => (
              <div key={l.name} className="text-center space-y-3">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-white/5">
                  <img src={l.img} alt={l.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-[17px] font-display font-bold">{l.name}</div>
                <div className="text-[13px] text-white/55">{l.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-brand-darkbg text-white border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 space-y-10">
          <h2 className="text-[30px] sm:text-[46px] font-display font-extrabold leading-[1.1] max-w-[680px]">
            {processHeading}
          </h2>
          <div className="space-y-8 max-w-[780px]">
            {PROCESS_STEPS.map((st) => (
              <div key={st.n} className="flex gap-5 items-start">
                <span className="w-9 h-9 rounded-full bg-white/10 border border-white/15 text-brand-lime text-[13px] font-bold flex items-center justify-center shrink-0">
                  {st.n}
                </span>
                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-bold uppercase tracking-widest text-brand-lime">
                    {st.tag}
                  </div>
                  <h3 className="text-[22px] font-display font-bold">{st.title}</h3>
                  <p className="text-[14.5px] text-white/65 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
