import { HOME_CONFIG } from '@/config/home';
import { SectionBadge } from '@/components/ui';

export function AboutSnapshotSection() {
  const { aboutSnapshot } = HOME_CONFIG;

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="max-w-[760px] space-y-4 mb-10 sm:mb-12">
          <SectionBadge>{aboutSnapshot.badge}</SectionBadge>
          <h2 className="text-[28px] sm:text-[40px] lg:text-[44px] font-display font-extrabold tracking-[-0.025em] leading-[1.14] text-ink">
            {aboutSnapshot.headlineLine1}
            <br />
            <span className="text-brand">{aboutSnapshot.headlineHighlight}</span>
            {aboutSnapshot.headlineEnd}
          </h2>
          <p className="text-[15px] sm:text-[15.5px] leading-[1.65] text-ink-muted max-w-[660px]">
            {aboutSnapshot.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          <div className="lg:col-span-6">
            <div className="rounded-[22px] overflow-hidden bg-gray-100 h-full min-h-[260px] sm:min-h-[340px]">
              <img
                src={aboutSnapshot.image.src}
                alt={aboutSnapshot.image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
            {aboutSnapshot.stats.map((st) => (
              <div
                key={st.label}
                className="rounded-[18px] border border-gray-200 bg-white p-5 sm:p-7 flex flex-col justify-between gap-4 hover:border-brand/50 transition-colors"
              >
                <span className="text-[30px] sm:text-[40px] font-display font-bold tracking-tight text-ink">
                  {st.value}
                </span>
                <p className="text-[11.5px] sm:text-[13px] font-semibold uppercase tracking-wide text-ink-muted">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
