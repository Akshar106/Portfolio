import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import LogoMarquee from './LogoMarquee';
import { skills } from '../data/portfolio';
import { useLens } from '../lens/context';

export default function Skills() {
  const { lens, info } = useLens();
  const core = skills.filter((g) => g.lenses.includes(lens));
  const other = skills.filter((g) => !g.lenses.includes(lens));

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 border-y border-slate-200/60 bg-white/40 dark:border-slate-800/60 dark:bg-slate-900/20" />
      <div className="container-x">
        <SectionHeading
          index="04"
          command={`cat skills.json | jq '.${lens}'`}
          title="Tools I work with"
          subtitle={
            <>
              The stack behind the work above. Groups marked <span className="font-mono text-accent-500">core</span> matter
              most for <span className="font-semibold text-accent-500">{info.label}</span> roles.
            </>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...core, ...other].map((group) => {
            const isCore = core.includes(group);
            return (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 260, damping: 32 }}
                className={`card spotlight h-full p-5 transition-opacity ${isCore ? '' : 'opacity-60 hover:opacity-100'}`}
              >
                <div className="mb-4 flex items-center justify-between gap-3 font-mono text-xs">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    <span className="text-accent-500">"</span>
                    {group.category}
                    <span className="text-accent-500">"</span>
                    <span className="text-slate-400">:</span>
                  </h3>
                  {isCore ? (
                    <span className="rounded border border-accent-500/40 bg-accent-500/10 px-1.5 py-0.5 text-[10px] text-accent-500">
                      core
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400">{group.items.length}</span>
                  )}
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-100/60 px-2.5 py-1 text-[13px] font-medium text-slate-700 transition-colors hover:border-accent-400/60 hover:text-accent-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 dark:hover:text-accent-400"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-16">
        <LogoMarquee />
      </div>
    </section>
  );
}
