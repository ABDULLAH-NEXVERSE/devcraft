"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface GsapRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds between items that enter the viewport together. */
  stagger?: number;
}

/**
 * GSAP ScrollTrigger choreography for everything inside it:
 *  - `data-reveal`            staggered fade/rise as items scroll into view
 *  - `data-reveal="heading"`  shorter, sharper rise for section headings
 *  - `data-float`             pop-in entrance, then a slow idle float
 *                             (`data-float="2"` offsets the float phase)
 * Respects prefers-reduced-motion: nothing animates, everything stays visible.
 * Lenis is already synced to ScrollTrigger in LenisProvider.
 */
export function GsapReveal({ children, className = "", stagger = 0.12 }: GsapRevealProps) {
  const scope = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = scope.current!;
      const q = gsap.utils.selector(root);

      const headings = q('[data-reveal="heading"]');
      headings.forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 28,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      const items = q("[data-reveal]:not([data-reveal='heading'])");
      if (items.length) {
        gsap.set(items, { autoAlpha: 0, y: 48 });
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              stagger,
              overwrite: true,
            }),
        });
      }

      q("[data-float]").forEach((el, i) => {
        const phase = Number((el as HTMLElement).dataset.float) || i + 1;
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 95%", once: true } })
          .from(el, {
            autoAlpha: 0,
            y: 24,
            scale: 0.88,
            duration: 0.9,
            delay: 0.35 + phase * 0.15,
            ease: "back.out(1.6)",
          })
          .to(el, {
            y: -8,
            duration: 2.8 + phase * 0.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
      });
    });

    return () => mm.revert();
  }, [stagger]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
