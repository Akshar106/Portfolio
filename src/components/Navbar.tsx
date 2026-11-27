import { useEffect, useState } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FiMoon, FiSearch, FiSun } from 'react-icons/fi';
import { useTheme } from '../hooks/useTheme';
import { modKey, openPalette } from '../lib/events';
import { NAV_LINKS } from '../lib/nav';
import LensSwitcher from './ui/LensSwitcher';


export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the nav link for the section currently in view.
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Prevent body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-slate-200/70 bg-slate-50/80 backdrop-blur-lg dark:border-slate-800/70 dark:bg-[#05070d]/80'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        {/* Logo: a shell prompt */}
        <a
          href="#home"
          className="group flex items-center gap-2 font-mono text-sm font-semibold text-slate-900 dark:text-white"
          aria-label="Akshar Patel — back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-600 to-accent2 text-xs font-bold text-white shadow-lg shadow-accent-500/25">
            AP
          </span>
          <span className="hidden sm:inline">
            <span className="text-accent-500">~/</span>akshar
            <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-accent-500 opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative font-mono text-[13px] transition-colors hover:text-accent-500 dark:hover:text-accent-400 ${
                    isActive ? 'text-accent-500 dark:text-accent-400' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span className={`transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}>./</span>
                  {link.label.toLowerCase()}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={openPalette}
            className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white/60 py-1.5 pl-3 pr-1.5 text-xs text-slate-500 transition-colors hover:border-accent-400/60 hover:text-slate-800 sm:flex dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-white"
          >
            <FiSearch size={13} />
            <span>Search</span>
            <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-800">
              {modKey} K
            </kbd>
          </button>

          <button
            onClick={openPalette}
            aria-label="Open command palette"
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-200/60 sm:hidden dark:text-slate-300 dark:hover:bg-slate-800/60"
          >
            <FiSearch size={18} />
          </button>

          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-accent-500 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-accent-400"
          >
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-200/60 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800/60"
          >
            {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${
          menuOpen ? 'max-h-[30rem]' : 'max-h-0'
        }`}
      >
        <div className="container-x pb-6 pt-2">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 font-mono text-sm text-slate-700 transition-colors hover:bg-accent-500/10 hover:text-accent-500 dark:text-slate-200 dark:hover:text-accent-400"
                >
                  <span className="text-accent-500">./</span>
                  {link.label.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
          <p className="mb-2 mt-5 px-3 font-mono text-[11px] uppercase tracking-widest text-slate-400">
            Tailor for
          </p>
          <LensSwitcher size="sm" layoutId="lens-pill-mobile" className="ml-1" />
        </div>
      </div>
    </header>
  );
}
