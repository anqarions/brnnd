'use client';

import { X } from 'lucide-react';
import type { CaseStudy } from '@/types';

export function CaseStudyModal({
  item,
  onClose,
  onStartProject,
}: {
  item: CaseStudy | null;
  onClose: () => void;
  onStartProject: (title: string) => void;
}) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-[680px] w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-gray-100 shrink-0">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-ink flex items-center justify-center shadow"
          >
            <X className="w-4 h-4" />
          </button>
          <span className="absolute bottom-4 left-4 bg-brand-darkbg/85 text-brand-lime text-[11px] font-semibold px-3 py-1 rounded-md uppercase tracking-wide">
            {item.sector}
          </span>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
          <h3 className="text-[24px] sm:text-[30px] font-display font-extrabold text-ink tracking-tight">
            {item.title}
          </h3>
          <p className="text-[14.5px] sm:text-[15px] leading-[1.68] text-ink-muted">{item.fullDesc}</p>
          <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100">
            {item.metrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="text-[20px] sm:text-[24px] font-display font-extrabold text-brand">
                  {m.value}
                </div>
                <div className="text-[11.5px] text-ink-muted">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject(`Similar to: ${item.title}`);
              }}
              className="bg-brand hover:bg-brand-hover text-white text-[14px] font-semibold px-6 py-3 rounded-lg"
            >
              Build a similar system
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-[13.5px] font-semibold text-ink-muted hover:text-ink px-3 py-2"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
