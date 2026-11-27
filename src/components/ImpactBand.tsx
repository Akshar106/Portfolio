import { AnimatePresence, motion } from 'framer-motion';
import { useLens } from '../lens/context';
import CountUp from './ui/CountUp';

/** Four headline numbers for the active role lens, right under the hero. */
export default function ImpactBand() {
  const { lens, info } = useLens();

  return (
    <section aria-label="Impact by the numbers" className="relative border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="absolute inset-0 -z-10 bg-white/50 dark:bg-slate-900/30" />
      <div className="container-x">
        <div className="flex items-center justify-between gap-4 border-b border-dashed border-slate-200 py-3 font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span>
            <span className="text-accent-500">●</span> impact.log — {info.label.toLowerCase()} view
          </span>
          <span className="hidden sm:inline">real numbers from shipped work</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.dl
            key={lens}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 divide-slate-200 lg:grid-cols-4 lg:divide-x dark:divide-slate-800"
          >
            {info.metrics.map((m, i) => (
              <div
                key={m.label}
                className={`flex flex-col-reverse justify-end px-1 py-7 sm:px-6 ${i % 2 === 1 ? 'pl-4 sm:pl-6' : ''} ${i === 0 ? 'lg:pl-0' : ''}`}
              >
                {/* DOM order is label → value (valid <dl>); flex-col-reverse shows the number first. */}
                <dt>
                  <span className="mt-1.5 block text-sm leading-snug text-slate-600 dark:text-slate-400">{m.label}</span>
                  {m.source && <span className="mt-2 block font-mono text-[11px] text-accent-500">@ {m.source}</span>}
                </dt>
                <dd className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  <CountUp value={m.value} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </AnimatePresence>
      </div>
    </section>
  );
}
