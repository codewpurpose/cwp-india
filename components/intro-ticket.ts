/*
 * Hands-on boarding pass for the intro (components/IntroLoader.tsx):
 * the pass tilts toward the mouse with a sheen that follows it, and the stub
 * can be pulled off along the perforation. Pull far enough and it tears;
 * let go early and it springs back. The tear button still works for
 * keyboards and plain clicks.
 */

/** How far the stub has to be pulled before it tears. */
const TEAR_PX = 90;
/** Movement below this is a click, not a pull. */
const DRAG_START_PX = 6;
/** Most the pass tilts toward the pointer, in degrees. */
const MAX_TILT = 7;

type Options = {
  root: HTMLElement;
  tilt: HTMLElement;
  stub: HTMLElement;
  canTear: () => boolean;
  onTear: () => void;
};

export function attachTicketGestures({ root, tilt, stub, canTear, onTear }: Options) {
  const stacked = window.matchMedia("(max-width: 639px)");
  let start: { x: number; y: number; id: number } | null = null;
  let pulling = false;
  let justPulled = false;

  function setPull(px: number) {
    const p = Math.min(1, px / TEAR_PX);
    // Side by side the stub swings right from its bottom corner; stacked, it drops from its right corner.
    const [x, y, r] = stacked.matches ? [0, px * 0.25, -p * 12] : [px * 0.25, px * 0.06, p * 14];
    stub.style.setProperty("--pull-x", `${x}px`);
    stub.style.setProperty("--pull-y", `${y}px`);
    stub.style.setProperty("--pull-r", `${r}deg`);
    return p;
  }

  function resetPull() {
    ["--pull-x", "--pull-y", "--pull-r"].forEach((name) => stub.style.removeProperty(name));
  }

  function onDown(e: PointerEvent) {
    if (e.button !== 0 || !canTear()) return;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
  }

  function onMove(e: PointerEvent) {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!pulling) {
      if (Math.hypot(dx, dy) < DRAG_START_PX) return;
      pulling = true;
      stub.setPointerCapture(e.pointerId);
      root.classList.add("is-pulling");
    }
    setPull(Math.max(0, stacked.matches ? dy : dx));
  }

  function onUp(e: PointerEvent) {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (!pulling) return;
    pulling = false;
    justPulled = e.type === "pointerup";
    root.classList.remove("is-pulling");
    if (justPulled && Math.max(0, stacked.matches ? dy : dx) >= TEAR_PX && canTear()) onTear();
    else resetPull();
  }

  // A pull that ends over the tear button must not also count as a click on it.
  function onClickCapture(e: MouseEvent) {
    if (!justPulled) return;
    justPulled = false;
    e.preventDefault();
    e.stopPropagation();
  }

  function onHover(e: PointerEvent) {
    if (e.pointerType !== "mouse" || root.classList.contains("is-torn")) return;
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    tilt.style.setProperty("--rx", `${(-y * MAX_TILT * 2).toFixed(2)}deg`);
    tilt.style.setProperty("--ry", `${(x * MAX_TILT * 2).toFixed(2)}deg`);
    tilt.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    tilt.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  }

  function onLeave() {
    ["--rx", "--ry", "--gx", "--gy"].forEach((name) => tilt.style.removeProperty(name));
  }

  stub.addEventListener("pointerdown", onDown);
  stub.addEventListener("pointermove", onMove);
  stub.addEventListener("pointerup", onUp);
  stub.addEventListener("pointercancel", onUp);
  stub.addEventListener("click", onClickCapture, true);
  root.addEventListener("pointermove", onHover);
  root.addEventListener("pointerleave", onLeave);

  return () => {
    stub.removeEventListener("pointerdown", onDown);
    stub.removeEventListener("pointermove", onMove);
    stub.removeEventListener("pointerup", onUp);
    stub.removeEventListener("pointercancel", onUp);
    stub.removeEventListener("click", onClickCapture, true);
    root.removeEventListener("pointermove", onHover);
    root.removeEventListener("pointerleave", onLeave);
  };
}
