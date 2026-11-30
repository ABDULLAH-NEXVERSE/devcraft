"use client";

import React, { useEffect, useMemo, useRef, useSyncExternalStore, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { V_MARK, V_PITCH } from "./vMark";

/* ------------------------------------------------------------------ */
/*  "Assembled" voxel field                                            */
/*  ~400 emerald cubes that rebuild into a new formation per section.  */
/*  Palette: emerald #18CB96 cubes, mint/pine accents, white logo sparkle. */
/* ------------------------------------------------------------------ */

export type Formation =
  | "v"
  | "browser"
  | "phone"
  | "scatter"
  | "layers"
  | "stack"
  | "grid"
  | "arrow"
  | "ring"
  | "teams"
  | "hidden";

/** side: -1 left, 0 centre, 1 right (fraction of half the viewport) */
export type VoxelState = { formation: Formation; side: number; scale: number };
export type VoxelDriver = MutableRefObject<VoxelState>;

const N = 680;
const G = 0.2; // grid pitch
/** [x, y, z, colour?] — colour: 0 emerald (default), 1 sparkle white, 2 mint, 3 pine */
type P = [number, number, number] | [number, number, number, number];

/* ---------------- formation generators (centred, ~3.4 units tall) ---------------- */

/** The official DevCraft V, voxel-sampled from the logo asset (see vMark.ts). */
function vMark(): P[] {
  return V_MARK.map(([x, y, z, c]) => [x, y, z, c] as P);
}

function rectOutline(w: number, h: number, depth = 1, z0 = 0): P[] {
  const pts: P[] = [];
  const cw = Math.round(w / G), ch = Math.round(h / G);
  for (let d = 0; d < depth; d++)
    for (let i = 0; i <= cw; i++)
      for (let j = 0; j <= ch; j++) {
        if (i === 0 || j === 0 || i === cw || j === ch) pts.push([-w / 2 + i * G, -h / 2 + j * G, z0 + d * G]);
      }
  return pts;
}

function fillRect(x0: number, y0: number, w: number, h: number, z = 0): P[] {
  const pts: P[] = [];
  for (let i = 0; i <= Math.round(w / G); i++) for (let j = 0; j <= Math.round(h / G); j++) pts.push([x0 + i * G, y0 + j * G, z]);
  return pts;
}

function browser(): P[] {
  const pts = rectOutline(3.6, 2.4, 2, -0.1);
  pts.push(...fillRect(-1.6, 0.8, 3.2, 0.2, 0)); // title bar
  pts.push(...fillRect(-1.4, -0.2, 1.2, 0.6, 0.2)); // hero block (lifted)
  pts.push(...fillRect(0.2, 0.2, 1.2, 0.2, 0.1)); // text lines
  pts.push(...fillRect(0.2, -0.2, 0.8, 0.0, 0.1));
  pts.push(...fillRect(-1.4, -0.8, 0.6, 0.2, 0.1), ...fillRect(-0.4, -0.8, 0.6, 0.2, 0.1), ...fillRect(0.6, -0.8, 0.6, 0.2, 0.1));
  return pts;
}

function phone(): P[] {
  const pts = rectOutline(1.6, 3.2, 2, -0.1);
  pts.push(...fillRect(-0.4, 1.2, 0.8, 0.0, 0.1)); // notch
  pts.push(...fillRect(-0.6, 0.2, 1.2, 0.6, 0.15));
  pts.push(...fillRect(-0.6, -0.6, 1.2, 0.2, 0.1), ...fillRect(-0.6, -1.2, 0.6, 0.2, 0.1));
  return pts;
}

function scatter(): P[] {
  const pts: P[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 300; i++) {
    const y = 1 - (i / 299) * 2, r = Math.sqrt(1 - y * y), th = golden * i;
    const R = 1.7 + (i % 5) * 0.06;
    pts.push([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R]);
  }
  return pts;
}

function layers(): P[] {
  const pts: P[] = [];
  [-1, 0, 1].forEach((k) => {
    for (let i = 0; i < 11; i++) for (let j = 0; j < 8; j++) pts.push([-1.0 + i * G + k * 0.35, -0.7 + j * G + k * 0.35, k * 0.75]);
  });
  return pts;
}

function stack(): P[] {
  const pts: P[] = [];
  let y = -1.6;
  for (let size = 7; size >= 1; size--) {
    const o = ((size - 1) * G * 1.1) / 2;
    for (let i = 0; i < size; i++) for (let k = 0; k < size; k++) pts.push([-o + i * G * 1.1, y, -o + k * G * 1.1]);
    y += G * 1.1 * 2.2;
  }
  return pts;
}

function grid(): P[] {
  const pts: P[] = [];
  for (let i = 0; i < 14; i++)
    for (let k = 0; k < 14; k++) {
      const lifted = (i * 7 + k * 3) % 11 === 0; // a few "failing cases" pop up
      pts.push([-1.3 + i * G, lifted ? -0.2 : -0.9, -1.3 + k * G]);
    }
  return pts;
}

function arrow(): P[] {
  const pts: P[] = [];
  for (let j = 0; j < 9; j++) for (let i = -1; i <= 1; i++) for (let d = 0; d < 2; d++) pts.push([i * G, -1.7 + j * G, d * G - 0.1]);
  for (let row = 0; row < 7; row++) {
    const half = 6 - row;
    for (let i = -half; i <= half; i++) for (let d = 0; d < 2; d++) pts.push([i * G, 0.1 + row * G, d * G - 0.1]);
  }
  return pts;
}

function ring(): P[] {
  const pts: P[] = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    for (let t = 0; t < 4; t++) {
      const b = (t / 4) * Math.PI * 2;
      const r = 1.55 + Math.cos(b) * 0.14;
      pts.push([Math.cos(a) * r, Math.sin(b) * 0.14, Math.sin(a) * r]);
    }
  }
  // core
  for (let i = 0; i < 40; i++) {
    const y = 1 - (i / 39) * 2, r = Math.sqrt(1 - y * y), th = i * 2.4;
    pts.push([Math.cos(th) * r * 0.55, y * 0.55, Math.sin(th) * r * 0.55]);
  }
  return pts;
}

function teams(): P[] {
  const pts: P[] = [];
  const blob = (cx: number) => {
    for (let i = 0; i < 120; i++) {
      const y = 1 - (i / 119) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399;
      pts.push([cx + Math.cos(th) * r * 0.85, y * 0.85 - 0.3, Math.sin(th) * r * 0.85]);
    }
  };
  blob(-1.5);
  blob(1.5);
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, x = -1.5 + 3 * t;
    pts.push([x, 0.6 + Math.sin(t * Math.PI) * 1.1, 0]); // the hand-off arc
  }
  return pts;
}

const FORMATIONS: Record<Formation, () => P[]> = {
  v: vMark,
  browser,
  phone,
  scatter,
  layers,
  stack,
  grid,
  arrow,
  ring,
  teams,
  hidden: () => [],
};

/* ---------------- the instanced field ---------------- */

// Palette colours (+ the logo's white sparkle)
const COLORS = [
  new THREE.Color("#18cb96"), // 0 emerald
  new THREE.Color(2.2, 2.2, 2.2), // 1 sparkle: logo white, over-bright so lighting never greys it
  new THREE.Color("#8fb8ae"), // 2 soft mint
  new THREE.Color("#27524b"), // 3 emerald forest
];
/** cube size relative to the base pitch, per formation */
const CUBE_SCALE: Partial<Record<Formation, number>> = { v: (V_PITCH / G) * 1.08 };

/** Deterministic pseudo-random in [0,1) — pure, so it is safe anywhere. */
function rand(i: number, k: number) {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

type Sim = {
  pos: Float32Array;
  scl: Float32Array;
  delay: Float32Array;
  phase: Float32Array;
  col: Float32Array;
  current: Formation | "";
  changedAt: number;
  wave: number;
};

function createSim(): Sim {
  const pos = new Float32Array(N * 3);
  const delay = new Float32Array(N);
  const phase = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    // start exploded far out — the first build is the intro animation
    pos.set([(rand(i, 1) - 0.5) * 14, (rand(i, 2) - 0.5) * 10, (rand(i, 3) - 0.5) * 8], i * 3);
    delay[i] = rand(i, 4) * 0.55;
    phase[i] = rand(i, 5) * Math.PI * 2;
  }
  const col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) col.set([COLORS[0].r, COLORS[0].g, COLORS[0].b], i * 3);
  return { pos, scl: new Float32Array(N), delay, phase, col, current: "", changedAt: 0, wave: 0 };
}

function Field({ driver, reduced }: { driver: VoxelDriver; reduced: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const geo = useMemo(() => new RoundedBoxGeometry(0.155, 0.155, 0.155, 3, 0.03), []);
  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ roughness: 0.32, metalness: 0.05, clearcoat: 0.7, clearcoatRoughness: 0.25 }),
    []
  );
  const targets = useMemo(() => {
    const m = {} as Record<Formation, { pos: Float32Array; col: Float32Array; count: number; size: number }>;
    (Object.keys(FORMATIONS) as Formation[]).forEach((f) => {
      const pts = FORMATIONS[f]().slice(0, N);
      const pos = new Float32Array(N * 3);
      const col = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        if (p) pos.set([p[0], p[1], p[2]], i * 3);
        // explicit colour (the V) or sparse palette accents for abstract forms
        const ci = p && p.length === 4 ? p[3] : i % 23 === 0 ? 2 : i % 11 === 0 ? 3 : 0;
        const c = COLORS[ci];
        col.set([c.r, c.g, c.b], i * 3);
      }
      m[f] = { pos, col, count: pts.length, size: CUBE_SCALE[f] ?? 1 };
    });
    return m;
  }, []);
  // Mutable simulation state lives in a ref (written every frame, never during render).
  const simRef = useRef<Sim | null>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const tmpColor = useMemo(() => new THREE.Color(), []);
  useEffect(() => {
    const m = mesh.current;
    if (!m) return;
    for (let i = 0; i < N; i++) m.setColorAt(i, COLORS[0]);
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  useFrame((state, dt) => {
    const m = mesh.current, g = group.current;
    if (!m || !g) return;
    const sim = (simRef.current ??= createSim());
    const t = state.clock.elapsedTime;
    const want = driver.current;
    if (want.formation !== sim.current) {
      sim.current = want.formation;
      sim.changedAt = t;
      sim.wave++;
      for (let i = 0; i < N; i++) sim.delay[i] = (((i * 37) % N) / N) * 0.45 + rand(i, sim.wave) * 0.12; // sweeping wave
    }
    const tgt = targets[want.formation];
    const since = t - sim.changedAt;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 5.5);

    for (let i = 0; i < N; i++) {
      const on = i < tgt.count;
      if (reduced || since > sim.delay[i]) {
        const o = i * 3;
        if (on) {
          sim.pos[o] += (tgt.pos[o] - sim.pos[o]) * k;
          sim.pos[o + 1] += (tgt.pos[o + 1] - sim.pos[o + 1]) * k;
          sim.pos[o + 2] += (tgt.pos[o + 2] - sim.pos[o + 2]) * k;
        }
        sim.scl[i] += ((on ? tgt.size : 0) - sim.scl[i]) * k;
        sim.col[o] += (tgt.col[o] - sim.col[o]) * k;
        sim.col[o + 1] += (tgt.col[o + 1] - sim.col[o + 1]) * k;
        sim.col[o + 2] += (tgt.col[o + 2] - sim.col[o + 2]) * k;
      }
      tmpColor.setRGB(sim.col[i * 3], sim.col[i * 3 + 1], sim.col[i * 3 + 2]);
      m.setColorAt(i, tmpColor);
      const bob = reduced ? 0 : Math.sin(t * 1.3 + sim.phase[i]) * 0.018;
      dummy.position.set(sim.pos[i * 3], sim.pos[i * 3 + 1] + bob, sim.pos[i * 3 + 2]);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(Math.max(sim.scl[i], 0.0001));
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;

    // Group: slide to the requested side, idle spin + pointer parallax
    const damp = THREE.MathUtils.damp;
    const vw = state.viewport.width;
    g.position.x = damp(g.position.x, want.side * vw * 0.3, 3, dt);
    g.scale.setScalar(damp(g.scale.x, want.scale, 3, dt));
    // gentle sway (not a full spin) keeps every formation readable
    // the logo stays near face-on so it always reads as the DevCraft V
    const isV = want.formation === "v";
    const sway = reduced ? 0 : Math.sin(t * 0.35) * (isV ? 0.2 : 0.45);
    g.rotation.y = damp(g.rotation.y, sway + (isV ? -0.05 : -0.3) + state.pointer.x * (isV ? 0.2 : 0.35), 2.5, dt);
    g.rotation.x = damp(g.rotation.x, 0.12 - state.pointer.y * 0.2, 2.5, dt);
  });

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[geo, mat, N]} castShadow frustumCulled={false} />
    </group>
  );
}

const RM = "(prefers-reduced-motion: reduce)";
function useReduced() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(RM);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(RM).matches,
    () => false
  );
}

export function VoxelCanvas({ driver, className = "" }: { driver: VoxelDriver; className?: string }) {
  const reduced = useReduced();
  return (
    <div className={className} aria-hidden>
      <Canvas flat dpr={[1, 1.75]} camera={{ position: [0, 0, 10], fov: 30 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 6]} intensity={1.6} />
        <directionalLight position={[-6, -2, 3]} intensity={0.45} color="#18cb96" />
        <hemisphereLight args={["#dcebe6", "#17322e", 0.55]} />
        <Field driver={driver} reduced={reduced} />
      </Canvas>
    </div>
  );
}
