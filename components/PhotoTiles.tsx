"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Photo } from "@/lib/photos";

export type Tile = {
  photo: Photo;
  /** Position and width, e.g. "left-[3%] top-8 w-[8rem]". */
  place: string;
  /** How far the tile drifts up over the first screen of scrolling, in px. */
  drift: number;
  /** A slight tilt in degrees. */
  tilt?: number;
};

function FloatingTile({ tile, index }: { tile: Tile; index: number }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, -tile.drift]);
  return (
    <motion.div className={`absolute ${tile.place}`} style={reduce ? undefined : { y }}>
      <div
        className="home-tile"
        style={{ "--i": index, "--tilt": `${tile.tilt ?? 0}deg` } as React.CSSProperties}
      >
        <Image
          src={tile.photo.src}
          alt=""
          width={tile.photo.width}
          height={tile.photo.height}
          sizes="14rem"
          className="h-auto w-full"
        />
      </div>
    </motion.div>
  );
}

/**
 * Photos that float around a page title on wide screens and drift up at
 * different speeds as you scroll, like the CWP Events site. Decorative: the
 * same photos appear with descriptions further down the page.
 */
export function PhotoTiles({ tiles, from = "lg" }: { tiles: Tile[]; from?: "lg" | "xl" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 hidden ${from === "xl" ? "xl:block" : "lg:block"}`}
    >
      {tiles.map((tile, index) => (
        <FloatingTile key={tile.photo.src} tile={tile} index={index} />
      ))}
    </div>
  );
}

/** Moves its children against the scroll while they cross the screen. */
export function Parallax({ children, speed = 40, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}
