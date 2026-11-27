import { motion } from 'framer-motion';
import { lenses, LENS_ORDER } from '../../data/portfolio';
import { useLens } from '../../lens/context';

type Props = { size?: 'md' | 'sm'; layoutId?: string; className?: string };

/**
 * Segmented control for the active role lens. The highlighted pill glides
 * between options (shared layout animation). Arrow keys move between options.
 */
export default function LensSwitcher({ size = 'md', layoutId = 'lens-pill', className = '' }: Props) {
  const { lens, setLens } = useLens();
  const pad = size === 'md' ? 'px-3 py-2 sm:px-4 text-xs sm:text-sm' : 'px-2.5 py-1.5 text-xs';

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const i = LENS_ORDER.indexOf(lens);
    const next = LENS_ORDER[(i + (e.key === 'ArrowRight' ? 1 : -1) + LENS_ORDER.length) % LENS_ORDER.length];
    setLens(next);
    // Move focus with the selection so keyboard users keep their place.
    (e.currentTarget.querySelector(`[data-lens-option="${next}"]`) as HTMLElement | null)?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Tailor this portfolio for a role"
      onKeyDown={onKeyDown}
      className={`inline-flex max-w-full rounded-xl border border-slate-200 bg-white/70 p-1 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 ${className}`}
    >
      {LENS_ORDER.map((id) => {
        const active = id === lens;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            data-lens-option={id}
            onClick={() => setLens(id)}
            className={`relative whitespace-nowrap rounded-lg font-mono font-medium transition-colors ${pad} ${
              active
                ? 'text-white'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 -z-0 rounded-lg bg-gradient-to-r from-accent-600 to-accent-500 shadow-lg shadow-accent-500/30"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">
              <span className="md:hidden">{lenses[id].short}</span>
              <span className="hidden md:inline">{lenses[id].label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
