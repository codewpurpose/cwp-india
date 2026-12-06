/**
 * Turns the India outline (an SVG path in a 400 x 377 box) into points for
 * the loader scene: an even grid of points inside the border, plus points
 * spaced along the border itself. Browser only: it uses a canvas and an SVG
 * element to measure the path.
 */

const BOX_W = 400;
const BOX_H = 377;

export type IndiaPoints = {
  /** x, y pairs centred on 0 and scaled so the map is 4 units tall. */
  fill: Float32Array;
  border: Float32Array;
};

function toScene(x: number, y: number): [number, number] {
  const scale = 4 / BOX_H;
  return [(x - BOX_W / 2) * scale, (BOX_H / 2 - y) * scale];
}

function sampleFill(path: Path2D, step: number): number[] {
  const canvas = document.createElement("canvas");
  canvas.width = BOX_W;
  canvas.height = BOX_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];
  const out: number[] = [];
  for (let y = 0; y < BOX_H; y += step) {
    // Every other row shifts half a step, so the dots sit in a soft hex pattern.
    const shift = (Math.round(y / step) % 2) * (step / 2);
    for (let x = shift; x < BOX_W; x += step) {
      if (ctx.isPointInPath(path, x, y)) out.push(...toScene(x, y));
    }
  }
  return out;
}

function sampleBorder(d: string, spacing: number): number[] {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", d);
  svg.appendChild(el);
  svg.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
  document.body.appendChild(svg);
  const out: number[] = [];
  try {
    const length = el.getTotalLength();
    for (let s = 0; s < length; s += spacing) {
      const p = el.getPointAtLength(s);
      out.push(...toScene(p.x, p.y));
    }
  } finally {
    svg.remove();
  }
  return out;
}

export function sampleIndia(d: string, { step = 4.6, spacing = 2.2 } = {}): IndiaPoints {
  return {
    fill: new Float32Array(sampleFill(new Path2D(d), step)),
    border: new Float32Array(sampleBorder(d, spacing)),
  };
}
