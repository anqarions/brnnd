export function SectionBadge({
  children,
  variant = 'soft',
}: {
  children: string;
  variant?: 'soft' | 'plain' | 'mono' | 'lime';
}) {
  if (variant === 'plain') {
    return (
      <div className="text-[11px] font-bold uppercase tracking-widest text-ink-muted">
        {children}
      </div>
    );
  }
  if (variant === 'mono') {
    return (
      <div className="text-[11.5px] font-mono tracking-widest text-ink-muted">{children}</div>
    );
  }
  if (variant === 'lime') {
    return (
      <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-brand-lime">
        {children}
      </div>
    );
  }
  return (
    <div className="inline-flex items-center px-3.5 py-1.5 rounded-md bg-brand-soft text-[#334155] text-[11.5px] font-semibold tracking-[0.03em]">
      {children}
    </div>
  );
}
