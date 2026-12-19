'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type SplitButtonProps = {
  children: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'dark' | 'lime';
  className?: string;
};

/**
 * Two-piece angled split button inspired by modern kinetic CTA design.
 * Smoothly swaps body and arrow-chip colors on hover with arrow glide.
 */
export function SplitButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'dark',
  className = '',
}: SplitButtonProps) {
  const isDark = variant === 'dark';

  const inner = (
    <span className={`split-btn group inline-flex items-center gap-[5px] select-none ${className}`}>
      <span
        className={`split-btn-body inline-flex items-center justify-center pl-6 pr-8 py-3.5 text-[12.5px] sm:text-[13px] font-mono font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-all duration-300 ${
          isDark
            ? 'bg-brand-darkbg text-white group-hover:bg-brand-lime group-hover:text-brand-darkbg'
            : 'bg-brand-lime text-brand-darkbg group-hover:bg-brand-darkbg group-hover:text-white'
        }`}
      >
        {children}
      </span>
      <span
        className={`split-btn-arrow inline-flex items-center justify-center w-[48px] h-[48px] shrink-0 transition-all duration-300 group-hover:translate-x-[3px] ${
          isDark
            ? 'bg-brand-lime text-brand-darkbg group-hover:bg-brand-darkbg group-hover:text-brand-lime'
            : 'bg-brand-darkbg text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-darkbg'
        }`}
      >
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex">
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-flex cursor-pointer">
      {inner}
    </button>
  );
}
