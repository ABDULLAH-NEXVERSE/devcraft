"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Duotone } from "@/components/ui/Duotone";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Hero duotone frame. Signature scroll moment for the sector page: the image
 * opens from a narrow slot into the full frame on load, then drifts and the
 * outlined sector numeral slides across it as the hero scrolls away.
 */
export function SectorFrame({ src, alt, slug, n }: { src: string; alt: string; slug: string; n: string }) {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-sf-clip]",
          { clipPath: "inset(0% 42% 0% 42%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay: 0.2 }
        );
        gsap.from("[data-sf-num]", { autoAlpha: 0, xPercent: -20, duration: 1.2, ease: "expo.out", delay: 0.9 });
        const st = { trigger: root.current, start: "top 25%", end: "bottom top", scrub: true };
        gsap.to("[data-sf-img]", { yPercent: 10, scale: 1.08, ease: "none", scrollTrigger: st });
        gsap.to("[data-sf-num]", { xPercent: 30, ease: "none", scrollTrigger: st });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative h-full">
      <div data-sf-clip className="relative h-full min-h-[280px] overflow-hidden border border-rule-light bg-pine">
        <div data-sf-img className="absolute -inset-y-[8%] inset-x-0">
          <Duotone src={src} alt={alt} eager />
        </div>
        <div className="relative flex items-center justify-between border-b border-rule-light bg-ink/70 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-soft">
          <span className="min-w-0 truncate">SYS_ARCHITECTURE // {slug}</span>
          <span className="flex shrink-0 items-center gap-1.5 text-em">
            <span className="h-1.5 w-1.5 rounded-full bg-em" />
            Production active
          </span>
        </div>
        <p
          data-sf-num
          aria-hidden
          className="num-outline f-wide absolute bottom-4 left-5 font-display text-[6rem] font-bold leading-none tracking-[-0.05em] text-paper/70 sm:text-[8rem]"
        >
          {n}
        </p>
      </div>
    </div>
  );
}
