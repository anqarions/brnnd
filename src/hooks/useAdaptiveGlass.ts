'use client';

import { useEffect, useState } from 'react';

function parseRgb(str: string) {
  const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m) return null;
  const a = m[4] === undefined ? 1 : parseFloat(m[4]);
  if (a < 0.08) return null;
  return { r: +m[1], g: +m[2], b: +m[3] };
}

/**
 * Samples the background luminance directly beneath a fixed header element
 * and returns 'glass-light' or 'glass-dark' so navbar text stays legible.
 */
export function useAdaptiveGlass(elementId: string, resetKey?: string) {
  const [glassMode, setGlassMode] = useState<'glass-light' | 'glass-dark'>('glass-light');

  useEffect(() => {
    const updateGlass = () => {
      const header = document.getElementById(elementId);
      if (!header) return;
      const x = Math.round(window.innerWidth * 0.5);
      const y = Math.min(header.offsetHeight + 6, window.innerHeight - 2);
      const els = document.elementsFromPoint(x, y);
      let bg = { r: 255, g: 255, b: 255 };
      for (const el of els) {
        if (el === header || header.contains(el)) continue;
        const parsed = parseRgb(getComputedStyle(el).backgroundColor);
        if (parsed) {
          bg = parsed;
          break;
        }
      }
      const lum = (0.299 * bg.r + 0.587 * bg.g + 0.114 * bg.b) / 255;
      setGlassMode(lum < 0.52 ? 'glass-dark' : 'glass-light');
    };

    const onScroll = () => requestAnimationFrame(updateGlass);
    updateGlass();
    const timer = setTimeout(updateGlass, 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [elementId, resetKey]);

  return glassMode;
}
