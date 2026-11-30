"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Signature scroll moment for an article: a scrubbed reading-progress rail
 * (with a live percentage) runs beside the text, and each paragraph lights
 * up as it reaches the reading line.
 */
export function ReadingBody({ paragraphs, aside }: { paragraphs: string[]; aside: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pct = root.current!.querySelector<HTMLElement>("[data-read-pct]");
        gsap.fromTo(
          "[data-read-bar]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-read-text]",
              start: "top 60%",
              end: "bottom 60%",
              scrub: true,
              onUpdate: (st) => {
                if (pct) pct.textContent = String(Math.round(st.progress * 100)).padStart(2, "0");
              },
            },
          }
        );
        gsap.utils.toArray<HTMLElement>("[data-para]").forEach((el) => {
          gsap.fromTo(el, { opacity: 0.3 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 55%", scrub: true } });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      <aside className="order-2 lg:order-none lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <div className="hidden items-stretch gap-4 lg:flex">
            <div className="relative w-[2px] bg-rule-strong">
              <span data-read-bar className="absolute inset-0 origin-top bg-em" aria-hidden />
            </div>
            <div className="py-1">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-faint">Read</p>
              <p className="f-wide mt-1 font-display text-4xl font-semibold tracking-tight text-ink">
                <span data-read-pct>00</span>
                <span className="text-pine">%</span>
              </p>
            </div>
          </div>
          <div className="lg:mt-10">{aside}</div>
        </div>
      </aside>

      <div data-read-text className="space-y-7 lg:col-span-8 lg:col-start-5">
        {paragraphs.map((p, i) => (
          <p
            key={i}
            data-para
            className={
              i === 0
                ? "f-semi font-display text-xl font-medium leading-snug tracking-tight text-ink sm:text-2xl"
                : "text-base leading-[1.8] text-char sm:text-lg"
            }
          >
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
