import { THEME_CONFIG } from '@/config/theme';

export function BrnndLogo({ className = 'w-7 h-7' }: { className?: string }) {
  const { purple, lime } = THEME_CONFIG.colors;
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Brnnd logo"
    >
      <rect x="0" y="0" width="23.4" height="23.4" fill={purple} />
      <path d="M24.6 0H36.3A11.7 11.7 0 0 1 36.3 23.4H24.6V0Z" fill={lime} />
      <circle cx="11.7" cy="36.3" r="11.7" fill={lime} />
      <path d="M24.6 24.6H36.3A11.7 11.7 0 0 1 36.3 48H24.6V24.6Z" fill={purple} />
    </svg>
  );
}
