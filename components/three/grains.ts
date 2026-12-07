import * as THREE from "three";
import { LOGO } from "@/lib/brand/logo";

/*
 * Shared grain engine: shapes are rasterised from SVG paths and sampled into
 * N particle positions (+ palette colours). Used by the hero V and the stack.
 */

export const COL = {
  em: new THREE.Color("#18CB96"),
  mint: new THREE.Color("#8FB8AE"),
  paper: new THREE.Color("#DCEBE6"),
  spark: new THREE.Color("#FFFFFF"),
};

export type Shape = { pos: Float32Array; col: Float32Array };
export type Box = [number, number, number, number];

/** Deterministic PRNG, so shapes are stable between renders. */
export function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rasterise paths into a res×res mask and return the filled pixel coords. */
export function rasterise(paths: string[], box: Box, res: number, rule: CanvasFillRule = "nonzero") {
  const c = document.createElement("canvas");
  c.width = c.height = res;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return [] as number[];
  const [x0, y0, x1, y1] = box;
  const w = x1 - x0;
  const h = y1 - y0;
  const s = (res * 0.9) / Math.max(w, h);
  g.setTransform(s, 0, 0, s, (res - w * s) / 2 - x0 * s, (res - h * s) / 2 - y0 * s);
  g.fillStyle = "#fff";
  for (const d of paths) g.fill(new Path2D(d), rule);
  const data = g.getImageData(0, 0, res, res).data;
  const out: number[] = [];
  for (let y = 0; y < res; y++) for (let x = 0; x < res; x++) if (data[(y * res + x) * 4 + 3] > 110) out.push(x, y);
  return out;
}

export type Layer = { px: number[]; pick: (r: () => number) => THREE.Color; weight: number; z?: number };

/** Turn filled pixels into n grains in a ±1.1 square with a little depth. */
export function toShape(layers: Layer[], n: number, seed: number, res: number, depth = 0.26): Shape {
  const rand = mulberry(seed);
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const total = layers.reduce((a, l) => a + l.weight, 0);
  let i = 0;
  layers.forEach((l, li) => {
    const count = li === layers.length - 1 ? n - i : Math.round((n * l.weight) / total);
    const cnt = l.px.length / 2;
    for (let k = 0; k < count && i < n; k++, i++) {
      const p = cnt ? Math.floor(rand() * cnt) * 2 : 0;
      const x = cnt ? l.px[p] + rand() : res / 2;
      const y = cnt ? l.px[p + 1] + rand() : res / 2;
      pos[i * 3] = (x / res - 0.5) * 2.2;
      pos[i * 3 + 1] = -(y / res - 0.5) * 2.2;
      pos[i * 3 + 2] = (rand() - 0.5) * depth + (l.z ?? 0);
      const c = l.pick(rand);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
  });
  return { pos, col };
}

export const logoPick = (r: () => number) => {
  const v = r();
  return v < 0.52 ? COL.mint : v < 0.8 ? COL.paper : COL.em;
};

/** The official V: emerald body, white sparkle in front, optional hairlines. */
export function vShape(n: number, { res = 160, hair = false, depth = 0.26 } = {}): Shape {
  const [x0, , x1, y1] = LOGO.vBox;
  const top = Math.min(LOGO.vBox[1], LOGO.hairV[1]);
  const box: Box = [x0, top, x1, y1];
  const v = rasterise([LOGO.v], box, res);
  const star = rasterise([LOGO.star], box, res);
  // the sparkle sits in front of the V — drop V grains hidden behind it
  const starSet = new Set<number>();
  for (let i = 0; i < star.length; i += 2) starSet.add(star[i + 1] * res + star[i]);
  const vOnly: number[] = [];
  for (let i = 0; i < v.length; i += 2) if (!starSet.has(v[i + 1] * res + v[i])) vOnly.push(v[i], v[i + 1]);
  const layers: Layer[] = [
    { px: vOnly, pick: (r) => (r() < 0.86 ? COL.em : COL.mint), weight: hair ? 0.63 : 0.68 },
    { px: star, pick: () => COL.spark, weight: 0.32, z: 0.12 },
  ];
  if (hair) {
    const [hx0, hy, hx1] = LOGO.hairH;
    const [vx, vy0, , vy1] = LOGO.hairV;
    const t = 0.35; // hairline half-thickness, logo units
    const lines = rasterise(
      [`M${hx0} ${hy - t}H${hx1}V${hy + t}H${hx0}Z`, `M${vx - t} ${vy0}H${vx + t}V${vy1}H${vx - t}Z`],
      box,
      res
    );
    layers.push({ px: lines, pick: (r) => (r() < 0.7 ? COL.paper : COL.spark), weight: 0.05, z: 0.14 });
  }
  return toShape(layers, n, 7, res, depth);
}

export function iconShape(svg: SVGSVGElement, n: number, seed: number, res = 160): Shape {
  const vb = (svg.getAttribute("viewBox") || "0 0 24 24").split(/[\s,]+/).map(Number);
  const paths = Array.from(svg.querySelectorAll("path"))
    .map((p) => p.getAttribute("d") || "")
    .filter(Boolean);
  const px = rasterise(paths, [vb[0], vb[1], vb[0] + vb[2], vb[1] + vb[3]], res);
  return toShape([{ px, pick: logoPick, weight: 1 }], n, seed, res);
}

export const GRAIN_VERT = /* glsl */ `
  attribute vec3 color;
  attribute float seed;
  uniform float uSize;
  uniform float uPx;
  uniform float uTime;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    // each grain breathes on its own phase — a living, glittering surface
    float tw = 0.82 + 0.18 * sin(uTime * (1.2 + seed * 2.4) + seed * 60.0);
    gl_PointSize = uSize * (0.6 + seed * 0.8) * tw * uPx / -mv.z;
    vColor = color;
    vFade = clamp(1.45 + position.z * 1.2, 0.7, 1.0); // grains further back read dimmer
  }
`;

export const GRAIN_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.3, d);
    gl_FragColor = vec4(vColor * vFade, a);
  }
`;
