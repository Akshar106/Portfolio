import { createContext, useContext } from 'react';
import { lenses, LENS_ORDER, type Lens, type LensInfo } from '../data/portfolio';

export type LensContextValue = {
  lens: Lens;
  info: LensInfo;
  setLens: (lens: Lens) => void;
};

export const LensContext = createContext<LensContextValue | null>(null);

export function useLens(): LensContextValue {
  const ctx = useContext(LensContext);
  if (!ctx) throw new Error('useLens must be used inside <LensProvider>');
  return ctx;
}

/** Accepts a lens id ("swe") or slug ("software-engineer"). */
export function parseLens(value: string | null | undefined): Lens | null {
  if (!value) return null;
  const v = value.toLowerCase();
  return LENS_ORDER.find((id) => id === v || lenses[id].slug === v) ?? null;
}

/** Initial lens: URL `?for=` wins, then the visitor's last choice, then AI. */
export function initialLens(): Lens {
  if (typeof window === 'undefined') return 'ai';
  const fromUrl = parseLens(new URLSearchParams(window.location.search).get('for'));
  if (fromUrl) return fromUrl;
  try {
    return parseLens(localStorage.getItem('lens')) ?? 'ai';
  } catch {
    return 'ai';
  }
}

/** Shareable link that opens the site tailored for a given lens. */
export function lensUrl(lens: Lens): string {
  const url = new URL(window.location.href);
  url.searchParams.set('for', lenses[lens].slug);
  url.hash = '';
  return url.toString();
}
