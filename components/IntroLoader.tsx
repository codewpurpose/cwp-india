"use client";

import { useEffect, useRef } from "react";
import type { LoaderScene } from "@/components/loader-scene";
import { attachTicketGestures } from "@/components/intro-ticket";

/** The ticket stays "printing" at least this long, so the tear button never flashes. */
const MIN_MS = 1200;
/** Stop waiting for every image after this and let the visitor board anyway. */
const MAX_MS = 3600;
/** How long the stub takes to rip away before the flight starts; matches cwp-rip in intro.css. */
const TEAR_MS = 700;
/** A short tap to confirm that the stub tore, when the device supports it. */
const TEAR_HAPTIC_MS = 28;
/** Pause on landing before the curtain lifts. */
const LAND_MS = 450;
/** How long the curtain takes to lift; matches .cwp-loader exit timings in intro.css. */
const EXIT_MS = 1000;

/**
 * The first-visit intro: a boarding pass to India on night green. While the
 * page loads the tear button fills like a progress bar; once it is ready,
 * pulling the stub off (or pressing the button) sends the pass rushing past
 * and starts the three.js flight: a small jet through the clouds at sunrise
 * to a map of India made of points, where lights come on as it lands. Then
 * the panels lift and the page animates in. "Skip
 * intro" or Escape lifts it at once. Without WebGL the tear goes straight
 * to the page.
 *
 * A script in the document head decides whether it shows at all (first page
 * of a visit, motion allowed, JavaScript on) by setting html[data-intro].
 * Every later page in the same visit skips it.
 */
export function IntroLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const stubRef = useRef<HTMLDivElement>(null);
  const tearRef = useRef<HTMLButtonElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    const tear = tearRef.current;
    const skip = skipRef.current;
    const tilt = tiltRef.current;
    const stub = stubRef.current;
    if (html.dataset.intro !== "loading" || !root || !tear || !skip || !tilt || !stub) return;
    // Tells the head script's safety timer that the intro is alive and waiting for the visitor.
    html.dataset.introReady = "1";

    // Keep keyboard and screen-reader focus inside the intro while it is up.
    const behind = Array.from(root.parentElement?.children ?? []).filter((el) => el !== root);
    behind.forEach((el) => el.setAttribute("inert", ""));

    const start = performance.now();
    const timers: number[] = [];
    let shown = 0;
    let frame = 0;
    let boarded = false;
    let lifted = false;
    let scene: LoaderScene | null = null;

    import("@/components/loader-scene")
      .then(({ startLoaderScene }) => {
        const canvas = canvasRef.current;
        if (lifted || !canvas) return;
        scene = startLoaderScene(canvas);
        if (scene) root.classList.add("has-scene");
      })
      .catch(() => {
        // No scene: tearing the ticket goes straight to the page.
      });

    function say(text: string) {
      if (statusRef.current) statusRef.current.textContent = text;
    }

    function ready() {
      root!.classList.add("is-ready");
      tear!.disabled = false;
      tear!.focus({ preventScroll: true });
      say("Tear the stub to board");
    }

    function tick(now: number) {
      const elapsed = now - start;
      const loaded = document.readyState === "complete" || elapsed > MAX_MS;
      // Ease toward 90 while loading and run to 100 once the page is ready,
      // never faster than an even fill over MIN_MS.
      const target = loaded ? 100 : 90 * (1 - Math.exp(-elapsed / 700));
      const pace = 100 * (1 - Math.pow(1 - Math.min(1, elapsed / MIN_MS), 3));
      shown += (Math.min(target, pace) - shown) * 0.2;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${shown / 100})`;
      if (loaded && shown > 99.5 && elapsed >= MIN_MS) {
        ready();
        return;
      }
      frame = requestAnimationFrame(tick);
    }

    function board() {
      if (boarded || lifted) return;
      boarded = true;
      tear!.disabled = true;
      root!.classList.add("is-torn");
      // Request the pulse inside the gesture. Browser or device restrictions must never stop boarding.
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        try {
          navigator.vibrate?.(TEAR_HAPTIC_MS);
        } catch {
          // Some environments expose the API but block its use.
        }
      }
      say("Flying to India");
      timers.push(
        window.setTimeout(() => {
          root!.classList.add("is-flying");
          if (!scene) return lift();
          scene.fly(() => {
            say("Landed in India");
            timers.push(window.setTimeout(lift, LAND_MS));
          });
        }, TEAR_MS),
      );
    }

    function lift() {
      if (lifted) return;
      lifted = true;
      cancelAnimationFrame(frame);
      scene?.exit();
      root!.classList.add("is-exiting");
      html.dataset.intro = "done";
      behind.forEach((el) => el.removeAttribute("inert"));
      try {
        sessionStorage.setItem("cwp-intro", "seen");
      } catch {
        // Private mode can block storage; the intro just shows again next page.
      }
      timers.push(
        window.setTimeout(() => {
          root!.classList.remove("is-exiting");
          scene?.dispose();
          scene = null;
        }, EXIT_MS),
      );
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") lift();
    }

    const detachTicket = attachTicketGestures({
      root,
      tilt,
      stub,
      canTear: () => root.classList.contains("is-ready") && !boarded && !lifted,
      onTear: board,
    });
    tear.addEventListener("click", board);
    skip.addEventListener("click", lift);
    document.addEventListener("keydown", onKey);
    frame = requestAnimationFrame(tick);

    return () => {
      detachTicket();
      tear.removeEventListener("click", board);
      skip.removeEventListener("click", lift);
      document.removeEventListener("keydown", onKey);
      cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
      scene?.dispose();
      behind.forEach((el) => el.removeAttribute("inert"));
      if (html.dataset.intro === "loading") html.dataset.intro = "done";
    };
  }, []);

  return (
    <div ref={rootRef} className="cwp-loader" role="dialog" aria-modal="true" aria-label="Boarding pass to CodeWithPurpose India">
      <div className="cwp-loader-back" />
      <div className="cwp-loader-front">
        <div className="cwp-loader-sun" aria-hidden="true" />
        <canvas ref={canvasRef} className="cwp-loader-canvas" aria-hidden="true" />
        <p className="home-label cwp-loader-hint">Now boarding</p>
        <div ref={tiltRef} className="cwp-ticket-tilt">
          <div className="cwp-ticket">
            <div className="cwp-ticket-main">
              <div className="cwp-ticket-top">
                <span className="cwp-ticket-brand">
                  <svg viewBox="0 0 46 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 7 2.5 16 10 25M36 7l7.5 9L36 25" />
                    <path d="M23 24.5s-7-4.3-7-9.3c0-2.7 2-4.4 4.1-4.4 1.2 0 2.3.6 2.9 1.6.6-1 1.7-1.6 2.9-1.6 2.1 0 4.1 1.7 4.1 4.4 0 5-7 9.3-7 9.3Z" fill="currentColor" stroke="none" />
                  </svg>
                  CodeWithPurpose India
                </span>
                <span className="cwp-ticket-k">Boarding pass</span>
              </div>
              <div className="cwp-ticket-route">
                <p>
                  <span className="cwp-ticket-k">From</span>
                  <span className="cwp-ticket-v">You</span>
                </p>
                <div className="cwp-ticket-path" aria-hidden="true">
                  <PlaneIcon />
                </div>
                <p className="cwp-ticket-to">
                  <span className="cwp-ticket-k">To</span>
                  <span className="cwp-ticket-v"><em>India</em></span>
                </p>
              </div>
              <dl className="cwp-ticket-meta">
                <div><dt className="cwp-ticket-k">Flight</dt><dd className="cwp-ticket-v">CWP 01</dd></div>
                <div><dt className="cwp-ticket-k">Gate</dt><dd className="cwp-ticket-v">Workshops</dd></div>
                <div><dt className="cwp-ticket-k">Seat</dt><dd className="cwp-ticket-v">Free</dd></div>
                <div><dt className="cwp-ticket-k">Boarding</dt><dd className="cwp-ticket-v">Now</dd></div>
              </dl>
            </div>
            <div ref={stubRef} className="cwp-ticket-stub">
              <span className="cwp-ticket-code" aria-hidden="true" />
              <span className="cwp-ticket-k cwp-ticket-pull" aria-hidden="true">Pull to tear</span>
              <button ref={tearRef} type="button" className="cwp-ticket-tear" disabled>
                <span ref={fillRef} className="cwp-ticket-fill" aria-hidden="true" />
                <span className="when-loading">Printing…</span>
                <span className="when-ready">Tear to board ✂</span>
              </button>
            </div>
          </div>
        </div>
        <div className="cwp-loader-foot">
          <p ref={statusRef} className="home-label" aria-live="polite">Printing your ticket</p>
          <button ref={skipRef} type="button" className="cwp-loader-skip">Skip intro</button>
        </div>
      </div>
    </div>
  );
}

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.5 11.2 3.4 3.6a.6.6 0 0 0-.8.8l3.1 7.1-3.1 7.1a.6.6 0 0 0 .8.8l18.1-7.6a.6.6 0 0 0 0-1.1ZM7 12.6l-2.2 5 13.3-5.6H7Zm0-1.2h11.1L4.8 6.4l2.2 5Z" />
    </svg>
  );
}

/**
 * Runs before first paint, so the intro is either up from the very first
 * frame or never shown: skipped after the first page of a visit, with reduced
 * motion, and (because it never runs) without JavaScript. If the intro has
 * not started within six seconds (its script failed), the page shows anyway;
 * once it has started it waits for the visitor to board or skip.
 */
export const INTRO_HEAD_SCRIPT = `(function(){var h=document.documentElement;try{var seen=sessionStorage.getItem("cwp-intro");var calm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;h.dataset.intro=(seen||calm)?"skip":"loading";}catch(e){h.dataset.intro="skip";}setTimeout(function(){if(h.dataset.intro==="loading"&&!h.dataset.introReady)h.dataset.intro="done";},6000);})();`;
