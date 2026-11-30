import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { ShotFrame } from "@/components/ui/ShotFrame";
import { displayUrl } from "@/lib/productShots";
import { portfolioData } from "@/data/portfolioData";
import { Btn, Heading, Index, Lead, RegMarks, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { CaseHeroIntro, ShotOpen } from "./CaseMotion";

/*
 * Case study — "Assembled".
 * ink hero (signature: the hero frame opens up as it scrolls) -> paper challenge / solution
 * -> mint deliverables & stack -> night outcome (win verification + testimonial)
 * -> paper next case study -> [footer]
 */

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.map((p) => ({
    slug: p.slug,
  }));
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = portfolioData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Next project for recommendations
  const currentIndex = portfolioData.findIndex((p) => p.slug === slug);
  const nextProject = portfolioData[(currentIndex + 1) % portfolioData.length];
  const url = displayUrl(project.liveUrl);

  const story = [
    {
      n: "01",
      label: "Operational challenge",
      title: "System Bottlenecks & Scaling Limits",
      body: project.challenge,
      src: project.mockupImage,
      alt: `${project.client} System Diagnostic View`,
    },
    {
      n: "02",
      label: "Architectural solution",
      title: "Engineered for High-Throughput Reliability",
      body: project.solution,
      src: project.caseFeatureImage || "/assets/portfolio/enterprise-architecture-solution.jpg",
      alt: `${project.client} Production Architecture Blueprint`,
    },
  ];

  return (
    <div className="relative overflow-x-clip bg-paper text-char">
      {/* ---------------- Hero ---------------- */}
      <section data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <CaseHeroIntro className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          {/* status strip */}
          <div
            data-h-fade
            className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft"
          >
            <Link href="/work" className="group inline-flex items-center gap-2 transition-colors hover:text-em">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              Back to all case studies
            </Link>
            <span className="hidden sm:inline">
              Case study {pad(currentIndex + 1)} / {pad(portfolioData.length)}
            </span>
          </div>

          <div className="grid gap-10 pb-12 pt-10 lg:grid-cols-12 lg:pb-16 lg:pt-16">
            <div className="lg:col-span-9">
              <div data-h-fade className="flex flex-wrap items-center gap-3">
                <span className="flex h-9 items-center border border-rule-light bg-paper/5 px-3">
                  <Image src={project.clientLogo} alt={project.client} width={240} height={50} className="h-5 w-auto max-w-[140px] object-contain" />
                </span>
                <span className="inline-flex items-center border border-em px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-em">
                  {project.client}
                </span>
                <Tag tone="ink">{project.category}</Tag>
              </div>
              <Heading as="h1" size="lg" tone="ink" className="mt-8">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className="block">
                    {project.title}
                  </span>
                </span>
              </Heading>
            </div>
            <div className="lg:col-span-6">
              <Lead tone="ink">
                <span data-h-fade className="block">
                  {project.summary}
                </span>
              </Lead>
            </div>
            {project.liveUrl && (
              <div data-h-fade className="self-end lg:col-span-4 lg:col-start-9 lg:justify-self-end">
                <Btn href={project.liveUrl} kind="jet" tone="ink" external>
                  Visit live website
                </Btn>
              </div>
            )}
          </div>

          {/* hero frame — opens up on scroll */}
          <ShotOpen className="pb-14 lg:pb-20">
            <ShotFrame src={project.heroImage} alt={project.title} url={url} sizes="(max-width: 1400px) 100vw, 1300px" priority />
          </ShotOpen>

          {/* results */}
          <div className="relative grid border-t border-rule-light sm:grid-cols-3">
            <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/3 bg-em" aria-hidden />
            {project.results.map((res, i) => (
              <div
                key={res.label}
                data-h-spec
                className={`py-6 lg:py-8 ${i ? "border-t border-rule-light sm:border-l sm:border-t-0 sm:pl-8" : "sm:pr-4"}`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">Result {pad(i + 1)}</p>
                <p className="f-wide mt-2 font-display text-4xl font-semibold tracking-tight text-paper sm:text-5xl">{res.metric}</p>
                <p className="mt-1 text-sm text-paper-soft">{res.label}</p>
              </div>
            ))}
          </div>
        </CaseHeroIntro>
        <div className="relative mx-auto max-w-[1400px]">
          <RegMarks className="text-paper-faint" />
        </div>
      </section>

      {/* ---------------- Challenge / solution ---------------- */}
      <section data-tone="paper" className="t-paper relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div data-reveal="heading">
            <Index n="01">The build</Index>
          </div>
          <div className="mt-10">
            {story.map((s, i) => (
              <div key={s.n} className="grid items-center gap-8 border-t border-rule-strong py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
                <div data-reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-char-soft">
                    <span className="text-pine">{s.n}</span> — {s.label}
                  </p>
                  <h2 className="f-semi mt-4 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]">
                    {s.title}
                  </h2>
                  <p className="mt-4 max-w-lg leading-relaxed text-char-soft">{s.body}</p>
                </div>
                <div data-reveal className={`lg:col-span-7 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-6"}`}>
                  <ShotFrame src={s.src} alt={s.alt} url={url} tone="light" sizes="(max-width: 1024px) 100vw, 56vw" />
                </div>
              </div>
            ))}
          </div>
        </GsapReveal>
      </section>

      {/* ---------------- Deliverables & stack ---------------- */}
      <section data-tone="mint" className="t-mint relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div data-reveal="heading">
                <Index n="02" tone="mint">
                  Key engineering deliverables
                </Index>
              </div>
              <ol className="mt-10 border-t border-rule-strong">
                {project.deliverables.map((del, i) => (
                  <li
                    key={del}
                    data-reveal
                    className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-b border-rule-strong py-5 sm:grid-cols-[3.5rem_1fr]"
                  >
                    <span className="font-mono text-xs text-char-faint">{pad(i + 1)}</span>
                    <span className="f-semi font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-2xl">{del}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <div data-reveal="heading">
                <Index n="03" tone="mint">
                  Production stack &amp; infrastructure
                </Index>
              </div>
              <div data-reveal className="mt-10 flex flex-wrap gap-2 border-t border-rule-strong pt-6">
                {project.techStack.map((tech) => (
                  <Tag key={tech} tone="mint">
                    {tech}
                  </Tag>
                ))}
              </div>
              <div data-reveal className="mt-10 flex items-start gap-3 border-l-2 border-ink pl-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden />
                <p className="text-sm leading-relaxed text-char">
                  Protected under mutual strict confidentiality agreements. All production intellectual property belongs to the
                  client.
                </p>
              </div>
            </div>
          </div>
        </GsapReveal>
      </section>

      {/* ---------------- Outcome ---------------- */}
      {(project.winBanner || project.testimonial) && (
        <section data-tone="night" className="t-night glow-depth relative">
          <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
          <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            {project.winBanner && (
              <div
                data-reveal
                className="flex flex-col gap-4 border-y border-rule-light py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-em">Commercial win verification</p>
                  <h3 className="f-semi mt-2 font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                    Production Performance &amp; ROI Audited
                  </h3>
                </div>
                <span className="inline-flex w-fit items-center gap-2 border border-em-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper">
                  <span className="h-1.5 w-1.5 bg-em" aria-hidden />
                  100% Contract SLA Met
                </span>
              </div>
            )}

            {project.testimonial && (
              <div className={`grid gap-8 lg:grid-cols-12 ${project.winBanner ? "pt-16 lg:pt-24" : ""}`}>
                <div data-reveal="heading" className="lg:col-span-12">
                  <Index n="04" tone="night">
                    In their words
                  </Index>
                </div>
                <span data-reveal className="f-wide font-display text-7xl font-bold leading-[0.7] text-em lg:col-span-1 lg:text-8xl" aria-hidden>
                  &ldquo;
                </span>
                <figure data-reveal className="lg:col-span-10">
                  <blockquote className="f-semi font-display text-2xl font-semibold leading-[1.15] tracking-[-0.03em] text-paper sm:text-4xl lg:text-[2.9rem]">
                    {project.testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-4 border-t border-rule-light pt-6">
                    <span className="flex h-11 w-11 items-center justify-center border border-em-line font-display text-base font-bold text-em">
                      {project.testimonial.author[0]}
                    </span>
                    <span>
                      <span className="block font-semibold text-paper">{project.testimonial.author}</span>
                      <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-paper-soft">
                        {project.testimonial.role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </div>
            )}
          </GsapReveal>
        </section>
      )}

      {/* ---------------- Next case study ---------------- */}
      <section data-tone="paper" className="t-paper relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-soft">Next case study</p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="wipe group mt-5 grid grid-cols-[1fr_auto] items-center gap-6 border-y border-rule-strong py-8 text-ink outline-none sm:py-10"
          >
            <span className="min-w-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-pine group-hover:text-ink">
                {nextProject.client} · {nextProject.category}
              </span>
              <span className="f-semi mt-3 block font-display text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                {nextProject.title}
              </span>
            </span>
            <span className="flex h-12 w-12 items-center justify-center border border-rule-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-em sm:h-16 sm:w-16">
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </span>
          </Link>
          <div className="mt-8">
            <Btn href="/work" kind="line">
              Back to all case studies
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
}
