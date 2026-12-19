import { HOME_CONFIG } from '@/config/home';
import { CASE_STUDIES } from '@/config/work';
import { CaseStudyCard, SectionBadge, SplitButton } from '@/components/ui';
import type { CaseStudy } from '@/types';

export function FeaturedWorkSection({
  onSelectCase,
}: {
  onSelectCase: (item: CaseStudy) => void;
}) {
  const { featuredWork } = HOME_CONFIG;

  return (
    <section className="py-14 sm:py-20 bg-[#FAFAFC] border-t border-gray-100">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div className="space-y-2.5 max-w-[650px]">
            <SectionBadge variant="plain">{featuredWork.badge}</SectionBadge>
            <h2 className="text-[28px] sm:text-[40px] font-display font-extrabold tracking-[-0.025em] leading-[1.12] text-ink">
              {featuredWork.headlinePrefix}
              <span className="text-brand">{featuredWork.headlineHighlight}</span>
            </h2>
          </div>
          <SplitButton href="/work" variant="lime">
            {featuredWork.ctaLabel.replace(' →', '')}
          </SplitButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {CASE_STUDIES.slice(0, featuredWork.count).map((cs) => (
            <CaseStudyCard key={cs.id} item={cs} onSelect={onSelectCase} variant="light" />
          ))}
        </div>
      </div>
    </section>
  );
}
