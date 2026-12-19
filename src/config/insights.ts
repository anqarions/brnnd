import type { InsightEssay } from '@/types';

/**
 * Single source of truth for the Insights page header and essays.
 */
export const INSIGHTS_PAGE_CONFIG = {
  badge: '[ INSIGHTS  VOL. 1 ]',
  title: 'Field notes for founders building brands.',
  description:
    'Essays on branding, identity systems and digital growth. Written by the people building the brands — not a content team.',
} as const;

export const INSIGHTS: InsightEssay[] = [
  {
    num: '001',
    date: 'MAY 2026',
    cat: 'STRATEGY  8 MIN',
    title: 'Brand is the cheapest growth lever a founder has.',
    excerpt:
      'Why early-stage clarity beats late-stage spend — and how to know when it’s time to invest.',
    paragraphs: [
      'Most startups treat brand as a coat of paint applied after product-market fit. In reality, brand is the compression algorithm for trust: it explains who you are, who you serve, and why you deserve attention before the first sales call even happens.',
      'When positioning is fuzzy, every channel becomes more expensive. Paid ads need more impressions, outbound needs more follow-ups, and demos spend fifteen minutes correcting wrong assumptions.',
      'The highest-leverage move for an ambitious founder is investing in one unified system—strategy, identity, and digital flagship—early enough that every dollar of growth spend compounds on top of it.',
    ],
  },
  {
    num: '002',
    date: 'APR 2026',
    cat: 'IDENTITY  6 MIN',
    title: 'Logo ≠ identity. Here’s the difference founders miss.',
    excerpt: 'A logo is one mark. An identity is a system. Confusing the two costs you trust.',
    paragraphs: [
      'A standalone logo rarely convinces anyone to buy. Customers experience your brand through typography, pacing, photography direction, interface consistency, and tone of voice across dozens of touchpoints.',
      'An identity system gives your internal team clear rules so decks, landing pages, social launches, and packaging all look unmistakably like they came from the same company.',
    ],
  },
  {
    num: '003',
    date: 'MAR 2026',
    cat: 'REBRANDING  11 MIN',
    title: 'When to rebrand — and when to leave it alone.',
    excerpt: 'Five honest signals it’s time to rebrand, and three reasons not to.',
    paragraphs: [
      'Rebrand when your product has outgrown your audience, when enterprise buyers hesitate after visiting your site, or when your team invents a new visual style for every launch.',
      'Do not rebrand just because leadership is bored of seeing the same colors every day. Consistency builds memory.',
    ],
  },
  {
    num: '004',
    date: 'FEB 2026',
    cat: 'WEBSITES  5 MIN',
    title: 'Your website is your first sales conversation.',
    excerpt: 'Treat it like one. What every founder gets wrong on the homepage.',
    paragraphs: [
      'Your homepage has roughly five seconds to answer three questions: What do you do? Who is it for? Why should I trust you?',
      'Lead with crisp specificity, show real proof right underneath the fold, and give serious buyers one obvious next step.',
    ],
  },
  {
    num: '005',
    date: 'JAN 2026',
    cat: 'GROWTH  9 MIN',
    title: 'Why brand systems compound — and one-off assets don’t.',
    excerpt: 'How to build identity that keeps paying back long after launch.',
    paragraphs: [
      'One-off landing pages and campaign flyers solve today’s deadline and expire tomorrow. Modular systems—tokens, components, templates, voice guidelines—lower the cost and lift the quality of everything you ship for years.',
    ],
  },
];
