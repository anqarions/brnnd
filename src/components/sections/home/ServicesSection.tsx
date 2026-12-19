'use client';

import { useState } from 'react';
import { HOME_CONFIG } from '@/config/home';
import { SERVICES } from '@/config/services';
import { SectionBadge } from '@/components/ui';

export function ServicesSection({ onInquire }: { onInquire: (serviceTitle: string) => void }) {
  const [openService, setOpenService] = useState(0);
  const { servicesSection } = HOME_CONFIG;

  return (
    <section id="services" className="py-14 sm:py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="max-w-[700px] space-y-3 mb-10">
          <SectionBadge>{servicesSection.badge}</SectionBadge>
          <h2 className="text-[28px] sm:text-[40px] font-display font-extrabold tracking-[-0.025em] leading-[1.14] text-ink">
            {servicesSection.headlinePrefix}
            <span className="text-brand">{servicesSection.headlineHighlight}</span>
          </h2>
        </div>

        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {SERVICES.map((svc, idx) => {
            const isOpen = openService === idx;
            return (
              <div
                key={svc.num}
                className={`transition-colors duration-300 ${
                  isOpen ? 'bg-brand-soft/40' : 'bg-white hover:bg-gray-50/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenService(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 sm:py-7 px-3 sm:px-5 flex items-start sm:items-center gap-4 sm:gap-10 text-left cursor-pointer"
                >
                  <span
                    className={`text-[14px] font-bold tabular-nums w-7 shrink-0 transition-colors duration-300 ${
                      isOpen ? 'text-brand' : 'text-ink/80'
                    }`}
                  >
                    {svc.num}
                  </span>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-center">
                    <span className="md:col-span-5 text-[18px] sm:text-[21px] font-display font-bold tracking-tight text-ink">
                      {svc.title}
                    </span>
                    <span className="md:col-span-7 text-[14px] leading-[1.6] text-ink-muted">
                      {svc.desc}
                    </span>
                  </div>
                  <span
                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 text-[18px] transition-all duration-300 ${
                      isOpen
                        ? 'border-brand bg-brand text-brand-lime rotate-45'
                        : 'border-gray-200 text-ink rotate-0'
                    }`}
                  >
                    +
                  </span>
                </button>

                <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="px-3 sm:px-5 pb-6 sm:pl-[84px]">
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-200/70">
                        <div className="flex flex-wrap gap-2">
                          {svc.deliverables.map((d) => (
                            <span
                              key={d}
                              className="text-[12px] font-medium bg-white border border-gray-200 text-ink/80 px-3 py-1 rounded-full"
                            >
                              {d}
                            </span>
                          ))}
                          <span className="text-[12px] font-semibold text-brand px-2">
                            Typ. {svc.timeline}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onInquire(svc.title)}
                          className="text-[13px] font-semibold text-brand hover:underline"
                        >
                          Inquire →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
