/**
 * Single source of truth for brand identity, SEO metadata, and contact details.
 * Edit this file to update the site name, title, emails, phone, or studio addresses globally.
 */
export const SITE_CONFIG = {
  name: 'Brnnd',
  legalName: 'Brnnd',
  copyrightYear: '2026',
  title: 'BRNND: Brand Transformation Partner',
  description:
    'The brand partner for ambitious founders. Complete brand systems across strategy, identity, websites and growth.',
  favicon: '/favicon.svg',
  emails: {
    general: 'hello@brnnd.co',
    press: 'press@brnnd.co',
    careers: 'join@brnnd.co',
  },
  phone: '+1 (415) 555 0142',
  studios: [
    { city: 'Brooklyn', address: '68 Jay St, 4F, Brooklyn, NY 11201' },
    { city: 'Lisbon', address: 'R. da Rosa 244, 1200-385 Lisboa' },
  ],
} as const;
