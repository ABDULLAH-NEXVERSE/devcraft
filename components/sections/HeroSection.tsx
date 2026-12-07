"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Btn, Heading, Lead, RegMarks, Scramble } from "@/components/ds";
import { HeroGrains } from "@/components/three";

const specs = [
  { k: "Teams", v: "02", note: "UK + Pakistan" },
  { k: "Coverage", v: "24/7", note: "Follow-the-sun" },
  { k: "Live products", v: "03", note: "We run our own" },
];

export const HeroSection: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.6)
          .from("[data-h-spec]", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.8)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
        // Copy lifts slightly faster than the page as the hero leaves (depth cue).
        gsap.to("[data-h-copy]", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      {/* desktop: the grain V fills the right of the hero, behind the copy */}
      <HeroGrains only="desktop" className="pointer-events-none absolute inset-y-0 right-0 w-[46%]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* status strip */}
        <div data-h-fade className="flex items-center justify-between border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
          <Scramble text="DevCraft / Software studio" />
          <span className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-em" />
            </span>
            <Scramble text="Systems live · UK ⇄ PK" />
          </span>
        </div>

        {/* mobile grain V */}
        <HeroGrains only="mobile" className="relative -mx-5 h-[300px] sm:-mx-8 sm:h-[380px]" />

        <div data-h-copy className="grid gap-10 pb-14 pt-6 lg:grid-cols-12 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-8">
            <Heading as="h1" size="hero" tone="ink">
              {["We build the", "software running", "your operation."].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </Heading>
          </div>

          <div className="lg:col-span-5 lg:col-start-1">
            <Lead tone="ink" className="max-w-lg">
              <span data-h-fade className="block">
                Web platforms, mobile apps, custom systems and AI products — designed, built and supported by two
                teams working around the clock for logistics, procurement, e-commerce, fintech and healthcare.
              </span>
            </Lead>
            <div data-h-fade className="mt-9 flex flex-wrap gap-3">
              <Btn href="/contact" kind="jet" tone="ink">
                Get a free quote
              </Btn>
              <Btn href="/contact#consultation" kind="line" tone="ink">
                Book a consultation
              </Btn>
            </div>
          </div>
        </div>

        {/* spec cells */}
        <div className="relative grid grid-cols-3 border-t border-rule-light">
          <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/3 bg-em" aria-hidden />
          {specs.map((s, i) => (
            <div key={s.k} data-h-spec className={`py-6 lg:py-8 ${i ? "border-l border-rule-light pl-4 sm:pl-8" : "pr-4"}`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">{s.k}</p>
              <p className="f-wide mt-2 font-display text-3xl font-semibold tracking-tight text-paper sm:text-5xl">{s.v}</p>
              <p className="mt-1 text-xs text-paper-soft sm:text-sm">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <RegMarks className="text-paper-faint" />
      </div>
    </section>
  );
};
