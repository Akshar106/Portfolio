import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  about,
  education,
  experience,
  lenses,
  LENS_ORDER,
  profile,
  projectOrder,
  projects,
  publications,
  skills,
  socials,
} from '../data/portfolio';
import { parseLens, useLens } from '../lens/context';
import { toggleTheme } from '../hooks/useTheme';
import { scrollToId, TERMINAL_FOCUS } from '../lib/events';

type Line = { id: number; node: ReactNode };

let uid = 0;
const mk = (node: ReactNode): Line => ({ id: uid++, node });

/** Lets output lines contain clickable commands that run in this terminal. */
const RunContext = createContext<(cmd: string) => void>(() => {});

function Run({ cmd, children }: { cmd: string; children?: ReactNode }) {
  const run = useContext(RunContext);
  return (
    <button
      type="button"
      onClick={() => run(cmd)}
      className="text-amber-300 underline decoration-amber-300/30 underline-offset-2 hover:decoration-amber-300"
    >
      {children ?? cmd}
    </button>
  );
}

function bootLines(): Line[] {
  const when = new Date().toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  return [
    mk(<span className="text-slate-500">Last login: {when} on ttys001</span>),
    mk(
      <span>
        Hi, I'm {profile.firstName}. Type <Run cmd="help" /> to look around, or try <Run cmd="sudo hire akshar" />.
      </span>,
    ),
  ];
}

const SECTIONS = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];
const FILES = ['about.md', 'skills.json', 'publications.bib', 'contact.txt', 'resume.pdf'];
const COMMANDS = [
  'help',
  'whoami',
  'about',
  'ls',
  'cat',
  'cd',
  'experience',
  'projects',
  'open',
  'skills',
  'education',
  'publications',
  'lens',
  'resume',
  'contact',
  'theme',
  'echo',
  'date',
  'history',
  'clear',
  'sudo',
  'exit',
];

const HELP: [string, string][] = [
  ['whoami', 'the short version'],
  ['about', 'the longer version'],
  ['experience', 'where I have worked'],
  ['projects', 'things I have built'],
  ['open <project>', 'open a project on GitHub'],
  ['skills', 'tools for the current role lens'],
  ['publications', 'peer-reviewed papers'],
  ['lens <ai|ml|ds|swe>', 'tailor the whole site to a role'],
  ['resume', 'download the matching résumé'],
  ['contact', 'how to reach me'],
  ['ls / cat <file>', 'poke around the filesystem'],
  ['cd <section>', 'scroll to a section'],
  ['theme', 'toggle light / dark'],
  ['clear', 'clear the screen'],
];

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel="noreferrer"
    className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-2 hover:decoration-cyan-300"
  >
    {children}
  </a>
);

export default function Terminal() {
  const { lens, info, setLens } = useLens();
  const [lines, setLines] = useState<Line[]>(bootLines);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const push = useCallback((...nodes: ReactNode[]) => {
    setLines((prev) => [...prev, ...nodes.map(mk)]);
  }, []);

  // Keep the newest output in view (scrolls the terminal, never the page).
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  // "Open terminal" from the command palette.
  useEffect(() => {
    const onFocus = () => {
      wrapRef.current?.scrollIntoView({ block: 'center' });
      window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 350);
    };
    window.addEventListener(TERMINAL_FOCUS, onFocus);
    return () => window.removeEventListener(TERMINAL_FOCUS, onFocus);
  }, []);

  const run = (raw: string) => {
    const cmdline = raw.trim();
    const echo = (
      <span>
        <span className="text-emerald-400">➜</span> <span className="text-cyan-300">~</span>{' '}
        <span className="text-slate-100">{cmdline}</span>
      </span>
    );
    if (!cmdline) {
      push(echo);
      return;
    }
    setHistory((h) => [...h, cmdline]);
    setCursor(null);

    const [name, ...args] = cmdline.split(/\s+/);
    const arg = args.join(' ');
    const out: ReactNode[] = [echo];

    switch (name.toLowerCase()) {
      case 'help':
        out.push(
          <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
            {HELP.map(([c, d]) => (
              <div key={c} className="contents">
                <Run cmd={c.split(' ')[0]}>{c}</Run>
                <span className="text-slate-500">{d}</span>
              </div>
            ))}
          </div>,
        );
        break;

      case 'whoami':
        out.push(
          <span>
            <span className="font-semibold text-white">{profile.name}</span> — {info.label}. MS Data Science @ Indiana
            University (4.0 GPA). <span className="text-emerald-400">{profile.status}.</span>
          </span>,
        );
        break;

      case 'about':
        out.push(...about.paragraphs.map((p) => <p className="max-w-prose">{p}</p>));
        break;

      case 'ls':
        if (arg.replace(/\/$/, '') === 'projects') {
          out.push(<span className="text-cyan-300">{projects.map((p) => p.id).join('  ')}</span>);
        } else {
          out.push(
            <span>
              <span className="text-cyan-300">projects/  experience/</span>  {FILES.join('  ')}
            </span>,
          );
        }
        break;

      case 'cat':
        switch (arg) {
          case 'about.md':
            out.push(<p className="max-w-prose">{about.paragraphs[0]}</p>);
            break;
          case 'skills.json': {
            const groups = skills.filter((g) => g.lenses.includes(lens)).slice(0, 4);
            out.push(
              <pre className="whitespace-pre-wrap text-emerald-300">
                {JSON.stringify(Object.fromEntries(groups.map((g) => [g.category, g.items.slice(0, 6)])), null, 2)}
              </pre>,
            );
            break;
          }
          case 'publications.bib':
            out.push(
              ...publications.map((p) => (
                <span>
                  <span className="text-pink-300">@inproceedings</span>{'{'}
                  {p.title.slice(0, 48)}…, <span className="text-slate-500">{p.venue}, {p.publisher}</span>
                  {'}'}
                </span>
              )),
            );
            break;
          case 'contact.txt':
            out.push(
              <span>
                email    <A href={socials.email}>{profile.email}</A>
              </span>,
              <span>
                linkedin <A href={socials.linkedin}>in/akshar-patel11</A>
              </span>,
              <span>
                github   <A href={socials.github}>Akshar106</A>
              </span>,
            );
            break;
          case 'resume.pdf':
            out.push(
              <span className="text-slate-500">%PDF-1.7 ��ʹ… binary file. Try</span>,
              <span>
                <Run cmd="resume" /> to download it instead.
              </span>,
            );
            break;
          case '':
            out.push(<span className="text-rose-300">cat: missing file operand — try `ls`</span>);
            break;
          default:
            out.push(<span className="text-rose-300">cat: {arg}: No such file or directory</span>);
        }
        break;

      case 'cd': {
        const target = arg.replace(/^\.\//, '').replace(/\/$/, '').toLowerCase();
        if (!target || target === '~') {
          scrollToId('home');
          out.push(<span className="text-slate-500">→ ~ (top of page)</span>);
        } else if (SECTIONS.includes(target)) {
          scrollToId(target);
          out.push(<span className="text-slate-500">→ ./{target}</span>);
        } else {
          out.push(<span className="text-rose-300">cd: no such section: {arg}. Try: {SECTIONS.join(', ')}</span>);
        }
        break;
      }

      case 'experience':
      case 'exp':
        out.push(
          ...experience.map((e) => (
            <span>
              <span className="text-amber-300">{e.period.padEnd(20, ' ')}</span>{' '}
              <span className="text-white">{e.roleByLens?.[lens] ?? e.role}</span>{' '}
              <span className="text-slate-500">@ {e.company}</span>
            </span>
          )),
          <span className="text-slate-500">
            details → <Run cmd="cd experience" />
          </span>,
        );
        break;

      case 'projects':
        out.push(
          ...projectOrder[lens].map((id) => {
            const p = projects.find((x) => x.id === id)!;
            return (
              <span>
                <Run cmd={`open ${p.id}`}>{p.id}</Run> <span className="text-slate-500">— {p.subtitle}</span>
              </span>
            );
          }),
          <span className="text-slate-500">click one to open it on GitHub</span>,
        );
        break;

      case 'open': {
        const p = projects.find((x) => x.id === arg.toLowerCase());
        if (!p) {
          out.push(<span className="text-rose-300">open: unknown project "{arg}". Try `projects`.</span>);
        } else if (p.github) {
          window.open(p.github, '_blank', 'noopener');
          out.push(
            <span>
              opening <A href={p.github}>{p.github.replace('https://', '')}</A>
              {p.note && <span className="text-slate-500"> ({p.note})</span>}
            </span>,
          );
        } else {
          out.push(<span className="text-slate-500">{p.note ?? 'source not public yet'}</span>);
        }
        break;
      }

      case 'skills':
        out.push(
          ...skills
            .filter((g) => g.lenses.includes(lens))
            .map((g) => (
              <span>
                <span className="text-pink-300">{g.category}:</span> {g.items.join(', ')}
              </span>
            )),
        );
        break;

      case 'education':
        out.push(
          ...education.map((e) => (
            <span>
              <span className="text-white">{e.degree}</span> — {e.school}{' '}
              <span className="text-slate-500">
                ({e.period}, GPA {e.gpa})
              </span>
            </span>
          )),
        );
        break;

      case 'publications':
        out.push(
          ...publications.map((p) => (
            <span>
              • {p.title} <span className="text-slate-500">— {p.venue}, {p.publisher} ({p.year})</span>
            </span>
          )),
        );
        break;

      case 'lens':
      case 'role': {
        const next = parseLens(arg);
        if (!arg) {
          out.push(
            <span>
              current lens: <span className="text-white">{info.label}</span>. options:{' '}
              {LENS_ORDER.map((l, i) => (
                <span key={l}>
                  <Run cmd={`lens ${l}`}>{l}</Run>
                  {i < LENS_ORDER.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </span>,
          );
        } else if (next) {
          setLens(next);
          out.push(<span className="text-emerald-400">✓ site re-tailored for {lenses[next].label}</span>);
        } else {
          out.push(<span className="text-rose-300">lens: unknown "{arg}". Use ai, ml, ds, or swe.</span>);
        }
        break;
      }

      case 'resume':
      case 'cv': {
        const a = document.createElement('a');
        a.href = info.resumeUrl;
        a.download = info.resumeFile;
        a.click();
        out.push(
          <span>
            ↓ downloading <A href={info.resumeUrl}>{info.resumeFile}</A>
          </span>,
        );
        break;
      }

      case 'contact':
      case 'email':
        out.push(
          <span>
            Best way: <A href={socials.email}>{profile.email}</A> · <A href={socials.linkedin}>LinkedIn</A> ·{' '}
            <A href={socials.github}>GitHub</A>
          </span>,
        );
        break;

      case 'theme':
        toggleTheme();
        out.push(<span className="text-slate-500">theme toggled</span>);
        break;

      case 'echo':
        out.push(<span>{arg}</span>);
        break;

      case 'date':
        out.push(<span>{new Date().toString()}</span>);
        break;

      case 'history':
        out.push(
          ...[...history, cmdline].map((h, i) => (
            <span>
              <span className="text-slate-500">{String(i + 1).padStart(4, ' ')}</span>  {h}
            </span>
          )),
        );
        break;

      case 'clear':
        setLines([]);
        return;

      case 'sudo':
        if (/^hire( akshar)?$/i.test(arg)) {
          out.push(
            <span className="text-slate-500">[sudo] password for recruiter: ••••••••</span>,
            <span className="text-emerald-400">✓ Access granted. Initializing hiring pipeline…</span>,
            <span>
              {'  '}→ résumé  <A href={info.resumeUrl}>{info.resumeFile}</A>
            </span>,
            <span>
              {'  '}→ email   <A href={socials.email}>{profile.email}</A>
            </span>,
            <span>{'  '}→ status  available May 2027 — let's talk.</span>,
          );
        } else if (/rm\s+-rf/.test(arg)) {
          out.push(<span className="text-amber-300">Nice try. This portfolio is immutable (and version-controlled).</span>);
        } else {
          out.push(
            <span className="text-rose-300">
              recruiter is not in the sudoers file. Try <Run cmd="sudo hire akshar" />.
            </span>,
          );
        }
        break;

      case 'exit':
      case 'logout':
        out.push(<span className="text-slate-500">There's no escape — but <Run cmd="contact" /> is a good exit.</span>);
        break;

      default:
        out.push(
          <span className="text-rose-300">
            zsh: command not found: {name}. Type <Run cmd="help" />.
          </span>,
        );
    }
    push(...out);
  };

  const complete = () => {
    const parts = input.split(' ');
    if (parts.length === 1) {
      const hits = COMMANDS.filter((c) => c.startsWith(parts[0].toLowerCase()));
      if (hits.length === 1) setInput(`${hits[0]} `);
      else if (hits.length > 1) push(<span className="text-slate-500">{hits.join('  ')}</span>);
      return;
    }
    const [cmd, partial] = [parts[0], parts.slice(1).join(' ')];
    const pool =
      cmd === 'cat' ? FILES : cmd === 'cd' ? SECTIONS : cmd === 'open' ? projects.map((p) => p.id) : cmd === 'lens' ? LENS_ORDER : [];
    const hits = pool.filter((x) => x.startsWith(partial));
    if (hits.length === 1) setInput(`${cmd} ${hits[0]}`);
    else if (hits.length > 1) push(<span className="text-slate-500">{hits.join('  ')}</span>);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(input);
      setInput('');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      complete();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setInput('');
      } else {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    } else if (e.key === 'c' && e.ctrlKey) {
      push(
        <span>
          <span className="text-emerald-400">➜</span> <span className="text-cyan-300">~</span> {input}^C
        </span>,
      );
      setInput('');
    }
  };

  const suggestions = ['help', 'projects', 'experience', 'sudo hire akshar'];

  return (
    <RunContext.Provider value={run}>
    <div
      ref={wrapRef}
      className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0a0d14] font-mono text-[13px] text-slate-300 shadow-2xl shadow-accent-500/10 ring-1 ring-white/5"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-white/5 bg-white/[0.03] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex-1 truncate text-center text-xs text-slate-500">akshar@portfolio: ~ — zsh</span>
        <span className="rounded border border-accent-500/40 px-1.5 py-0.5 text-[10px] text-accent-400">{lens}</span>
      </div>

      {/* Output */}
      <div
        ref={bodyRef}
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
        className="h-[340px] cursor-text space-y-1 overflow-y-auto px-4 py-3 leading-relaxed"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((l) => (
          <div key={l.id} className="break-words">
            {l.node}
          </div>
        ))}

        {/* Prompt */}
        <div className="flex items-center gap-2">
          <span className="text-emerald-400">➜</span>
          <span className="text-cyan-300">~</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal input — type help for commands"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-slate-100 caret-accent-400 outline-none placeholder:text-slate-600"
            placeholder="type a command…"
          />
        </div>
      </div>

      {/* Quick suggestions */}
      <div className="flex flex-wrap gap-2 border-t border-white/5 px-4 py-2.5">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => run(s)}
            className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-slate-400 transition-colors hover:border-accent-500/60 hover:text-white"
          >
            {s}
          </button>
        ))}
        <span className="ml-auto hidden self-center text-[10px] text-slate-600 sm:inline">tab ⇥ completes · ↑ history</span>
      </div>
    </div>
    </RunContext.Provider>
  );
}
