import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { lenses, type Lens } from '../data/portfolio';
import { LensContext, initialLens } from './context';

/**
 * Holds the active "role lens" and mirrors it to:
 *  - <html data-lens>  → drives the accent palette in index.css
 *  - ?for=<slug>        → shareable, tailored links for recruiters
 *  - localStorage       → remembered on the next visit
 */
export default function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setLensState] = useState<Lens>(initialLens);
  const switchTimer = useRef<number | undefined>(undefined);
  const firstRun = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    if (!firstRun.current) {
      // Cross-fade colours for a moment while the palette swaps.
      root.classList.add('lens-switching');
      window.clearTimeout(switchTimer.current);
      switchTimer.current = window.setTimeout(() => root.classList.remove('lens-switching'), 500);
    }
    firstRun.current = false;
    root.dataset.lens = lens;
    try {
      localStorage.setItem('lens', lens);
    } catch {
      /* ignore */
    }
  }, [lens]);

  const setLens = useCallback((next: Lens) => {
    setLensState(next);
    const url = new URL(window.location.href);
    url.searchParams.set('for', lenses[next].slug);
    window.history.replaceState(null, '', url);
  }, []);

  const value = useMemo(() => ({ lens, info: lenses[lens], setLens }), [lens, setLens]);
  return <LensContext.Provider value={value}>{children}</LensContext.Provider>;
}
