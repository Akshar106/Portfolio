import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

type CountUpProps = {
  /** Display value, e.g. "4.0", "2+", "$23.5M", "<25s", "42,000+". Non-numeric parts are kept. */
  value: string;
  duration?: number;
};

const PATTERN = /^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/;

function parse(value: string) {
  const m = value.match(PATTERN);
  if (!m) return null;
  const [, prefix, raw, suffix] = m;
  const hasComma = raw.includes(',');
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  const target = parseFloat(raw.replace(/,/g, ''));
  const format = (n: number) => {
    const s = hasComma
      ? n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : n.toFixed(decimals);
    return `${prefix}${s}${suffix}`;
  };
  return { target, format };
}

/**
 * Counts a number up from 0 to its target when scrolled into view.
 * Preserves prefixes ("$", "<", "+"), suffixes ("%", "ms", "M"), thousands
 * separators, and decimals. Re-animates whenever `value` changes.
 */
export default function CountUp({ value, duration = 1300 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const parsed = useMemo(() => parse(value), [value]);
  // `n === null` means the animation for `key` has finished.
  const [frame, setFrame] = useState<{ key: string; n: number | null }>({ key: '', n: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed || reduce) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
          setFrame({ key: value, n: t < 1 ? eased * parsed.target : null });
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, parsed, duration, reduce]);

  let text = value;
  if (parsed && !reduce) {
    if (frame.key !== value) text = parsed.format(0);
    else if (frame.n !== null) text = parsed.format(frame.n);
  }

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
