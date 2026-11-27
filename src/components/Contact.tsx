import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import { profile, socials } from '../data/portfolio';
import { useLens } from '../lens/context';
import { copyText } from '../lib/events';

/* Syntax-highlight helpers for the snippet */
const K = ({ children }: { children: React.ReactNode }) => <span className="text-pink-400">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-emerald-300">"{children}"</span>;
const C = ({ children }: { children: React.ReactNode }) => <span className="text-slate-500">{children}</span>;
const P = ({ children }: { children: React.ReactNode }) => <span className="text-sky-300">{children}</span>;

export default function Contact() {
  const { info } = useLens();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    if (await copyText(profile.email)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="absolute inset-0 -z-10 border-t border-slate-200/60 bg-white/40 dark:border-slate-800/60 dark:bg-slate-900/20" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="06"
            command="./contact.sh"
            title={
              <>
                Let's build something <span className="text-gradient">together</span>.
              </>
            }
            subtitle={`I'm open to full-time ${info.label} roles starting May 2027, plus interesting AI/ML problems in the meantime. My inbox is always open.`}
          />

          <Reveal className="-mt-4 flex flex-wrap gap-3">
            <a
              href={socials.email}
              className="group inline-flex items-center gap-2 rounded-xl bg-accent-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition-all hover:-translate-y-0.5 hover:bg-accent-500"
            >
              <HiOutlineMail size={18} /> Say hello
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-mono text-sm text-slate-700 transition-all hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-500 dark:border-slate-700 dark:text-slate-200"
            >
              {copied ? <FiCheck className="text-emerald-500" /> : <FiCopy />}
              {copied ? 'copied!' : profile.email}
            </button>
          </Reveal>

          <Reveal className="mt-8 flex items-center gap-6">
            {[
              { href: socials.github, icon: FaGithub, label: 'GitHub' },
              { href: socials.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-accent-500 dark:text-slate-400 dark:hover:text-accent-400"
              >
                <Icon size={20} /> {label}
              </a>
            ))}
            <a
              href={info.resumeUrl}
              download={info.resumeFile}
              className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-accent-500 dark:text-slate-400 dark:hover:text-accent-400"
            >
              <FiDownload size={18} /> Résumé
            </a>
          </Reveal>
        </div>

        {/* Code snippet */}
        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0a0d14] font-mono text-[13px] leading-relaxed text-slate-300 shadow-2xl shadow-accent-500/10 ring-1 ring-white/5">
            <div className="flex items-center gap-3 border-b border-white/5 bg-white/[0.03] px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-xs text-slate-500">hire-akshar.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 sm:p-6">
              <code>
                <C>{'// one function call away'}</C>
                {'\n'}
                <K>import</K> {'{ '}
                <P>akshar</P>
                {' }'} <K>from</K> <S>@/engineers</S>;{'\n\n'}
                <K>const</K> <P>offer</P> = <K>await</K> akshar.<span className="text-amber-300">connect</span>({'{\n'}
                {'  '}role: <S>{info.label}</S>,{'\n'}
                {'  '}start: <S>May 2027</S>,{'\n'}
                {'  '}based: <S>Bloomington, IN</S>,{'\n'}
                {'  '}email: <S>{profile.email}</S>,{'\n'}
                {'});\n\n'}
                <C>{'// → Promise<🤝>'}</C>
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
