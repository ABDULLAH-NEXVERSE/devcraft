"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Btn, Heading, Index, Lead } from "@/components/ds";
import { useLenis } from "@/components/providers/LenisProvider";

const processSteps = [
  {
    step: "Discover",
    title: "Problem Discovery & Constraints",
    copy: "We get to the root of the problem — dissecting process bottlenecks, user personas, and technical constraints to lay a bulletproof foundation.",
  },
  {
    step: "Design",
    title: "UX Architecture & Interface",
    copy: "Wireframes and pixel-perfect high-fidelity designs shaped around real user interactions, validated with interactive prototypes.",
  },
  {
    step: "Build",
    title: "Iterative Multi-Team Engineering",
    copy: "Parallel development across front-end, back-end, and mobile teams with continuous delivery of active working builds.",
  },
  {
    step: "Test",
    title: "Rigorous Edge-Case QA",
    copy: "Deep scenario testing and automated QA against real-world operational stress cases, not just happy-path flows.",
  },
  {
    step: "Launch",
    title: "Deployment & Orchestration",
    copy: "Zero-downtime deployment, infrastructure orchestration, monitoring, and comprehensive developer documentation handover.",
  },
  {
    step: "Support",
    title: "24/7 Lifecycle Support",
    copy: "Continuous monitoring, security patches, performance tuning, and 24/7 emergency response guaranteed for every engagement.",
  },
];

const N = processSteps.length;
const nn = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Process — a sticky stage (desktop). Scrolling through the track rolls a big
 * odometer counter, fills a six-part rail and swaps the active step's copy.
 * Mobile: a plain numbered list.
 */
export const HowWeWorkSection: React.FC = () => {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const smooth = useLenis();

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const fills = Array.from(el.querySelectorAll<HTMLElement>("[data-rail-fill]"));
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress * N;
        fills.forEach((f, i) => (f.style.transform = `scaleX(${Math.min(1, Math.max(0, p - i))})`));
        setActive(Math.min(N - 1, Math.floor(p)));
      },
    });
    return () => st.kill();
  }, []);

  const jump = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    const y = top + (span * (i + 0.5)) / N;
    if (smooth.lenis) smooth.lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="how-we-work" data-tone="ink" className="t-ink glow-depth relative">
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

      {/* desktop: sticky stage */}
      <div ref={track} className="relative z-10 hidden lg:block" style={{ height: `${N * 65 + 35}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 items-center gap-12 px-12">
            {/* odometer */}
            <div className="col-span-5">
              <div className="flex items-start gap-4">
                <div className="h-[1em] overflow-hidden font-display text-[13rem] font-bold leading-none tracking-[-0.06em] f-wide xl:text-[15rem]">
                  <div
                    className="text-paper transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
                    style={{ transform: `translateY(-${active}em)` }}
                  >
                    {processSteps.map((_, i) => (
                      <div key={i} className="h-[1em]">
                        {nn(i)}
                      </div>
                    ))}
                  </div>
                </div>
                <span className="mt-6 font-mono text-sm tracking-[0.2em] text-paper-faint">/ {nn(N - 1)}</span>
              </div>
            </div>

            {/* active step copy */}
            <div className="relative col-span-6 col-start-7 min-h-[300px]" aria-live="polite">
              {processSteps.map((s, i) => {
                const on = i === active;
                return (
                  <div key={s.step} className="absolute inset-x-0 top-1/2 -translate-y-1/2" aria-hidden={!on}>
                  <div
                    className={`transition-[opacity,transform] duration-700 ease-out-expo motion-reduce:transition-none ${
                      on ? "translate-y-0 opacity-100" : i < active ? "pointer-events-none -translate-y-10 opacity-0" : "pointer-events-none translate-y-10 opacity-0"
                    }`}
                  >
                    <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-em">
                      <span className="h-px w-10 bg-em" aria-hidden />
                      {s.step}
                    </p>
                    <h3 className="f-semi mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-paper xl:text-5xl">{s.title}</h3>
                    <p className="mt-5 max-w-lg text-lg leading-relaxed text-paper-soft">{s.copy}</p>
                  </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* six-part rail */}
          <ol className="mx-auto mt-16 grid w-full max-w-[1400px] grid-cols-6 gap-3 px-12">
            {processSteps.map((s, i) => (
              <li key={s.step}>
                <button type="button" onClick={() => jump(i)} className="group block w-full text-left">
                  <span className="relative block h-[2px] overflow-hidden bg-rule-light">
                    <span data-rail-fill className="absolute inset-0 origin-left bg-em" style={{ transform: "scaleX(0)" }} aria-hidden />
                  </span>
                  <span
                    className={`mt-3 flex items-baseline gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                      i === active ? "text-paper" : "text-paper-faint group-hover:text-paper-soft"
                    }`}
                  >
                    <span className={i <= active ? "text-em" : ""}>{nn(i)}</span>
                    {s.step}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* mobile / tablet: numbered list */}
      <ol className="relative z-10 mx-auto mt-12 max-w-[1400px] px-5 pb-16 sm:px-8 lg:hidden">
        {processSteps.map((s, i) => (
          <li key={s.step} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-rule-light py-8">
            <span className="f-wide font-display text-5xl font-bold leading-none tracking-[-0.05em] text-paper">{nn(i)}</span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-em">{s.step}</p>
              <h3 className="f-semi mt-2 font-display text-xl font-semibold tracking-tight text-paper">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper-soft">{s.copy}</p>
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
