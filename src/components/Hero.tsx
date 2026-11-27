import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { FiArrowRight, FiCheck, FiDownload, FiLink, FiUser } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { experience, profile, socials } from '../data/portfolio';
import { lensUrl, useLens } from '../lens/context';
import { copyText, modKey, openPalette } from '../lib/events';
import NeuralBackground from './ui/NeuralBackground';
import LensSwitcher from './ui/LensSwitcher';

// Staggered entrance for the hero text content.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

/** Typewriter that cycles through phrases. Remount (via `key`) to restart. */
function Typed({ words, speed = 70, pause = 1600 }: { words: string[]; speed?: number; pause?: number }) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: number;
    if (!deleting && text === current) {
      timeout = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      timeout = window.setTimeout(() => {
        setDeleting(false);
        setIndex((i) => i + 1);
      }, 200);
    } else {
      timeout = window.setTimeout(
        () => setText((prev) => (deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1))),
        deleting ? speed / 2 : speed,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className="text-gradient">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-6 w-2.5 translate-y-1 animate-blink bg-accent-500 motion-reduce:animate-none sm:h-7"
      />
    </>
  );
}

export default function Hero() {
  const { lens, info } = useLens();
  const current = experience.find((e) => e.current);
  const nowLabel = current ? `${current.roleByLens?.[lens] ?? current.role} @ IU` : profile.now;
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareLink = async () => {
    if (await copyText(lensUrl(lens))) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-24">
      {/* Decorative background: aurora glows, grid, and neural net */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/4 h-80 w-80 animate-aurora rounded-full bg-accent-500/25 blur-3xl motion-reduce:animate-none dark:bg-accent-600/20" />
        <div className="absolute right-1/4 top-1/3 h-96 w-96 animate-aurora rounded-full bg-accent2/20 blur-3xl [animation-delay:-5s] motion-reduce:animate-none dark:bg-accent2/10" />
        <div
          className="absolute inset-0 opacity-[0.05] dark:opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse at 40% 40%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 40% 40%, black 30%, transparent 75%)',
          }}
        />
      </div>
      <NeuralBackground className="absolute inset-0 -z-10 h-full w-full" />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          {profile.available && (
            <motion.span
              variants={item}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.status}
            </motion.span>
          )}

          <motion.p variants={item} className="font-mono text-sm text-slate-500 dark:text-slate-400">
            <span className="text-accent-500">const</span> engineer <span className="text-accent-500">=</span>
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-1 font-display text-5xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-7xl dark:text-white"
          >
            {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 flex min-h-[2.25rem] items-center font-mono text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200"
          >
            <span className="mr-3 text-accent-500">&gt;</span>
            <Typed key={lens} words={info.roles} />
          </motion.div>

          <motion.div variants={item} className="mt-6 max-w-2xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={lens}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
              >
                {info.summary}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Role lens panel */}
          <motion.div
            variants={item}
            className="mt-8 w-fit max-w-full rounded-2xl border border-dashed border-slate-300 bg-white/40 p-4 backdrop-blur dark:border-slate-700 dark:bg-slate-900/30"
          >
            <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              <span>
                <span className="text-accent-500">//</span> Tailor this site for
              </span>
              <button
                onClick={shareLink}
                className="inline-flex items-center gap-1.5 normal-case tracking-normal text-slate-500 transition-colors hover:text-accent-500 dark:text-slate-400"
                title="Copy a link that opens the site in this view"
              >
                {copied ? <FiCheck size={12} /> : <FiLink size={12} />}
                {copied ? 'Link copied' : 'Copy link'}
              </button>
            </div>
            <LensSwitcher />
            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Re-orders my experience, projects &amp; skills for the role — and swaps in the matching résumé.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition-all hover:-translate-y-0.5 hover:bg-accent-500 hover:shadow-accent-500/40"
            >
              View my work
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={info.resumeUrl}
              download={info.resumeFile}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-accent-500 dark:hover:text-accent-400"
            >
              <FiDownload />
              {info.label} résumé
            </a>
          </motion.div>

          {/* Socials + palette hint */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-5">
            {[
              { href: socials.github, icon: FaGithub, label: 'GitHub' },
              { href: socials.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
              { href: socials.email, icon: HiOutlineMail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className="text-slate-500 transition-colors hover:text-accent-500 dark:text-slate-400 dark:hover:text-accent-400"
              >
                <Icon size={22} />
              </a>
            ))}
            <span className="hidden h-5 w-px bg-slate-300 sm:block dark:bg-slate-700" />
            <button
              onClick={openPalette}
              className="hidden font-mono text-xs text-slate-500 transition-colors hover:text-accent-500 sm:inline dark:text-slate-400"
            >
              press{' '}
              <kbd className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-slate-700">{modKey} K</kbd> to
              jump anywhere
            </button>
          </motion.div>
        </motion.div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="order-first mx-auto w-full max-w-[240px] sm:max-w-xs lg:order-none lg:mx-0 lg:ml-auto lg:max-w-[330px]"
        >
          <div className="relative animate-float motion-reduce:animate-none">
            <div className="absolute -inset-3 -z-10 rounded-[2.25rem] bg-gradient-to-tr from-accent-500/40 to-accent2/40 blur-2xl" />

            <div className="rounded-[2rem] bg-gradient-to-tr from-accent-500 to-accent2 p-[3px] shadow-2xl shadow-accent-600/20">
              <div className="aspect-[4/5] overflow-hidden rounded-[calc(2rem-3px)] bg-slate-200 dark:bg-slate-800">
                {profile.avatarUrl && !imgError ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400 dark:from-slate-800 dark:to-slate-900 dark:text-slate-500">
                    <FiUser size={56} />
                    <span className="px-4 text-center text-sm font-medium">Add your photo</span>
                  </div>
                )}
              </div>
            </div>

            {/* Floating chips */}
            <div className="absolute -right-4 -top-4 hidden rounded-xl border border-slate-200 bg-white/90 px-3 py-2 font-mono text-[11px] shadow-xl backdrop-blur sm:block dark:border-slate-700 dark:bg-slate-900/90">
              <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> now
              </div>
              <div className="font-semibold text-slate-800 dark:text-slate-100">{nowLabel}</div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-xl backdrop-blur sm:block dark:border-slate-700 dark:bg-slate-900/90">
              <div className="font-display text-lg font-bold text-gradient">2+ yr</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Hands-on AI/ML experience</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
