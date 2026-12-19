import { HOME_CONFIG } from '@/config/home';

function BrandIcon({ name }: { name: string }) {
  switch (name.toLowerCase()) {
    case 'databricks':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2 2 7.5 12 13l10-5.5L12 2zm0 9L2 16.5 12 22l10-5.5-10-5.5z" opacity="0.9" />
        </svg>
      );
    case 'dropbox':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6 3 1 6.2 6 9.5l5-3.3L6 3zm12 0-5 3.2 5 3.3 5-3.3L18 3zM1 12.8 6 16l5-3.2-5-3.3-5 3.3zm17-3.3-5 3.3 5 3.2 5-3.2-5-3.3zM6 17.4l6 3.6 6-3.6-6-3.4-6 3.4z" />
        </svg>
      );
    case 'doordash':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22.9 10.6c-.4-1.7-2-2.9-3.8-2.9H3.4c-.5 0-.8.6-.5 1l1.9 2.3c.2.2.5.4.8.4h12.2c.6 0 1 .4 1 1s-.4 1-1 1H8.7c-.5 0-.8.6-.5 1l1.9 2.3c.2.2.5.4.8.4h8.2c2.5 0 4.4-2.2 3.8-4.7v-1.8z" />
        </svg>
      );
    case 'figma':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M9.5 2a3.5 3.5 0 0 0 0 7H13V2H9.5zM13 2v7h3.5a3.5 3.5 0 1 0 0-7H13zM13 9v7h3.5a3.5 3.5 0 1 0 0-7H13zM6 12.5A3.5 3.5 0 0 0 9.5 16H13V9H9.5A3.5 3.5 0 0 0 6 12.5zM6 19.5A3.5 3.5 0 0 0 9.5 23a3.5 3.5 0 0 0 3.5-3.5V16H9.5A3.5 3.5 0 0 0 6 19.5z" />
        </svg>
      );
    case 'grammarly':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.8 11.4a5.5 5.5 0 0 1-9.9 1.7 5.4 5.4 0 0 1 .4-7 5.5 5.5 0 0 1 7.6-.2l-1.4 1.5a3.4 3.4 0 1 0 .5 4.4H12v-2h5a4.6 4.6 0 0 1-.2 1.6z" />
        </svg>
      );
    default:
      return null;
  }
}

export function BrandsMarqueeSection() {
  const { label, brands } = HOME_CONFIG.brandsMarquee;

  return (
    <section className="py-9 sm:py-11 border-y border-gray-100 bg-[#FAFAFC]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
        <p className="text-[13px] font-medium leading-[1.45] text-ink shrink-0 lg:max-w-[270px]">
          {label}
        </p>
        <div className="logo-marquee-viewport flex-1 min-w-0">
          <div className="logo-marquee-track gap-12 sm:gap-16 pr-12 sm:pr-16 text-ink/55 font-display font-bold text-[19px] sm:text-[22px] tracking-tight">
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="inline-flex items-center gap-2.5 hover:text-brand transition-colors duration-300 select-none whitespace-nowrap"
              >
                <BrandIcon name={brand} />
                <span>{brand}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
