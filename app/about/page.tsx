"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, AnimatePresence, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { companyData, companyTeam, yearsInOperation } from "@/data/companyData";
import { MapPin, Clock, Code2, ShieldCheck, Layers, Check } from "lucide-react";
import { Btn, Heading, Index, Lead, RegMarks, Scramble, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

/* ------------------------------------------------------------------ */
/*  Scroll progress line                                              */
/* ------------------------------------------------------------------ */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-em"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  01 · Hero (ink)                                                   */
/* ------------------------------------------------------------------ */
const heroStats = [
  { value: yearsInOperation, suffix: "+", label: "Years Active" },
  { value: 2, suffix: "", label: "Global Hubs" },
  { value: companyTeam.length, suffix: "", label: "Core Leads" },
  { value: 99, suffix: "%", label: "Uptime SLA" },
];

function AboutHero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.55)
          .from("[data-h-spec]", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.75)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const to = Number(el.dataset.count);
          const obj = { v: 0 };
          tl.to(obj, { v: to, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = String(Math.round(obj.v))) }, 0.8);
        });
        gsap.to("[data-h-copy]", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div
          data-h-fade
          className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft"
        >
          <Scramble text="About / The company behind the code" />
          <span className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-em" />
            </span>
            <Scramble text="UK ⇄ PK · Follow-the-sun" />
          </span>
        </div>

        <div data-h-copy className="grid grid-cols-1 gap-10 pb-14 pt-12 lg:grid-cols-12 lg:pb-20 lg:pt-20">
          <div className="lg:col-span-9">
            <Heading as="h1" size="hero" tone="ink">
              {["Two teams.", "One standard."].map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className="block">
                    {line}
                  </span>
                </span>
              ))}
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-h-line className="block text-paper-soft">
                  Around the clock.
                </span>
              </span>
            </Heading>
          </div>
          <div className="lg:col-span-6">
            <Lead tone="ink" className="max-w-xl">
              <span data-h-fade className="block">
                {companyData.primaryCorporateStatement}
              </span>
            </Lead>
            <div data-h-fade className="mt-9 flex flex-wrap gap-3">
              <Btn href="/contact" kind="jet" tone="ink">
                Start a Project
              </Btn>
              <Btn href="/work" kind="line" tone="ink">
                View Our Work
              </Btn>
            </div>
          </div>
          <div data-h-fade className="flex items-end lg:col-span-4 lg:col-start-9">
            <p className="flex items-start gap-3 border-l border-rule-light pl-4 text-sm leading-relaxed text-paper-soft">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-em" aria-hidden />
              Follow-the-Sun model — when the UK winds down, Pakistan continues.
            </p>
          </div>
        </div>

        <div className="relative grid grid-cols-2 border-t border-rule-light sm:grid-cols-4">
          <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/4 bg-em" aria-hidden />
          {heroStats.map((s, i) => (
            <div
              key={s.label}
              data-h-spec
              className={`py-6 lg:py-8 ${i % 2 ? "border-l border-rule-light pl-4 sm:pl-8" : "pr-4"} ${
                i === 2 ? "border-t border-rule-light sm:border-l sm:border-t-0 sm:pl-8" : ""
              } ${i === 3 ? "border-t border-rule-light sm:border-t-0" : ""}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">{s.label}</p>
              <p className="f-wide mt-2 font-display text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
                <span data-count={s.value}>{s.value}</span>
                <span className="text-em">{s.suffix}</span>
              </p>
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
/*  02 · Two hubs (paper)                                             */
/* ------------------------------------------------------------------ */
const hubs = [
  {
    code: "UK",
    title: "United Kingdom Hub",
    place: "United Kingdom",
    status: "GMT/BST Active",
    lead: companyData.twoTeamModel.ukOffice.lead,
    copy: `${companyData.twoTeamModel.ukOffice.focus}. Operating on UK time, leading direct client communications, discovery wireframes, brand-aligned interfaces, and strategic milestones.`,
    caps: ["Client Comms", "UI/UX Design", "Architecture", "Strategy"],
  },
  {
    code: "PK",
    title: "Pakistan Engineering Hub",
    place: "Pakistan",
    status: "PKT Active",
    lead: companyData.twoTeamModel.pakistanOffice.lead,
    copy: `${companyData.twoTeamModel.pakistanOffice.focus}. Delivering full-stack backend APIs, mobile development, testing regressions, and 24/7 infrastructure support.`,
    caps: ["Full-Stack APIs", "Mobile Apps", "Testing", "24/7 Support"],
  },
];

function HubsSection() {
  return (
    <section data-tone="paper" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <Index n="01">Follow-the-sun delivery</Index>
            <Heading className="mt-6">{companyData.twoTeamModel.headline}</Heading>
          </div>
          <Lead className="self-end lg:col-span-4">
            <span data-reveal className="block">
              {companyData.twoTeamModel.description}
            </span>
          </Lead>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-rule-strong lg:mt-24 lg:grid-cols-2">
          {hubs.map((h, i) => (
            <article
              key={h.code}
              data-reveal
              className={`relative py-10 lg:py-14 ${i ? "border-t border-rule-strong lg:border-l lg:border-t-0 lg:pl-12" : "lg:pr-12"}`}
            >
              <div className="flex items-start justify-between gap-6">
                <p className="num-outline f-wide font-display text-[5.5rem] font-bold leading-none tracking-[-0.05em] text-pine sm:text-[7rem]">
                  {h.code}
                </p>
                <span className="mt-2 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-char-soft">
                  <span className="h-1.5 w-1.5 animate-pulse bg-em" aria-hidden />
                  {h.status}
                </span>
              </div>
              <h3 className="f-semi mt-8 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{h.title}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-char-faint">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {h.place}
              </p>
              <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-pine">{h.lead}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-char">{h.copy}</p>
              <ul className="mt-8 grid grid-cols-2 border-t border-rule">
                {h.caps.map((c, j) => (
                  <li
                    key={c}
                    className={`flex items-center gap-2 border-b border-rule py-3 text-sm text-char ${j % 2 ? "pl-4" : ""}`}
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-pine" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  03 · 24-hour delivery cycle (night) — signature: pinned sweep     */
/* ------------------------------------------------------------------ */
function CycleSection() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const build = (scrollTrigger: ScrollTrigger.Vars) => {
        const tl = gsap.timeline({ scrollTrigger, defaults: { ease: "none" } });
        tl.fromTo("[data-cy-fill]", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
          .fromTo("[data-cy-head]", { left: "0%" }, { left: "100%", duration: 1 }, 0)
          .fromTo("[data-cy-uk]", { opacity: 0.25 }, { opacity: 1, duration: 0.15 }, 0.02)
          .fromTo("[data-cy-hand]", { opacity: 0.25 }, { opacity: 1, duration: 0.1 }, 0.36)
          .fromTo("[data-cy-pk]", { opacity: 0.25 }, { opacity: 1, duration: 0.15 }, 0.45)
          .fromTo("[data-cy-note]", { opacity: 0.25 }, { opacity: 1, duration: 0.1 }, 0.88);
        return tl;
      };
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        build({ trigger: root.current, start: "top top", end: "+=1400", scrub: 0.6, pin: true, anticipatePin: 1 });
      });
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        build({ trigger: "[data-cy-stage]", start: "top 80%", end: "bottom 40%", scrub: 0.6 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="night" className="t-night glow-depth relative overflow-hidden">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto flex min-h-0 max-w-[1400px] flex-col justify-center px-5 py-24 sm:px-8 lg:min-h-screen lg:px-12 lg:py-28">
        <GsapReveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <Index n="02" tone="night">
              24-hour delivery cycle
            </Index>
            <Heading tone="night" className="mt-6">
              Your project is always moving.
            </Heading>
          </div>
        </GsapReveal>

        <div data-cy-stage className="mt-16 lg:mt-24">
          {/* labels above the track */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[40%_1fr] sm:gap-0">
            <div data-cy-uk className="border-l-2 border-em pl-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-em">Shift A</p>
              <p className="f-semi mt-2 font-display text-xl font-semibold text-paper sm:text-2xl">UK Studio</p>
              <p className="mt-1 font-mono text-xs text-paper-soft">09:00–18:00 GMT</p>
            </div>
            <div data-cy-pk className="border-l-2 border-mint pl-4 sm:ml-[4%]">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-mint">Shift B</p>
              <p className="f-semi mt-2 font-display text-xl font-semibold text-paper sm:text-2xl">PK Hub</p>
              <p className="mt-1 font-mono text-xs text-paper-soft">14:00–03:00 PKT</p>
            </div>
          </div>

          {/* track */}
          <div className="relative mt-10 h-14 border border-rule-light sm:h-16">
            <div className="absolute inset-y-0 left-0 w-[40%] bg-forest/60" aria-hidden />
            <div className="absolute inset-y-0 left-[40%] w-[4%] bg-pine/70" aria-hidden />
            <div className="absolute inset-y-0 right-0 w-[56%] bg-forest/30" aria-hidden />
            <div data-cy-fill className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-em/35 via-teal/35 to-mint/25" aria-hidden />
            <div className="absolute inset-0 grid grid-cols-12" aria-hidden>
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className={i ? "border-l border-rule-light" : ""} />
              ))}
            </div>
            <div data-cy-head className="absolute -top-3 bottom-[-12px] left-full w-[2px] -translate-x-1/2 bg-em" aria-hidden>
              <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 bg-em" />
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-[40%_1fr] sm:gap-0">
            <p data-cy-hand className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft sm:col-start-2 sm:-ml-[2%]">
              <span className="h-px w-6 bg-em" aria-hidden /> Handoff window
            </p>
          </div>

          <p data-cy-note className="mt-12 max-w-xl font-mono text-sm leading-relaxed text-paper-soft">
            Seamless handoff window — your project is always moving forward.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · Team roster (paper)                                          */
/* ------------------------------------------------------------------ */
function TeamRosterSection() {
  const [active, setActive] = useState(0);
  const m = companyTeam[active];

  return (
    <section data-tone="paper" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal="heading">
            <Index n="03">The people</Index>
            <Heading className="mt-6">The {companyTeam.length}-person leadership roster driving every delivery.</Heading>
          </div>
          <Lead className="self-end lg:col-span-4">
            <span data-reveal className="block">
              Leadership across our UK and Pakistan offices overseeing every client sprint.
            </span>
          </Lead>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12">
          <ul className="border-t border-rule-strong lg:col-span-5" role="tablist" aria-label="Leadership team">
            {companyTeam.map((member, idx) => {
              const on = active === idx;
              return (
                <li key={member.name} data-reveal className="border-b border-rule-strong">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(idx)}
                    className={`${on ? "" : "wipe"} group relative flex w-full items-center gap-4 py-5 pl-4 pr-3 text-left transition-colors ${
                      on ? "bg-ink text-paper" : "text-ink"
                    }`}
                  >
                    <span className={`absolute inset-y-0 left-0 w-[3px] ${on ? "bg-em" : "bg-transparent"}`} aria-hidden />
                    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-rule bg-mint">
                      {member.avatar ? (
                        <Image src={member.avatar} alt={member.name} fill sizes="56px" className="object-cover" />
                      ) : (
                        <span className="font-mono text-lg font-bold text-pine">{initials(member.name)}</span>
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="f-semi block truncate font-display text-lg font-semibold">{member.name}</span>
                      <span className={`block truncate font-mono text-xs ${on ? "text-em" : "text-pine group-hover:text-ink"}`}>{member.role}</span>
                      <span className={`mt-1 flex items-center gap-1 text-[11px] ${on ? "text-paper-soft" : "text-char-faint group-hover:text-ink"}`}>
                        <MapPin className="h-3 w-3" aria-hidden />
                        {member.location}
                      </span>
                    </span>
                    <span className={`font-mono text-[11px] ${on ? "text-em" : "text-char-faint group-hover:text-ink"}`}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-7" data-reveal>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                role="tabpanel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative border border-rule-strong bg-paper p-6 sm:p-10"
              >
                <RegMarks className="text-pine" />
                <span
                  className="num-outline f-wide pointer-events-none absolute right-6 top-4 select-none font-display text-[7rem] font-bold leading-none text-pine/25 sm:text-[9rem]"
                  aria-hidden
                >
                  {initials(m.name)}
                </span>
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden border border-rule-strong bg-mint">
                    {m.avatar ? (
                      <Image src={m.avatar} alt={m.name} fill sizes="112px" className="object-cover" />
                    ) : (
                      <span className="font-mono text-2xl font-bold text-pine">{initials(m.name)}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="f-semi font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{m.name}</h3>
                    <p className="mt-2 font-mono text-sm text-pine">{m.role}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-char-faint">
                      <MapPin className="h-3 w-3" aria-hidden />
                      {m.location}
                    </p>
                  </div>
                </div>
                <p className="relative mt-8 leading-relaxed text-char">{m.bio}</p>
                <div className="relative mt-8 border-t border-rule pt-6">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-char-faint">Core Specialization</p>
                  <div className="flex flex-wrap gap-2">
                    {m.specialization.split(", ").map((spec) => (
                      <Tag key={spec}>{spec}</Tag>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  05 · Engineering manifesto (ink) — scroll-lit principles          */
/* ------------------------------------------------------------------ */
function ManifestoSection() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-principle]").forEach((el) => {
          gsap.fromTo(el, { opacity: 0.25 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "top 50%", scrub: true } });
          gsap.fromTo(
            el.querySelector("[data-principle-num]"),
            { xPercent: -14 },
            { xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: true } }
          );
          gsap.from(el.querySelector("[data-principle-bar]"), {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 65%", once: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="ink" className="t-ink glow-depth relative overflow-hidden">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <GsapReveal>
          <div data-reveal="heading" className="lg:w-2/3">
            <Index n="04" tone="ink">
              Engineering manifesto
            </Index>
            <Heading tone="ink" className="mt-6">
              How we build software — and why it matters.
            </Heading>
          </div>
        </GsapReveal>

        <ol className="mt-14 lg:mt-20">
          {companyData.manifesto.map((p) => (
            <li key={p.number} data-principle className="grid grid-cols-1 gap-6 border-t border-rule-light py-10 lg:grid-cols-12 lg:items-end lg:py-14">
              <p
                data-principle-num
                className="num-outline f-wide font-display text-[5.5rem] font-bold leading-none tracking-[-0.05em] text-paper/40 sm:text-[8rem] lg:col-span-4"
              >
                {p.number}
              </p>
              <div className="relative lg:col-span-7 lg:col-start-6">
                <span data-principle-bar className="mb-5 block h-[2px] w-20 bg-em" aria-hidden />
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-em">Principle {p.number}</p>
                <h3 className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">{p.title}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-paper-soft">{p.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="h-px bg-rule-light" aria-hidden />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  06 · Pillars (mint)                                               */
/* ------------------------------------------------------------------ */
function PillarsSection() {
  const icons = [Clock, Layers, Code2, ShieldCheck];

  return (
    <section data-tone="mint" className="t-mint relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div data-reveal="heading" className="lg:w-2/3">
          <Index n="05" tone="mint">
            Why DevCraft
          </Index>
          <Heading tone="mint" className="mt-6">
            The pillars that separate us from generic agencies.
          </Heading>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-rule-strong md:grid-cols-2 lg:mt-24">
          {companyData.pillars.map((pillar, idx) => {
            const Icon = icons[idx] ?? icons[0];
            return (
              <article
                key={pillar.title}
                data-reveal
                className={`group relative border-b border-rule-strong py-10 md:py-12 ${idx % 2 ? "md:border-l md:pl-10" : "md:pr-10"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center border border-rule-strong text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-em">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-char-soft">{pillar.metric}</span>
                </div>
                {pillar.tagline && (
                  <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-soft">{pillar.tagline}</p>
                )}
                <h3 className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-ink">{pillar.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-char">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        <ScrollProgressBar />
        <AboutHero />
        <HubsSection />
        <CycleSection />
        <TeamRosterSection />
        <ManifestoSection />
        <PillarsSection />
      </div>
    </MotionConfig>
  );
}
