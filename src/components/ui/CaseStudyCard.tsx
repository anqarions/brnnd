'use client';

import { useState } from 'react';
import type { CaseStudy } from '@/types';

export function CaseStudyCard({
  item,
  onSelect,
  variant = 'light',
}: {
  item: CaseStudy;
  onSelect: (item: CaseStudy) => void;
  variant?: 'light' | 'poster';
}) {
  const [loaded, setLoaded] = useState(false);

  if (variant === 'poster') {
    return (
      <article
        onClick={() => onSelect(item)}
        style={{ backgroundColor: item.bg }}
        className="group p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-8 cursor-pointer min-h-[380px] sm:min-h-[440px] overflow-hidden"
      >
        <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-[16/10] bg-black/20">
          {!loaded && <div className="absolute inset-0 skeleton-shimmer opacity-25" aria-hidden="true" />}
          <img
            src={item.image}
            alt={item.title}
            onLoad={() => setLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
        <div className="flex items-end justify-between gap-4 text-white">
          <div className="space-y-1">
            <div className="text-[10.5px] font-mono tracking-[0.14em] text-white/75 uppercase">
              {item.sector}
            </div>
            <h3 className="text-[30px] sm:text-[38px] font-display font-bold leading-none">
              {item.title} <span className="text-brand-lime font-light">+</span>
            </h3>
          </div>
          <span className="w-10 h-10 rounded-full border border-white/25 group-hover:bg-brand-lime group-hover:text-brand-darkbg group-hover:border-brand-lime flex items-center justify-center transition-all duration-300 shrink-0">
            ↗
          </span>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={() => onSelect(item)}
      className="group bg-white rounded-[22px] border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out cursor-pointer"
    >
      <div className="relative aspect-[16/10] overflow-hidden skeleton-shimmer">
        <img
          src={item.image}
          alt={item.title}
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
      <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-[20px] font-display font-bold text-ink group-hover:text-brand transition-colors duration-300">
            {item.title}
          </h3>
          <p className="text-[12.5px] text-ink-muted mt-0.5">{item.sector}</p>
        </div>
        <span className="text-[13px] font-semibold text-brand shrink-0 transition-transform duration-300 group-hover:translate-x-1">
          Explore →
        </span>
      </div>
    </article>
  );
}
