'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { MOBILE_NAV_LINKS, NAV_CTAS, NAV_ITEMS } from '@/config/navigation';
import { SITE_CONFIG } from '@/config/site';
import { THEME_CONFIG } from '@/config/theme';
import { useAdaptiveGlass } from '@/hooks/useAdaptiveGlass';
import { ContactModal } from '@/components/modals';
import { BrnndLogo } from './BrnndLogo';

export function Navbar() {
  const pathname = usePathname();
  const glassMode = useAdaptiveGlass('site-header', pathname);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpenMenu(null);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-50 w-full border-b ${glassMode}`}
      >
        <div
          className={`w-full px-4 sm:px-6 lg:px-8 ${THEME_CONFIG.layout.headerHeightClass} flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4`}
        >
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 justify-self-start group">
            <BrnndLogo className="w-7 h-7 transition-transform duration-300 group-hover:scale-105" />
            <span className="hdr-wordmark text-[20px] font-display font-extrabold tracking-tight transition-colors">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* True Center: Pill Navigation */}
          <nav
            className="hdr-pill hidden lg:flex items-center gap-1 justify-self-center text-ink rounded-full px-3 py-1.5 transition-all"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              if (!item.dropdown && item.href) {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                      isActive ? 'text-brand bg-brand-soft' : 'hover:bg-brand-soft hover:text-brand'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openMenu === item.id;
              return (
                <div key={item.id} className="relative" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpen ? null : item.id)}
                    className="flex items-center gap-1 px-4 py-2 rounded-full text-[13.5px] font-semibold hover:bg-brand-soft hover:text-brand transition-colors whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-60 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && item.dropdown && (
                    <div
                      className={`absolute ${
                        item.align === 'right' ? 'right-0' : 'left-0'
                      } top-full mt-3 w-60 rounded-2xl bg-white text-ink border border-gray-100 shadow-2xl p-2 z-50`}
                    >
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setOpenMenu(null)}
                          className="block px-3.5 py-2.5 rounded-xl hover:bg-brand-soft"
                        >
                          <div className="text-[13px] font-bold">{sub.label}</div>
                          {sub.description && (
                            <div className="text-[11.5px] text-ink-muted">{sub.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Far Right: CTAs */}
          <div className="flex items-center gap-2.5 sm:gap-3 justify-self-end">
            <Link
              href={NAV_CTAS.secondary.href}
              className="hdr-outline-btn hidden sm:inline-flex items-center justify-center border text-[13.5px] font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
            >
              {NAV_CTAS.secondary.label}
            </Link>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="inline-flex items-center gap-2.5 bg-brand-lime hover:bg-brand-limeHover text-brand-midnight text-[13px] sm:text-[13.5px] font-bold pl-2.5 pr-4 sm:pr-5 py-2 rounded-full transition-all hover:-translate-y-0.5 shrink-0 whitespace-nowrap"
            >
              <span className="w-6 h-6 rounded-full bg-brand-midnight text-brand-lime flex items-center justify-center text-[12px] shrink-0">
                ›
              </span>
              <span>{NAV_CTAS.primary.label}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-black/10 bg-white/95 backdrop-blur-md text-ink px-5 pb-6 pt-3 space-y-1 shadow-xl">
            {MOBILE_NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 px-3 rounded-xl text-[15.5px] font-semibold hover:bg-brand-soft hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
              <Link
                href={NAV_CTAS.secondary.href}
                onClick={() => setMobileOpen(false)}
                className="w-full text-center border border-gray-300 text-ink text-[14px] font-semibold py-2.5 rounded-full"
              >
                {NAV_CTAS.secondary.label}
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setContactOpen(true);
                }}
                className="w-full bg-brand-lime text-brand-midnight text-[14px] font-bold py-2.5 rounded-full"
              >
                {NAV_CTAS.primary.label}
              </button>
            </div>
          </div>
        )}
      </header>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
