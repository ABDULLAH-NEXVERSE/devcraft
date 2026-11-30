"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VoxelCanvas, type Formation, type VoxelState } from "./Voxels";

function useDesktop() {
  const [d, setD] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const f = () => setD(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return d;
}

/**
 * Desktop: one fixed WebGL layer for the whole page. It sits above section
 * backgrounds (z-5) and below content (z-10), so sections never hide it.
 *
 * Any element with  data-voxel="<formation>"  [data-voxel-side="-1|0|1"]
 * [data-voxel-scale="0.8"]  sets the formation while it crosses the
 * middle of the viewport.
 */
const HERO_STATE: VoxelState = { formation: "v", side: 0.95, scale: 0.74 };

export function VoxelField() {
  const desktop = useDesktop();
  const driver = useRef<VoxelState>({ ...HERO_STATE });
  const scrollState = useRef<VoxelState>({ ...HERO_STATE });

  // Hover overrides: window.dispatchEvent(new CustomEvent("voxel", { detail: "phone" | null }))
  useEffect(() => {
    const on = (e: Event) => {
      const f = (e as CustomEvent<Formation | null>).detail;
      driver.current = f ? { ...scrollState.current, formation: f } : scrollState.current;
    };
    window.addEventListener("voxel", on);
    return () => window.removeEventListener("voxel", on);
  }, []);

  useLayoutEffect(() => {
    if (!desktop) return;
    gsap.registerPlugin(ScrollTrigger);
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-voxel]"));
    const set = (el: HTMLElement) => {
      driver.current = scrollState.current = {
        formation: (el.dataset.voxel as Formation) || "hidden",
        side: Number(el.dataset.voxelSide ?? 1),
        scale: Number(el.dataset.voxelScale ?? 1),
      };
    };
    const triggers = els.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 58%",
        end: "bottom 58%",
        onEnter: () => set(el),
        onEnterBack: () => set(el),
      })
    );
    // Above the first anchor: hero formation.
    triggers.push(
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "top+=10 top",
        onLeaveBack: () => els[0] && set(els[0]),
      })
    );
    ScrollTrigger.refresh();
    return () => triggers.forEach((t) => t.kill());
  }, [desktop]);

  if (!desktop) return null;
  return <VoxelCanvas driver={driver} className="pointer-events-none fixed inset-0 z-[5]" />;
}

/** Mobile/tablet: a compact canvas inside the hero only (the fixed field is desktop-only). */
export function HeroVoxelMobile({ className = "" }: { className?: string }) {
  const desktop = useDesktop();
  const driver = useRef<VoxelState>({ formation: "v", side: 0, scale: 1.15 });
  if (desktop !== false) return null;
  return <VoxelCanvas driver={driver} className={className} />;
}
