"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { GRAIN_FRAG, GRAIN_VERT, mulberry, vShape } from "./grains";

/**
 * Hero: the official V (sparkle + hairlines) made of fine 3D grains.
 * - assembles from a scattered cloud on load
 * - grains part around the cursor and flow back
 * - drifts apart in depth as the hero scrolls away
 * Pauses off-screen; static under prefers-reduced-motion.
 */

const LG = "(min-width: 1024px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(LG);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function HeroGrains({ only, className = "" }: { only: "desktop" | "mobile"; className?: string }) {
  const desktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(LG).matches,
    () => null
  );
  if (desktop === null || desktop !== (only === "desktop")) return null;
  return <GrainCanvas desktop={desktop} className={className} />;
}

function GrainCanvas({ desktop, className }: { desktop: boolean; className: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = desktop ? 28000 : 11000;
    const target = vShape(N, { res: desktop ? 380 : 260, hair: true, depth: 0.42 });

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camZ = desktop ? 6.4 : 4.4;
    const fov = 32;
    const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 50);
    camera.position.z = camZ;

    const r = mulberry(11);
    const pos = new Float32Array(N * 3);
    const vel = new Float32Array(N * 3);
    const dir = new Float32Array(N * 3); // per-grain drift direction for the scroll-away
    const stiff = new Float32Array(N);
    const seeds = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      stiff[i] = 0.025 + r() * 0.04;
      seeds[i] = r();
      // random direction on a sphere, biased toward the viewer
      const u = r() * 2 - 1;
      const th = r() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      dir[i * 3] = s * Math.cos(th);
      dir[i * 3 + 1] = s * Math.sin(th);
      dir[i * 3 + 2] = Math.abs(u) * 0.8 + 0.2;
      if (reduced) {
        pos[i * 3] = target.pos[i * 3];
        pos[i * 3 + 1] = target.pos[i * 3 + 1];
        pos[i * 3 + 2] = target.pos[i * 3 + 2];
      } else {
        const rad = 2.2 + r() * 2.5;
        pos[i * 3] = dir[i * 3] * rad;
        pos[i * 3 + 1] = dir[i * 3 + 1] * rad;
        pos[i * 3 + 2] = (r() - 0.5) * 4;
      }
    }

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("position", posAttr);
    geo.setAttribute("color", new THREE.BufferAttribute(target.col, 3));
    geo.setAttribute("seed", new THREE.BufferAttribute(seeds, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: GRAIN_VERT,
      fragmentShader: GRAIN_FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: { uSize: { value: desktop ? 0.023 : 0.027 }, uPx: { value: 1 }, uTime: { value: 0 } },
    });
    const group = new THREE.Group();
    if (desktop) group.position.x = 0.18; // keep clear of the headline
    group.add(new THREE.Points(geo, mat));
    scene.add(group);

    let halfH = 1;
    let halfW = 1;
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      mat.uniforms.uPx.value = h * dpr * 0.9;
      halfH = Math.tan(((fov / 2) * Math.PI) / 180) * camZ;
      halfW = halfH * camera.aspect;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // cursor in the V's own plane (world units); inactive when off the canvas
    const ptr = { x: 0, y: 0, on: false, rx: 0, ry: 0, trx: 0, try: 0 };
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const nx = ((e.clientX - b.left) / b.width) * 2 - 1;
      const ny = -(((e.clientY - b.top) / b.height) * 2 - 1);
      ptr.on = Math.abs(nx) <= 1 && Math.abs(ny) <= 1 && e.pointerType === "mouse";
      ptr.x = nx * halfW - group.position.x;
      ptr.y = ny * halfH;
      ptr.trx = Math.max(-1, Math.min(1, nx));
      ptr.try = Math.max(-1, Math.min(1, ny));
    };
    const onLeave = () => (ptr.on = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let visible = false;
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const R = 0.42; // cursor influence radius (world units)
    const SPIN = (Math.PI * 2) / 14; // one full revolution every ~14 s
    let spin = 0;
    const frame = () => {
      raf = 0;
      if (!visible) return;
      const now = performance.now();
      const t = (now - t0) / 1000;
      const steps = Math.max(1, Math.min(3, Math.round((now - last) / 16.7)));
      if (!reduced) spin += Math.min(0.05, (now - last) / 1000) * SPIN; // revolve about the V's own axis
      last = now;
      // cursor → the V's local x (it is turned about Y); skip while nearly edge-on
      const cosA = Math.cos(group.rotation.y);
      const pOn = ptr.on && Math.abs(cosA) > 0.4;
      const plx = pOn ? ptr.x / cosA : 0;

      // 0 while the hero is in place → 1 once it has scrolled a full height away
      const b = el.getBoundingClientRect();
      const away = Math.min(1, Math.max(0, -b.top / Math.max(1, b.height)));
      const spread = away * away * 3.2;

      if (!reduced) {
        for (let st = 0; st < steps; st++) {
          for (let i = 0; i < N; i++) {
            const ix = i * 3;
            const tx = target.pos[ix] + dir[ix] * spread;
            const ty = target.pos[ix + 1] + dir[ix + 1] * spread;
            const tz = target.pos[ix + 2] + dir[ix + 2] * spread;
            const k = stiff[i];
            let vx = (vel[ix] + (tx - pos[ix]) * k) * 0.84;
            let vy = (vel[ix + 1] + (ty - pos[ix + 1]) * k) * 0.84;
            let vz = (vel[ix + 2] + (tz - pos[ix + 2]) * k) * 0.84;
            if (pOn) {
              const dx = pos[ix] - plx;
              const dy = pos[ix + 1] - ptr.y;
              const d2 = dx * dx + dy * dy;
              if (d2 < R * R) {
                const d = Math.sqrt(d2) || 1e-4;
                const f = (1 - d / R) * 0.018;
                vx += (dx / d) * f;
                vy += (dy / d) * f;
                vz += f * 1.6;
              }
            }
            vel[ix] = vx;
            vel[ix + 1] = vy;
            vel[ix + 2] = vz;
            pos[ix] += vx;
            pos[ix + 1] += vy;
            pos[ix + 2] += vz;
          }
        }
        posAttr.needsUpdate = true;
        ptr.rx += (ptr.trx - ptr.rx) * 0.04;
        ptr.ry += (ptr.try - ptr.ry) * 0.04;
        group.rotation.y = spin + ptr.rx * 0.14;
        group.rotation.x = Math.sin(t * 0.27) * 0.06 - ptr.ry * 0.08;
      }
      mat.uniforms.uTime.value = t;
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
      { rootMargin: "120px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [desktop]);

  return <div ref={host} className={className} aria-hidden />;
}
