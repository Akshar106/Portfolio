import type { ReactNode } from 'react';
import Reveal from './Reveal';

type SectionHeadingProps = {
  /** Section number, e.g. "01" */
  index: string;
  /** Shell command shown as the eyebrow, e.g. "cd ./about" */
  command: string;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Optional element aligned to the right of the title (e.g. a filter) */
  aside?: ReactNode;
};

/** Section header with a terminal-prompt eyebrow: `01 ~/akshar $ cd ./about▌` */
export default function SectionHeading({ index, command, title, subtitle, aside }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="mb-4 flex flex-wrap items-center gap-x-2 font-mono text-xs sm:text-sm">
          <span className="rounded-md border border-accent-500/30 bg-accent-500/10 px-1.5 py-0.5 font-semibold text-accent-500">
            {index}
          </span>
          <span className="text-emerald-600 dark:text-emerald-400">~/akshar</span>
          <span className="text-slate-400">$</span>
          <span className="text-slate-700 dark:text-slate-300">{command}</span>
          <span className="inline-block h-4 w-2 animate-blink bg-accent-500/80 motion-reduce:animate-none" />
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{subtitle}</p>
        )}
      </div>
      {aside}
    </Reveal>
  );
}
