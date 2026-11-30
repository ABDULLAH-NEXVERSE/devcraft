"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heading, Index } from "@/components/ds";

const advantages = [
  {
    value: 2,
    suffix: "",
    unit: "teams",
    title: "Two teams, one standard",
    copy: "Coordinated engineering teams across the UK and Pakistan, handing work across time zones for continuous execution.",
  },
  {
    value: 24,
    suffix: "/7",
    unit: "coverage",
    title: "Continuous response",
    copy: "Real-time monitoring, rapid issue response and proactive maintenance built into every engagement.",
  },
  {
    value: 3,
    suffix: "",
    unit: "live products",
    title: "Products we run ourselves",
    copy: "ProRota, NexEats and NexRider — live platforms we own, build and scale. We know production because we live in it.",
  },
];

export const WhyDevCraftSection: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-stat-row]").forEach((row) => {
          const num = row.querySelector<HTMLElement>("[data-count]")!;
          const to = Number(num.dataset.count);
          const obj = { v: 0 };
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 80%", once: true } })
            .from(row.querySelector("[data-stat-line]"), { scaleX: 0, transformOrigin: "left", duration: 1.3, ease: "expo.out" }, 0)
            .from(row.querySelectorAll("[data-stat-fade]"), { autoAlpha: 0, y: 40, duration: 1, ease: "power3.out", stagger: 0.1 }, 0.1)
            .to(obj, { v: to, duration: 1.4, ease: "power2.out", onUpdate: () => (num.textContent = String(Math.round(obj.v)).padStart(2, "0")) }, 0.1);
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-voxel="teams" data-voxel-side="1" data-voxel-scale="0.62" data-tone="mint" className="t-mint relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="lg:w-[56%]">
          <Index n="05">Why DevCraft</Index>
          <Heading className="mt-6">
            Built by people who run software in production.
          </Heading>
        </div>

        <div className="mt-16 lg:mt-24 lg:w-[56%]">
          {advantages.map((a) => (
            <div key={a.title} data-stat-row className="relative grid gap-4 py-10 sm:grid-cols-[1.1fr_1fr] sm:items-end sm:gap-10 lg:py-12">
              <span data-stat-line className="absolute inset-x-0 top-0 h-px bg-rule-strong" aria-hidden />
              <p data-stat-fade className="f-wide font-display font-bold leading-[0.8] tracking-[-0.05em] text-jet">
                <span className="text-[5.5rem] sm:text-[7rem] lg:text-[8.5rem]">
                  <span data-count={a.value}>{String(a.value).padStart(2, "0")}</span>
                  {a.suffix}
                </span>
                <span className="ml-3 align-top font-mono text-xs font-medium uppercase tracking-[0.18em] text-pine">{a.unit}</span>
              </p>
              <div data-stat-fade className="pb-2">
                <h3 className="f-semi font-display text-xl font-semibold tracking-tight text-jet">{a.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-char-soft">{a.copy}</p>
              </div>
            </div>
          ))}
          <div className="h-px bg-rule-strong" aria-hidden />
        </div>
      </div>
    </section>
  );
};
