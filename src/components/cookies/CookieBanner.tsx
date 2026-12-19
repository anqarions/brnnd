'use client';

import { Cookie } from 'lucide-react';
import { COOKIE_CONFIG } from '@/config/cookies';
import { useCookieConsent } from './CookieConsentProvider';

export function CookieBanner() {
  const { bannerVisible, acceptAll, rejectNonEssential, openSettings } = useCookieConsent();

  if (!bannerVisible) return null;

  const { banner } = COOKIE_CONFIG;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-[55] w-[calc(100vw-2rem)] max-w-[390px]"
    >
      <div className="rounded-2xl border border-gray-200 bg-white/95 backdrop-blur-md p-5 shadow-[0_20px_50px_-14px_rgba(9,18,14,0.24)] space-y-4">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
            <Cookie className="w-4.5 h-4.5" />
          </span>
          <div className="space-y-1">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-brand">
              {banner.badge}
            </div>
            <h2 className="text-[15.5px] font-display font-bold text-ink">{banner.title}</h2>
            <p className="text-[12.5px] leading-[1.55] text-ink-muted">{banner.description}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={rejectNonEssential}
              className="w-full px-3.5 py-2.5 rounded-full text-[12.5px] font-semibold text-ink bg-stone-paper hover:bg-gray-200 transition-colors"
            >
              {banner.rejectAllLabel}
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="w-full px-3.5 py-2.5 rounded-full text-[12.5px] font-bold bg-brand-lime hover:bg-brand-limeHover text-brand-darkbg transition-colors"
            >
              {banner.acceptAllLabel}
            </button>
          </div>
          <button
            type="button"
            onClick={openSettings}
            className="w-full px-3.5 py-2 rounded-full text-[12.5px] font-semibold text-ink border border-gray-200 hover:border-brand hover:text-brand transition-colors"
          >
            {banner.customizeLabel}
          </button>
        </div>
      </div>
    </aside>
  );
}
