'use client';

import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { COOKIE_CONFIG } from '@/config/cookies';
import type { CookieCategoryId } from '@/types';
import { useCookieConsent } from './CookieConsentProvider';

type DraftPrefs = Record<Exclude<CookieCategoryId, 'essential'>, boolean>;

function getInitialDraft(): DraftPrefs {
  const byId = Object.fromEntries(COOKIE_CONFIG.categories.map((c) => [c.id, c.defaultEnabled]));
  return {
    preferences: Boolean(byId.preferences),
    analytics: Boolean(byId.analytics),
    marketing: Boolean(byId.marketing),
  };
}

export function CookieSettingsModal() {
  const { consent, settingsOpen, closeSettings, savePreferences, acceptAll, rejectNonEssential } =
    useCookieConsent();
  const [draft, setDraft] = useState<DraftPrefs>(getInitialDraft);

  useEffect(() => {
    if (!settingsOpen) return;
    if (consent) {
      setDraft({
        preferences: consent.preferences,
        analytics: consent.analytics,
        marketing: consent.marketing,
      });
    } else {
      setDraft(getInitialDraft());
    }
  }, [settingsOpen, consent]);

  useEffect(() => {
    if (!settingsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSettings();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [settingsOpen, closeSettings]);

  if (!settingsOpen) return null;

  const { modal, categories } = COOKIE_CONFIG;

  function toggleCategory(id: Exclude<CookieCategoryId, 'essential'>) {
    setDraft((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-settings-title"
      onClick={closeSettings}
    >
      <div
        className="bg-white rounded-3xl max-w-[580px] w-full shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-7 border-b border-gray-100 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <h2 id="cookie-settings-title" className="text-[22px] font-display font-bold text-ink">
                {modal.title}
              </h2>
              <p className="text-[13px] leading-[1.55] text-ink-muted">{modal.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSettings}
            aria-label="Close cookie preferences"
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-4 overflow-y-auto">
          {categories.map((cat) => {
            const isEssential = Boolean(cat.required);
            const checked = isEssential ? true : draft[cat.id as Exclude<CookieCategoryId, 'essential'>];

            return (
              <div
                key={cat.id}
                className="rounded-2xl border border-gray-200 p-4 sm:p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-display font-bold text-ink">{cat.title}</h3>
                    {isEssential && (
                      <span className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-soft text-brand">
                        {modal.alwaysActiveLabel}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] leading-[1.55] text-ink-muted">{cat.description}</p>
                  <p className="text-[11.5px] font-medium text-ink/55">Examples: {cat.examples}</p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  aria-label={`Toggle ${cat.title}`}
                  disabled={isEssential}
                  onClick={() => {
                    if (!isEssential) {
                      toggleCategory(cat.id as Exclude<CookieCategoryId, 'essential'>);
                    }
                  }}
                  className={`relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                    isEssential
                      ? 'bg-brand/40 cursor-not-allowed'
                      : checked
                        ? 'bg-brand cursor-pointer'
                        : 'bg-gray-300 cursor-pointer'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      checked ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="p-5 sm:p-6 bg-[#FAFAFC] border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={rejectNonEssential}
            className="px-4 py-2.5 rounded-full text-[13px] font-semibold text-ink border border-gray-300 hover:border-brand hover:text-brand transition-colors"
          >
            {modal.rejectAllLabel}
          </button>
          <div className="flex flex-wrap items-center gap-2.5 justify-end">
            <button
              type="button"
              onClick={acceptAll}
              className="px-4 py-2.5 rounded-full text-[13px] font-semibold bg-stone-paper hover:bg-gray-200 text-ink transition-colors"
            >
              {modal.acceptAllLabel}
            </button>
            <button
              type="button"
              onClick={() => savePreferences(draft)}
              className="px-5 py-2.5 rounded-full text-[13px] font-bold bg-brand-lime hover:bg-brand-limeHover text-brand-darkbg transition-colors"
            >
              {modal.saveLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
