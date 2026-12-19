'use client';

import Link from 'next/link';
import { COOKIE_CONFIG } from '@/config/cookies';
import { FOOTER_COLUMNS, FOOTER_LEGAL_LINKS, FOOTER_SOCIALS } from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';
import { THEME_CONFIG } from '@/config/theme';
import { useCookieConsent } from '@/components/cookies';
import { BrnndLogo } from './BrnndLogo';

function SocialIcon({ label }: { label: string }) {
  switch (label.toLowerCase()) {
    case 'x':
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    default:
      return <span className="text-[13px] font-bold">{label}</span>;
  }
}

export function Footer() {
  const { openSettings } = useCookieConsent();
  const { darkBg, faviconBg } = THEME_CONFIG.colors;

  return (
    <div
      className="bg-white"
      style={{ padding: `${THEME_CONFIG.layout.footerOuterFramePx}px` }}
    >
      <footer className="relative overflow-hidden w-full rounded-[18px] sm:rounded-[22px] text-brand-darkbg bg-brand-lime">
        {/* Watermark moved cleanly to bottom-right so social icons sit on solid lime */}
        <svg
          className="pointer-events-none select-none absolute -bottom-24 -right-12 w-[340px] h-[340px] opacity-[0.045]"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="23.4" height="23.4" fill={darkBg} />
          <path d="M24.6 0H36.3A11.7 11.7 0 0 1 36.3 23.4H24.6V0Z" fill={darkBg} />
          <circle cx="11.7" cy="36.3" r="11.7" fill={darkBg} />
          <path d="M24.6 24.6H36.3A11.7 11.7 0 0 1 36.3 48H24.6V24.6Z" fill={darkBg} />
        </svg>

        <div className="relative max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pt-9 sm:pt-11 pb-6 sm:pb-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 sm:pb-10">
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-[20px] sm:text-[22px] font-display font-bold tracking-tight text-brand-darkbg">
                Stay in touch
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-brand-darkbg">
                {FOOTER_SOCIALS.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-brand-darkbg/10 hover:text-brand transition-colors"
                  >
                    <SocialIcon label={social.label} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-[12.5px]">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading} className="space-y-2.5">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-brand">
                    {col.heading}
                  </div>
                  <ul className="space-y-1.5 text-brand-darkbg/80 font-medium">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="hover:text-brand-darkbg hover:underline">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="py-4 border-t border-brand-darkbg/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <Link href="/" className="inline-flex items-center gap-2 text-brand-darkbg">
                <span
                  className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                  style={{ backgroundColor: faviconBg }}
                >
                  <BrnndLogo className="w-4 h-4" />
                </span>
                <span className="font-display font-extrabold text-[17px] tracking-tight">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <span className="text-brand-darkbg/60 font-medium">
                {SITE_CONFIG.legalName}  All rights reserved  ©{SITE_CONFIG.copyrightYear}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-brand-darkbg/65 font-medium">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <Link key={link.label} href={link.href} className="hover:text-brand-darkbg">
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={openSettings}
                className="hover:text-brand-darkbg underline underline-offset-2 cursor-pointer"
              >
                {COOKIE_CONFIG.modal.footerTriggerLabel}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
