import { profile } from '../data/portfolio';
import { modKey, openPalette } from '../lib/events';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/60 py-8 dark:border-slate-800/60">
      <div className="container-x flex flex-col items-center justify-between gap-3 font-mono text-xs text-slate-500 sm:flex-row dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {profile.name} · built with React, TypeScript, Tailwind &amp; Framer Motion
        </p>
        <div className="flex items-center gap-4">
          <button onClick={openPalette} className="transition-colors hover:text-accent-500">
            <kbd className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-slate-700">{modKey} K</kbd> menu
          </button>
          <span title={`Built ${__BUILD_DATE__}`}>
            <span className="text-emerald-500">●</span> build {__BUILD_HASH__}
          </span>
        </div>
      </div>
    </footer>
  );
}
