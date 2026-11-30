"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Btn, Heading, Index, Lead } from "@/components/ds";
import type { Formation } from "@/components/three";

const processSteps: { step: string; title: string; copy: string; shape: Formation }[] = [
  {
    step: "Discover",
    title: "Problem Discovery & Constraints",
    copy: "We get to the root of the problem — dissecting process bottlenecks, user personas, and technical constraints to lay a bulletproof foundation.",
    shape: "scatter",
  },
  {
    step: "Design",
    title: "UX Architecture & Interface",
    copy: "Wireframes and pixel-perfect high-fidelity designs shaped around real user interactions, validated with interactive prototypes.",
    shape: "layers",
  },
  {
    step: "Build",
    title: "Iterative Multi-Team Engineering",
    copy: "Parallel development across front-end, back-end, and mobile teams with continuous delivery of active working builds.",
    shape: "stack",
  },
  {
    step: "Test",
    title: "Rigorous Edge-Case QA",
    copy: "Deep scenario testing and automated QA against real-world operational stress cases, not just happy-path flows.",
    shape: "grid",
  },
  {
    step: "Launch",
    title: "Deployment & Orchestration",
    copy: "Zero-downtime deployment, infrastructure orchestration, monitoring, and comprehensive developer documentation handover.",
    shape: "arrow",
  },
  {
    step: "Support",
    title: "24/7 Lifecycle Support",
    copy: "Continuous monitoring, security patches, performance tuning, and 24/7 emergency response guaranteed for every engagement.",
    shape: "ring",
  },
];

export const HowWeWorkSection: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
          // each step lights up while it crosses the middle of the screen
          gsap.fromTo(
            el,
            { opacity: 0.22 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 75%", end: "top 45%", scrub: true },
            }
          );
          gsap.fromTo(
            el.querySelector("[data-step-num]"),
            { xPercent: 18 },
            { xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: true } }
          );
          gsap.from(el.querySelector("[data-step-bar]"), {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 60%", once: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="how-we-work" data-tone="ink" className="t-ink glow-depth relative overflow-hidden">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-8 px-5 pt-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-36">
        <div className="lg:col-span-8">
          <Index n="03" tone="ink">
            Process
          </Index>
          <Heading tone="ink" className="mt-6">
            Six moves. No black boxes.
          </Heading>
        </div>
        <Lead tone="ink" className="self-end lg:col-span-3 lg:col-start-10">
          You see working software every sprint — and the shape of the system as it comes together.
        </Lead>
      </div>

      <ol className="relative z-10 mx-auto mt-12 max-w-[1400px] px-5 pb-24 sm:px-8 lg:mt-8 lg:px-12 lg:pb-36">
        {processSteps.map((s, i) => (
          <li
            key={s.step}
            data-step
            data-voxel={s.shape}
            data-voxel-side="-1"
            data-voxel-scale="0.85"
            className="grid items-center border-b border-rule-light py-12 lg:min-h-[80vh] lg:grid-cols-12"
          >
            <div className="lg:col-span-6 lg:col-start-7">
              <p
                data-step-num
                className="num-outline f-wide font-display text-[6.5rem] font-bold leading-none tracking-[-0.05em] text-paper/40 sm:text-[9rem] lg:text-[11rem]"
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="relative mt-6 border-t border-rule-light pt-6">
                <span data-step-bar className="absolute -top-px left-0 h-[2px] w-24 bg-em" aria-hidden />
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-em">{s.step}</p>
                <h3 className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-paper sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-lg leading-relaxed text-paper-soft">{s.copy}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-start gap-6 border-t border-rule-light px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <p className="f-semi max-w-xl font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
          Not sure where to start? <span className="text-em">Mapping that out is step one.</span>
        </p>
        <Btn href="/contact#consultation" kind="em" tone="ink">
          Book a free consultation
        </Btn>
      </div>
    </section>
  );
};
