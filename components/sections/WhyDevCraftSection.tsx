"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heading, Index } from "@/components/ds";
import { ShotFrame } from "@/components/ui/ShotFrame";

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
        // the screenshot stack drifts at different depths as the section passes
        gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((el) => {
          const d = Number(el.dataset.depth);
          gsap.fromTo(el, { yPercent: 14 * d }, {
            yPercent: -14 * d,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="mint" className="t-mint relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="lg:w-[60%]">
          <Index n="05">Why DevCraft</Index>
          <Heading className="mt-6">
            Built by people who run software in production.
          </Heading>
        </div>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
        {/* proof: the products we run, layered at different depths */}
        <div className="relative lg:col-span-5" aria-label="Products DevCraft runs in production">
          <div className="lg:sticky lg:top-28">
            <div className="relative pb-[18%] pr-[12%]">
              <div data-depth="0.5">
                <ShotFrame src="/images/products/prorota.webp" alt="ProRota — workforce management platform built and run by DevCraft" url="prorota.app" tone="light" sizes="(max-width: 1024px) 88vw, 36vw" />
              </div>
              <div data-depth="1.3" className="absolute bottom-0 right-0 w-[62%] shadow-[0_30px_60px_-20px_rgb(5_10_9_/_0.45)]">
                <ShotFrame src="/images/products/nexeats.webp" alt="NexEats — food ordering marketplace built and run by DevCraft" url="nexeats.app" tone="light" tilt={false} sizes="(max-width: 1024px) 55vw, 22vw" />
              </div>
            </div>
            <p className="mt-8 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-pine">
              <span className="h-1.5 w-1.5 bg-em" aria-hidden />
              Live · ProRota · NexEats · NexRider
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {advantages.map((a) => (
            <div key={a.title} data-stat-row className="relative grid gap-4 py-10 sm:grid-cols-[1.1fr_1fr] sm:items-end sm:gap-10 lg:py-12">
              <span data-stat-line className="absolute inset-x-0 top-0 h-px bg-rule-strong" aria-hidden />
              <p data-stat-fade className="f-wide font-display font-bold leading-[0.8] tracking-[-0.05em] text-jet">
                <span className="text-[5.5rem] sm:text-[7rem] lg:text-[7.5rem]">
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
      </div>
    </section>
  );
};
