"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { LOGO } from "@/lib/brand/logo";

/**
 * Tech stack as 3D grains. A few thousand particles start as the DevCraft V
 * (with its sparkle), then burst and re-assemble into each technology mark.
 * Shapes are sampled at runtime from the SVG paths of the icons rendered in
 * the grid next to it ([data-tech-icon] inside `iconsRoot`), so the grains
 * always match the visible logos.
 *
 * Palette only: mint / emerald / off-white grains on the dark section.
 */

export type TechItem = { name: string; role: string };

const COL = {
  em: new THREE.Color("#18CB96"),
  mint: new THREE.Color("#8FB8AE"),
  paper: new THREE.Color("#DCEBE6"),
  spark: new THREE.Color("#FFFFFF"),
};

type Shape = { pos: Float32Array; col: Float32Array };

// deterministic PRNG (stable shapes between renders)
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const RES = 160;

/** Rasterise paths into a RES×RES mask and return the filled pixel coords. */
function rasterise(
  paths: string[],
  box: [number, number, number, number],
  rule: CanvasFillRule = "nonzero",
) {
  const c = document.createElement("canvas");
  c.width = c.height = RES;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return [] as number[];
  const [x0, y0, x1, y1] = box;
  const w = x1 - x0;
  const h = y1 - y0;
  const s = (RES * 0.9) / Math.max(w, h);
  g.setTransform(
    s,
    0,
    0,
    s,
    (RES - w * s) / 2 - x0 * s,
    (RES - h * s) / 2 - y0 * s,
  );
  g.fillStyle = "#fff";
  for (const d of paths) g.fill(new Path2D(d), rule);
  const data = g.getImageData(0, 0, RES, RES).data;
  const out: number[] = [];
  for (let y = 0; y < RES; y++)
    for (let x = 0; x < RES; x++)
      if (data[(y * RES + x) * 4 + 3] > 140) out.push(x, y);
  return out;
}

/** Turn filled pixels into N grains in a ±1.1 cube with a little depth. */
function toShape(
  layers: {
    px: number[];
    pick: (r: () => number) => THREE.Color;
    weight: number;
  }[],
  n: number,
  seed: number,
): Shape {
  const rand = mulberry(seed);
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const total = layers.reduce((a, l) => a + l.weight, 0);
  let i = 0;
  layers.forEach((l, li) => {
    const count =
      li === layers.length - 1 ? n - i : Math.round((n * l.weight) / total);
    const cnt = l.px.length / 2;
    for (let k = 0; k < count && i < n; k++, i++) {
      const p = cnt ? Math.floor(rand() * cnt) * 2 : 0;
      const x = cnt ? l.px[p] + rand() : RES / 2;
      const y = cnt ? l.px[p + 1] + rand() : RES / 2;
      pos[i * 3] = (x / RES - 0.5) * 2.2;
      pos[i * 3 + 1] = -(y / RES - 0.5) * 2.2;
      pos[i * 3 + 2] = (rand() - 0.5) * 0.26 + (li === 1 ? 0.12 : 0);
      const c = l.pick(rand);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
  });
  return { pos, col };
}

const logoPick = (r: () => number) => {
  const v = r();
  return v < 0.52 ? COL.mint : v < 0.8 ? COL.paper : COL.em;
};

function vShape(n: number): Shape {
  const [x0, , x1, y1] = LOGO.vBox;
  const top = Math.min(LOGO.vBox[1], LOGO.hairV[1]);
  const box: [number, number, number, number] = [x0, top, x1, y1];
  const v = rasterise([LOGO.v], box);
  const star = rasterise([LOGO.star], box);
  // the sparkle sits in front of the V — drop V grains hidden behind it
  const starSet = new Set<number>();
  for (let i = 0; i < star.length; i += 2)
    starSet.add(star[i + 1] * RES + star[i]);
  const vOnly: number[] = [];
  for (let i = 0; i < v.length; i += 2)
    if (!starSet.has(v[i + 1] * RES + v[i])) vOnly.push(v[i], v[i + 1]);
  return toShape(
    [
      {
        px: vOnly,
        pick: (r) => (r() < 0.86 ? COL.em : COL.mint),
        weight: 0.68,
      },
      { px: star, pick: () => COL.spark, weight: 0.32 },
    ],
    n,
    7,
  );
}

function iconShape(svg: SVGSVGElement, n: number, seed: number): Shape {
  const vb = (svg.getAttribute("viewBox") || "0 0 24 24")
    .split(/[\s,]+/)
    .map(Number);
  const paths = Array.from(svg.querySelectorAll("path"))
    .map((p) => p.getAttribute("d") || "")
    .filter(Boolean);
  const px = rasterise(paths, [vb[0], vb[1], vb[0] + vb[2], vb[1] + vb[3]]);
  return toShape([{ px, pick: logoPick, weight: 1 }], n, seed);
}

const VERT = /* glsl */ `
  attribute vec3 color;
  attribute float seed;
  uniform float uSize;
  uniform float uPx;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float s = uSize * (0.65 + seed * 0.7);
    gl_PointSize = s * uPx / -mv.z;
    vColor = color;
    vFade = clamp(1.25 + position.z * 1.4, 0.45, 1.0); // grains further back read dimmer
  }
`;
const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.18, d);
    gl_FragColor = vec4(vColor * vFade, a);
  }
`;

export function TechGrains({
  items,
  iconsRoot,
  hover,
  className = "",
}: {
  items: TechItem[];
  /** element containing the rendered icons, each <svg data-tech-icon> in item order */
  iconsRoot: React.RefObject<HTMLElement | null>;
  /** index of the hovered tech tile (null = auto-cycle) */
  hover: number | null;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<number | null>(hover);
  const [label, setLabel] = useState(-1); // -1 = the V
  useEffect(() => {
    hoverRef.current = hover;
  }, [hover]);

  useEffect(() => {
    const el = host.current;
    const icons = iconsRoot.current;
    if (!el || !icons) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const small = window.innerWidth < 768;
    const N = small ? 2600 : 5200;

    // shapes: 0 = V, 1.. = icons
    const svgs = Array.from(
      icons.querySelectorAll<SVGSVGElement>("svg[data-tech-icon]"),
    );
    const shapes: Shape[] = [
      vShape(N),
      ...svgs.map((s, i) => iconShape(s, N, 101 + i)),
    ];

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "low-power",
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.z = 4.6;

    const pos = new Float32Array(shapes[0].pos);
    const col = new Float32Array(shapes[0].col);
    const vel = new Float32Array(N * 3);
    const stiff = new Float32Array(N);
    const seeds = new Float32Array(N);
    const r = mulberry(3);
    // start scattered so the V assembles on first view
    for (let i = 0; i < N; i++) {
      stiff[i] = 0.04 + r() * 0.045;
      seeds[i] = r();
      if (!reduced) {
        pos[i * 3] = (r() - 0.5) * 6;
        pos[i * 3 + 1] = (r() - 0.5) * 4;
        pos[i * 3 + 2] = (r() - 0.5) * 4;
      }
    }
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3);
    const colAttr = new THREE.BufferAttribute(col, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    colAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("position", posAttr);
    geo.setAttribute("color", colAttr);
    geo.setAttribute("seed", new THREE.BufferAttribute(seeds, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending, // additive would wash dense areas to white, off-palette
      uniforms: { uSize: { value: small ? 0.05 : 0.042 }, uPx: { value: 1 } },
    });
    const points = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      mat.uniforms.uPx.value = h * dpr * 0.9;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let shape = 0;
    let held = 0; // simulated ms on the current shape (not wall time, so slow devices never skip shapes)
    const go = (next: number) => {
      if (next === shape || !shapes[next]) return;
      shape = next;
      held = 0;
      setLabel(next - 1);
      if (reduced) {
        pos.set(shapes[next].pos);
        posAttr.needsUpdate = true;
      } else {
        // burst outward before re-assembling
        for (let i = 0; i < N; i++) {
          vel[i * 3] += (r() - 0.5) * 0.05;
          vel[i * 3 + 1] += (r() - 0.5) * 0.05;
          vel[i * 3 + 2] += (r() - 0.2) * 0.09;
        }
      }
    };

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const cl = (v: number) => Math.max(-1, Math.min(1, v));
      pointer.tx = cl(((e.clientX - b.left) / b.width - 0.5) * 2);
      pointer.ty = cl(((e.clientY - b.top) / b.height - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const frame = () => {
      raf = 0;
      if (!visible) return;
      const now = performance.now();
      const t = (now - t0) / 1000;
      // time-based: on slow frames take up to 3 sim steps so shapes still settle
      const steps = Math.max(1, Math.min(3, Math.round((now - last) / 16.7)));
      last = now;
      held += steps * 16.7;

      // who drives the shape: hovered tile, else auto-cycle (V first, then each mark)
      const h = hoverRef.current;
      if (h != null) go(h + 1);
      else if (held > (shape === 0 ? 3400 : 2600))
        go((shape + 1) % shapes.length);

      const tgt = shapes[shape];
      if (!reduced) {
        for (let st = 0; st < steps; st++)
          for (let i = 0; i < N; i++) {
            const k = stiff[i];
            for (let a = 0; a < 3; a++) {
              const j = i * 3 + a;
              vel[j] = (vel[j] + (tgt.pos[j] - pos[j]) * k) * 0.8;
              pos[j] += vel[j];
              col[j] += (tgt.col[j] - col[j]) * 0.06;
            }
            // living grain: tiny drift
            pos[i * 3 + 2] += Math.sin(t * 1.3 + seeds[i] * 40) * 0.0009;
          }
        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        // gentle turn so depth reads, never edge-on (logos must stay legible)
        group.rotation.y = Math.sin(t * 0.45) * 0.24 + pointer.x * 0.2;
        group.rotation.x = Math.sin(t * 0.31) * 0.08 + pointer.y * 0.12;
      } else {
        col.set(tgt.col);
        colAttr.needsUpdate = true;
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      },
      { rootMargin: "80px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [iconsRoot]);

  const cur = label >= 0 ? items[label] : null;
  return (
    <div className={`relative ${className}`}>
      <div ref={host} className="absolute inset-0" aria-hidden />
      <p
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-baseline justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]"
        aria-live="polite"
      >
        <span className="text-em">{cur ? cur.name : "DevCraft"}</span>
        <span className="text-paper-faint">
          {cur ? cur.role : "The whole stack, one team"}
        </span>
      </p>
    </div>
  );
}
