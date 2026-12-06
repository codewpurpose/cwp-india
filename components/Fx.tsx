"use client";

import type { CSSProperties, ReactNode } from "react";
import CircularText from "@/components/bits/CircularText";
import DecryptedText from "@/components/bits/DecryptedText";
import GlareHover from "@/components/bits/GlareHover";
import Magnet from "@/components/bits/Magnet";
import ScrollVelocity from "@/components/bits/ScrollVelocity";
import SpotlightCard from "@/components/bits/SpotlightCard";

/*
 * React Bits effects from the CWP Events site, set up once in CWP colours and
 * timings so every page uses them the same way. Each keeps its text in the
 * DOM for screen readers and settles to plain text under reduced motion.
 */

/** Buttons lean toward the pointer a little before you reach them. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Magnet padding={60} magnetStrength={3} maxOffset={14} wrapperClassName={className}>
      {children}
    </Magnet>
  );
}

/** Small mono labels scramble through 0s and 1s, then settle, when they scroll into view. */
export function DecodeLabel({ text, className }: { text: string; className?: string }) {
  return (
    <DecryptedText
      text={text}
      animateOn="view"
      sequential
      speed={35}
      revealDirection="start"
      characters="01"
      parentClassName={className}
      encryptedClassName="text-[var(--home-leaf)]"
    />
  );
}

/** A light streak crosses the surface on hover. Fills its parent. */
export function Glare({ children, className, dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <GlareHover
      width="100%"
      height="100%"
      borderRadius="inherit"
      glareColor={dark ? "#b2ddb5" : "#fffbf5"}
      glareOpacity={dark ? 0.35 : 0.55}
      glareSize={45}
      className={`!block border-0 ${className ?? ""}`}
    >
      {children}
    </GlareHover>
  );
}

/** A card with a soft green light that follows the pointer. */
export function Spot({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <SpotlightCard
      theme="light"
      spotlightColor="rgba(57, 117, 84, 0.22)"
      spotlightSize={280}
      borderGlow={0.5}
      className={className}
      style={style}
    >
      {children}
    </SpotlightCard>
  );
}

/** Rows of big words that slide sideways and speed up with the scroll. Decorative. */
export function Marquee({ rows, className }: { rows: string[]; className?: string }) {
  return (
    <div aria-hidden="true">
      <ScrollVelocity texts={rows} velocity={40} numCopies={6} skewWithVelocity={6} fadeEdges className={className} />
    </div>
  );
}

/** A slowly spinning ring of words, like a sticker. Decorative. */
export function Badge({ text, size = 120, className, color = "#15120c" }: { text: string; size?: number; className?: string; color?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <CircularText text={text} size={size} fontSize={size / 10} fontWeight={600} spinDuration={22} onHover="speedUp" color={color} />
    </div>
  );
}
