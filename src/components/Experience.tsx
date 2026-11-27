import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown, FiMapPin } from 'react-icons/fi';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import { experience, type Experience as Job } from '../data/portfolio';
import { useLens } from '../lens/context';

const typeStyles: Record<Job['type'], string> = {
  'Full-time': 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Internship: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400',
  'Part-time': 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
};

/** Deterministic 7-char "commit hash" for a job (FNV-1a). */
function shortHash(input: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

export default function Experience() {
  const { lens, info } = useLens();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 border-y border-slate-200/60 bg-white/40 dark:border-slate-800/60 dark:bg-slate-900/20" />
      <div className="container-x">
        <SectionHeading
          index="02"
          command={`git log --author=akshar --grep="${lens}"`}
          title="Where I've shipped"
          subtitle={
            <>
              Five roles across industry and research. Bullets most relevant to{' '}
              <span className="font-semibold text-accent-500">{info.label}</span> roles are shown first.
            </>
          }
        />

        <ol className="relative">
          {/* Commit graph rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[11px] top-3 w-px bg-gradient-to-b from-accent-500 via-slate-300 to-transparent dark:via-slate-700"
          />

          {experience.map((job, i) => {
            const matched = job.highlights.filter((h) => h.lenses.includes(lens));
            const primary = matched.length ? matched : job.highlights.slice(0, 2);
            const rest = job.highlights.filter((h) => !primary.includes(h));
            const open = !!expanded[job.id];
            const shown = open ? [...primary, ...rest] : primary;
            const metrics = job.metrics.filter((m) => m.lenses.includes(lens)).slice(0, 3);
            const role = job.roleByLens?.[lens] ?? job.role;

            return (
              <li key={job.id} className="relative pb-10 pl-10 last:pb-0 sm:pl-12">
                {/* Commit node */}
                <span aria-hidden="true" className="absolute left-[5px] top-6 flex h-[13px] w-[13px]">
                  {job.current && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-60 motion-reduce:animate-none" />
                  )}
                  <span
                    className={`relative inline-flex h-[13px] w-[13px] rounded-full border-2 border-accent-500 ${
                      job.current ? 'bg-accent-500' : 'bg-slate-50 dark:bg-[#05070d]'
                    }`}
                  />
                </span>

                <Reveal delay={i * 0.04}>
                  <article className="card spotlight p-5 sm:p-7">
                    {/* git log header line */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs">
                      <span className="text-amber-600 dark:text-amber-400">commit {shortHash(job.id + job.company)}</span>
                      {job.current && (
                        <span className="rounded border border-accent-500/40 bg-accent-500/10 px-1.5 py-0.5 text-accent-500">
                          HEAD → main
                        </span>
                      )}
                      <span className={`rounded-full border px-2 py-0.5 ${typeStyles[job.type]}`}>{job.type}</span>
                      <span className="ml-auto text-slate-500 dark:text-slate-400">{job.period}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {role} <span className="text-slate-400 dark:text-slate-500">·</span>{' '}
                      <span className="text-accent-500">{job.company}</span>
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <FiMapPin size={12} /> {job.location}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{job.description}</p>

                    {/* Impact metrics */}
                    {metrics.length > 0 && (
                      <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                        {metrics.map((m) => (
                          <div
                            key={m.label}
                            className="flex flex-col-reverse rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950/50"
                          >
                            <dt className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">{m.label}</dt>
                            <dd className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {/* Highlights (diff-style) */}
                    <ul className="mt-5 space-y-2.5">
                      <AnimatePresence initial={false}>
                        {shown.map((h) => {
                          const relevant = h.lenses.includes(lens);
                          return (
                            <motion.li
                              key={h.text}
                              layout="position"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25 }}
                              className={`flex gap-3 text-sm leading-relaxed ${
                                relevant ? 'text-slate-700 dark:text-slate-300' : 'text-slate-500 dark:text-slate-500'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 select-none font-mono font-bold ${relevant ? 'text-emerald-500' : 'text-slate-400'}`}
                              >
                                +
                              </span>
                              <span>{h.text}</span>
                            </motion.li>
                          );
                        })}
                      </AnimatePresence>
                    </ul>

                    {rest.length > 0 && (
                      <button
                        onClick={() => setExpanded((e) => ({ ...e, [job.id]: !open }))}
                        aria-expanded={open}
                        className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-slate-500 transition-colors hover:text-accent-500 dark:text-slate-400"
                      >
                        <FiChevronDown className={`transition-transform ${open ? 'rotate-180' : ''}`} />
                        {open ? 'show less' : `+${rest.length} more from other role views`}
                      </button>
                    )}

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-slate-200 pt-4 dark:border-slate-800">
                      {job.tech.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
