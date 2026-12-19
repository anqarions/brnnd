import type { StatItem } from '@/types';

/**
 * Single source of truth for the Contact page copy, response stats, and brief tags.
 */
export const CONTACT_CONFIG = {
  badge: '[ CONTACT ]',
  title: 'Tell us about the brand you’re building.',
  description:
    'Every inquiry is read by a partner. We reply within one business day — usually faster.',
  stats: [
    { value: '<24h', label: 'First Reply' },
    { value: '1 wk', label: 'To Proposal' },
    { value: '97%', label: 'Founder NPS' },
    { value: '42', label: 'Brands in 2025' },
  ] satisfies StatItem[],
  form: {
    badge: '[ START A PROJECT ]',
    headlinePrefix: 'Tell us what you’re ',
    headlineHighlight: 'making.',
    description:
      'A few details is plenty. We’ll come back with specific questions, not a generic discovery deck.',
    tags: ['Brand Strategy', 'Website', 'Design System', 'Social System', 'Rebrand', 'Other'],
    defaultTag: 'Brand Strategy',
    submitLabel: 'Send brief →',
    successMessage: 'Brief received! Partners reply within 24h.',
  },
} as const;
