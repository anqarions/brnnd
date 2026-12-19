import type { ServiceItem } from '@/types';

/**
 * Single source of truth for Services accordion items.
 */
export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Brand Strategy & Identity',
    desc: 'Sharp positioning, distinctive visual identity, typography systems, and complete brand books designed for ambitious founders.',
    deliverables: ['Positioning & voice', 'Logo & visual system', 'Brand guidelines book'],
    timeline: '3–6 weeks',
  },
  {
    num: '02',
    title: 'Digital Websites & UI/UX',
    desc: 'Conversion-focused marketing websites, dark/light product interfaces, and modular design systems built to scale cleanly.',
    deliverables: ['High-converting web', 'Product UI/UX', 'Component libraries'],
    timeline: '4–8 weeks',
  },
  {
    num: '03',
    title: 'Growth, Social & Launch Campaigns',
    desc: 'Launch toolkits, social storytelling templates, and campaign creative crafted to earn trust and drive post-launch revenue lift.',
    deliverables: ['Launch campaigns', 'Social systems', 'Performance creative'],
    timeline: '2–5 weeks',
  },
  {
    num: '04',
    title: 'Brand Operating Partner',
    desc: 'Senior strategists and designers embedded directly with your team—fast sprint delivery with zero agency bloat.',
    deliverables: ['Dedicated senior team', 'Weekly design sprints', 'Zero dependencies handover'],
    timeline: 'Ongoing',
  },
];
