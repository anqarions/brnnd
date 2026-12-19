import type { CookieCategoryConfig } from '@/types';

/**
 * Single source of truth for Cookie Consent banner copy, storage keys,
 * policy version (bump version to re-prompt returning visitors), and categories.
 */
export const COOKIE_CONFIG = {
  storageKey: 'brnnd_cookie_consent_v1',
  cookieName: 'brnnd_cookie_consent',
  policyVersion: '1.0',
  maxAgeDays: 180,
  banner: {
    badge: 'COOKIE SETTINGS',
    title: 'We respect your privacy',
    description:
      'We use essential cookies to keep this site running smoothly and optional cookies to understand traffic and improve your experience. You can accept all, reject non-essential, or choose your preferences.',
    acceptAllLabel: 'Accept all',
    rejectAllLabel: 'Reject non-essential',
    customizeLabel: 'Customize settings',
  },
  modal: {
    title: 'Cookie preferences',
    subtitle:
      'Manage which cookies Brnnd may use on your browser. Your choices are saved locally and can be updated anytime from the footer.',
    saveLabel: 'Save preferences',
    acceptAllLabel: 'Accept all',
    rejectAllLabel: 'Reject non-essential',
    alwaysActiveLabel: 'Always active',
    footerTriggerLabel: 'Cookie settings',
  },
  categories: [
    {
      id: 'essential',
      title: 'Essential cookies',
      description:
        'Required for core site functionality such as navigation, form security, and remembering your cookie preferences.',
      required: true,
      defaultEnabled: true,
      examples: 'Session state, consent preference storage',
    },
    {
      id: 'preferences',
      title: 'Preferences & functional',
      description:
        'Remembers optional UI choices such as your preferred filter views or dismissed announcements across visits.',
      required: false,
      defaultEnabled: true,
      examples: 'Saved filters, UI display settings',
    },
    {
      id: 'analytics',
      title: 'Analytics & performance',
      description:
        'Helps us understand how visitors use pages and case studies so we can improve speed, clarity, and layout.',
      required: false,
      defaultEnabled: false,
      examples: 'Pageview metrics, load performance',
    },
    {
      id: 'marketing',
      title: 'Marketing & personalization',
      description:
        'Used to measure campaign effectiveness and deliver relevant brand strategy updates when you opt in.',
      required: false,
      defaultEnabled: false,
      examples: 'Campaign attribution, referral tracking',
    },
  ] satisfies CookieCategoryConfig[],
} as const;
