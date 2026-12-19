'use client';

import { useState } from 'react';
import { HOME_CONFIG, TESTIMONIALS } from '@/config/home';
import { SectionBadge } from '@/components/ui';

export function TestimonialsSection() {
  const [offset, setOffset] = useState(0);
  const { testimonialsSection } = HOME_CONFIG;

  const visible = [0, 1, 2].map((i) => TESTIMONIALS[(offset + i) % TESTIMONIALS.length]);

  return (
    <section className="py-14 sm:py-20 bg-[#FAFAFC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5 max-w-[650px]">
            <SectionBadge variant="plain">{testimonialsSection.badge}</SectionBadge>
            <h2 className="text-[28px] sm:text-[40px] font-display font-extrabold tracking-[-0.025em] leading-[1.12] text-ink">
              {testimonialsSection.headlinePrefix}
              <span className="text-brand">{testimonialsSection.headlineHighlight}</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setOffset((offset - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:border-brand hover:text-brand flex items-center justify-center"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => setOffset((offset + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:border-brand hover:text-brand flex items-center justify-center"
            >
              ›
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visible.map((t) => (
            <article
              key={t.name}
              className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 flex flex-col justify-between gap-7 min-h-[260px] shadow-sm hover:border-brand/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block text-[10.5px] font-semibold uppercase tracking-wider bg-brand-soft text-brand rounded-md px-2.5 py-1">
                    {testimonialsSection.storyBadge}
                  </span>
                  <span className="text-brand text-[13px] tracking-widest">
                    {testimonialsSection.stars}
                  </span>
                </div>
                <p className="text-[14.5px] sm:text-[15px] leading-[1.68] text-ink/85">
                  “{t.quote}”
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-brand-soft"
                />
                <div>
                  <div className="text-[14px] font-display font-bold text-ink">{t.name}</div>
                  <div className="text-[12px] text-ink-muted">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
