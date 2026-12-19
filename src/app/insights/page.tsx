'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { INSIGHTS, INSIGHTS_PAGE_CONFIG } from '@/config/insights';
import { SectionBadge } from '@/components/ui';
import type { InsightEssay } from '@/types';

export default function InsightsPage() {
  const [selected, setSelected] = useState<InsightEssay | null>(null);

  return (
    <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 bg-[#FAFAFC] min-h-screen">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-8">
        <div className="space-y-5 max-w-[780px] mb-12">
          <SectionBadge variant="mono">{INSIGHTS_PAGE_CONFIG.badge}</SectionBadge>
          <h1 className="text-[38px] sm:text-[54px] lg:text-[62px] font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-ink">
            {INSIGHTS_PAGE_CONFIG.title}
          </h1>
          <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-ink-muted max-w-[600px]">
            {INSIGHTS_PAGE_CONFIG.description}
          </p>
        </div>

        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {INSIGHTS.map((es) => (
            <article
              key={es.num}
              onClick={() => setSelected(es)}
              className="group py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start cursor-pointer hover:bg-white/80 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
            >
              <div className="md:col-span-1 text-[12px] font-mono text-ink-muted">{es.num}</div>
              <div className="md:col-span-3 text-[11px] font-mono uppercase tracking-wider text-ink-muted leading-relaxed">
                {es.date}
                <br />
                {es.cat}
              </div>
              <div className="md:col-span-8 space-y-2">
                <h3 className="text-[22px] sm:text-[28px] font-display font-extrabold tracking-tight leading-[1.15] text-ink group-hover:text-brand transition-colors">
                  {es.title}
                </h3>
                <p className="text-[14.5px] text-ink-muted">{es.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-[660px] w-full p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto relative space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close essay"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="text-[11px] font-mono uppercase tracking-widest text-brand">
              {selected.num}  {selected.date}  {selected.cat}
            </div>
            <h3 className="text-[26px] sm:text-[34px] font-display font-extrabold text-ink leading-[1.12]">
              {selected.title}
            </h3>
            <div className="space-y-4 text-[15px] leading-[1.75] text-ink/80">
              {selected.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
