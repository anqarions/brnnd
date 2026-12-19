import type { StatItem, TestimonialItem } from '@/types';

/**
 * Single source of truth for the Home page copy, stats, trusted brands,
 * hero images, and founder testimonials.
 */
export const HOME_CONFIG = {
  hero: {
    badge: 'BRAND OPERATING PARTNER',
    headlineLine1: 'The brand partner',
    headlinePrefix: 'for ',
    headlineHighlight: 'ambitious founders',
    description:
      'Scale your brand with senior strategists and designers. Complete brand systems across strategy, identity, websites and growth, delivered fast.',
    primaryCta: 'Book a demo',
    secondaryCta: { label: 'Explore work', href: '/work' },
    avatars: [
      { src: '/images/avatar-bernard.jpg', alt: 'Founder portrait' },
      { src: '/images/avatar-anneke.jpg', alt: 'Founder portrait' },
      { src: '/images/avatar-daniel.jpg', alt: 'Founder portrait' },
    ],
    ratingLine: '4.9 / 5 rated  97% NPS',
    ratingSubline: '60+ brands transformed worldwide',
    heroImage: { src: '/images/hero-desk.jpg', alt: 'Brnnd sketching desk' },
    orbitText: 'BRAND OPERATING PARTNER   BRNND   ',
    floatingPillText: 'Strategy → Identity → Digital → Growth',
  },
  brandsMarquee: {
    label:
      'Trusted by founders, startups and modern businesses to build the brands they grow on.',
    brands: ['Databricks', 'Dropbox', 'DoorDash', 'Figma', 'Grammarly'],
  },
  aboutSnapshot: {
    badge: 'ABOUT BRNND',
    headlineLine1: 'Beyond traditional agencies.',
    headlineHighlight: 'Complete brand systems,',
    headlineEnd: ' built to scale.',
    description:
      'By uniting senior brand strategists, digital designers, and growth specialists into a dedicated operating partner, founders get sharper positioning, faster sprint delivery, stronger consistency, and complete brand systems that actually perform.',
    image: { src: '/images/about-spread.jpg', alt: 'Complete brand guidelines system' },
    stats: [
      { value: '60+', label: 'Brands transformed' },
      { value: '184%', label: 'Avg revenue lift post-launch' },
      { value: '6 wks', label: 'Average launch sprint' },
      { value: '97%', label: 'Founder NPS' },
    ] satisfies StatItem[],
  },
  featuredWork: {
    badge: 'CASE STUDIES',
    headlinePrefix: 'Brand transformations ',
    headlineHighlight: 'that grew the business.',
    ctaLabel: 'See all case studies →',
    count: 4,
  },
  servicesSection: {
    badge: 'OUR SERVICES',
    headlinePrefix: 'Complete brand systems for founders ',
    headlineHighlight: 'building to last.',
  },
  testimonialsSection: {
    badge: 'FOUNDERS, IN THEIR WORDS',
    headlinePrefix: 'Brand wins, ',
    headlineHighlight: 'told by the founders who shipped them.',
    storyBadge: 'Customer Story',
    stars: '★★★★★',
  },
} as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'The creative quality is exceptional, the turnaround is fast, and the team adapts to our brand voice better than anyone we’ve worked with. Genuinely a force multiplier.',
    name: 'Sofia Ahmed',
    role: 'Head of Brand, Linear',
    avatar: '/images/avatar-anneke.jpg',
  },
  {
    quote:
      'We’re deploying Brnnd for high-leverage brand systems. My goal is to throw our toughest product launches at a team that ships real outcomes.',
    name: 'Jake Achterhoff',
    role: 'Executive Director, Acremade',
    avatar: '/images/avatar-bernard.jpg',
  },
  {
    quote:
      'We went from scattered freelancers to one cohesive brand language and digital flagship in six weeks. The clarity immediately raised our inbound conversion rate.',
    name: 'Daniel Brooks',
    role: 'Co-Founder & CEO',
    avatar: '/images/avatar-daniel.jpg',
  },
];
