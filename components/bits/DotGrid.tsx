'use client';

import { useEffect, useRef } from 'react';

/**
 * React Bits "DotGrid": an even field of small dots that bulge away from the
 * pointer and spring back, lighting up as it passes. Decorative and drawn on
 * a canvas; with reduced motion the dots stay still.
 */
const SPACING = 28;
const RADIUS = 1.6;
const REACH = 150;
const PUSH = 16;

type Dot = { x: number; y: number; dx: number; dy: number };

export function DotGrid({ className = '', color = '57, 117, 84' }: { className?: string; color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    let dots: Dot[] = [];
    let frame = 0;
    const pointer = { x: -9999, y: -9999 };

    function layout() {
      const { width, height } = canvas!.getBoundingClientRect();
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = [];
      const ox = (width % SPACING) / 2;
      const oy = (height % SPACING) / 2;
      for (let y = oy; y <= height; y += SPACING) {
        for (let x = ox; x <= width; x += SPACING) dots.push({ x, y, dx: 0, dy: 0 });
      }
      draw();
    }

    // Moves each dot toward its pushed-away spot; true while any is still moving.
    function step() {
      let moving = false;
      for (const d of dots) {
        const vx = d.x - pointer.x;
        const vy = d.y - pointer.y;
        const dist = Math.hypot(vx, vy);
        const f = dist < REACH ? (1 - dist / REACH) ** 2 : 0;
        const tx = f ? (vx / dist) * PUSH * f : 0;
        const ty = f ? (vy / dist) * PUSH * f : 0;
        d.dx += (tx - d.dx) * 0.18;
        d.dy += (ty - d.dy) * 0.18;
        if (Math.abs(tx - d.dx) > 0.05 || Math.abs(ty - d.dy) > 0.05) moving = true;
      }
      return moving;
    }

    function draw() {
      const { width, height } = canvas!.getBoundingClientRect();
      ctx!.clearRect(0, 0, width, height);
      for (const d of dots) {
        const lift = Math.min(1, Math.hypot(d.dx, d.dy) / PUSH);
        ctx!.fillStyle = `rgba(${color}, ${0.22 + lift * 0.6})`;
        ctx!.beginPath();
        ctx!.arc(d.x + d.dx, d.y + d.dy, RADIUS + lift * 1.4, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function tick() {
      const moving = step();
      draw();
      frame = moving ? requestAnimationFrame(tick) : 0;
    }

    function onMove(e: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function onLeave() {
      pointer.x = pointer.y = -9999;
      if (!frame) frame = requestAnimationFrame(tick);
    }

    layout();
    const resize = new ResizeObserver(layout);
    resize.observe(canvas);
    if (!calm) {
      window.addEventListener('pointermove', onMove);
      document.addEventListener('pointerleave', onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [color]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
