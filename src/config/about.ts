import type { LeaderItem, ProcessStep } from '@/types';

/**
 * Single source of truth for the About page hero, leadership team, and process steps.
 */
export const ABOUT_CONFIG = {
  hero: {
    badge: 'OUR PEOPLE',
    headlinePrefix: 'Partner with world-class creative talent ',
    headlineHighlight: 'without the hassle of hiring',
    description:
      'BRNND has assembled 800+ elite designers, project managers, animators, copywriters, AI technologists and more.',
    bgImage: '/images/team-meeting.jpg',
  },
  roots: {
    badge: 'WORLD-CLASS ROOTS',
    headlineHighlight: 'The best talent',
    headlineEnd: ' recruited from top brands and agencies',
  },
  processHeading: 'A process built to give your brand the support it deserves',
} as const;

export const LEADERS: LeaderItem[] = [
  {
    name: 'Anneke King',
    role: 'Executive Creative Director',
    img: '/images/avatar-anneke.jpg',
  },
  {
    name: 'Paige Hudson',
    role: 'Executive Creative Director',
    img: '/images/avatar-paige.jpg',
  },
  {
    name: 'Bernard Moussa',
    role: 'Group Account Director',
    img: '/images/avatar-bernard.jpg',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    n: '1',
    tag: 'FLEXIBLE',
    title: 'Endless extra pairs of hands',
    desc: 'Access a modular senior pod that effortlessly scales up or down to meet your sprint velocity.',
  },
  {
    n: '2',
    tag: 'ULTRA-FAST',
    title: 'Designed for speed',
    desc: 'Distributed time zones deliver 98% of projects on or before deadline with zero compromise on craft.',
  },
  {
    n: '3',
    tag: 'READY FOR THE FUTURE',
    title: 'AI-enhanced workflows',
    desc: '100% of BRNND creatives are AI-certified to move faster while keeping strict brand alignment.',
  },
  {
    n: '4',
    tag: 'CENTRALIZED',
    title: 'BRNND Hub for briefs & assets',
    desc: 'One unified workspace for async reviews, Figma feedback, and sub-second asset downloads.',
  },
];
