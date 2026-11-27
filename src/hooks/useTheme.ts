import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

/*
 * Theme lives in a tiny module-level store so every component (navbar toggle,
 * command palette, terminal) shares one source of truth and stays in sync.
 */
const listeners = new Set<() => void>();

function readTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* storage unavailable — theme still applies for this visit */
  }
  listeners.forEach((l) => l());
}

export function toggleTheme() {
  setTheme(readTheme() === 'dark' ? 'light' : 'dark');
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Current theme + toggle. The initial class is set in index.html before paint. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark' as Theme);
  const toggle = useCallback(() => toggleTheme(), []);
  return { theme, toggleTheme: toggle };
}
