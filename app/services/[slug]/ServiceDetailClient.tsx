"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Code2, Zap } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiVite,
  SiWordpress,
  SiLaravel,
  SiTypescript,
  SiTailwindcss,
  SiFlutter,
  SiKotlin,
  SiFirebase,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiShopify,
  SiStripe,
  SiFigma,
  SiPython,
  SiFastapi,
  SiPytorch,
  SiCloudflare,
  SiLinux,
  SiMysql,
} from "react-icons/si";

import { Btn, Heading, Index, Lead, RegMarks, Scramble, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import type { ServiceDetail } from "@/src/data/servicesData";
import { Duotone } from "@/components/ui/Duotone";
import { mailto } from "@/components/dc/Kit";

/* Tech icon lookup — brand marks rendered monochrome in the palette */
const TECH_ICONS: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  Vite: SiVite,
  WordPress: SiWordpress,
  "WordPress / WooCommerce": SiWordpress,
  Laravel: SiLaravel,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Tailwind Design Tokens": SiTailwindcss,
  Flutter: SiFlutter,
  "React Native": SiReact,
  Kotlin: SiKotlin,
  Firebase: SiFirebase,
  "Node.js": SiNodedotjs,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Docker: SiDocker,
  "Shopify API": SiShopify,
  "Stripe Connect": SiStripe,
  Figma: SiFigma,
  Python: SiPython,
  FastAPI: SiFastapi,
  PyTorch: SiPytorch,
  Cloudflare: SiCloudflare,
  Linux: SiLinux,
  MySQL: SiMysql,
};

interface Props {
  service: ServiceDetail;
  allServices: { slug: string; title: string }[];
}

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/*  Hero — ink                                                         */
/* ------------------------------------------------------------------ */
function Hero({ service, index, total }: { service: ServiceDetail; index: number; total: number }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-h-line]", { yPercent: 105, duration: 1.2 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.5)
          .from("[data-h-visual]", { autoAlpha: 0, y: 40, duration: 1.2 }, 0.45)
          .from("[data-h-spec]", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.8)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
        gsap.to("[data-h-img]", {
          yPercent: 8,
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
        {/* breadcrumb strip */}
        <div
          data-h-fade
          className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft"
        >
          <Link href="/services" className="group inline-flex items-center gap-2 transition-colors hover:text-em">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            All Services
          </Link>
          <span className="flex min-w-0 items-center gap-2">
            <span className="text-em">
              {pad(index + 1)} / {pad(total)}
            </span>
            <span className="hidden opacity-40 sm:inline">·</span>
            <Scramble text={service.title} className="hidden truncate text-paper sm:inline" />
          </span>
        </div>

        <div className="grid items-center gap-12 pb-14 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7">
            <div data-h-fade>
              <Tag tone="ink">{service.badge || "Core Service"}</Tag>
            </div>
            <Heading as="h1" size="xl" tone="ink" className="mt-6">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-h-line className="block">
                  {service.title}
                </span>
              </span>
            </Heading>
            <p data-h-fade className="mt-6 font-mono text-[11.5px] uppercase leading-relaxed tracking-[0.14em] text-em">
              {service.subtitle}
            </p>
            <Lead tone="ink" className="mt-5 max-w-2xl">
              <span data-h-fade className="block">
                {service.overview}
              </span>
            </Lead>
            <div data-h-fade className="mt-9 flex flex-wrap gap-3">
              <Btn href={mailto(`Enquiry: ${service.title}`)} kind="jet" tone="ink">
                Request a Quote
              </Btn>
              <Btn href={mailto(`Consultation: ${service.title}`)} kind="line" tone="ink">
                Book a Consultation
              </Btn>
            </div>
          </div>

          {/* framed visual */}
          <div data-h-visual className="lg:col-span-5">
            <div className="relative border border-rule-light bg-night">
              <div className="flex items-center gap-1.5 border-b border-rule-light px-4 py-3">
                <i className="h-2 w-2 bg-paper/20" />
                <i className="h-2 w-2 bg-paper/20" />
                <i className="h-2 w-2 bg-em" />
                <span className="ml-3 truncate font-mono text-[10.5px] tracking-[0.04em] text-paper-soft">
                  devcraft.co.uk/services/{service.slug}
                </span>
              </div>
              <div className="relative aspect-[16/11] overflow-hidden">
                <div data-h-img className="absolute -inset-y-[8%] inset-x-0">
                  <Duotone src={service.heroImage} alt={service.title} eager />
                </div>
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 border border-em-line bg-ink/85 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-paper">
                  <Zap className="h-3.5 w-3.5 text-em" aria-hidden />
                  Production-Grade Architecture
                </div>
              </div>
              <RegMarks className="text-paper-faint" />
            </div>
          </div>
        </div>

        {/* metrics as spec cells */}
        <div className="relative grid grid-cols-3 border-t border-rule-light">
          <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/3 bg-em" aria-hidden />
          {service.metrics.map((m, i) => (
            <div key={i} data-h-spec className={`py-6 lg:py-8 ${i ? "border-l border-rule-light pl-3 sm:pl-8" : "pr-3"}`}>
              <p className="f-semi font-display text-[1.3rem] font-semibold leading-none tracking-tight text-paper sm:text-4xl lg:text-5xl">
                {m.value}
              </p>
              <p className="mt-2 text-[11px] leading-snug text-paper-soft sm:text-sm">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Delivery pipeline — ink, scroll-lit steps (signature)              */
/* ------------------------------------------------------------------ */
function Pipeline({ steps }: { steps: ServiceDetail["workflowSteps"] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
          // each step lights up as it crosses the middle of the screen
          gsap.fromTo(el, { opacity: 0.2 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "top 45%", scrub: true } });
          gsap.fromTo(
            el.querySelector("[data-step-num]"),
            { xPercent: 16 },
            { xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: true } }
          );
          gsap.from(el.querySelector("[data-step-bar]"), {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 60%", once: true },
          });
          ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (self) => self.isActive && setActive(i) });
        });
        gsap.fromTo(
          "[data-pipe-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", transformOrigin: "left", scrollTrigger: { trigger: "[data-steps]", start: "top 55%", end: "bottom 55%", scrub: true } }
        );
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
          gsap.from(el, { autoAlpha: 0, y: 36, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="ink" className="t-ink glow-depth relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-36">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Index n="04" tone="ink">
              Methodical delivery
            </Index>
            <Heading tone="ink" className="mt-6">
              Our {steps.length}-step delivery pipeline.
            </Heading>
            <Lead tone="ink" className="mt-6 max-w-md">
              No black boxes. No surprises. Every project runs through a battle-tested milestone model with total transparency.
            </Lead>
            <div className="mt-10 hidden max-w-md lg:block" aria-hidden>
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
                <span>Phase {pad(active + 1)}</span>
                <span className="text-paper">{steps[active]?.title}</span>
              </div>
              <div className="relative mt-3 h-px bg-rule-light">
                <span data-pipe-progress className="absolute inset-y-0 left-0 w-full origin-left bg-em" style={{ height: 2, top: -0.5 }} />
              </div>
            </div>
          </div>
        </div>

        <ol data-steps className="mt-12 lg:col-span-7 lg:mt-0">
          {steps.map((step, i) => (
            <li
              key={step.step}
              data-step
              className="border-b border-rule-light py-12 first:border-t lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:first:border-t-0 lg:first:pt-0"
            >
              <p
                data-step-num
                className="num-outline f-wide font-display text-[6rem] font-bold leading-none tracking-[-0.05em] text-paper/40 sm:text-[8rem] lg:text-[10rem]"
                aria-hidden
              >
                {step.step}
              </p>
              <div className="relative mt-6 border-t border-rule-light pt-6">
                <span data-step-bar className="absolute -top-px left-0 h-[2px] w-24 bg-em" aria-hidden />
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-em">
                  Step {step.step} · Phase {pad(i + 1)}
                </p>
                <h3 className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-paper sm:text-4xl">{step.title}</h3>
                <p className="mt-4 max-w-lg leading-relaxed text-paper-soft">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page: ink hero → mint problem → paper deliverables → ink pipeline  */
/*        → paper stack / proof / switcher → (global footer)           */
/* ------------------------------------------------------------------ */
export function ServiceDetailClient({ service, allServices }: Props) {
  const currentIndex = allServices.findIndex((s) => s.slug === service.slug);
  const prevService = currentIndex > 0 ? allServices[currentIndex - 1] : allServices[allServices.length - 1];
  const nextService = currentIndex < allServices.length - 1 ? allServices[currentIndex + 1] : allServices[0];

  return (
    <div className="overflow-x-clip">
      <Hero service={service} index={currentIndex} total={allServices.length} />

      {/* ------------------------------ PROBLEM — mint ------------------------------ */}
      <section data-tone="mint" className="t-mint relative">
        <GsapReveal className="relative z-10 mx-auto grid max-w-[1400px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
          <div data-reveal="heading" className="lg:col-span-5">
            <Index n="01" tone="mint">
              The operational bottleneck
            </Index>
            <Heading size="md" tone="mint" className="mt-6">
              The problem this service permanently solves.
            </Heading>
          </div>
          <div data-reveal className="border-l-2 border-ink pl-6 lg:col-span-6 lg:col-start-7 lg:pl-10">
            <p className="f-semi font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl lg:text-[1.9rem]">
              {service.problemSolved}
            </p>
          </div>
        </GsapReveal>
      </section>

      {/* ------------------------------ DELIVERABLES & CAPABILITIES — paper ------------------------------ */}
      <section data-tone="paper" className="t-paper relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-8 lg:grid-cols-12">
            <div data-reveal="heading" className="lg:col-span-7">
              <Index n="02">What we deliver</Index>
              <Heading className="mt-6">Bespoke deliverables built to scale.</Heading>
            </div>
            <Lead className="self-end lg:col-span-4 lg:col-start-9">
              Every deliverable is crafted from first principles — clean source code, fully documented, and built to be owned by
              your business.
            </Lead>
          </div>

          <ol className="mt-14 border-t border-rule-strong lg:mt-20">
            {service.deliverables.map((item, idx) => (
              <li
                key={idx}
                data-reveal
                className="grid grid-cols-[2.75rem_1fr] items-baseline gap-y-2 border-b border-rule-strong py-6 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-x-6 lg:py-8"
              >
                <span className="font-mono text-xs text-pine">{pad(idx + 1)}</span>
                <h3 className="f-semi font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-2xl lg:text-[1.75rem]">
                  {item}
                </h3>
                <span className="col-start-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-char-faint sm:col-start-3">
                  Engineered to specification
                </span>
              </li>
            ))}
          </ol>

          {service.capabilities && service.capabilities.length > 0 && (
            <div className="mt-24 lg:mt-32">
              <div data-reveal="heading">
                <Index n="03">Deep technical capabilities</Index>
                <Heading size="md" className="mt-6">
                  Specialized engineering modules
                </Heading>
              </div>
              <div className="mt-10 grid border-t border-rule-strong lg:grid-cols-3">
                {service.capabilities.map((cap, cIdx) => (
                  <div
                    key={cIdx}
                    data-reveal
                    className={`flex flex-col border-b border-rule py-8 lg:border-b-0 lg:px-8 lg:py-10 ${cIdx === 0 ? "lg:pl-0" : "lg:border-l lg:border-rule-strong"}`}
                  >
                    <p className="num-outline f-wide font-display text-5xl font-bold leading-none tracking-[-0.05em] text-ink/30">
                      {pad(cIdx + 1)}
                    </p>
                    <h4 className="f-semi mt-6 font-display text-xl font-semibold tracking-tight text-ink">{cap.name}</h4>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-char-soft">{cap.description}</p>
                    {cap.technologies && cap.technologies.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2 lg:mt-auto lg:pt-6">
                        {cap.technologies.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </GsapReveal>
      </section>

      {/* ------------------------------ PIPELINE — ink (signature) ------------------------------ */}
      <Pipeline steps={service.workflowSteps} />

      {/* ------------------------------ STACK, PROOF, SWITCHER — paper ------------------------------ */}
      <section data-tone="paper" className="t-paper relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-8 lg:grid-cols-12">
            <div data-reveal="heading" className="lg:col-span-7">
              <Index n="05">Engineered for the job</Index>
              <Heading className="mt-6">Technologies we deploy for {service.title.toLowerCase()}.</Heading>
            </div>
            <Lead className="self-end lg:col-span-4 lg:col-start-9">
              We select tooling based on runtime speed, developer ergonomics, security track record, and long-term maintainability.
            </Lead>
          </div>

          <ul className="mt-14 grid grid-cols-2 border-l border-t border-rule-strong sm:grid-cols-3 lg:mt-20 lg:grid-cols-4">
            {service.techStack.map((tech) => {
              const Icon = TECH_ICONS[tech];
              return (
                <li
                  key={tech}
                  data-reveal
                  className="flex items-center gap-3 border-b border-r border-rule-strong px-4 py-6 text-ink transition-colors duration-300 hover:bg-em-wash sm:px-6 lg:py-8"
                >
                  {Icon ? <Icon size={22} className="shrink-0 text-pine" aria-hidden /> : <Code2 size={20} className="shrink-0 text-pine" aria-hidden />}
                  <span className="f-semi font-display text-[0.95rem] font-semibold tracking-tight sm:text-lg">{tech}</span>
                </li>
              );
            })}
          </ul>

          {service.relatedProject && (
            <div data-reveal className="mt-24 grid gap-8 border-t-2 border-ink pt-10 lg:mt-32 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Index n="06">Proven in production</Index>
                <h3 className="f-wide mt-6 font-display text-3xl font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl">
                  {service.relatedProject.name}
                </h3>
                <p className="mt-5 max-w-2xl leading-relaxed text-char-soft md:text-[1.075rem]">{service.relatedProject.description}</p>
              </div>
              <div className="lg:col-span-4 lg:justify-self-end">
                <Btn href={service.relatedProject.link} kind="jet">
                  Explore Project
                </Btn>
              </div>
            </div>
          )}

          {/* prev / next */}
          <nav aria-label="More services" className="mt-24 grid border-y border-rule-strong sm:grid-cols-2 lg:mt-32">
            <Link
              href={`/services/${prevService.slug}`}
              className="wipe group flex items-center gap-5 py-8 pr-4 text-ink outline-none sm:pr-8"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:-translate-x-1" aria-hidden />
              <span>
                <small className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint group-hover:text-ink">
                  Previous Service
                </small>
                <b className="f-semi mt-1 block font-display text-xl font-semibold tracking-tight sm:text-2xl">{prevService.title}</b>
              </span>
            </Link>
            <Link
              href={`/services/${nextService.slug}`}
              className="wipe group flex items-center justify-end gap-5 border-t border-rule-strong py-8 pl-4 text-right text-ink outline-none sm:border-l sm:border-t-0 sm:pl-8"
            >
              <span>
                <small className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint group-hover:text-ink">
                  Next Service
                </small>
                <b className="f-semi mt-1 block font-display text-xl font-semibold tracking-tight sm:text-2xl">{nextService.title}</b>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
            </Link>
          </nav>
          <div className="mt-8">
            <Btn href="/services" kind="text">
              Back to all services
            </Btn>
          </div>
        </GsapReveal>
      </section>
    </div>
  );
}
