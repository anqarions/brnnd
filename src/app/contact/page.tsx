'use client';

import { useState, type FormEvent } from 'react';
import { CONTACT_CONFIG } from '@/config/contact';
import { SectionBadge, SplitButton } from '@/components/ui';

export default function ContactPage() {
  const { form, stats } = CONTACT_CONFIG;
  const [selectedTags, setSelectedTags] = useState<string[]>([form.defaultTag]);
  const [sent, setSent] = useState(false);

  function toggleTag(t: string) {
    setSelectedTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-stone-paper">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 space-y-12">
          <div className="max-w-[780px] space-y-5">
            <SectionBadge variant="mono">{CONTACT_CONFIG.badge}</SectionBadge>
            <h1 className="text-[38px] sm:text-[54px] lg:text-[64px] font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-ink">
              {CONTACT_CONFIG.title}
            </h1>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-ink-muted max-w-[580px]">
              {CONTACT_CONFIG.description}
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-gray-300/70">
            {stats.map((st) => (
              <div key={st.label}>
                <div className="text-[32px] sm:text-[42px] font-display font-extrabold text-ink">
                  {st.value}
                </div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mt-1">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-brand-darkbg text-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <div className="text-[11px] font-mono tracking-widest text-white/50">{form.badge}</div>
            <h2 className="text-[32px] sm:text-[42px] font-display font-extrabold leading-[1.08]">
              {form.headlinePrefix}
              <span className="text-brand-lime">{form.headlineHighlight}</span>
            </h2>
            <p className="text-[14.5px] text-white/65 leading-relaxed">{form.description}</p>
          </div>
          <div className="lg:col-span-8">
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  required
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-white/25 focus:border-brand-lime py-2.5 text-[15px] text-white focus:outline-none transition-colors"
                />
                <input
                  placeholder="Company"
                  className="w-full bg-transparent border-b border-white/25 focus:border-brand-lime py-2.5 text-[15px] text-white focus:outline-none transition-colors"
                />
                <input
                  required
                  type="email"
                  placeholder="Work email"
                  className="w-full bg-transparent border-b border-white/25 focus:border-brand-lime py-2.5 text-[15px] text-white focus:outline-none transition-colors"
                />
                <input
                  placeholder="Website (optional)"
                  className="w-full bg-transparent border-b border-white/25 focus:border-brand-lime py-2.5 text-[15px] text-white focus:outline-none transition-colors"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {form.tags.map((tag) => {
                  const on = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-4 py-1.5 rounded-full text-[12.5px] border transition-colors ${
                        on
                          ? 'bg-brand-lime text-brand-darkbg border-brand-lime font-bold'
                          : 'border-white/25 text-white/80 hover:border-white'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
              <textarea
                required
                rows={4}
                placeholder="Stage, timeline, current state of the brand..."
                className="w-full bg-transparent border-b border-white/25 focus:border-brand-lime py-2.5 text-[15px] text-white focus:outline-none resize-none transition-colors"
              />
              <div className="flex flex-wrap items-center gap-4">
                <SplitButton type="submit" variant="lime">
                  {form.submitLabel.replace(' →', '')}
                </SplitButton>
                {sent && (
                  <span className="text-[13.5px] text-brand-lime font-medium">
                    {form.successMessage}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
