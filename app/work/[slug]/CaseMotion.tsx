"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Hero entrance: headline lines rise out of their masks, then supporting copy fades in. */
export function CaseHeroIntro({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-h-line]", { yPercent: 105, duration: 1.2 }, 0.1)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.4)
          .from("[data-h-spec]", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.7)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}

/**
 * Signature scroll moment: the hero screenshot sits inset and tilted back,
 * then opens to its full frame as it scrolls up the viewport.
 * Desktop only; mobile and reduced-motion get the static frame.
 */
export function ShotOpen({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const inner = el.querySelector("[data-open-inner]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", end: "top 15%", scrub: true },
        });
        tl.fromTo(
          inner,
          { scale: 0.82, rotateX: 14, yPercent: 4, clipPath: "inset(6% 6% 6% 6%)" },
          { scale: 1, rotateX: 0, yPercent: 0, clipPath: "inset(-10% -10% -10% -10%)", ease: "none" },
          0
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={root} className={`relative [perspective:1600px] ${className}`}>
      <div data-open-inner className="origin-top will-change-transform">
        {children}
      </div>
    </div>
  );
}
