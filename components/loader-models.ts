import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Sprite,
  SpriteMaterial,
  Vector3,
} from "three";

/*
 * The models for the intro's flight (components/loader-scene.ts): a small
 * low-poly jet in the site's cream and forest, and soft clouds.
 */

const CREAM = "#fcf4e8";
const FOREST = "#397554";

/** Flat panels from [x, y, z] corners: each quad is two triangles. */
function panels(quads: number[][][]) {
  const positions: number[] = [];
  for (const [a, b, c, d] of quads) positions.push(...a, ...b, ...c, ...a, ...c, ...d);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.computeVertexNormals();
  return geometry;
}

/** Mirror a list of quads across the plane's centre line. */
const mirrored = (quads: number[][][]) => [...quads, ...quads.map((q) => q.map(([x, y, z]) => [-x, y, z]).reverse())];

/** A low-poly jet about 1.6 units long, nose along +z, sized down to fit the map. */
export function buildJet() {
  const body = new MeshStandardMaterial({ color: CREAM, emissive: CREAM, emissiveIntensity: 0.25, roughness: 0.45, flatShading: true });
  const trim = new MeshStandardMaterial({ color: FOREST, roughness: 0.6, flatShading: true, side: DoubleSide });
  const skin = new MeshStandardMaterial({ color: CREAM, emissive: CREAM, emissiveIntensity: 0.2, roughness: 0.55, flatShading: true, side: DoubleSide });

  const fuselage = new CylinderGeometry(0.11, 0.085, 1.2, 10).rotateX(Math.PI / 2);
  const nose = new ConeGeometry(0.11, 0.34, 10).rotateX(Math.PI / 2).translate(0, 0, 0.77);
  const tailCone = new ConeGeometry(0.085, 0.3, 10).rotateX(-Math.PI / 2).translate(0, 0, -0.75);
  const wings = panels(mirrored([
    [[0.08, -0.03, 0.26], [0.08, -0.03, -0.16], [0.82, 0.05, -0.42], [0.82, 0.05, -0.27]],
  ]));
  const tailWings = panels(mirrored([
    [[0.06, 0.02, -0.52], [0.06, 0.02, -0.76], [0.34, 0.05, -0.84], [0.34, 0.05, -0.74]],
  ]));
  const fin = panels([[[0, 0.06, -0.44], [0, 0.06, -0.86], [0, 0.4, -0.86], [0, 0.4, -0.72]]]);
  const engine = new CylinderGeometry(0.055, 0.045, 0.24, 8).rotateX(Math.PI / 2);

  const jet = new Group();
  jet.add(new Mesh(fuselage, body), new Mesh(nose, body), new Mesh(tailCone, body));
  jet.add(new Mesh(wings, skin), new Mesh(tailWings, skin), new Mesh(fin, trim));
  for (const side of [-1, 1]) {
    const pod = new Mesh(engine, trim);
    pod.position.set(side * 0.33, -0.1, 0.06);
    jet.add(pod);
  }
  jet.scale.setScalar(0.26);
  const geometries = [fuselage, nose, tailCone, wings, tailWings, fin, engine];
  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    [body, trim, skin].forEach((m) => m.dispose());
  };
  return { jet, dispose };
}

function cloudTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  if (!g) return null;
  // A few overlapping puffs, so clouds read as clouds rather than round blurs.
  for (const [x, y, r] of [[64, 70, 52], [40, 76, 34], [88, 74, 36], [62, 50, 34]]) {
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, "rgba(255,255,255,0.55)");
    grad.addColorStop(0.5, "rgba(255,255,255,0.22)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
  }
  return new CanvasTexture(c);
}

export type Cloud = { sprite: Sprite; base: number };

/**
 * Clouds share one texture. `place` gives each cloud's position and
 * `size` its width; they are added to `parent`.
 */
export function buildClouds(parent: Object3D, count: number, opacity: [number, number], place: (i: number) => Vector3, size: () => number) {
  const texture = cloudTexture();
  const clouds: Cloud[] = [];
  if (!texture) return { clouds, dispose: () => {} };
  for (let i = 0; i < count; i++) {
    const base = opacity[0] + Math.random() * (opacity[1] - opacity[0]);
    const sprite = new Sprite(new SpriteMaterial({ map: texture, color: CREAM, transparent: true, depthWrite: false, opacity: 0 }));
    const w = size();
    sprite.scale.set(w, w * 0.6, 1);
    sprite.position.copy(place(i));
    parent.add(sprite);
    clouds.push({ sprite, base });
  }
  const dispose = () => {
    clouds.forEach(({ sprite }) => sprite.material.dispose());
    texture.dispose();
  };
  return { clouds, dispose };
}
