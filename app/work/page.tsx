"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Search } from "lucide-react";
import { portfolioData, type CaseStudyDetail } from "@/data/portfolioData";
import { Btn, Heading, Index, Lead, RegMarks, Scramble, Tag } from "@/components/ds";
import { ShotFrame } from "@/components/ui/ShotFrame";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { displayUrl } from "@/lib/productShots";

/*
 * Work — "Assembled".
 * Light/dark rhythm:
 *   ink hero + focal switcher -> paper deep dives (signature: spec sheet locks while
 *   the systems scroll past, each frame opening up) -> forest operational shift
 *   -> mint production register + peek inspector -> night leadership accounts -> [footer]
 */

const pad = (n: number) => String(n).padStart(2, "0");
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Soft cross-fade whenever `dep` changes (skips the first render and reduced motion). */
function useSwapFade<T extends HTMLElement>(dep: unknown) {
  const ref = useRef<T>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!ref.current || reducedMotion()) return;
    const tw = gsap.fromTo(ref.current, { autoAlpha: 0.15, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" });
    return () => {
      tw.kill();
    };
  }, [dep]);
  return ref;
}

/* ------------------------------------------------------------------ */
/*  Live clock (client-only to avoid hydration mismatch)               */
/* ------------------------------------------------------------------ */
function useClock(tz: string) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    let fmt: Intl.DateTimeFormat | null = null;
    try {
      fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: tz });
    } catch {
      fmt = null;
    }
    const tick = () => setTime(fmt ? fmt.format(new Date()) : tz === "Europe/London" ? "Active GMT" : "Active PKT");
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);
  return time;
}

/* ------------------------------------------------------------------ */
/*  Hero: the live production ledger + focal project switcher          */
/* ------------------------------------------------------------------ */
function WorkHero({ projects }: { projects: CaseStudyDetail[] }) {
  const root = useRef<HTMLElement>(null);
  const focalList = projects.slice(0, 5);
  const [activeFocal, setActiveFocal] = useState(0);
  const focal = focalList[activeFocal] || focalList[0];
  const copyRef = useSwapFade<HTMLDivElement>(activeFocal);
  const uk = useClock("Europe/London");
  const pk = useClock("Asia/Karachi");

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.55)
          .from("[data-h-focal]", { autoAlpha: 0, y: 40, duration: 1.1 }, 0.75)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const specs = [
    { k: "Systems shipped", v: pad(projects.length), note: "Enterprise systems in production", mono: false },
    { k: "UK", v: uk ?? "--:--:--", note: "Active sprint", mono: true },
    { k: "PK", v: pk ?? "--:--:--", note: "Continuous build", mono: true },
  ];

  return (
    <section ref={root} data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* status strip */}
        <div
          data-h-fade
          className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft"
        >
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-em" />
            </span>
            <Scramble text="Live production ledger / UK · PK · Global" />
          </span>
          <span className="hidden md:inline">
            <Scramble text={`${projects.length} systems shipped · 100% SLA production verified`} />
          </span>
        </div>

        {/* headline */}
        <div className="grid gap-8 pb-14 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-8">
            <Heading as="h1" size="hero" tone="ink">
              {["Proof of code.", "Delivered at scale."].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </Heading>
          </div>
          <Lead tone="ink" className="max-w-md self-end lg:col-span-4">
            <span data-h-fade className="block">
              We engineer platforms that carry the daily operations of businesses — from real-time fleet delivery and
              AI-driven compliance vetting to multi-continent industrial trading portals.
            </span>
          </Lead>
        </div>

        {/* focal spotlight */}
        <div data-h-focal className="relative border-t border-rule-light pb-16 pt-10 lg:pb-20 lg:pt-14">
          <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/4 bg-em" aria-hidden />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* copy + switcher */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div ref={copyRef}>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-soft">
                  <span className="text-em">
                    {pad(activeFocal + 1)} / {pad(focalList.length)}
                  </span>
                  <span>Focal deployment</span>
                  <span className="text-paper-faint">— {focal.category}</span>
                </p>
                <h2 className="f-semi mt-5 font-display text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-paper sm:text-3xl lg:text-[2.15rem]">
                  <span className="text-em">{focal.client}:</span> {focal.title}
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-paper-soft">{focal.summary}</p>
                {focal.results?.[0] && (
                  <p className="mt-6 flex items-baseline gap-4">
                    <span className="f-wide font-display text-4xl font-bold tracking-[-0.04em] text-paper sm:text-5xl">
                      {focal.results[0].metric}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper-soft">{focal.results[0].label}</span>
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <Btn href={`/work/${focal.slug}`} kind="jet" tone="ink">
                    Inspect technical architecture
                  </Btn>
                  {focal.liveUrl && (
                    <Btn href={focal.liveUrl} kind="line" tone="ink" external>
                      Launch live system
                    </Btn>
                  )}
                </div>
              </div>

              <p className="mt-12 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-faint">
                Focal trajectory — hover or tap to shift target
              </p>
              <ul className="mt-3 border-t border-rule-light">
                {focalList.map((p, idx) => {
                  const on = idx === activeFocal;
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        onClick={() => setActiveFocal(idx)}
                        onMouseEnter={() => setActiveFocal(idx)}
                        onFocus={() => setActiveFocal(idx)}
                        aria-pressed={on}
                        className={`group relative grid w-full cursor-pointer grid-cols-[2.25rem_1fr_auto] items-center gap-3 border-b border-rule-light py-3.5 text-left transition-colors duration-300 ${
                          on ? "text-paper" : "text-paper-soft hover:text-paper"
                        }`}
                      >
                        <span
                          className={`absolute bottom-[-1px] left-0 h-[2px] bg-em transition-all duration-500 ease-out-expo ${on ? "w-full" : "w-0"}`}
                          aria-hidden
                        />
                        <span className={`font-mono text-[11px] ${on ? "text-em" : "text-paper-faint"}`}>{pad(idx + 1)}</span>
                        <span className="f-semi truncate font-display text-base font-semibold tracking-tight">{p.client}</span>
                        <span className={`font-mono text-[11px] ${on ? "text-em" : "text-paper-faint"}`}>
                          {p.results?.[0] ? p.results[0].metric : p.category}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* framed screenshot stage */}
            <div className="order-1 lg:order-2 lg:col-span-7 lg:pt-2">
              <div className="relative">
                {focalList.map((p, idx) => {
                  const on = idx === activeFocal;
                  return (
                    <div
                      key={p.slug}
                      aria-hidden={!on}
                      className={`transition-[opacity,transform] duration-700 ease-out-expo ${idx === 0 ? "relative" : "absolute inset-0"} ${
                        on ? "z-10 opacity-100" : "pointer-events-none z-0 translate-y-3 opacity-0"
                      }`}
                    >
                      <ShotFrame
                        src={p.heroImage}
                        alt={`${p.client} — ${p.title}`}
                        url={displayUrl(p.liveUrl)}
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        priority={idx === 0}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* spec cells */}
        <div className="grid grid-cols-2 border-t border-rule-light sm:grid-cols-3">
          {specs.map((s, i) => (
            <div
              key={s.k}
              className={`py-6 lg:py-8 ${i === 0 ? "col-span-2 border-b border-rule-light sm:col-span-1 sm:border-b-0 sm:pr-4" : ""} ${
                i === 1 ? "pr-4 sm:border-l sm:border-rule-light sm:pl-8" : ""
              } ${i === 2 ? "border-l border-rule-light pl-4 sm:pl-8" : ""}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">{s.k}</p>
              <p
                className={`mt-2 text-paper ${
                  s.mono
                    ? "font-mono text-2xl tabular-nums tracking-tight sm:text-4xl"
                    : "f-wide font-display text-3xl font-semibold tracking-tight sm:text-5xl"
                }`}
              >
                {s.v}
              </p>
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
}

/* ------------------------------------------------------------------ */
/*  01 — Architectural deep dives (signature scroll moment)            */
/*  Spec sheet locks on the left; frames open up as they scroll past.  */
/* ------------------------------------------------------------------ */
function ArchitectureDeepDives({ projects }: { projects: CaseStudyDetail[] }) {
  const root = useRef<HTMLElement>(null);
  const featured = projects.slice(0, 4);
  const [focalIndex, setFocalIndex] = useState(0);
  const f = featured[focalIndex];
  const hudRef = useSwapFade<HTMLDivElement>(focalIndex);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-dd-item]");
        items.forEach((item, i) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && setFocalIndex(i),
          });
          const shot = item.querySelector("[data-dd-shot]");
          if (shot) {
            gsap.fromTo(
              shot,
              { clipPath: "inset(12% 9% 12% 9%)", scale: 0.92 },
              {
                clipPath: "inset(-12% -12% -12% -12%)",
                scale: 1,
                ease: "none",
                scrollTrigger: { trigger: item, start: "top 92%", end: "top 38%", scrub: true },
              }
            );
          }
        });
        gsap.fromTo(
          "[data-dd-bar]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-dd-cascade]", start: "top 55%", end: "bottom 55%", scrub: true } }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="paper" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div data-reveal="heading" className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Index n="01">Architectural deep dives</Index>
            <Heading className="mt-6">How each platform was engineered from the foundation up.</Heading>
          </div>
        </div>

        <div className="mt-16 grid items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* sticky spec sheet */}
          <aside className="sticky top-24 hidden self-start lg:col-span-4 lg:block">
            <div className="relative border border-rule-strong bg-paper p-6">
              <RegMarks className="text-char-faint" />
              <div className="flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-soft">
                <span>
                  Spec sheet — <span className="text-ink">{pad(focalIndex + 1)}</span> / {pad(featured.length)}
                </span>
                <span className="truncate text-pine">{f.category}</span>
              </div>
              <div className="mt-3 h-px bg-rule">
                <div data-dd-bar className="h-[2px] origin-left bg-em" style={{ transform: `scaleX(${(focalIndex + 1) / featured.length})` }} />
              </div>

              <div ref={hudRef} className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pine">{f.client}</p>
                <h3 className="f-semi mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-ink">{f.title}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-char-soft [@media(max-height:820px)]:hidden">{f.summary}</p>

                <dl className="mt-5 space-y-4 border-t border-rule pt-5 [@media(max-height:960px)]:hidden">
                  <div>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint">Operational bottleneck</dt>
                    <dd className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-char-soft">{f.challenge}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-pine">
                      <span className="h-1.5 w-1.5 bg-em" aria-hidden />
                      Engineered solution
                    </dt>
                    <dd className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-char">{f.solution}</dd>
                  </div>
                </dl>

                {f.results?.length > 0 && (
                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-rule pt-5">
                    {f.results.slice(0, 2).map((r) => (
                      <div key={r.label}>
                        <p className="f-wide font-display text-2xl font-bold tracking-[-0.04em] text-ink">{r.metric}</p>
                        <p className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-char-soft">{r.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {f.techStack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>

                <div className="mt-6">
                  <Btn href={`/work/${f.slug}`} kind="jet" className="w-full justify-between">
                    Read full technical case study
                  </Btn>
                </div>
              </div>
            </div>
          </aside>

          {/* cascade */}
          <div data-dd-cascade className="space-y-20 lg:col-span-7 lg:col-start-6 lg:space-y-36">
            {featured.map((p, idx) => {
              const on = idx === focalIndex;
              return (
                <article key={p.slug} data-dd-item onMouseEnter={() => setFocalIndex(idx)}>
                  <div className="flex items-end justify-between gap-4 border-b border-rule-strong pb-4">
                    <div className="flex items-end gap-4">
                      <span
                        className={`f-wide font-display text-5xl font-bold leading-[0.8] tracking-[-0.05em] transition-colors duration-500 sm:text-6xl ${
                          on ? "text-ink" : "num-outline text-char-faint"
                        }`}
                      >
                        {pad(idx + 1)}
                      </span>
                      <span className="pb-0.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink">{p.client}</span>
                    </div>
                    <span className="hidden pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-char-soft sm:block">{p.category}</span>
                  </div>

                  <div data-dd-shot className="mt-6 will-change-[clip-path,transform]">
                    <ShotFrame
                      src={p.heroImage}
                      alt={p.title}
                      url={displayUrl(p.liveUrl)}
                      tone="light"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                    />
                  </div>

                  {/* mobile / tablet summary */}
                  <div className="pt-6 lg:hidden">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-char-soft sm:hidden">{p.category}</p>
                    <h4 className="f-semi mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-ink">{p.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-char-soft">{p.summary}</p>
                    <div className="mt-4">
                      <Btn href={`/work/${p.slug}`} kind="text">
                        Explore case study
                      </Btn>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  02 — The operational transformation                                */
/* ------------------------------------------------------------------ */
const comparisons = [
  {
    client: "ProRota",
    domain: "Workforce & Compliance",
    legacyTitle: "14-Day Paper Vetting & Spreadsheets",
    legacyDetails:
      "Candidate onboarding stalled in multi-week email threads; manual SIA licence monitoring exposed operations to compliance fines; unverified paper timesheets created billing disputes.",
    solutionTitle: "Automated Multi-Tenant Compliance Suite",
    solutionDetails:
      "A proprietary constraint solver schedules 99.4% of shifts automatically; native iOS and Android apps enforce biometric GPS geofenced check-ins; vetting cycle slashed from 14 days to under 3 days.",
    metric: "99.4%",
    metricLabel: "Automated Allocation",
  },
  {
    client: "NexEats & NexRider",
    domain: "Food Delivery & Fleet",
    legacyTitle: "High-Concurrency Dispatch Latency",
    legacyDetails:
      "Orders delayed during dinner peaks by manual telephone dispatch; zero real-time telemetry left diners guessing with >45min delivery windows; single-language interface alienated Algerian markets.",
    solutionTitle: "Sub-Second Fleet Mesh & Dual RTL/LTR",
    solutionDetails:
      "Sub-18 minute end-to-end dispatch latency powered by low-latency WebSocket event streams; native companion rider apps with turn-by-turn routing; dual-engine RTL/LTR localized architecture.",
    metric: "<18min",
    metricLabel: "Dispatch Latency",
  },
  {
    client: "Duralean UK",
    domain: "Industrial Sourcing",
    legacyTitle: "17+ Product Sectors Locked in Offline PDFs",
    legacyDetails:
      "Complex industrial categories (from ATEX explosion-proof systems to specialized materials) trapped in unstructured documents, causing slow multi-week procurement response times.",
    solutionTitle: "Structured Multi-Sector Engineering Hub",
    solutionDetails:
      "Instantaneous technical datasheet and compliance certificate download portal with direct procurement routing and WhatsApp enterprise telemetry.",
    metric: "17+",
    metricLabel: "Procured Categories",
  },
];

function OperationalShift() {
  return (
    <section data-tone="forest" className="t-forest relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div data-reveal="heading" className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Index n="02" tone="forest">
              The operational transformation
            </Index>
            <Heading tone="forest" className="mt-6">
              How code eliminates business friction.
            </Heading>
          </div>
          <Lead tone="forest" className="self-end lg:col-span-4 lg:col-start-9">
            The proof of software is not the aesthetic alone — it is the measurable collapse of operational latency, human
            error, and regulatory liability.
          </Lead>
        </div>

        <div className="mt-16 border-b border-rule-light lg:mt-24">
          {comparisons.map((c, i) => (
            <div key={c.client} data-reveal className="grid gap-8 border-t border-rule-light py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
              <div className="lg:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-soft">
                  <span className="text-em">{pad(i + 1)}</span> — {c.domain}
                </p>
                <h3 className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-paper">{c.client}</h3>
                <p className="f-wide mt-6 font-display text-5xl font-bold leading-none tracking-[-0.05em] text-em sm:text-6xl">{c.metric}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-soft">{c.metricLabel}</p>
              </div>

              <div className="border-l border-rule-light pl-5 sm:pl-6 lg:col-span-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-faint">Legacy bottleneck</p>
                <h4 className="mt-3 text-base font-semibold text-paper-soft">{c.legacyTitle}</h4>
                <p className="mt-2 text-sm leading-relaxed text-paper-soft/80">{c.legacyDetails}</p>
              </div>

              <div className="border-l-2 border-em pl-5 sm:pl-6 lg:col-span-5">
                <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-em">
                  <span className="h-1.5 w-1.5 bg-em" aria-hidden />
                  DevCraft architecture
                </p>
                <h4 className="mt-3 text-base font-semibold text-paper">{c.solutionTitle}</h4>
                <p className="mt-2 text-sm leading-relaxed text-paper">{c.solutionDetails}</p>
              </div>
            </div>
          ))}
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  03 — The production register: index + sticky peek inspector        */
/* ------------------------------------------------------------------ */
function ProductionRegister({ projects }: { projects: CaseStudyDetail[] }) {
  const [search, setSearch] = useState("");
  const [hoveredProject, setHoveredProject] = useState<CaseStudyDetail | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }, [projects, search]);

  const activePreview = hoveredProject || filtered[0] || projects[0];
  const peekRef = useSwapFade<HTMLDivElement>(activePreview.slug);

  return (
    <section data-tone="mint" className="t-mint relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div data-reveal="heading" className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Index n="03" tone="mint">
              The production register
            </Index>
            <Heading tone="mint" className="mt-6">
              Every verified system shipped to date.
            </Heading>
          </div>
          <label className="relative block lg:col-span-4">
            <span className="sr-only">Search projects</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-char-soft" aria-hidden />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by client, stack, domain..."
              className="w-full border border-rule-strong bg-paper/60 py-3 pl-10 pr-3 font-mono text-xs text-ink placeholder:text-char-faint focus:border-ink focus:outline-none focus:ring-2 focus:ring-em/60"
            />
          </label>
        </div>

        <div className="mt-14 grid items-start gap-12 border-t border-rule-strong lg:mt-20 lg:grid-cols-12">
          <ul className="lg:col-span-8" onMouseLeave={() => setHoveredProject(null)}>
            {filtered.map((p, idx) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  onMouseEnter={() => setHoveredProject(p)}
                  onFocus={() => setHoveredProject(p)}
                  className={`wipe group grid grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-rule-strong py-5 text-ink outline-none sm:grid-cols-[3rem_1fr_auto_auto] sm:gap-6 sm:py-6 ${
                    activePreview.slug === p.slug ? "lg:bg-paper/35" : ""
                  }`}
                >
                  <span className="pl-1 font-mono text-xs text-char-faint transition-colors group-hover:text-ink">{pad(idx + 1)}</span>
                  <span className="min-w-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                    <span className="block truncate font-mono text-[10.5px] uppercase tracking-[0.16em] text-char-soft group-hover:text-ink">
                      {p.client} <span className="text-char-faint group-hover:text-ink/70">· {p.category}</span>
                    </span>
                    <span className="f-semi mt-1 block font-display text-base font-semibold leading-snug tracking-tight sm:text-xl">
                      {p.title}
                    </span>
                  </span>
                  {p.results?.[0] ? (
                    <span className="hidden text-right sm:block">
                      <span className="block font-mono text-base font-semibold">{p.results[0].metric}</span>
                      <span className="block max-w-[10rem] font-mono text-[10px] uppercase leading-snug tracking-[0.1em] text-char-soft group-hover:text-ink/80">
                        {p.results[0].label}
                      </span>
                    </span>
                  ) : (
                    <span className="hidden sm:block" />
                  )}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-rule-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-em sm:h-11 sm:w-11">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="border-b border-rule-strong py-10 font-mono text-sm text-char-soft">
                No systems match &ldquo;{search}&rdquo;.
              </li>
            )}
          </ul>

          {/* sticky peek inspector */}
          <aside className="sticky top-24 mt-8 hidden self-start lg:col-span-4 lg:block">
            <div className="relative border border-rule-strong bg-paper p-5">
              <RegMarks className="text-char-faint" />
              <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-soft">
                <span>Peek inspector</span>
                <span className="flex items-center gap-1.5 text-pine">
                  <span className="h-1.5 w-1.5 bg-em" aria-hidden />
                  Hover preview
                </span>
              </div>
              <div ref={peekRef} className="mt-4">
                <ShotFrame
                  key={activePreview.slug}
                  src={activePreview.heroImage}
                  alt={activePreview.title}
                  url={displayUrl(activePreview.liveUrl)}
                  tone="light"
                  tilt={false}
                  sizes="(max-width: 1024px) 0px, 30vw"
                />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-pine">{activePreview.client}</p>
                <h4 className="f-semi mt-1.5 font-display text-base font-semibold leading-snug tracking-tight text-ink">{activePreview.title}</h4>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-char-soft [@media(max-height:940px)]:hidden">{activePreview.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule pt-4 [@media(max-height:780px)]:hidden">
                  {activePreview.techStack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <div className="mt-5">
                  <Btn href={`/work/${activePreview.slug}`} kind="jet" className="w-full justify-between">
                    View system blueprint
                  </Btn>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  04 — Leadership accounts                                           */
/* ------------------------------------------------------------------ */
function LeadershipAccounts({ projects }: { projects: CaseStudyDetail[] }) {
  const testimonials = useMemo(() => projects.filter((p) => p.testimonial), [projects]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeQuote = testimonials[activeIndex] || testimonials[0];
  const quoteRef = useSwapFade<HTMLDivElement>(activeIndex);
  if (!activeQuote) return null;

  return (
    <section data-tone="night" className="t-night glow-depth relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div data-reveal="heading" className="grid gap-10 border-b border-rule-light pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Index n="04" tone="night">
              Production accounts
            </Index>
            <Heading tone="night" className="mt-6">
              Words from leadership in production.
            </Heading>
          </div>
          <div className="flex flex-wrap gap-2 lg:col-span-6 lg:justify-end" role="tablist" aria-label="Choose a client">
            {testimonials.map((t, idx) => {
              const on = idx === activeIndex;
              return (
                <button
                  key={t.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                    on ? "border-em bg-em text-ink" : "border-rule-light text-paper-soft hover:border-em hover:text-paper"
                  }`}
                >
                  {t.client}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={quoteRef} className="grid gap-8 pt-12 lg:grid-cols-12 lg:pt-16" role="tabpanel">
          <span className="f-wide font-display text-7xl font-bold leading-[0.7] text-em lg:col-span-1 lg:text-8xl" aria-hidden>
            &ldquo;
          </span>
          <div className="lg:col-span-10">
            <blockquote className="f-semi min-h-[7.5em] font-display text-2xl font-semibold leading-[1.15] tracking-[-0.03em] text-paper sm:min-h-[5em] sm:text-4xl lg:min-h-[4em] lg:text-[3.1rem]">
              {activeQuote.testimonial?.quote}&rdquo;
            </blockquote>
            <div className="mt-10 flex flex-col gap-6 border-t border-rule-light pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-paper">{activeQuote.testimonial?.author}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-soft">
                  {activeQuote.testimonial?.role} · {activeQuote.client}
                </p>
              </div>
              <Btn href={`/work/${activeQuote.slug}`} kind="text" tone="night">
                Read full case study
              </Btn>
            </div>
          </div>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function WorkPage() {
  return (
    <div className="relative overflow-x-clip bg-paper text-char">
      <WorkHero projects={portfolioData} />
      <ArchitectureDeepDives projects={portfolioData} />
      <OperationalShift />
      <ProductionRegister projects={portfolioData} />
      <LeadershipAccounts projects={portfolioData} />
    </div>
  );
}
