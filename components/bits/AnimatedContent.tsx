'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

/**
 * React Bits "AnimatedContent": content rises and fades in as it scrolls into
 * view. It renders fully visible (no JavaScript, first paint, reduced motion);
 * only content that starts below the fold is hidden and then animated in.
 */
export function AnimatedContent({
  children,
  delay = 0,
  distance = 28,
  className = '',
}: {
  children: ReactNode;
  /** Milliseconds, for staggering siblings. */
  delay?: number;
  /** How far it rises, in pixels. */
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
    el.style.opacity = '0';
    el.style.transform = `translateY(${distance}px)`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.style.transition = `opacity 0.7s ease ${delay}ms, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
        el.style.opacity = '1';
        el.style.transform = 'none';
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, distance]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
