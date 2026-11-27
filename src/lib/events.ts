/** Tiny cross-component event bus (command palette ↔ terminal ↔ navbar). */
export const PALETTE_OPEN = 'palette:open';
export const TERMINAL_FOCUS = 'terminal:focus';

export const openPalette = () => window.dispatchEvent(new Event(PALETTE_OPEN));
export const focusTerminal = () => window.dispatchEvent(new Event(TERMINAL_FOCUS));

export const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent);
export const modKey = isMac ? '⌘' : 'Ctrl';

/** Smooth-scroll to a section id (respects reduced motion via CSS). */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: 'start' });
  history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${id}`);
}

/** Copy text to the clipboard; resolves true on success. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
