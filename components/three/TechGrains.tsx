"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GRAIN_FRAG, GRAIN_VERT, iconShape, mulberry, vShape, type Shape } from "./grains";

/**
 * Tech stack as 3D grains. A few thousand particles start as the DevCraft V
 * (with its sparkle), then burst and re-assemble into each technology mark.
 * Shapes are sampled at runtime from the SVG paths of the icons rendered in
 * the grid next to it ([data-tech-icon] inside `iconsRoot`), so the grains
 * always match the visible logos. Palette only.
 */

export type TechItem = { name: string; role: string };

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
      vertexShader: GRAIN_VERT,
      fragmentShader: GRAIN_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending, // additive would wash dense areas to white, off-palette
      uniforms: { uSize: { value: small ? 0.05 : 0.042 }, uPx: { value: 1 }, uTime: { value: 0 } },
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
