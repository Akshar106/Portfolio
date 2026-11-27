import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import CountUp from './ui/CountUp';
import Terminal from './Terminal';
import { about } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="container-x py-24 sm:py-28">
      <SectionHeading index="01" command="cat about.md" title="A bit about me" />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal delay={0.05}>
          <div className="space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-lg text-slate-700 dark:text-slate-300' : ''}>
                {p}
              </p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="card spotlight flex flex-col-reverse p-4">
                <dt className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-gradient">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mb-3 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span className="text-accent-500">//</span> or skip the reading — explore interactively:
          </p>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
