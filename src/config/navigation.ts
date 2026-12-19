import type { FooterColumn, NavItem, SocialLink } from '@/types';

/**
 * Single source of truth for header navigation, mobile drawer links,
 * footer columns, social links, and legal links.
 */
export const NAV_ITEMS: NavItem[] = [
  {
    id: 'services',
    label: 'Services',
    align: 'left',
    dropdown: [
      {
        label: 'Brand Strategy & Identity',
        description: 'Positioning, visual identity & systems',
        href: '/#services',
      },
      {
        label: 'Digital Websites & UI/UX',
        description: 'Conversion-led web & product design',
        href: '/#services',
      },
      {
        label: 'Growth & Launch Campaigns',
        description: 'Social systems & launch creative',
        href: '/#services',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    align: 'left',
    dropdown: [
      { label: 'Zambic ↗', href: '/work' },
      { label: 'Ropimo ↗', href: '/work' },
      { label: 'Formline', href: '/work' },
    ],
  },
  {
    id: 'work',
    label: 'Our work',
    href: '/work',
  },
  {
    id: 'why',
    label: 'Why us',
    align: 'right',
    dropdown: [
      { label: 'About Brnnd & Team', href: '/about' },
      { label: 'Insights & Essays', href: '/insights' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
];

export const NAV_CTAS = {
  secondary: { label: 'Talk to us', href: '/contact' },
  primary: { label: 'Book a demo' },
} as const;

export const MOBILE_NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Products', href: '/work' },
  { label: 'Our work', href: '/work' },
  { label: 'Why us', href: '/about' },
  { label: 'Insights', href: '/insights' },
];

export const FOOTER_SOCIALS: SocialLink[] = [
  { label: 'X', shortLabel: '𝕏', href: '/contact' },
  { label: 'LinkedIn', shortLabel: 'in', href: '/contact' },
  { label: 'Instagram', shortLabel: 'IG', href: '/contact' },
  { label: 'YouTube', shortLabel: 'YT', href: '/contact' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'SERVICES',
    links: [
      { label: 'Brand Strategy', href: '/#services' },
      { label: 'Visual Identity', href: '/#services' },
      { label: 'Websites & UI/UX', href: '/#services' },
      { label: 'Growth Campaigns', href: '/#services' },
    ],
  },
  {
    heading: 'PRODUCTS',
    links: [
      { label: 'Zambic', href: '/work' },
      { label: 'Ropimo', href: '/work' },
      { label: 'Formline', href: '/work' },
    ],
  },
  {
    heading: 'SOLUTIONS',
    links: [
      { label: 'Ambitious Founders', href: '/work' },
      { label: 'Growth Startups', href: '/work' },
      { label: 'Enterprise Brands', href: '/work' },
    ],
  },
  {
    heading: 'COMPANY',
    links: [
      { label: 'Case studies', href: '/work' },
      { label: 'Insights', href: '/insights' },
      { label: 'Why us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy policy', href: '/contact' },
  { label: 'Terms & conditions', href: '/contact' },
  { label: 'Cookie policy', href: '/contact' },
];
