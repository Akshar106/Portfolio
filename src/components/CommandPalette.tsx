import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  FiCopy,
  FiCornerDownLeft,
  FiDownload,
  FiFolder,
  FiHash,
  FiMoon,
  FiSearch,
  FiTerminal,
  FiTarget,
} from 'react-icons/fi';
import { lenses, LENS_ORDER, profile, projects, socials } from '../data/portfolio';
import { useLens } from '../lens/context';
import { toggleTheme } from '../hooks/useTheme';
import { NAV_LINKS } from '../lib/nav';
import { copyText, focusTerminal, modKey, PALETTE_OPEN, scrollToId } from '../lib/events';

type Item = { id: string; group: string; label: string; hint?: string; icon: ReactNode; run: () => void };

/** Subsequence fuzzy match: "exp" matches "Experience". Lower score = better. */
function score(query: string, text: string): number | null {
  const q = query.toLowerCase().replace(/\s+/g, '');
  const t = text.toLowerCase();
  if (!q) return 0;
  const direct = t.indexOf(q);
  if (direct !== -1) return direct;
  let ti = 0;
  let gaps = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found === -1) return null;
    gaps += found - ti;
    ti = found + 1;
  }
  return 100 + gaps;
}

export default function CommandPalette() {
  const { lens, setLens } = useLens();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const close = () => {
    setOpen(false);
    restoreFocus.current?.focus?.({ preventScroll: true });
  };

  // Global shortcuts: ⌘K / Ctrl+K toggles; "/" opens when not typing.
  useEffect(() => {
    const show = () => {
      restoreFocus.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActive(0);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable="true"]');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            restoreFocus.current = document.activeElement as HTMLElement | null;
            setQuery('');
            setActive(0);
          }
          return !o;
        });
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        show();
      }
    };
    const onOpen = () => show();
    window.addEventListener('keydown', onKey);
    window.addEventListener(PALETTE_OPEN, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(PALETTE_OPEN, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1800);
  };

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => scrollToId(id);
    return [
      ...NAV_LINKS.map((l) => ({
        id: `nav-${l.href}`,
        group: 'Go to',
        label: l.label,
        hint: l.href,
        icon: <FiHash />,
        run: go(l.href.slice(1)),
      })),
      ...LENS_ORDER.map((id) => ({
        id: `lens-${id}`,
        group: 'Tailor site for',
        label: `View as ${lenses[id].label}`,
        hint: id === lens ? 'current' : `?for=${lenses[id].slug}`,
        icon: <FiTarget />,
        run: () => setLens(id),
      })),
      {
        id: 'resume',
        group: 'Actions',
        label: `Download ${lenses[lens].label} résumé`,
        hint: 'PDF',
        icon: <FiDownload />,
        run: () => {
          const a = document.createElement('a');
          a.href = lenses[lens].resumeUrl;
          a.download = lenses[lens].resumeFile;
          a.click();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: <FiCopy />,
        run: () => void copyText(profile.email).then((ok) => ok && flash('Email copied to clipboard')),
      },
      { id: 'terminal', group: 'Actions', label: 'Open the terminal', hint: 'try `help`', icon: <FiTerminal />, run: focusTerminal },
      { id: 'theme', group: 'Actions', label: 'Toggle light / dark theme', icon: <FiMoon />, run: toggleTheme },
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        group: 'Projects',
        label: `${p.title} — ${p.subtitle}`,
        hint: p.github ? 'GitHub ↗' : 'private',
        icon: <FiFolder />,
        run: () => (p.github ? window.open(p.github, '_blank', 'noopener') : scrollToId('projects')),
      })),
      {
        id: 'github',
        group: 'Links',
        label: 'GitHub profile',
        hint: 'Akshar106',
        icon: <FaGithub />,
        run: () => window.open(socials.github, '_blank', 'noopener'),
      },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'LinkedIn profile',
        hint: 'akshar-patel11',
        icon: <FaLinkedin />,
        run: () => window.open(socials.linkedin, '_blank', 'noopener'),
      },
    ];
  }, [lens, setLens]);

  const results = useMemo(() => {
    if (!query.trim()) return items;
    return items
      .map((it) => ({ it, s: score(query, `${it.label} ${it.group} ${it.hint ?? ''}`) }))
      .filter((r): r is { it: Item; s: number } => r.s !== null)
      .sort((a, b) => a.s - b.s)
      .map((r) => r.it);
  }, [items, query]);

  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  // Keep the highlighted row visible.
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const choose = (item: Item | undefined) => {
    if (!item) return;
    setOpen(false);
    // Let the dialog close before scrolling/opening so focus + scroll behave.
    window.setTimeout(item.run, 60);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((activeIndex + 1) % Math.max(results.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((activeIndex - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[activeIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              onAnimationStart={() => inputRef.current?.focus({ preventScroll: true })}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
              onKeyDown={onKeyDown}
            >
              <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-800">
                <FiSearch className="shrink-0 text-slate-400" />
                <input
                  ref={inputRef}
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder="Search sections, projects, actions…"
                  aria-label="Search commands"
                  aria-controls="palette-list"
                  aria-activedescendant={results[activeIndex] ? `palette-${results[activeIndex].id}` : undefined}
                  className="h-14 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                />
                <kbd className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 dark:border-slate-700">
                  esc
                </kbd>
              </div>

              <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                {results.length === 0 && (
                  <li className="px-3 py-8 text-center text-sm text-slate-500">
                    No results for “{query}”. Try “projects”, “resume”, or “swe”.
                  </li>
                )}
                {results.map((item, i) => {
                  const header = !query.trim() && (i === 0 || results[i - 1].group !== item.group);
                  return (
                    <li key={item.id} role="presentation">
                      {header && (
                        <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                          {item.group}
                        </p>
                      )}
                      <button
                        id={`palette-${item.id}`}
                        role="option"
                        aria-selected={i === activeIndex}
                        data-index={i}
                        tabIndex={-1}
                        onMouseMove={() => i !== activeIndex && setActive(i)}
                        onClick={() => choose(item)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                          i === activeIndex
                            ? 'bg-accent-500/10 text-slate-900 dark:text-white'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <span className={i === activeIndex ? 'text-accent-500' : 'text-slate-400'}>{item.icon}</span>
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.hint && (
                          <span className="hidden truncate font-mono text-[11px] text-slate-400 sm:inline">{item.hint}</span>
                        )}
                        {i === activeIndex && <FiCornerDownLeft className="shrink-0 text-accent-500" size={13} />}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-4 border-t border-slate-200 px-4 py-2 font-mono text-[10px] text-slate-400 dark:border-slate-800">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span className="ml-auto">/ or {modKey} K anywhere</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[110] flex justify-center">
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {toast}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
