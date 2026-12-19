import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { HOME_CONFIG } from '@/config/home';
import { SectionBadge, SplitButton } from '@/components/ui';

export function HeroSection({ onBookDemo }: { onBookDemo: () => void }) {
  const { hero } = HOME_CONFIG;

  return (
    <section className="pt-14 pb-14 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 animate-fade-up">
          <SectionBadge>{hero.badge}</SectionBadge>
          <h1 className="text-[36px] sm:text-[50px] lg:text-[56px] font-display font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">
            {hero.headlineLine1}
            <br />
            {hero.headlinePrefix}
            <span className="text-brand">{hero.headlineHighlight}</span>
            <sup className="text-brand text-[18px] sm:text-[24px] font-bold">™</sup>
          </h1>
          <p className="text-[15px] sm:text-[16.5px] leading-[1.65] text-ink-muted max-w-[500px]">
            {hero.description}
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-4">
            <SplitButton onClick={onBookDemo} variant="dark">
              {hero.primaryCta}
            </SplitButton>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center border border-gray-200 hover:border-brand text-ink hover:text-brand text-[14.5px] font-semibold px-6 py-3 rounded-xl transition-all duration-300"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
          <div className="flex items-center gap-3 pt-1">
            <div className="flex items-center -space-x-2.5">
              {hero.avatars.map((avatar, i) => (
                <img
                  key={`${avatar.src}-${i}`}
                  src={avatar.src}
                  alt={avatar.alt}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-white"
                />
              ))}
            </div>
            <div className="text-[12.5px] leading-[1.35] text-ink-muted">
              <div className="font-semibold text-ink">{hero.ratingLine}</div>
              <div>{hero.ratingSubline}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end animate-fade-up">
          <div className="relative w-full max-w-[540px] mt-4 lg:mt-0">
            <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden skeleton-shimmer aspect-[4/3.35]">
              <img
                src={hero.heroImage.src}
                alt={hero.heroImage.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>

            {/* Clean circular arrow button — no rotating circular text */}
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] bg-white rounded-br-[28px] sm:rounded-br-[34px] flex items-center justify-center p-2">
              <button
                type="button"
                onClick={onBookDemo}
                className="w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-full bg-brand hover:bg-brand-darkbg text-brand-lime flex items-center justify-center shadow-lg transition-all duration-300 ease-out hover:scale-105 group"
                aria-label="Start a project"
              >
                <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <Link
              href="/work"
              className="absolute -bottom-4 left-2 sm:left-[-24px] bg-white hover:bg-gray-50 rounded-xl px-4 sm:px-5 py-3 flex items-center gap-3 floating-pill-shadow border border-gray-100 max-w-[calc(100%-16px)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="text-[12px] sm:text-[13px] font-semibold text-ink truncate">
                {hero.floatingPillText}
              </span>
              <span className="w-5 h-5 rounded-md bg-brand-lime flex items-center justify-center text-brand-darkbg shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
