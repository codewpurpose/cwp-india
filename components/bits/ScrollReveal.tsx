'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

/**
 * React Bits "ScrollReveal": a paragraph whose words brighten one by one as
 * it scrolls up the screen. The dimming only applies once the page's head
 * script has run (html[data-intro]) and motion is allowed, so without
 * JavaScript the text is simply shown.
 */
export function ScrollReveal({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <motion.span className="sr-word" style={{ '--sr': opacity } as never}>
        {children}
      </motion.span>{' '}
    </>
  );
}
