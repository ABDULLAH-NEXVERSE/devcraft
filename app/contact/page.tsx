"use client";

// Tell Next.js not to statically prerender this page at build time.
// The contact page reads URL search params (?type=quote|consultation) so it
// must always be rendered dynamically — this prevents the Vercel prerender error.
export const dynamic = "force-dynamic";

import React, { useState, useEffect, useLayoutEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { Heading, Index, Lead, RegMarks, Scramble } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";

/*
 * Contact — "Assembled".
 * ink hero -> paper form (#consultation; signature: the "what happens next" rail
 * fills as you scroll past the form) -> night offices -> mint trust signals -> [footer]
 */

const EMAIL = "contact@nexverse.co.uk";
const pad = (n: number) => String(n).padStart(2, "0");
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
function ContactHero() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.55)
          .from("[data-h-spec]", { autoAlpha: 0, x: 24, duration: 0.9, stagger: 0.08 }, 0.7)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const protocol = [
    { label: "Response Time", value: "Under 4 hours", sub: "During active office hours" },
    { label: "Consultation", value: "Free 30-min call", sub: "No obligation, no pressure" },
    { label: "Coverage", value: "24/7 Follow-the-Sun", sub: "UK then PK hand-off" },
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
            <Scramble text="Response active / Follow-the-sun coverage" />
          </span>
          <span className="hidden sm:inline">
            <Scramble text="UK ⇄ PK" />
          </span>
        </div>

        <div className="relative grid gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <Heading as="h1" size="hero" tone="ink">
              {["Tell us what", "you're building."].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </Heading>
            <Lead tone="ink" className="mt-8 max-w-xl">
              <span data-h-fade className="block">
                Whether you have a full spec ready or just a rough idea, get in touch. Request a quote if you know the scope,
                or book a free consultation if you&apos;d rather talk it through first. Our team responds from whichever
                office is awake.
              </span>
            </Lead>
            <ul data-h-fade className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {["Free consultation", "No-obligation quote", "24/7 response coverage"].map((t) => (
                <li key={t} className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-paper">
                  <CheckCircle2 className="h-3.5 w-3.5 text-em" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* response protocol */}
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p data-h-fade className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-faint">
              Response protocol
            </p>
            <div className="relative mt-4 border-t border-rule-light">
              <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/3 bg-em" aria-hidden />
              {protocol.map((p) => (
                <div key={p.label} data-h-spec className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-rule-light py-4">
                  <span className="pt-0.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper-faint">{p.label}</span>
                  <span>
                    <span className="block font-semibold text-paper">{p.value}</span>
                    <span className="mt-0.5 block text-xs text-paper-soft">{p.sub}</span>
                  </span>
                </div>
              ))}
            </div>
            <a
              data-h-fade
              href={`mailto:${EMAIL}`}
              className="group mt-8 flex w-full items-stretch bg-em text-sm font-semibold text-ink transition-colors duration-300 hover:bg-paper"
            >
              <span className="flex flex-1 items-center gap-2.5 px-5 py-3.5">
                <Mail className="h-4 w-4" aria-hidden />
                <span className="truncate">{EMAIL}</span>
              </span>
              <span className="flex items-center border-l border-ink/15 px-3.5">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <RegMarks className="text-paper-faint" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact form (light)                                               */
/* ------------------------------------------------------------------ */
type FormMode = "quote" | "consultation";

/** Inner syncer — must live inside <Suspense> because it calls useSearchParams */
function SearchParamsSyncer({
  setMode,
  sectionRef,
}: {
  setMode: (m: FormMode) => void;
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const type = searchParams.get("type");
    if (type === "consultation" || type === "quote") {
      setMode(type as FormMode);
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, [searchParams, setMode, sectionRef]);

  return null;
}

const label = "mb-2 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-char-soft";
const field =
  "w-full rounded-none border border-rule-strong bg-paper px-4 py-3 text-sm text-ink placeholder:text-char-faint transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-em/60";

const steps = [
  {
    step: "01",
    title: "You send us the brief",
    body: "Tell us what you're building, even if it's just an idea. We don't need a full spec to start.",
  },
  {
    step: "02",
    title: "We review and respond",
    body: "Our team reviews your message and gets back to you within 4 hours from whichever office is active.",
  },
  {
    step: "03",
    title: "Free discovery call",
    body: "We'll schedule a no-obligation call to scope the project, clarify requirements, and answer any questions.",
  },
  {
    step: "04",
    title: "Transparent proposal",
    body: "You receive a clear, honest quote with timeline, deliverables, and pricing — no hidden costs.",
  },
];

function ContactFormSection() {
  const [mode, setMode] = useState<FormMode>("quote");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });
  const sectionRef = useRef<HTMLElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  // Signature: the step rail fills and each step lights as the form scrolls through.
  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rail = sectionRef.current!.querySelector("[data-rail]");
        const fill = sectionRef.current!.querySelector("[data-rail-fill]");
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: rail, start: "top 70%", end: "bottom 55%", scrub: true } }
        );
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            onEnter: () => el.classList.add("is-on"),
            onLeaveBack: () => el.classList.remove("is-on"),
          });
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => el.classList.add("is-on"));
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="consultation" data-tone="paper" className="t-paper relative scroll-mt-16">
      {/* Suspense boundary required by Next.js for useSearchParams */}
      <Suspense fallback={null}>
        <SearchParamsSyncer setMode={setMode} sectionRef={sectionRef} />
      </Suspense>
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div data-reveal="heading" className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Index n="01">Get in touch</Index>
            <Heading className="mt-6">Choose how you&apos;d like to connect.</Heading>
          </div>
          <Lead className="self-end lg:col-span-4 lg:col-start-9">
            Request a quote if you know the scope, or book a consultation if you&apos;d like to talk it through first.
          </Lead>
        </div>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-7">
            {/* Mode Toggle */}
            <div className="inline-grid grid-cols-2 border border-rule-strong" role="tablist" aria-label="Enquiry type">
              {(["quote", "consultation"] as FormMode[]).map((m) => {
                const on = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setMode(m)}
                    className={`flex items-center justify-center gap-2 px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 sm:px-6 ${
                      on ? "bg-ink text-paper" : "text-char-soft hover:bg-ink/5 hover:text-ink"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 ${on ? "bg-em" : "bg-current opacity-40"}`} aria-hidden />
                    {m === "quote" ? "Request a Quote" : "Book a Consultation"}
                  </button>
                );
              })}
            </div>

            <div className="relative mt-6 border border-rule-strong bg-paper p-6 sm:p-10">
              <RegMarks className="text-char-faint" />
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="py-10 text-center"
                    role="status"
                  >
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-em-line bg-em-wash">
                      <CheckCircle2 className="h-8 w-8 text-pine" aria-hidden />
                    </div>
                    <h3 className="f-semi font-display text-2xl font-semibold tracking-tight text-ink">Message received.</h3>
                    <p className="mx-auto mt-3 max-w-sm text-sm text-char-soft">
                      We&apos;ll respond from whichever office is active — typically within 4 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key={mode}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cf-name" className={label}>
                          Full Name *
                        </label>
                        <input
                          id="cf-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={field}
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="cf-email" className={label}>
                          Business Email *
                        </label>
                        <input
                          id="cf-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={field}
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cf-company" className={label}>
                          Company / Organisation
                        </label>
                        <input
                          id="cf-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className={field}
                          placeholder="Your company"
                        />
                      </div>
                      {mode === "quote" && (
                        <div>
                          <label htmlFor="cf-budget" className={label}>
                            Budget Range
                          </label>
                          <select
                            id="cf-budget"
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className={field}
                          >
                            <option value="">Select range</option>
                            <option value="under-5k">Under £5,000</option>
                            <option value="5k-15k">£5,000 – £15,000</option>
                            <option value="15k-50k">£15,000 – £50,000</option>
                            <option value="50k-plus">£50,000+</option>
                          </select>
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cf-message" className={label}>
                        {mode === "quote" ? "Project Brief *" : "What Would You Like to Discuss? *"}
                      </label>
                      <textarea
                        id="cf-message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`${field} resize-none`}
                        placeholder={
                          mode === "quote"
                            ? "Describe what you're building — platform type, key features, integrations, timeline..."
                            : "What stage are you at? What challenges are you facing? We'll talk through the rest."
                        }
                      />
                    </div>

                    <button
                      type="submit"
                      className="group flex w-full items-stretch bg-ink text-sm font-semibold text-paper transition-colors duration-300 hover:bg-em hover:text-ink"
                    >
                      <span className="flex-1 px-5 py-4 text-left">
                        {mode === "quote" ? "Send Quote Request" : "Book Free Consultation"}
                      </span>
                      <span className="flex items-center border-l border-paper/20 px-4 group-hover:border-ink/20">
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </span>
                    </button>

                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-char-faint">
                      No spam. No obligation. Typically responded to in under 4 hours.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* What happens next — rail */}
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-soft">What happens next</p>
            <ol data-rail className="relative mt-6">
              <span className="absolute bottom-2 left-[15px] top-2 w-px bg-rule-strong" aria-hidden />
              <span data-rail-fill className="absolute bottom-2 left-[14px] top-2 w-[3px] origin-top bg-em" aria-hidden />
              {steps.map((item) => (
                <li key={item.step} data-step className="group/step relative grid grid-cols-[2rem_1fr] gap-5 pb-10 last:pb-0">
                  <span className="relative z-10 flex h-8 w-8 items-center justify-center border border-rule-strong bg-paper font-mono text-[10px] font-semibold text-char-soft transition-colors duration-500 group-[.is-on]/step:border-ink group-[.is-on]/step:bg-ink group-[.is-on]/step:text-em">
                    {item.step}
                  </span>
                  <div className="pt-1">
                    <h3 className="f-semi font-display text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-char-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Offices (dark)                                                     */
/* ------------------------------------------------------------------ */
function OfficeLocations() {
  const offices = [
    {
      k: "Direct Email",
      title: "General inquiries & project briefs",
      body: "Checked 24/7 by our on-call project leads.",
      tag: null as string | null,
      email: true,
    },
    {
      k: "United Kingdom Studio",
      title: "United Kingdom",
      body: "Nexverse Studio — Product strategy, UI/UX architecture & commercial management.",
      tag: "GMT / BST Time Zone",
      email: false,
    },
    {
      k: "Pakistan Engineering Hub",
      title: "Pakistan",
      body: "DevCraft Development Center — Full-stack engineering, mobile dev & 24/7 support.",
      tag: "PKT Time Zone",
      email: false,
    },
  ];

  return (
    <section data-tone="night" className="t-night glow-depth relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div data-reveal="heading" className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Index n="02" tone="night">
              Our offices
            </Index>
            <Heading tone="night" className="mt-6">
              Two studios. One delivery standard.
            </Heading>
          </div>
          <Lead tone="night" className="self-end lg:col-span-4 lg:col-start-9">
            Reach us through either hub — your message reaches the appropriate team within hours, regardless of your time
            zone.
          </Lead>
        </div>

        <div className="mt-14 grid border-t border-rule-light md:grid-cols-3 lg:mt-20">
          {offices.map((o, i) => (
            <div
              key={o.k}
              data-reveal
              className={`py-10 md:pb-4 ${i ? "border-t border-rule-light md:border-l md:border-t-0 md:pl-8" : "md:pr-8"} ${
                i === 1 ? "md:pr-8" : ""
              }`}
            >
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-em">
                {pad(i + 1)} — {o.k}
              </p>
              {o.email ? (
                <>
                  <p className="mt-6 text-sm text-paper-soft">{o.title}:</p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="f-semi mt-2 inline-block break-all font-display text-xl font-semibold tracking-tight text-paper underline decoration-em decoration-2 underline-offset-[6px] transition-colors hover:text-em sm:text-2xl"
                  >
                    {EMAIL}
                  </a>
                </>
              ) : (
                <h3 className="f-wide mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-paper sm:text-4xl">{o.title}</h3>
              )}
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper-soft">{o.body}</p>
              {o.tag && (
                <span className="mt-6 inline-flex border border-rule-light px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-paper-soft">
                  {o.tag}
                </span>
              )}
            </div>
          ))}
        </div>
      </GsapReveal>
    </section>
  );
}



/* ------------------------------------------------------------------ */
/*  Trust signals (light)                                              */
/* ------------------------------------------------------------------ */
function TrustSignals() {
  const signals = [
    {
      title: "Honest, Fixed Scoping",
      body: "No scope creep, no hidden charges. We define deliverables clearly before a single line of code is written.",
    },
    {
      title: "Production Track Record",
      body: "We build and maintain our own live platforms. Our clients benefit from battle-tested patterns and production experience.",
    },
    {
      title: "Long-Term Partnership",
      body: "We don't disappear at launch. Every engagement includes ongoing maintenance, monitoring, and scaling support.",
    },
    {
      title: "24/7 Response Coverage",
      body: "Two offices across time zones means critical issues are addressed around the clock, not just 9-to-5.",
    },
  ];

  return (
    <section data-tone="mint" className="t-mint relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div data-reveal="heading" className="lg:w-[62%]">
          <Index n="03" tone="mint">
            Why DevCraft
          </Index>
          <Heading tone="mint" className="mt-6">
            What makes us different from a typical agency.
          </Heading>
        </div>

        <div className="mt-14 grid border-t border-rule-strong sm:grid-cols-2 lg:mt-20">
          {signals.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              className={`grid grid-cols-[3rem_1fr] gap-4 border-b border-rule-strong py-8 sm:py-10 ${
                i % 2 ? "sm:border-l sm:pl-8" : "sm:pr-8"
              }`}
            >
              <span className="f-wide num-outline font-display text-4xl font-bold leading-none tracking-[-0.04em] text-ink">{pad(i + 1)}</span>
              <div>
                <h3 className="f-semi font-display text-xl font-semibold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-char-soft">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Root                                                         */
/* ------------------------------------------------------------------ */
export default function ContactPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip bg-paper text-char">
        <ContactHero />
        <ContactFormSection />
        <OfficeLocations />
        <TrustSignals />
      </div>
    </MotionConfig>
  );
}
