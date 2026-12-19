'use client';

import { useState } from 'react';
import { CASE_STUDIES, WORK_PAGE_CONFIG } from '@/config/work';
import { CaseStudyCard, SectionBadge } from '@/components/ui';
import { CaseStudyModal, ContactModal } from '@/components/modals';
import type { CaseStudy } from '@/types';

export default function WorkPage() {
  const [filter, setFilter] = useState<string>(WORK_PAGE_CONFIG.categories[0]);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [contactTitle, setContactTitle] = useState<string | null>(null);

  const items =
    filter === WORK_PAGE_CONFIG.categories[0]
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === filter);

  return (
    <>
      <section className="pt-12 pb-10 sm:pt-16 sm:pb-14 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
          <div className="max-w-[820px] space-y-5">
            <SectionBadge variant="mono">{WORK_PAGE_CONFIG.badge}</SectionBadge>
            <h1 className="text-[36px] sm:text-[52px] lg:text-[62px] font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-ink">
              {WORK_PAGE_CONFIG.title}
            </h1>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-ink-muted max-w-[650px]">
              {WORK_PAGE_CONFIG.description}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {WORK_PAGE_CONFIG.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-[12.5px] font-semibold transition-colors ${
                  filter === cat
                    ? 'bg-brand-darkbg text-white'
                    : 'bg-stone-paper text-ink/80 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-darkbg grid grid-cols-1 md:grid-cols-2">
        {items.map((cs) => (
          <CaseStudyCard key={cs.id} item={cs} onSelect={setActiveCase} variant="poster" />
        ))}
      </section>

      <CaseStudyModal
        item={activeCase}
        onClose={() => setActiveCase(null)}
        onStartProject={(t) => setContactTitle(t)}
      />
      <ContactModal
        open={Boolean(contactTitle)}
        title={contactTitle || 'Start a project'}
        onClose={() => setContactTitle(null)}
      />
    </>
  );
}
