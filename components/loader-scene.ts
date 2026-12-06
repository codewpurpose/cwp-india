import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Line,
  LineDashedMaterial,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { INDIA_PATH } from "@/lib/india-path";
import { sampleIndia } from "@/lib/india-points";
import { buildClouds, buildJet, type Cloud } from "@/components/loader-models";

/*
 * The intro's three.js scene. Before boarding: a night sky of drifting
 * leaf-green pixels and faint clouds. fly() starts the flight: the pixels
 * sweep, north to south, into a map of India seen from the air, and a small
 * jet flies in on a dashed route, the camera chasing it through a bank of
 * cloud. As it lands a ring of light ripples out and lights come on across
 * the country. exit() scatters everything as the curtain lifts. Loaded on
 * demand so the ticket shows before three.js arrives.
 */

const FLY_MS = 3800;
const RIPPLE_MS = 900;
const LIGHTS_MS = 1500;
const POINT_SIZE = 2.6;
const TRAIL_POINTS = 160;
/** Share of the map's inner points that light up on landing. */
const LIT_SHARE = 0.12;
/* The route, in map units (the map is 4 tall, centred; z is height above it). */
const ROUTE = [
  [-4.6, -3.8, 2.8], [-2.6, -2.5, 2.1], [-0.6, -1.6, 1.6], [1.3, -0.7, 1.25],
  [1.2, 0.7, 0.9], [0.3, 1.1, 0.55], [-0.1, 0.4, 0.12],
].map(([x, y, z]) => new Vector3(x, y, z));
const LANDING = ROUTE[ROUTE.length - 1];

const VERTEX = /* glsl */ `
attribute vec3 aStart;
attribute vec3 aTarget;
attribute float aSeed;
attribute float aKind;
attribute float aLight;
uniform float uProgress;
uniform float uTime;
uniform float uRipple;
uniform float uLights;
uniform float uExit;
uniform float uSize;
uniform float uPixelRatio;
uniform vec2 uLanding;
varying float vGlow;
varying float vKind;
varying float vSettle;
varying float vLit;

float easeOut(float t) { return 1.0 - pow(1.0 - t, 3.0); }

void main() {
  float order = (2.0 - aTarget.y) / 4.0;
  float delay = order * 0.5 + aSeed * 0.22 + aKind * 0.08;
  float e = easeOut(clamp((uProgress - delay) / 0.3, 0.0, 1.0));

  vec3 swirl = vec3(
    sin(uTime * 0.6 + aSeed * 30.0),
    cos(uTime * 0.5 + aSeed * 21.0),
    sin(uTime * 0.4 + aSeed * 11.0)
  ) * 0.4;
  vec3 p = mix(aStart + swirl, aTarget, e);
  p.z += sin(aTarget.x * 2.4 + aTarget.y * 1.3 + uTime * 1.6) * 0.04 * e;

  float d = length(aTarget.xy - uLanding);
  float ring = uRipple < 0.0 ? 0.0 : exp(-pow((d - uRipple * 3.4) * 5.0, 2.0)) * (1.0 - uRipple);
  p.z += ring * 0.35;

  // Lights come on outward from the landing point, each with a little flicker.
  float lit = aLight > 0.0 ? smoothstep(0.0, 0.3, uLights * 4.4 - d - aLight * 0.7) : 0.0;
  lit *= 0.85 + 0.15 * sin(uTime * 7.0 + aSeed * 60.0);

  p += vec3((aSeed - 0.5) * 2.5, 2.0 + aSeed * 3.0, (aSeed - 0.5) * 4.0) * uExit * uExit;

  vGlow = ring;
  vKind = aKind;
  vSettle = e;
  vLit = lit;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = uSize * (1.0 + aKind * 0.35 + ring * 1.6 + lit * 1.1) * uPixelRatio * (9.0 / -mv.z);
  gl_PointSize = min(size, 16.0 * uPixelRatio);
}
`;

const FRAGMENT = /* glsl */ `
uniform vec3 uLeaf;
uniform vec3 uCream;
uniform vec3 uWarm;
varying float vGlow;
varying float vKind;
varying float vSettle;
varying float vLit;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  float square = 1.0 - smoothstep(0.3, 0.5, max(abs(q.x), abs(q.y)));
  float round = 1.0 - smoothstep(0.1, 0.5, length(q));
  float alpha = mix(square, round, vLit);
  vec3 col = mix(uCream, uLeaf, vSettle);
  col = mix(col, vec3(1.0), clamp(vGlow * 0.7 + vKind * vSettle * 0.3, 0.0, 1.0));
  col = mix(col, uWarm, vLit);
  gl_FragColor = vec4(col, alpha * clamp(0.3 + 0.55 * vSettle + vGlow + vLit, 0.0, 1.0));
}
`;

export type LoaderScene = { fly: (onArrive: () => void) => void; exit: () => void; dispose: () => void };

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const spread = (n: number) => (Math.random() - 0.5) * n;

function buildMap() {
  const { fill, border } = sampleIndia(INDIA_PATH);
  const count = fill.length / 2 + border.length / 2;
  const start = new Float32Array(count * 3);
  const target = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const kind = new Float32Array(count);
  const light = new Float32Array(count);
  let i = 0;
  for (const [list, k] of [[fill, 0], [border, 1]] as const) {
    for (let j = 0; j < list.length; j += 2, i++) {
      target.set([list[j], list[j + 1], k ? 0.02 : spread(0.06)], i * 3);
      // Start somewhere on a wide, flattened shell around the map.
      const a = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 4;
      start.set([Math.cos(a) * r, Math.sin(a) * r * 0.75, (Math.random() - 0.3) * 6], i * 3);
      seed[i] = Math.random();
      kind[i] = k;
      light[i] = !k && Math.random() < LIT_SHARE ? 0.01 + Math.random() : 0;
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(target, 3));
  geometry.setAttribute("aTarget", new BufferAttribute(target, 3));
  geometry.setAttribute("aStart", new BufferAttribute(start, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seed, 1));
  geometry.setAttribute("aKind", new BufferAttribute(kind, 1));
  geometry.setAttribute("aLight", new BufferAttribute(light, 1));
  return geometry;
}

export function startLoaderScene(canvas: HTMLCanvasElement): LoaderScene | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pixelRatio);

  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, 0.05, 100);
  const startCam = new Vector3(0, 0, 9);
  camera.position.copy(startCam);
  const group = new Group();
  scene.add(group);
  // Soft sky light, plus a low warm sun for the jet's flat-shaded panels.
  const sun = new DirectionalLight("#ffe2b0", 2.6);
  sun.position.set(-2, -3, 8);
  scene.add(new HemisphereLight("#fffbf5", "#397554", 2), sun);

  const mapGeometry = buildMap();
  const uniforms = {
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uRipple: { value: -1 },
    uLights: { value: 0 },
    uExit: { value: 0 },
    uSize: { value: POINT_SIZE },
    uPixelRatio: { value: pixelRatio },
    uLanding: { value: [LANDING.x, LANDING.y] },
    uLeaf: { value: new Color("#b2ddb5") },
    uCream: { value: new Color("#fcf4e8") },
    uWarm: { value: new Color("#ffd98f") },
  };
  const mapMaterial = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  group.add(new Points(mapGeometry, mapMaterial));

  const route = new CatmullRomCurve3(ROUTE, false, "centripetal");
  const trailMaterial = new LineDashedMaterial({ color: "#b2ddb5", dashSize: 0.09, gapSize: 0.07, transparent: true, opacity: 0.9 });
  const trail = new Line(new BufferGeometry().setFromPoints(route.getSpacedPoints(TRAIL_POINTS)), trailMaterial);
  trail.computeLineDistances();
  trail.geometry.setDrawRange(0, 0);
  const { jet, dispose: disposeJet } = buildJet();
  jet.visible = false;
  group.add(trail, jet);

  // Faint clouds in the sky behind the ticket, and a bank on the route that the flight passes through.
  const sky = buildClouds(scene, 14, [0.05, 0.13], () => new Vector3(spread(12), spread(8), 0.8 + Math.random() * 5.8), () => 4 + Math.random() * 4);
  const bank = buildClouds(group, 10, [0.35, 0.6], (i) => route.getPointAt(0.05 + i * 0.055).add(new Vector3(spread(0.7), spread(0.7), spread(0.25))), () => 1.3 + Math.random() * 1.2);

  const pointer = { x: 0, y: 0 };
  function onPointer(e: PointerEvent) {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  }
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Fit the 4-unit-tall, ~4.3-unit-wide map with a margin.
    const viewH = 2 * startCam.z * Math.tan((camera.fov * Math.PI) / 360);
    const fit = Math.min(1, (viewH * camera.aspect * 0.8) / 4.3, (viewH * 0.7) / 4);
    group.scale.setScalar(fit);
    // Points shrink with the map so a narrow screen sees the same picture, just smaller.
    uniforms.uSize.value = POINT_SIZE * Math.max(fit, 0.5);
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer);

  let frame = 0;
  let flyStart = -1;
  let rippleStart = -1;
  let lightsStart = -1;
  let exitStart = -1;
  let onArrive: (() => void) | null = null;
  const t0 = performance.now();
  const look = new Vector3();
  const camTarget = new Vector3();
  const lookTarget = new Vector3();
  const planeW = new Vector3();
  const tangentW = new Vector3();
  const normalW = new Vector3();
  const chase = new Vector3();
  const ahead = new Vector3();
  const spot = new Vector3();

  function flight(now: number) {
    const t = clamp01((now - flyStart) / FLY_MS);
    uniforms.uProgress.value = easeOut(clamp01(t / 0.42)) * 1.18;
    const tilt = easeInOut(clamp01(t / 0.35));
    group.rotation.x = -0.2 + (-0.95 + 0.2) * tilt;
    group.rotation.y *= 1 - tilt;
    group.updateMatrixWorld();

    const u = easeInOut(clamp01((t - 0.1) / 0.82));
    const local = route.getPointAt(u);
    jet.position.copy(local);
    planeW.copy(local).applyMatrix4(group.matrixWorld);
    tangentW.copy(route.getTangentAt(u)).transformDirection(group.matrixWorld);
    jet.lookAt(ahead.copy(planeW).add(tangentW));
    jet.rotateZ(Math.sin(u * Math.PI * 2.2) * 0.5 * (1 - u));
    trail.geometry.setDrawRange(0, Math.floor(u * TRAIL_POINTS) + 1);

    // Chase from behind and above the jet, blending in from the wide shot.
    // Distances follow the map's scale, so narrow screens get the same framing.
    const s = group.scale.x;
    normalW.set(0, 0, 1).applyQuaternion(group.quaternion);
    chase.copy(planeW).addScaledVector(tangentW, -2.4 * s).addScaledVector(normalW, 1.05 * s);
    const follow = smooth(0.08, 0.4, t);
    camTarget.copy(startCam).lerp(chase, follow);
    lookTarget.set(0, 0, 0).lerp(ahead.copy(planeW).addScaledVector(tangentW, 1.2 * s), follow);

    if (t > 0.82 && lightsStart < 0) lightsStart = now;
    if (t >= 1 && rippleStart < 0) rippleStart = now;
    if (rippleStart >= 0 && now - rippleStart > RIPPLE_MS && onArrive) {
      const done = onArrive;
      onArrive = null;
      done();
    }
    return t;
  }

  /** Clouds fade out as the camera reaches them, so flying through one is a brief soft white-out. */
  function shadeClouds(clouds: Cloud[], level: number, drift: number) {
    for (const { sprite, base } of clouds) {
      sprite.position.x += drift * Math.sin(base * 90);
      const near = smooth(0.25, 1.6, sprite.getWorldPosition(spot).distanceTo(camera.position));
      sprite.material.opacity = base * near * level;
    }
  }

  function render(now: number) {
    const time = (now - t0) / 1000;
    uniforms.uTime.value = time;
    const flying = flyStart >= 0;
    let t = 0;
    if (!flying) {
      group.rotation.x = -0.2 + pointer.y * 0.15;
      group.rotation.y = Math.sin(time * 0.3) * 0.2 + pointer.x * 0.3;
      camTarget.copy(startCam);
      lookTarget.set(pointer.x * 0.6, -pointer.y * 0.4, 0);
    } else {
      t = flight(now);
    }
    camera.position.lerp(camTarget, flying ? 0.1 : 0.05);
    look.lerp(lookTarget, 0.1);
    camera.lookAt(look);

    uniforms.uRipple.value = rippleStart < 0 ? -1 : Math.min(1, (now - rippleStart) / RIPPLE_MS);
    uniforms.uLights.value = lightsStart < 0 ? 0 : clamp01((now - lightsStart) / LIGHTS_MS);
    const exit = exitStart < 0 ? 0 : Math.min(1, (now - exitStart) / 900);
    uniforms.uExit.value = exit;
    const fadeOut = (1 - smooth(0.78, 1, t)) * (1 - exit);
    shadeClouds(sky.clouds, fadeOut, flying ? 0 : 0.0015 * Math.sin(time * 0.2));
    shadeClouds(bank.clouds, smooth(0, 0.12, t) * (1 - smooth(0.6, 0.8, t)) * (1 - exit), 0);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }
  frame = requestAnimationFrame(render);

  return {
    fly: (done) => {
      if (flyStart >= 0) return;
      onArrive = done;
      flyStart = performance.now();
      jet.visible = true;
    },
    exit: () => { exitStart = performance.now(); },
    dispose: () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      mapGeometry.dispose();
      mapMaterial.dispose();
      trail.geometry.dispose();
      trailMaterial.dispose();
      disposeJet();
      sky.dispose();
      bank.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
