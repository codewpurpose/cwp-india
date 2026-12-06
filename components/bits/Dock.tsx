'use client';

import { createContext, useContext, useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react';

/**
 * React Bits "Dock": a row of round icons that swell like a dock as the
 * pointer passes over them. Items are rendered by the caller, so links and
 * icons stay server-rendered.
 */
const PointerX = createContext<MotionValue<number> | null>(null);

const BASE = 36;
const PEAK = 50;
const REACH = 90;

export function Dock({ children, className = '' }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(Infinity);
  return (
    <PointerX.Provider value={x}>
      <ul
        className={`flex items-end gap-2 ${className}`}
        style={{ height: PEAK }}
        onPointerMove={(e) => { if (e.pointerType === 'mouse') x.set(e.clientX); }}
        onPointerLeave={() => x.set(Infinity)}
      >
        {children}
      </ul>
    </PointerX.Provider>
  );
}

export function DockItem({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const x = useContext(PointerX);
  const fallback = useMotionValue(Infinity);
  const distance = useTransform(x ?? fallback, (px) => {
    const box = ref.current?.getBoundingClientRect();
    return box ? px - (box.left + box.width / 2) : Infinity;
  });
  const size = useSpring(useTransform(distance, [-REACH, 0, REACH], [BASE, PEAK, BASE]), { mass: 0.1, stiffness: 180, damping: 13 });
  return (
    <motion.li ref={ref} style={{ width: size, height: size }} className="flex">
      {children}
    </motion.li>
  );
}
