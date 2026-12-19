# Brnnd — Modular Next.js + React Website

A modular Next.js (App Router) + React + TypeScript + Tailwind CSS project where **every piece of content, theme token, navigation menu, and cookie setting lives in its own config module** under `src/config/`.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For production:

```bash
npm run build
npm start
```

## Where to Edit Things (No Hunting Across Files)

| What you want to change | Edit this file |
| --- | --- |
| Brand name, tab title, description, emails, phone, studios | `src/config/site.ts` |
| Brand colors, header height, footer white frame width | `src/config/theme.ts` (and `tailwind.config.ts`) |
| Navbar dropdowns, CTAs, mobile menu, footer columns, socials | `src/config/navigation.ts` |
| Cookie banner copy, categories, policy version, storage key | `src/config/cookies.ts` |
| Home hero, marquee brands, stats, testimonials | `src/config/home.ts` |
| Work page header, filter tabs, all case studies | `src/config/work.ts` |
| Services accordion items | `src/config/services.ts` |
| About hero, leadership team, process steps | `src/config/about.ts` |
| Insights essays | `src/config/insights.ts` |
| Contact page header, stats, form tags | `src/config/contact.ts` |

## Folder Structure

```text
src/
├── app/                     # Next.js App Router pages (/, /work, /about, /insights, /contact)
├── config/                  # Single-source-of-truth content & settings modules
├── components/
│   ├── cookies/             # CookieConsentProvider, CookieBanner, CookieSettingsModal
│   ├── layout/              # BrnndLogo, Navbar (adaptive Liquid Glass), Footer
│   ├── modals/              # CaseStudyModal, ContactModal
│   ├── sections/home/       # Individual Home page sections
│   └── ui/                  # Reusable primitives (SectionBadge, CaseStudyCard)
├── hooks/                   # useAdaptiveGlass luminance detection hook
└── types/                   # Shared TypeScript interfaces
```

## Cookie Consent Hook

Wrap any optional analytics or marketing scripts with `useCookieConsent()` inside client components:

```tsx
'use client';
import { useCookieConsent } from '@/components/cookies';

export function AnalyticsLoader() {
  const { consent } = useCookieConsent();
  if (!consent?.analytics) return null;
  // Load analytics script here
  return null;
}
```

Bump `policyVersion` in `src/config/cookies.ts` whenever you want returning visitors to re-confirm their cookie choices. Visitors can reopen **Cookie settings** anytime from the footer.
