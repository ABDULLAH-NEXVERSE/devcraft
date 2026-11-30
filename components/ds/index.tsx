"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DevCraft "Assembled" design primitives                             */
/*  Palette: ink #050A09 · night #0A1412 · emerald #18CB96 ·           */
/*  forest #17322E · pine #27524B · teal #4D7B73 · mint #8FB8AE ·      */
/*  paper #DCEBE6 — see app/globals.css.                               */
/* ------------------------------------------------------------------ */

/** light: paper, mint · dark: ink, night, forest (char/jet/em are legacy dark aliases) */
export type Tone = "paper" | "mint" | "ink" | "night" | "forest" | "char" | "jet" | "em";
export const isDarkTone = (t: Tone) => !(t === "paper" || t === "mint");
const dark = isDarkTone;

/** Section with tone + optional blueprint column grid. */
export function Section({
  tone = "paper",
  id,
  grid = false,
  className = "",
  inner = "",
  bleed = false,
  voxel,
  children,
}: {
  tone?: Tone;
  id?: string;
  grid?: boolean;
  className?: string;
  inner?: string;
  bleed?: boolean;
  /** formation name for the home-page voxel field (see components/three/Voxels) */
  voxel?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-tone={tone} data-voxel={voxel} className={`t-${tone} ${className}`}>
      {grid && <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />}
      {bleed ? children : <div className={`relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 ${inner}`}>{children}</div>}
    </section>
  );
}

/* ---------- scramble text: mono labels decode like code ---------- */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]_#*";
export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(text);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 700 + text.length * 18;
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const done = Math.floor(t * text.length);
          setOut(
            text
              .split("")
              .map((c, i) => (i < done || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
              .join("")
          );
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);
  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/** Mono section index — "[02] Services ———" */
export function Index({ n, children, tone = "paper", className = "" }: { n?: string; children: string; tone?: Tone; className?: string }) {
  const c = dark(tone) ? "text-paper-soft" : "text-char-soft";
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] ${c} ${className}`}>
      {n && <span className={dark(tone) ? "text-em" : "text-pine"}>[{n}]</span>}
      <Scramble text={children} />
      <span className="h-px w-10 bg-current opacity-40" aria-hidden />
    </p>
  );
}

const H = {
  hero: "text-[2.65rem] leading-[0.95] sm:text-[4.2rem] lg:text-[5.4rem] xl:text-[6.1rem]",
  xl: "text-[2.4rem] leading-[0.98] sm:text-6xl lg:text-[5.2rem]",
  lg: "text-[2.1rem] leading-[1.02] sm:text-5xl lg:text-6xl",
  md: "text-2xl leading-[1.08] sm:text-3xl lg:text-[2.6rem]",
  sm: "text-xl leading-tight sm:text-2xl",
} as const;

/** Wide engineered headline (plain text — no highlight blocks). */
export function Heading({
  as: Tag = "h2",
  size = "lg",
  tone = "paper",
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof H;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  const color = dark(tone) ? "text-paper" : "text-ink";
  return (
    <Tag
      className={`f-semi font-display font-semibold tracking-[-0.035em] text-balance ${color} ${H[size]} ${className}`}
    >
      {children}
    </Tag>
  );
}

export function Lead({ children, tone = "paper", className = "" }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  const c = dark(tone) ? "text-paper-soft" : "text-char-soft";
  return <p className={`text-base leading-relaxed md:text-[1.075rem] ${c} ${className}`}>{children}</p>;
}

type BtnKind = "jet" | "em" | "line" | "text";
/** Sharp-edged button with a split arrow cell — no pills. */
export function Btn({
  href,
  children,
  kind = "jet",
  tone = "paper",
  className = "",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  kind?: BtnKind;
  tone?: Tone;
  className?: string;
  external?: boolean;
}) {
  const d = dark(tone);
  const k: Record<BtnKind, { box: string; cell: string }> = {
    // primary: ink on light / emerald on dark
    jet: {
      box: d ? "bg-em text-ink hover:bg-paper" : "bg-ink text-paper hover:bg-em hover:text-ink",
      cell: d ? "border-ink/15" : "border-paper/20 group-hover:border-ink/20",
    },
    em: {
      box: d ? "bg-em text-ink hover:bg-paper" : "bg-em text-ink hover:bg-ink hover:text-paper",
      cell: "border-ink/20 group-hover:border-current/20",
    },
    line: {
      box: d
        ? "border border-rule-light text-paper hover:border-em hover:text-em"
        : "border border-rule-strong text-ink hover:border-ink hover:bg-ink hover:text-paper",
      cell: "border-current/20",
    },
    text: { box: d ? "text-paper hover:text-em" : "text-ink hover:text-pine", cell: "border-transparent" },
  };
  const isText = kind === "text";
  const cls = `group inline-flex items-stretch text-sm font-semibold transition-colors duration-300 ${k[kind].box} ${className}`;
  const inner = (
    <>
      <span className={isText ? "py-1 underline decoration-em decoration-2 underline-offset-[6px]" : "px-5 py-3.5"}>{children}</span>
      <span className={`flex items-center ${isText ? "pl-2" : `border-l px-3.5 ${k[kind].cell}`}`}>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Square mono tag */
export function Tag({ children, tone = "paper" }: { children: React.ReactNode; tone?: Tone }) {
  const c = dark(tone) ? "border-rule-light text-paper-soft" : "border-rule-strong text-char-soft";
  return <span className={`inline-flex items-center border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] ${c}`}>{children}</span>;
}

/** Registration marks in the four corners of a positioned parent. */
export function RegMarks({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <span className="reg -left-[5px] -top-[5px]" />
      <span className="reg -right-[5px] -top-[5px]" />
      <span className="reg -bottom-[5px] -left-[5px]" />
      <span className="reg -bottom-[5px] -right-[5px]" />
    </div>
  );
}
