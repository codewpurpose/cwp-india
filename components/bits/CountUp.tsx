'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'motion/react';

/**
 * React Bits "CountUp": a number that counts up from zero when it scrolls
 * into view. The real number is in the page from the start (for screen
 * readers, search engines and no JavaScript); only the visible digits animate.
 */
export function CountUp({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.textContent = '0';
    let stop: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const controls = animate(0, to, {
          duration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => { el.textContent = String(Math.round(v)); },
        });
        stop = () => controls.stop();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      stop?.();
      el.textContent = String(to);
    };
  }, [to, duration]);

  return (
    <>
      <span className="sr-only">{to}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{to}</span>
    </>
  );
}
