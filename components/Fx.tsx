"use client";

import type { CSSProperties, ReactNode } from "react";
import CircularText from "@/components/bits/CircularText";
import DecryptedText from "@/components/bits/DecryptedText";
import GlareHover from "@/components/bits/GlareHover";
import Magnet from "@/components/bits/Magnet";
import ScrollVelocity from "@/components/bits/ScrollVelocity";
import SpotlightCard from "@/components/bits/SpotlightCard";
import StarBorder from "@/components/bits/StarBorder";
import TiltedCard from "@/components/bits/TiltedCard";
import BounceCards from "@/components/bits/BounceCards";
import ShinyText from "@/components/bits/ShinyText";
import RotatingText from "@/components/bits/RotatingText";
import ClickSpark from "@/components/bits/ClickSpark";
import type { Photo } from "@/lib/photos";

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

/** The main action as a forest pill with a leaf-green star running round its edge. */
export function StarButton({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <StarBorder
      as="a"
      href={href}
      radius={999}
      thickness={1.5}
      duration={5}
      color="#b2ddb5"
      backgroundColor="var(--home-forest)"
      textColor="#fffbf5"
      borderColor="rgba(178, 221, 181, 0.45)"
      glow={0.8}
      hover="brighten"
      className={`min-h-11 px-5 py-3 text-[0.95rem] font-semibold ${className ?? ""}`}
    >
      {children}
    </StarBorder>
  );
}

/** A photo that tilts toward the pointer in 3D, with a soft glare. Fills its parent. */
export function Tilt({ photo, src, className }: { photo: Photo; src?: string; className?: string }) {
  return (
    <TiltedCard
      imageSrc={src ?? photo.src}
      altText={photo.alt}
      containerWidth="100%"
      containerHeight="100%"
      imageWidth="100%"
      imageHeight="100%"
      radius={6}
      rotateAmplitude={8}
      scaleOnHover={1.03}
      showTooltip={false}
      flipOnClick={false}
      gyroscope={false}
      glare={0.35}
      glareColor="#fffbf5"
      shadow={0.35}
      className={className}
    />
  );
}

/** A small fan of photos that springs into place and bounces apart under the finger. */
export function PhotoFan({ photos, className }: { photos: Photo[]; className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <BounceCards
        images={photos.map((p) => ({ src: optimised(p.src, 384), alt: "" }))}
        containerWidth={340}
        containerHeight={210}
        cardSize={128}
        spread={58}
        rotation={7}
        arc={12}
        borderWidth={4}
        borderColor="#fffbf5"
        radius={8}
      />
    </div>
  );
}

/** A slow light sweep across a short label. */
export function Shine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ShinyText color="#2f6a49" shineColor="#a8dcae" speed={3.2} delay={1.5} glow={0} className={className}>
      {children}
    </ShinyText>
  );
}

/** One word in a leaf-green pill that swaps every few seconds. Screen readers hear the current word. */
export function Rotating({ texts }: { texts: string[] }) {
  return (
    <RotatingText
      texts={texts}
      rotationInterval={2600}
      staggerDuration={0.02}
      staggerFrom="last"
      mainClassName="inline-flex overflow-hidden rounded-md bg-[var(--home-leaf-wash)] px-2 py-0.5 text-[var(--home-forest)] italic"
      splitLevelClassName="overflow-hidden pb-0.5"
    />
  );
}

/** Little leaf-green sparks wherever you click inside it. */
export function Sparks({ children }: { children: ReactNode }) {
  return (
    <ClickSpark sparkColor={["#397554", "#b2ddb5"]} sparkSize={9} sparkRadius={22} sparkCount={8} duration={420}>
      {children}
    </ClickSpark>
  );
}

/** A Next image-optimiser URL, for components that draw a plain img. */
function optimised(src: string, width: number) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}
