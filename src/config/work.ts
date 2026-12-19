import type { CaseStudy } from '@/types';

/**
 * Single source of truth for the Work page header, categories, and all case studies.
 * Add or remove an entry in CASE_STUDIES to update both Home and /work automatically.
 */
export const WORK_PAGE_CONFIG = {
  badge: '[ SELECTED WORK  2024 – 2025 ]',
  title: 'Real brand transformations — built for ambitious founders & enterprises.',
  description:
    'Explore our archive of identity systems, custom e-commerce flagships, and digital platforms engineered to capture demand and scale value.',
  categories: [
    'All work',
    'Brand Strategy',
    'Digital Flagships',
    'E-Commerce',
    'UI/UX & SaaS',
    'Enterprise',
  ],
} as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'muntajar',
    title: 'Muntajar',
    sector: 'GLOBAL MOBILITY & EDTECH',
    category: 'Brand Strategy',
    bg: '#0C4C4B',
    image: '/images/case-muntajar.jpg',
    shortDesc:
      'Platform transformation and cohesive identity system for global student mobility and education advisory.',
    fullDesc:
      'We re-architected Muntajar’s positioning, editorial identity, and digital onboarding portal into one trusted experience connecting ambitious students with global universities.',
    metrics: [
      { value: '+210%', label: 'Qualified leads' },
      { value: '6 wks', label: 'Launch sprint' },
      { value: '4.9/5', label: 'Founder rating' },
    ],
  },
  {
    id: 'esnl',
    title: 'ESNL Group',
    sector: 'AGRO-EXPORT & CORPORATE',
    category: 'Enterprise',
    bg: '#113B26',
    image: '/images/case-esnl.jpg',
    shortDesc:
      'Enterprise digital flagship and corporate identity positioning ESNL for global trade partners.',
    fullDesc:
      'From industrial photography direction to a modular corporate flagship website, we elevated ESNL Group’s credibility across international procurement and logistics buyers.',
    metrics: [
      { value: '3.2×', label: 'Inbound trade RFQ' },
      { value: '8 wks', label: 'Full rollout' },
      { value: '12', label: 'Markets served' },
    ],
  },
  {
    id: 'dress-dhaka',
    title: 'Dress Dhaka',
    sector: 'FASHION & APPAREL DTC',
    category: 'E-Commerce',
    bg: '#D97706',
    image: '/images/case-dress-dhaka.jpg',
    shortDesc:
      'Warm editorial brand world and custom high-converting DTC e-commerce experience.',
    fullDesc:
      'We built Dress Dhaka’s tactile visual system, photography direction, packaging guidelines, and mobile-first storefront engineered for repeat family buyers.',
    metrics: [
      { value: '+184%', label: 'Revenue lift' },
      { value: '4.8%', label: 'Conversion rate' },
      { value: '5 wks', label: 'Sprint delivery' },
    ],
  },
  {
    id: 'sanvogue',
    title: 'Sanvogue',
    sector: 'LUXURY FRAGRANCE & CARE DTC',
    category: 'E-Commerce',
    bg: '#0A40D1',
    image: '/images/case-sanvogue.jpg',
    shortDesc:
      'Category-defining luxury fragrance packaging, campaign art direction, and flagship store.',
    fullDesc:
      'Pairing sculptural bottle photography with crisp editorial typography, we turned Sanvogue into an unmistakably premium DTC fragrance house.',
    metrics: [
      { value: '2.6×', label: 'Average order value' },
      { value: '+140%', label: 'Social engagement' },
      { value: '6 wks', label: 'Brand launch' },
    ],
  },
  {
    id: 'minthost',
    title: 'MintHost',
    sector: 'CLOUD & WEB HOSTING',
    category: 'Digital Flagships',
    bg: '#0A4F3C',
    image: '/images/case-minthost.jpg',
    shortDesc:
      'Brand identity and scalable cloud platform interface built for speed and developer trust.',
    fullDesc:
      'We replaced generic hosting tropes with sharp infrastructure aesthetics, transparent pricing UX, and a component library their engineering team ships with daily.',
    metrics: [
      { value: '99.98%', label: 'Uptime story' },
      { value: '+92%', label: 'Trial signups' },
      { value: '7 wks', label: 'System build' },
    ],
  },
  {
    id: 'zambic',
    title: 'Zambic',
    sector: 'DIGITAL BRAND & COMMERCE',
    category: 'Digital Flagships',
    bg: '#1A1D1B',
    image: '/images/case-zambic.jpg',
    shortDesc:
      'Brand identity, product narrative, and sleek dark-mode digital flagship for modern commerce.',
    fullDesc:
      'Conceived as a flagship venture product, Zambic unites crisp brand architecture with lightning-fast product UI and conversion-tuned landing flows.',
    metrics: [
      { value: '0.6s', label: 'LCP load speed' },
      { value: '2.4×', label: 'Demo bookings' },
      { value: '6 wks', label: 'To launch' },
    ],
  },
  {
    id: 'formline',
    title: 'Formline',
    sector: 'SAAS AGENCY INTAKE & OPERATIONS',
    category: 'UI/UX & SaaS',
    bg: '#4B41A8',
    image: '/images/case-formline.jpg',
    shortDesc:
      'Product brand system and SaaS web application UX designed for creative studio operations.',
    fullDesc:
      'We partnered with Formline to clarify onboarding, craft a scalable design token system, and elevate the product narrative for agency founders.',
    metrics: [
      { value: '-41%', label: 'Onboarding time' },
      { value: '60+', label: 'UI components' },
      { value: '8 wks', label: 'Full product UX' },
    ],
  },
];
