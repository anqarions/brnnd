export type StatItem = {
  value: string;
  label: string;
};

export type NavDropdownItem = {
  label: string;
  description?: string;
  href: string;
};

export type NavItem = {
  id: string;
  label: string;
  href?: string;
  align?: 'left' | 'right';
  dropdown?: NavDropdownItem[];
};

export type FooterColumn = {
  heading: string;
  links: { label: string; href: string }[];
};

export type SocialLink = {
  label: string;
  shortLabel: string;
  href: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  sector: string;
  category: string;
  bg: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  metrics: StatItem[];
};

export type ServiceItem = {
  num: string;
  title: string;
  desc: string;
  deliverables: string[];
  timeline: string;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export type LeaderItem = {
  name: string;
  role: string;
  img: string;
};

export type ProcessStep = {
  n: string;
  tag: string;
  title: string;
  desc: string;
};

export type InsightEssay = {
  num: string;
  date: string;
  cat: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
};

export type CookieCategoryId = 'essential' | 'analytics' | 'marketing' | 'preferences';

export type CookieCategoryConfig = {
  id: CookieCategoryId;
  title: string;
  description: string;
  required?: boolean;
  defaultEnabled: boolean;
  examples: string;
};

export type CookieConsentState = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  updatedAt: string;
  version: string;
};
