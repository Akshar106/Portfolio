import { HiAcademicCap } from 'react-icons/hi';
import { FiArrowUpRight, FiBookOpen } from 'react-icons/fi';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import { education, publications } from '../data/portfolio';

/** Bold the site owner's name inside an author list. */
function Authors({ value }: { value: string }) {
  const parts = value.split(/(Patel, A\.)/);
  return (
    <>
      {parts.map((p, i) =>
        p === 'Patel, A.' ? (
          <strong key={i} className="font-semibold text-slate-800 dark:text-slate-200">
            {p}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export default function Education() {
  return (
    <section id="education" className="container-x py-24 sm:py-28">
      <SectionHeading index="05" command="cat education.md publications.bib" title="Education & research" />

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Degrees */}
        <div>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <span className="text-accent-500">//</span> degrees
          </h3>
          <div className="space-y-5">
            {education.map((edu, i) => (
              <Reveal key={edu.degree} delay={i * 0.06}>
                <article className="card spotlight flex gap-5 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-500">
                    <HiAcademicCap size={26} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{edu.period}</p>
                    <h4 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">{edu.degree}</h4>
                    <p className="text-sm text-accent-500">{edu.school}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                        GPA {edu.gpa}
                      </span>
                      <span className="chip">{edu.location}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{edu.details}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <span className="text-accent-500">//</span> publications
          </h3>
          <div className="space-y-5">
            {publications.map((pub, i) => (
              <Reveal key={pub.title} delay={i * 0.06}>
                <a
                  href={pub.href}
                  target="_blank"
                  rel="noreferrer"
                  className="card spotlight group block p-6"
                  aria-label={`${pub.title} — find on Springer`}
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-accent-500/30 bg-accent-500/10 px-2 py-0.5 text-accent-500">
                      <FiBookOpen size={12} /> {pub.publisher}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {pub.venue} · {pub.year}
                    </span>
                    <FiArrowUpRight className="ml-auto text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-500" />
                  </div>
                  <h4 className="mt-3 font-display text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-accent-500 dark:text-white">
                    {pub.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    <Authors value={pub.authors} />
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
