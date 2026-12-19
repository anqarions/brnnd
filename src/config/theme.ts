/**
 * Single source of truth for exact brand colors and design tokens.
 * Keep CSS variables in globals.css aligned with these values when retheming.
 */
export const THEME_CONFIG = {
  colors: {
    purple: '#665BC0',
    purpleHover: '#584EA5',
    purpleSoft: '#F0EFF9',
    lime: '#E1FE52',
    limeHover: '#D4F23D',
    darkBg: '#09120E',
    midnight: '#16132E',
    stonePaper: '#F4F3EE',
    faviconBg: '#161816',
    ink: '#0E1117',
    inkMuted: '#475569',
  },
  layout: {
    headerHeightClass: 'h-[76px] sm:h-[82px]',
    mainTopPaddingClass: 'pt-[76px] sm:pt-[82px]',
    footerOuterFramePx: 6,
  },
} as const;
