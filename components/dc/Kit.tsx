"use client";
/* eslint-disable @next/next/no-img-element */

import { useState, type ReactNode, type SyntheticEvent } from "react";
import Link from "next/link";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  DevCraft shared kit — used by every marketing page                 */
/* ------------------------------------------------------------------ */


export const CONTACT_EMAIL = "contact@nexverse.co.uk"; // same address as the home page — confirm before launch
export const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

export const FALLBACK_IMG = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80";
export function onImgError(e: SyntheticEvent<HTMLImageElement>) {
    const el = e.currentTarget;
    if (el.dataset.fb) return;
    el.dataset.fb = "1";
    el.src = FALLBACK_IMG;
}

const NAV = [
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Process", href: "/#how-we-work" },
    { label: "Industries", href: "/industries" },
    { label: "Work", href: "/work" },
];

/* Fade + rise on scroll */
export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
}

function ScrollBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
    return <motion.div className="dc-progress" style={{ scaleX }} aria-hidden="true" />;
}

function SiteNav({ active }: { active: string }) {
    const [logoOk, setLogoOk] = useState(true);
    return (
        <div className="dc-nav-wrap">
            <nav className="dc-nav" aria-label="Primary">
                <Link href="/" className="dc-logo">
                    {logoOk ? (
                        <img src="/newlogo.png" alt="DevCraft" onError={() => setLogoOk(false)} />
                    ) : (
                        <>
                            <span className="dc-dot" />
                            DevCraft
                        </>
                    )}
                </Link>
                <ul className="dc-links">
                    {NAV.map((n) => (
                        <li key={n.label} className="dc-link-li">
                            <Link href={n.href} className={n.href === active ? "is-active" : undefined}>
                                {n.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href="/contact" className="dc-cta">
                            Get a Quote
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

function SiteFooter() {
    return (
        <footer className="dc-footer">
            <div className="dc-footer-in">
                <span className="dc-footer-brand">DevCraft</span>
                <span className="dc-footer-copy">&copy; {new Date().getFullYear()} DevCraft. UK &amp; Pakistan.</span>
            </div>
        </footer>
    );
}

/**
 * @deprecated The angled glowing divider belonged to the old dark theme.
 * Sections now meet on clean edges (see components/ds). Kept as a no-op so
 * un-migrated callers still compile; remove usages when touching a page.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Slab(_props: { from: string; to: string; light?: boolean }) {
    return null;
}

/* Closing call-to-action band */
export function ContactBand({ title, text, subject, extra }: { title: string; text: string; subject: string; extra?: ReactNode }) {
    return (
        <section className="dc-contact">
            <div className="dc-contact-grid" aria-hidden="true" />
            <Reveal>
                <h2 className="dc-contact-h2">{title}</h2>
                <p className="dc-contact-p">{text}</p>
                <div className="dc-cta-row dc-cta-center">
                    <a href={mailto(subject)} className="dc-btn-primary">
                        Request a Quote
                    </a>
                    <a href={mailto(`Consultation: ${subject}`)} className="dc-btn-outline">
                        Book a Consultation
                    </a>
                </div>
                {extra}
            </Reveal>
        </section>
    );
}

/* Page shell: fonts, tokens, grain, progress bar, nav, footer */
export function DcShell({ active, children }: { active: string; children: ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <div className="dc">
                <style>{BASE_CSS}</style>
                <div className="dc-noise" aria-hidden="true" />
                <ScrollBar />
                <SiteNav active={active} />
                {children}
                <SiteFooter />
            </div>
        </MotionConfig>
    );
}

/* Page shell without standalone nav and footer (used in app directory with root layout) */
export function DcPage({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <MotionConfig reducedMotion="user">
            <div className={`dc ${className}`}>
                <style>{BASE_CSS}</style>
                {children}
            </div>
        </MotionConfig>
    );
}

const BASE_CSS = `
html{scroll-behavior:smooth}
.dc{--bg:#dcebe6;--surface:#dcebe6;--ink:#050a09;--ink-soft:#27524b;--ink-dark:#050a09;--muted-dark:#27524b;--accent:#18cb96;--accent-2:#17322e;--line:rgb(23 50 46 / .16);
  --font-body:var(--font-sans),system-ui,sans-serif;
  background:var(--bg);color:var(--ink);font-family:var(--font-body);line-height:1.65;overflow-x:clip;min-height:100vh}
.dc *,.dc *::before,.dc *::after{box-sizing:border-box;margin:0;padding:0}
.dc a{color:inherit}
.dc ul,.dc ol{list-style:none}
.dc ::selection{background:#18cb96;color:#050a09}
.dc-wrap{max-width:80rem;margin:0 auto}
.dc-center{text-align:center}

.dc-noise{pointer-events:none;position:fixed;inset:0;z-index:40;opacity:.03;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.dc-progress{position:fixed;top:0;left:0;right:0;height:2px;transform-origin:0 50%;background:linear-gradient(90deg,var(--accent),var(--accent-2));z-index:100}
/* Tones for page sections (match components/ds): */
.dc .dc-deep{background:#17322e;color:#dcebe6;--ink:#dcebe6;--ink-soft:#8fb8ae;--line:rgb(220 235 230 / .12);--bg:#17322e}
.dc .dc-deep .dc-overline{color:#8fb8ae}
.dc .dc-mint{background:#dcebe6}

.dc-nav-wrap{position:fixed;top:1rem;left:0;right:0;z-index:50;display:flex;justify-content:center;padding:0 1.5rem;pointer-events:none}
.dc-nav{pointer-events:auto;width:100%;max-width:80rem;background:rgb(5 10 9 / .85);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgb(220 235 230 / .12);border-radius:9999px;padding:.625rem 1.5rem;display:flex;align-items:center;justify-content:space-between;box-shadow:0 8px 32px rgb(5 10 9 / .5)}
.dc-logo{font-family:var(--font-display);font-weight:800;font-size:1.25rem;color:var(--ink);text-decoration:none;letter-spacing:-.02em;display:flex;align-items:center;gap:.5rem}
.dc-logo img{height:2rem;width:auto}
.dc-dot{width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 10px var(--accent)}
.dc-links{display:flex;align-items:center;gap:.125rem}
.dc-links a{color:var(--ink-soft);text-decoration:none;font-size:.875rem;font-weight:500;padding:.4rem .85rem;border-radius:9999px;transition:color .2s,background .2s;display:inline-block}
.dc-links a:hover,.dc-links a.is-active{color:var(--ink);background:rgb(220 235 230 / .08)}
.dc-links a.dc-cta{background:var(--accent);color:#050a09;font-weight:600;transition:transform .2s,box-shadow .2s}
.dc-links a.dc-cta:hover{transform:scale(1.03);box-shadow:none}
@media(max-width:768px){.dc-link-li{display:none}}

.dc-overline{display:inline-block;font-family:var(--font-mono),monospace;font-size:.7rem;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:#27524b}
.dc-overline::before{content:"[ ";color:#18cb96}.dc-overline::after{content:" ]";color:#18cb96}
.dc-h2{font-family:var(--font-display);font-size:clamp(2.1rem,4.4vw,3.6rem);font-weight:600;line-height:1.08;letter-spacing:-.03em;margin-top:.75rem}
.dc-h2 em{font-style:normal;background:linear-gradient(#18cb96,#18cb96) 0 85%/100% 40% no-repeat;color:#050a09}
.dc-p{margin-top:1rem;max-width:40rem;font-size:1rem;color:var(--ink-soft);line-height:1.65}
.dc-p-center{margin-left:auto;margin-right:auto}
.dc-mono{font-family:monospace;font-size:.75rem;text-transform:uppercase;letter-spacing:.1em;color:var(--ink-soft)}
.dc-accent{background:linear-gradient(#18cb96,#18cb96) 0 85%/100% 40% no-repeat;color:#050a09}
.dc-cta-row{margin-top:2.5rem;display:flex;flex-wrap:wrap;gap:1rem;align-items:center}
.dc-cta-center{justify-content:center}
.dc-btn-primary{border-radius:2px;background:#050a09;padding:.9rem 1.6rem;font-size:.875rem;font-weight:600;color:#dcebe6;text-decoration:none;transition:transform .2s,box-shadow .2s;display:inline-block;border:0;cursor:pointer;font-family:inherit}
.dc-btn-primary:hover{background:#18cb96;color:#050a09}
.dc-btn-outline{border-radius:2px;border:1px solid var(--line);padding:.75rem 1.5rem;font-size:.875rem;font-weight:500;color:var(--ink);text-decoration:none;transition:border-color .2s,color .2s;display:inline-block;background:none;cursor:pointer;font-family:inherit}
.dc-btn-outline:hover{border-color:var(--ink);background:#050a09;color:#dcebe6}


.dc-contact{position:relative;overflow:hidden;padding:6rem 1.5rem 9rem;text-align:center;background:linear-gradient(160deg,#27524b 0%,#17322e 45%,#0a1412 100%);color:#dcebe6;--ink:#dcebe6;--ink-soft:#8fb8ae;--line:rgb(220 235 230 / .12)}
.dc-contact-grid{pointer-events:none;position:absolute;inset:0;opacity:.06;background-image:linear-gradient(var(--accent) 1px,transparent 1px),linear-gradient(90deg,var(--accent) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse 60% 60% at 50% 50%,#000,transparent);mask-image:radial-gradient(ellipse 60% 60% at 50% 50%,#000,transparent)}
.dc-contact-h2{position:relative;font-family:var(--font-display);font-size:clamp(2.5rem,5vw,4rem);font-weight:600;line-height:1.1;max-width:40rem;margin:0 auto}
.dc-contact-p{position:relative;margin:1.25rem auto 0;max-width:30rem;font-size:.9375rem;color:var(--ink-soft)}
.dc-contact .dc-cta-row{position:relative}
.dc-footer{background:var(--bg);border-top:1px solid var(--line);padding:3rem 1.5rem}
.dc-footer-in{max-width:80rem;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem}
.dc-footer-brand{font-family:var(--font-display);font-size:1rem;font-weight:700}
.dc-footer-copy{font-size:.8125rem;color:var(--ink-soft)}

@media(prefers-reduced-motion:reduce){.dc *,.dc *::before,.dc *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;