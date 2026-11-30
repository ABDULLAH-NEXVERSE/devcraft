"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { industriesData } from "@/data/industriesData";
import { productsData } from "@/data/productsData";
import { companyData } from "@/data/companyData";
import { Btn, Heading, Index, Lead } from "@/components/ds";
import { useLenis } from "@/components/providers/LenisProvider";
import { Logo } from "@/components/brand/Logo";

const EMAIL = "contact@nexverse.co.uk";

const company = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Technologies", href: "/technologies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

function Clock({ label, tz }: { label: string; tz: string }) {
  const [time, setTime] = useState<string | null>(null); // client-only, avoids hydration mismatch
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: tz });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-rule-light py-3 font-mono text-xs">
      <span className="uppercase tracking-[0.18em] text-paper-faint">{label}</span>
      <span className="tabular-nums text-paper">{time ?? "--:--:--"}</span>
    </div>
  );
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-em">{title}</p>
      <ul className="mt-5 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="group inline-flex items-center gap-1.5 text-paper-soft transition-colors duration-200 hover:text-paper">
        <span className="h-px w-0 bg-em transition-all duration-300 group-hover:w-3" aria-hidden />
        {children}
      </Link>
    </li>
  );
}

export const Footer: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const smooth = useLenis();
  // /contact is itself the call to action — don't repeat it in the footer there
  const pathname = usePathname();
  const showCta = pathname !== "/contact";

  // The footer lives in the root layout and survives client navigation, so the
  // reveal is rebuilt per route (the old trigger positions belong to the previous
  // page). It's computed after every page trigger/pin (refreshPriority -1) and
  // clamped, so it always completes by the very bottom of any page.
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // the real logo rises into place as the page ends…
        gsap.fromTo(
          "[data-foot-logo]",
          { yPercent: 38, clipPath: "inset(0% 0% 100% 0%)" },
          {
            yPercent: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: "[data-foot-mark]",
              start: "clamp(top bottom)",
              end: "clamp(bottom bottom)",
              scrub: 0.5,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            },
          }
        );
        // …and the sparkle twinkles on once it lands
        gsap.from("[data-foot-mark] [data-sparkle]", {
          scale: 0.2,
          rotate: -90,
          opacity: 0,
          duration: 1.1,
          ease: "back.out(2)",
          scrollTrigger: { trigger: "[data-foot-mark]", start: "clamp(bottom bottom)", once: true, refreshPriority: -1 },
        });
      });
    }, root);
    // the new page's sections, images and pins settle after mount — re-measure
    const timers = [200, 900, 2200].map((ms) => window.setTimeout(() => ScrollTrigger.refresh(), ms));
    return () => {
      timers.forEach(clearTimeout);
      ctx.revert();
    };
  }, [pathname]);

  const toTop = () => (smooth.lenis ? smooth.lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer ref={root} className="relative z-10">
      {/* Call to action (deep-forest band) */}
      {showCta && (
      <section data-tone="forest" className="t-forest relative overflow-hidden">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
          <div className="lg:col-span-8">
            <Index n="→" tone="forest">
              Start a project
            </Index>
            <Heading tone="forest" size="xl" className="mt-6">
              Tell us what you&apos;re building.
            </Heading>
          </div>
          <div className="self-end lg:col-span-4">
            <Lead tone="forest">
              A rough idea, a messy spreadsheet or a full spec — bring whatever you have. We&apos;ll reply with a clear view
              of how we&apos;d build it, and what it would take.
            </Lead>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/contact" kind="jet" tone="forest">
                Get a free quote
              </Btn>
              <Btn href="/contact#consultation" kind="line" tone="forest">
                Book a call
              </Btn>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Jet footer */}
      <div data-tone="ink" className="t-ink relative overflow-hidden">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
            <div className="lg:col-span-4">
              <Link href="/" aria-label="DevCraft home" className="inline-block">
                <Logo tone="dark" className="h-9 w-auto" />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper-soft">{companyData.footerStatement}</p>
              <a
                href={`mailto:${EMAIL}`}
                className="group mt-8 inline-flex items-center gap-2 border-b border-em pb-1 font-mono text-sm text-paper transition-colors hover:text-em"
              >
                {EMAIL}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
              <div className="mt-10 max-w-sm border-t border-rule-light">
                <Clock label="United Kingdom" tz="Europe/London" />
                <Clock label="Pakistan" tz="Asia/Karachi" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
              <Col title="Services">
                {servicesData.map((s) => (
                  <FLink key={s.slug} href={`/services/${s.slug}`}>
                    {s.title}
                  </FLink>
                ))}
              </Col>
              <Col title="Industries">
                {industriesData.map((ind) => (
                  <FLink key={ind.slug} href={`/industries/${ind.slug}`}>
                    {ind.title}
                  </FLink>
                ))}
                <li className="pt-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-em">Products</p>
                </li>
                {productsData.map((p) => (
                  <FLink key={p.id} href={`/products#${p.id}`}>
                    {p.name}
                  </FLink>
                ))}
              </Col>
              <Col title="Company">
                {company.map((c) => (
                  <FLink key={c.href} href={c.href}>
                    {c.label}
                  </FLink>
                ))}
              </Col>
            </div>
          </div>
        </div>

        {/* Giant logo — the real asset (vector), rising into place */}
        <div data-foot-mark className="relative mx-auto max-w-[1400px] overflow-hidden px-4 pb-6 pt-4 sm:px-8 lg:px-12" aria-hidden>
          <div data-foot-logo>
            <Logo tone="deep" glow title="" className="h-auto w-full" />
          </div>
        </div>

        <div className="relative border-t border-rule-light">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-faint sm:flex-row sm:px-8 lg:px-12">
            <p>&copy; {new Date().getFullYear()} DevCraft — part of Nexverse</p>
            <p className="hidden sm:block">Two teams · UK &amp; Pakistan</p>
            <button type="button" onClick={toTop} className="group inline-flex items-center gap-1.5 text-paper transition-colors hover:text-em">
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
