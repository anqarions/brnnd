import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#665BC0',
          hover: '#584EA5',
          soft: '#F0EFF9',
          lime: '#E1FE52',
          limeHover: '#D4F23D',
          darkbg: '#09120E',
          midnight: '#16132E',
        },
        ink: {
          DEFAULT: '#0E1117',
          muted: '#64748B',
        },
        stone: {
          paper: '#F4F3EE',
        },
      },
    },
  },
  plugins: [],
};

export default config;
