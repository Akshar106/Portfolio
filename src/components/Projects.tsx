import { LayoutGroup, motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight, FiExternalLink, FiLock } from 'react-icons/fi';
import SectionHeading from './ui/SectionHeading';
import { lenses, projectOrder, projects, type Project } from '../data/portfolio';
import { useLens } from '../lens/context';

function repoPath(p: Project) {
  return p.github ? p.github.replace('https://github.com/', '') : `Akshar106/${p.id}`;
}

/** Vertical architecture diagram with a data "packet" flowing through it. */
function PipelineVertical({ steps }: { steps: string[] }) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute bottom-4 left-[11px] top-4 w-px bg-accent-500/25">
        <span className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-400 shadow-[0_0_14px_3px] shadow-accent-400/60 animate-packet motion-reduce:hidden" />
      </div>
      <ol className="space-y-2.5">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent-500/50 bg-white font-mono text-[10px] font-semibold text-accent-500 dark:bg-slate-950">
              {i + 1}
            </span>
            <span className="rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              {s}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Compact, wrapping pipeline: step → step → step */
function PipelineInline({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-[11px]">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-1.5">
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
            {s}
          </span>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="text-accent-500">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function ProjectCard({ project, featured, wide = false }: { project: Project; featured: boolean; wide?: boolean }) {
  const { lens } = useLens();
  const matches = project.lenses.includes(lens);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 32 }}
      className={`card spotlight group flex flex-col overflow-hidden ${featured || wide ? 'md:col-span-2' : ''}`}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/40">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 transition-colors group-hover:bg-[#ff5f57] dark:bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 transition-colors group-hover:bg-[#febc2e] dark:bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 transition-colors group-hover:bg-[#28c840] dark:bg-slate-700" />
        </div>
        <span className="min-w-0 flex-1 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
          {repoPath(project).length > 48 ? `Akshar106/${project.id}` : repoPath(project)}
        </span>
        {featured && (
          <span className="hidden rounded border border-accent-500/40 bg-accent-500/10 px-1.5 py-0.5 font-mono text-[10px] text-accent-500 sm:inline">
            ★ featured for {lenses[lens].label}
          </span>
        )}
        <span className="font-mono text-xs text-slate-400">{project.year}</span>
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-7 ${featured ? 'lg:grid lg:grid-cols-[1.25fr_0.75fr] lg:gap-10' : ''}`}>
        <div className="flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 transition-colors group-hover:text-accent-500 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-accent-500">{project.subtitle}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3 pt-1">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} ${project.githubLabel ?? 'source'} on GitHub`}
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-accent-500"
                >
                  <FaGithub size={19} />
                  {project.githubLabel && <span className="font-mono text-[11px]">{project.githubLabel}</span>}
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="text-slate-400 transition-colors hover:text-accent-500"
                >
                  <FiExternalLink size={19} />
                </a>
              )}
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.summary}</p>

          {project.metrics && (
            <dl className={`mt-5 grid gap-2 ${project.metrics.length > 3 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col-reverse rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <dt className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">{m.label}</dt>
                  <dd className="font-display text-lg font-bold text-gradient">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {!featured && (
            <div className="mt-5">
              <PipelineInline steps={project.pipeline} />
            </div>
          )}

          <ul className="mt-5 space-y-2">
            {(featured ? project.highlights : project.highlights.slice(0, 2)).map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <span aria-hidden="true" className="mt-0.5 font-mono text-accent-500">
                  ▹
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          {project.note && (
            <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <FiLock size={11} /> {project.note}
            </p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
            {project.stack.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
            {!matches && (
              <span className="ml-auto font-mono text-[10px] text-slate-400">also relevant elsewhere</span>
            )}
          </div>
        </div>

        {featured && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-5 lg:mt-0 dark:border-slate-700 dark:bg-slate-950/40">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              <span className="text-accent-500">//</span> architecture
            </p>
            <PipelineVertical steps={project.pipeline} />
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { lens } = useLens();
  const ordered = projectOrder[lens]
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => !!p);

  return (
    <section id="projects" className="container-x py-24 sm:py-28">
      <SectionHeading
        index="03"
        command={`ls ~/projects --sort=relevance --for=${lens}`}
        title="Things I've built"
        subtitle="Production-minded side projects — each with real numbers, tests, or deployments behind it."
        aside={
          <a
            href="https://github.com/Akshar106"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-sm text-slate-600 transition-colors hover:text-accent-500 dark:text-slate-400"
          >
            all repos on GitHub
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        }
      />

      <LayoutGroup>
        <div className="grid gap-6 md:grid-cols-2">
          {ordered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={i === 0}
              // Featured card spans the full row; if the rest can't pair up evenly, widen the last one too.
              wide={i > 0 && i === ordered.length - 1 && ordered.length % 2 === 0}
            />
          ))}
        </div>
      </LayoutGroup>
    </section>
  );
}
