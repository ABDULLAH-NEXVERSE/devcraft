"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  inView,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getShot } from "@/lib/productShots";
import { ArrowUpRight, Check } from "lucide-react";
import { mailto, onImgError } from "@/components/dc/Kit";
import { Btn, Heading, Index, Lead, RegMarks, Scramble } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { useLenis } from "@/components/providers/LenisProvider";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */
type Product = {
  id: string;
  name: string;
  tag: string;
  copy: string;
  tags: string[];
  img: string;
  /** palette accent — products differ by a subtle accent, not a hue each */
  color: string;
  /** soft depth tint behind the pinned stage (palette, low alpha) */
  glow: string;
  kind: "browser" | "phone";
  url?: string;
};

const EM = "#18CB96";
const MINT = "#8FB8AE";
const TEAL = "#4D7B73";

const PRODUCTS: Product[] = [
  {
    id: "prorota",
    name: "ProRota",
    tag: "Workforce Management, HR Vetting & CRM",
    copy: "An all-in-one platform for service businesses — intelligent scheduling, GPS attendance, SIA/BS7858 compliance tracking, payroll integration and an AI workforce assistant.",
    tags: ["Scheduling", "Compliance", "AI Assistant", "Mobile Apps"],
    img: "/images/products/prorota.webp",
    color: EM,
    glow: "rgba(24,203,150,1)",
    kind: "browser",
    url: "prorota.app",
  },
  {
    id: "nexeats",
    name: "NexEats",
    tag: "Food Delivery Marketplace",
    copy: "A consumer food-delivery app connecting diners with local restaurants — live order tracking and restaurant onboarding, built bilingual for the Algerian market.",
    tags: ["Marketplace", "Live Tracking", "Restaurant Dashboard"],
    img: "/images/products/nexeats-mobile.webp",
    color: MINT,
    glow: "rgba(143,184,174,1)",
    kind: "phone",
  },
  {
    id: "nexrider",
    name: "NexRider",
    tag: "Delivery Rider App",
    copy: "The companion rider app for NexEats — active delivery management, real-time earnings and vehicle details, built for on-the-go use.",
    tags: ["Rider Ops", "Earnings Tracking", "iOS"],
    img: "/assets/nexrider.webp",
    color: TEAL,
    glow: "rgba(77,123,115,1)",
    kind: "phone",
  },
  {
    id: "odlings",
    name: "Odlings Portal",
    tag: "Wholesale Ordering & Trade Operations",
    copy: "A B2B trade portal, digital catalogue, and order tracking platform engineered for UK memorial wholesaler Odlings — streamlining custom orders and invoice reconciliation.",
    tags: ["Trade Portal", "Wholesale Ops", "Live Tracking", "Invoicing"],
    img: "/images/products/odlings.webp",
    color: EM,
    glow: "rgba(39,82,75,1)",
    kind: "browser",
  },
  {
    id: "glasgow-training-academy",
    name: "GTA Academy CMS",
    tag: "Course Management & Compliance Training",
    copy: "Centralised educational content management, student compliance tracking, and accreditation management portal for Glasgow Training Academy.",
    tags: ["Academy CMS", "Accreditations", "Student Tracking", "Course Management"],
    img: "/images/products/glasgow-training-academy.webp",
    color: MINT,
    glow: "rgba(143,184,174,1)",
    kind: "browser",
  },
];
const N = PRODUCTS.length;
const pad = (n: number) => String(n).padStart(2, "0");

/* Order-flow swimlane (illustrative — confirm the flow with the product team) */
const LANES = [
  { name: "Diner", app: "NexEats" },
  { name: "Restaurant", app: "NexEats" },
  { name: "Rider", app: "NexRider" },
];
const LANE_Y = [60, 170, 280];
const NODES = [
  { x: 110, lane: 0, t: "Diner places an order", d: "Browse, choose, order." },
  { x: 300, lane: 1, t: "Restaurant confirms", d: "The order lands on the restaurant dashboard." },
  { x: 490, lane: 2, t: "Rider accepts", d: "The delivery is assigned in NexRider." },
  { x: 680, lane: 0, t: "Diner tracks live", d: "Follow the order in real time." },
  { x: 880, lane: 2, t: "Delivered", d: "Rider earnings update." },
];
const FLOW_PATH =
  "M110 60 C205 60 205 170 300 170 C395 170 395 280 490 280 C585 280 585 60 680 60 C780 60 780 280 880 280";

const FEATURES = [
  { id: "schedule", name: "Intelligent scheduling", desc: "Rotas built around who is available and who is qualified to work — gaps surface before they become missed shifts." },
  { id: "gps", name: "GPS attendance", desc: "Check-ins verified by location, so timesheets reflect where people actually were." },
  { id: "compliance", name: "Compliance tracking", desc: "SIA and BS7858 vetting records and licence status in one place, with the audit trail intact." },
  { id: "payroll", name: "Payroll integration", desc: "Approved hours flow through to payroll without being re-keyed." },
  { id: "ai", name: "AI workforce assistant", desc: "Ask in plain language who is free, what is overdue or where the gap is — and get an answer from your own workforce data." },
] as const;

/* ------------------------------------------------------------------ */
/*  Buttons (same look as ds/Btn, but also renders <button> / mailto)  */
/* ------------------------------------------------------------------ */
function ActBtn({
  children,
  onClick,
  href,
  kind = "jet",
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  kind?: "jet" | "line";
}) {
  const box =
    kind === "jet"
      ? "bg-em text-ink hover:bg-paper"
      : "border border-rule-light text-paper hover:border-em hover:text-em";
  const cell = kind === "jet" ? "border-ink/15" : "border-current/20";
  const cls = `group inline-flex items-stretch text-sm font-semibold transition-colors duration-300 ${box}`;
  const inner = (
    <>
      <span className="px-5 py-3.5">{children}</span>
      <span className={`flex items-center border-l px-3.5 ${cell}`}>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </>
  );
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={`${cls} cursor-pointer`}>
      {inner}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Device frames (match components/ui/ShotFrame)                      */
/* ------------------------------------------------------------------ */
function BrowserFrame({ src, alt, url }: { src: string; alt: string; url?: string }) {
  return (
    <div className="pr-browser">
      <div className="pr-browser-bar">
        <i />
        <i />
        <i className="em" />
        <span>
          {url && (
            <>
              <b>https://</b>
              {url}
            </>
          )}
        </span>
      </div>
      <div className="pr-browser-screen">
        <Image src={src} alt={alt} fill quality={95} sizes="(max-width: 900px) 92vw, 55vw" onError={onImgError} />
      </div>
    </div>
  );
}

function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="pr-phone" style={{ ["--ar" as string]: `${getShot(src).width}/${getShot(src).height}` }}>
      <span className="pr-phone-notch" />
      <div className="pr-phone-screen">
        <Image src={src} alt={alt} fill quality={95} sizes="(max-width: 900px) 60vw, 300px" onError={onImgError} />
      </div>
    </div>
  );
}

/* Hero composition: three products floating in 3D, reacting to the pointer */
function HeroStage() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const bx = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const by = useTransform(sy, [-0.5, 0.5], [-8, 8]);
  const ax = useTransform(sx, [-0.5, 0.5], [-34, 34]);
  const ay = useTransform(sy, [-0.5, 0.5], [-24, 24]);
  const cx = useTransform(sx, [-0.5, 0.5], [26, -26]);
  const cy = useTransform(sy, [-0.5, 0.5], [18, -18]);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="pr-stage-wrap" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="pr-rings" aria-hidden="true">
        <span />
        <span />
      </div>
      <motion.div className="pr-stage" style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}>
        <motion.div className="pr-l pr-l-back" style={{ x: bx, y: by, z: 0 }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.3 }}>
          <div className="pr-float">
            <BrowserFrame src={PRODUCTS[0].img} alt="ProRota" url={PRODUCTS[0].url} />
          </div>
        </motion.div>
        <motion.div className="pr-l pr-l-a" style={{ x: ax, y: ay, z: 70 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.5 }}>
          <div className="pr-float pr-float-2">
            <PhoneFrame src={PRODUCTS[1].img} alt="NexEats" />
          </div>
        </motion.div>
        <motion.div className="pr-l pr-l-b" style={{ x: cx, y: cy, z: 120 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.7 }}>
          <div className="pr-float pr-float-3">
            <PhoneFrame src={PRODUCTS[2].img} alt="NexRider" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Pinned horizontal chapter                                          */
/* ------------------------------------------------------------------ */
function Chapter({ p, i, progress }: { p: Product; i: number; progress: MotionValue<number> }) {
  const d = useTransform(progress, (v) => v * (N - 1) - i); // 0 when this chapter is centred
  const numX = useTransform(d, (v) => v * -280);
  const visX = useTransform(d, (v) => v * -150);
  const textX = useTransform(d, (v) => v * -50);
  const fade = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 1) * 0.75);

  return (
    <div id={`pr-${p.id}`} className="pr-panel" style={{ "--pc": p.color } as CSSProperties}>
      <motion.span className="pr-panel-num pr-par" style={{ x: numX }} aria-hidden="true">
        {pad(i + 1)}
      </motion.span>

      <div className="pr-panel-in">
        <motion.div className="pr-panel-copy pr-par" style={{ x: textX, opacity: fade }}>
          <p className="pr-kicker">
            <span>[{pad(i + 1)}]</span> Product / {pad(i + 1)} of {pad(N)}
            <i />
          </p>
          <h2 className="pr-name">{p.name}</h2>
          <p className="pr-tag">{p.tag}</p>
          <p className="pr-copy">{p.copy}</p>
          <div className="pr-tags">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="mt-8">
            <ActBtn href={mailto(`Enquiry: ${p.name}`)} kind="line">
              Talk to us about {p.name}
            </ActBtn>
          </div>
        </motion.div>

        <motion.div className={`pr-panel-vis pr-par ${p.kind}`} style={{ x: visX, opacity: fade }}>
          {p.kind === "browser" ? <BrowserFrame src={p.img} alt={p.name} url={p.url} /> : <PhoneFrame src={p.img} alt={p.name} />}
          <span className="pr-floater pr-floater-a">{p.tags[0]}</span>
          <span className="pr-floater pr-floater-b">{p.tags[1]}</span>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Order-flow swimlane                                                */
/* ------------------------------------------------------------------ */
function Ecosystem() {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.45"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const [on, setOn] = useState(1);

  useMotionValueEvent(p, "change", (v) => {
    const c = Math.min(Math.max(v, 0), 1);
    const path = pathRef.current;
    const dot = dotRef.current;
    if (path && dot) {
      const pt = path.getPointAtLength(path.getTotalLength() * c);
      dot.setAttribute("cx", String(pt.x));
      dot.setAttribute("cy", String(pt.y));
    }
    setOn(Math.min(NODES.length, Math.floor(c * (NODES.length - 1) + 0.02) + 1));
  });

  return (
    <div ref={ref}>
      <div className="pr-eco-plot">
        <svg className="pr-eco-svg" viewBox="0 -50 1000 400" aria-hidden="true">
          <defs>
            <linearGradient id="prEcoGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
              <stop offset="0%" stopColor="#27524B" />
              <stop offset="55%" stopColor="#18CB96" />
              <stop offset="100%" stopColor="#17322E" />
            </linearGradient>
          </defs>
          {LANE_Y.map((y, k) => (
            <rect key={k} className="pr-lane-band" x="0" y={y - 42} width="1000" height="84" />
          ))}
          <path ref={pathRef} className="pr-eco-track" d={FLOW_PATH} />
          <motion.path className="pr-eco-fill" d={FLOW_PATH} style={{ pathLength: p }} />
          {NODES.map((n, i) => (
            <g key={i}>
              <rect className={`pr-node ${on > i ? "on" : ""}`} x={n.x - 10} y={LANE_Y[n.lane] - 10} width={20} height={20} />
              {on === i + 1 && <rect className="pr-node-ping" x={n.x - 10} y={LANE_Y[n.lane] - 10} width={20} height={20} />}
            </g>
          ))}
          <circle ref={dotRef} className="pr-dot" cx={110} cy={60} r={6} />
        </svg>

        {LANES.map((l, k) => (
          <div key={l.name} className="pr-lane-name" style={{ top: `${((LANE_Y[k] + 50) / 400) * 100}%` }}>
            <b>{l.name}</b>
            {l.app}
          </div>
        ))}

        {NODES.map((n, i) => (
          <div key={i} className={`pr-eco-label ${on > i ? "on" : ""}`} style={{ left: `${n.x / 10}%`, top: `${((LANE_Y[n.lane] + 50 - 20) / 400) * 100}%` }}>
            <b>{n.t}</b>
            <span>{n.d}</span>
          </div>
        ))}
      </div>

      {/* small screens: plain ordered list */}
      <ol className="pr-eco-list">
        {NODES.map((n, i) => (
          <li key={i}>
            <em>{pad(i + 1)}</em>
            <div>
              <small>
                {LANES[n.lane].name} · {LANES[n.lane].app}
              </small>
              <b>{n.t}</b>
              <span>{n.d}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ProRota capability explorer                                        */
/* ------------------------------------------------------------------ */
function VisSchedule() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const grid = [
    [1, 1, 0, 2, 1],
    [2, 0, 1, 1, 3],
    [1, 2, 2, 0, 1],
    [0, 1, 1, 2, 1],
  ];
  return (
    <div>
      <div className="pr-sched">
        {days.map((d) => (
          <span key={d} className="pr-sched-h">
            {d}
          </span>
        ))}
        {grid.flat().map((t, k) => (
          <motion.i key={k} className={`pr-cell t${t}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.06 + k * 0.028, duration: 0.35 }} />
        ))}
      </div>
      <p className="pr-legend">
        <i className="t1" /> Filled <i className="t3" /> Needs cover
      </p>
    </div>
  );
}

function VisGps() {
  return (
    <div className="pr-gps">
      <div className="pr-gps-grid" />
      {[0, 1, 2].map((k) => (
        <span key={k} className="pr-ring" style={{ animationDelay: `${k * 0.8}s` }} />
      ))}
      <div className="pr-fence" />
      <div className="pr-pin" />
      <motion.div className="pr-pill" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <Check size={14} /> Checked in · on site
      </motion.div>
    </div>
  );
}

function VisCompliance() {
  const rows = [
    { t: "Vetting record", s: "Complete", ok: true },
    { t: "Licence on file", s: "Valid", ok: true },
    { t: "Documents", s: "Verified", ok: true },
    { t: "Renewal", s: "Due soon", ok: false },
  ];
  return (
    <div className="pr-comp">
      <div className="pr-comp-chips">
        <span>SIA</span>
        <span>BS7858</span>
      </div>
      {rows.map((r, k) => (
        <motion.div key={r.t} className="pr-comp-row" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.14, duration: 0.45 }}>
          <span className={`pr-tick ${r.ok ? "ok" : "warn"}`}>{r.ok ? <Check size={13} /> : <i />}</span>
          <b>{r.t}</b>
          <em className={r.ok ? "ok" : "warn"}>{r.s}</em>
        </motion.div>
      ))}
    </div>
  );
}

function VisPayroll() {
  const bars = [42, 58, 50, 72, 64, 88, 76];
  return (
    <div className="pr-pay">
      <div className="pr-bars">
        {bars.map((h, k) => (
          <motion.i key={k} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.1 + k * 0.07, duration: 0.6, ease: "easeOut" }} />
        ))}
      </div>
      <motion.div className="pr-pill pr-pill-static" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <Check size={14} /> Approved hours synced to payroll
      </motion.div>
    </div>
  );
}

function VisAi() {
  return (
    <div className="pr-chat">
      <motion.p className="pr-bub me" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.45 }}>
        Who can cover Friday nights?
      </motion.p>
      <div className="pr-chat-slot">
        <motion.div className="pr-typing" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.7, duration: 1.1, times: [0, 0.15, 0.85, 1] }}>
          <i />
          <i />
          <i />
        </motion.div>
        <motion.p className="pr-bub ai" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.45 }}>
          Three people are available and fully compliant. Want me to draft the swap?
        </motion.p>
      </div>
    </div>
  );
}

function Visual({ id }: { id: (typeof FEATURES)[number]["id"] }) {
  switch (id) {
    case "schedule":
      return <VisSchedule />;
    case "gps":
      return <VisGps />;
    case "compliance":
      return <VisCompliance />;
    case "payroll":
      return <VisPayroll />;
    default:
      return <VisAi />;
  }
}

function Explorer() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion() ?? false;
  // Visibility drives everything: autoplay, the progress fill and the visual
  // entrance only run while the explorer is actually on screen.
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [entries, setEntries] = useState(0); // bumps on each scroll-in to replay visuals
  const seen = entries > 0;

  useEffect(() => {
    if (!rootRef.current) return;
    return inView(
      rootRef.current,
      () => {
        setVisible(true);
        setEntries((n) => n + 1);
        return () => setVisible(false);
      },
      { amount: 0.35 }
    );
  }, []);

  const playing = visible && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((v) => (v + 1) % FEATURES.length), 6000);
    return () => clearTimeout(t);
  }, [i, playing]);

  return (
    <div ref={rootRef} className="pr-exp-grid" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div role="tablist" aria-label="ProRota capabilities">
        {FEATURES.map((f, k) => (
          <motion.button
            key={f.id}
            role="tab"
            aria-selected={i === k}
            className={`pr-tab ${i === k ? "on" : ""}`}
            onClick={() => setI(k)}
            initial={reduced ? false : { opacity: 0, x: -28 }}
            animate={seen || reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -28 }}
            transition={{ delay: 0.08 * k, duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <span className="pr-tab-head">
              <small>{pad(k + 1)}</small>
              <h3>{f.name}</h3>
            </span>
            <AnimatePresence initial={false}>
              {i === k && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} style={{ overflow: "hidden" }}>
                  {f.desc}
                </motion.p>
              )}
            </AnimatePresence>
            {/* key restarts the 6s fill in step with the autoplay timer */}
            {i === k && <i key={`${k}-${playing}-${entries}`} className={`pr-tab-fill ${playing ? "run" : "hold"}`} />}
          </motion.button>
        ))}
      </div>

      <motion.div
        className="pr-stage2"
        initial={reduced ? false : { opacity: 0, y: 32, scale: 0.97 }}
        animate={seen || reduced ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.97 }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        <div className="pr-stage-bar">
          <i />
          <i />
          <i className="em" />
          <span>Illustrative interface</span>
        </div>
        <AnimatePresence mode="wait">
          {(seen || reduced) && (
            <motion.div
              key={`${FEATURES[i].id}-${entries}`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <Visual id={FEATURES[i].id} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
function ProductsBody() {
  const smooth = useLenis();
  const heroRef = useRef<HTMLElement>(null);
  const chapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: cp } = useScroll({ target: chapRef, offset: ["start start", "end end"] });
  const x = useTransform(cp, [0, 1], ["0vw", `-${(N - 1) * 100}vw`]);
  const cpRange = PRODUCTS.map((_, i) => (N > 1 ? i / (N - 1) : 0));
  const glow = useTransform(cp, cpRange, PRODUCTS.map((p) => p.glow));
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(cp, "change", (v) => setIdx(Math.min(N - 1, Math.max(0, Math.round(v * (N - 1))))));

  // Hero entrance: masked line rise + staggered fades (as on the home hero)
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.5)
          .from("[data-h-cell]", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.06 }, 0.75)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const scrollToY = (top: number) => (smooth.lenis ? smooth.lenis.scrollTo(top, { duration: 1.4 }) : window.scrollTo({ top, behavior: "smooth" }));

  const goTo = (k: number) => {
    const el = chapRef.current;
    if (!el) return;
    if (window.innerWidth <= 1024) {
      const panel = document.getElementById(`pr-${PRODUCTS[k].id}`);
      if (panel) scrollToY(panel.getBoundingClientRect().top + window.scrollY - 64);
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    scrollToY(top + travel * (k / (N - 1)));
  };

  return (
    <>
      <style>{CSS}</style>

      {/* ------------------------------ HERO ------------------------------ */}
      <section ref={heroRef} data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div data-h-fade className="flex items-center justify-between border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
            <Scramble text="DevCraft / Products" />
            <span className="hidden items-center gap-2 sm:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-em" />
              </span>
              <Scramble text={`${pad(N)} platforms · in production`} />
            </span>
          </div>

          <div className="grid items-center gap-12 pb-14 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-14">
            <div className="lg:col-span-6">
              <div data-h-fade>
                <Index n="00" tone="ink">
                  Products
                </Index>
              </div>
              <Heading as="h1" size="xl" tone="ink" className="mt-6">
                <span className="sr-only">Software we build, run and answer for.</span>
                {["Software we build,", "run and answer for."].map((l) => (
                  <span key={l} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
                    <span data-h-line className="block">
                      {l}
                    </span>
                  </span>
                ))}
              </Heading>
              <Lead tone="ink" className="mt-7 max-w-xl">
                <span data-h-fade className="block">
                  ProRota, NexEats, NexRider, Odlings Portal, and GTA Academy CMS are live platforms we engineer, operate, and maintain. When we tell you how something will behave in production, we speak from real production experience.
                </span>
              </Lead>
              <div data-h-fade className="mt-9 flex flex-wrap gap-3">
                <ActBtn onClick={() => goTo(0)}>Explore the products</ActBtn>
                <ActBtn href={mailto("Free consultation request")} kind="line">
                  Talk to us
                </ActBtn>
              </div>
            </div>
            <div data-h-fade className="lg:col-span-6">
              <HeroStage />
            </div>
          </div>

          {/* product index cells — jump into the pinned chapters */}
          <div className="relative overflow-hidden border-t border-rule-light">
            <span data-h-rule className="absolute left-0 top-0 z-10 h-[2px] w-1/5 bg-em" aria-hidden />
           <div className="-ml-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {PRODUCTS.map((p, k) => (
              <button
                key={p.id}
                type="button"
                data-h-cell
                onClick={() => goTo(k)}
                className="pr-cellbtn group relative cursor-pointer border-b border-l border-rule-light px-4 py-5 text-left transition-colors duration-300 hover:bg-paper/[0.04] lg:px-6 lg:py-7"
              >
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">
                  <i className="h-1.5 w-1.5" style={{ background: p.color }} aria-hidden />
                  {pad(k + 1)}
                </span>
                <span className="f-semi mt-2 flex items-center justify-between gap-2 font-display text-lg font-semibold tracking-tight text-paper sm:text-xl">
                  {p.name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-paper-faint transition-colors duration-300 group-hover:text-em" aria-hidden />
                </span>
              </button>
            ))}
           </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-[1400px]">
          <RegMarks className="text-paper-faint" />
        </div>
      </section>

      {/* ------------------- PINNED HORIZONTAL CHAPTERS ------------------- */}
      <section id="products" data-tone="night" className="t-night relative border-t border-rule-light">
        <div ref={chapRef} className="pr-chap" style={{ "--n": N } as CSSProperties}>
          <div className="pr-chap-stick">
            <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
            <motion.div className="pr-glow" style={{ backgroundColor: glow }} aria-hidden="true" />
            <div className="pr-count" aria-hidden="true">
              <span>{pad(idx + 1)}</span> / {pad(N)}
            </div>
            <motion.div className="pr-track" style={{ x }}>
              {PRODUCTS.map((p, i) => (
                <Chapter key={p.id} p={p} i={i} progress={cp} />
              ))}
            </motion.div>
            <div className="pr-hud">
              <div className="pr-hud-items">
                {PRODUCTS.map((p, k) => (
                  <button key={p.id} type="button" className={idx === k ? "on" : ""} style={{ "--pc": p.color } as CSSProperties} onClick={() => goTo(k)}>
                    {pad(k + 1)} {p.name}
                  </button>
                ))}
              </div>
              <div className="pr-hud-bar">
                <motion.i style={{ scaleX: cp }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------- ORDER FLOW ------------------------- */}
      <section data-tone="paper" className="t-paper relative overflow-hidden">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8" data-reveal="heading">
              <Index n="01">The NexEats ecosystem</Index>
              <Heading className="mt-6">One order, three screens, no dropped hand-offs.</Heading>
            </div>
            <div className="self-end lg:col-span-4" data-reveal>
              <Lead>
                NexRider is the companion to NexEats. The diner&apos;s app, the restaurant&apos;s dashboard and the rider&apos;s app each show one order from a different side — scroll to follow it through.
              </Lead>
            </div>
          </div>
          <Ecosystem />
        </GsapReveal>
      </section>

      {/* ------------------------- PROROTA EXPLORER ------------------------- */}
      <section data-tone="mint" className="t-mint relative overflow-hidden">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8" data-reveal="heading">
              <Index n="02" tone="mint">
                Inside ProRota
              </Index>
              <Heading tone="mint" className="mt-6">
                Everything a service business schedules, checks and pays.
              </Heading>
            </div>
            <div className="self-end lg:col-span-4" data-reveal>
              <Lead tone="mint">Five capabilities, one platform. Pick one — or watch them cycle.</Lead>
            </div>
          </div>
          <div className="mt-14 lg:mt-20">
            <Explorer />
          </div>
          <div className="mt-16 flex justify-end border-t border-rule pt-8">
            <Btn href="/services" kind="text" tone="mint">
              See everything we build
            </Btn>
          </div>
        </GsapReveal>
      </section>
    </>
  );
}

export default function ProductsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip">
        <ProductsBody />
      </div>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */
/*  Styles — palette only (see app/globals.css "Assembled")            */
/* ------------------------------------------------------------------ */
const CSS = `
/* hero stage */
.pr-stage-wrap{position:relative;perspective:1400px;min-height:clamp(300px,46vw,560px)}
.pr-stage{position:absolute;inset:0}
.pr-l{position:absolute}
.pr-l-back{width:84%;right:0;top:4%}
.pr-l-a{width:26%;left:1%;bottom:2%}
.pr-l-b{width:23%;right:4%;bottom:-4%}
.pr-rings{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.pr-rings span{position:absolute;border-radius:50%;border:1px dashed var(--color-rule-light);animation:prSpin 60s linear infinite}
.pr-rings span:first-child{width:78%;aspect-ratio:1}
.pr-rings span:last-child{width:104%;aspect-ratio:1;border-style:solid;border-color:rgb(220 235 230 / .06);animation-direction:reverse;animation-duration:90s}
@keyframes prSpin{to{transform:rotate(360deg)}}
.pr-float{animation:prFloat 7s ease-in-out infinite}
.pr-float-2{animation-duration:8.5s;animation-delay:-2s}
.pr-float-3{animation-duration:6.5s;animation-delay:-4s}
@keyframes prFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}

/* frames — same language as components/ui/ShotFrame */
.pr-browser{border-radius:6px;border:1px solid rgb(220 235 230 / .1);background:var(--color-ink);overflow:hidden;box-shadow:0 40px 90px -30px rgb(5 10 9 / .85)}
.pr-browser-bar{display:flex;align-items:center;gap:.375rem;height:34px;padding:0 .9rem;background:var(--color-ink);border-bottom:1px solid rgb(220 235 230 / .1)}
.pr-browser-bar i{width:8px;height:8px;background:rgb(220 235 230 / .25)}
.pr-browser-bar i.em{background:var(--color-em)}
.pr-browser-bar span{margin-left:.75rem;height:20px;min-width:0;max-width:60%;flex:1;display:flex;align-items:center;gap:.3rem;padding:0 .6rem;overflow:hidden;white-space:nowrap;background:rgb(220 235 230 / .06);color:rgb(220 235 230 / .55);font-family:var(--font-mono),monospace;font-size:10.5px}
.pr-browser-bar span b{font-weight:400;color:var(--color-em)}
.pr-browser-screen{position:relative;aspect-ratio:16/10;background:var(--color-night)}
.pr-browser-screen img,.pr-phone-screen img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.pr-phone{position:relative;width:100%;padding:7px;border-radius:2.4rem;background:var(--color-ink);border:1px solid rgb(220 235 230 / .1);box-shadow:0 40px 90px -30px rgb(5 10 9 / .85)}
.pr-phone-notch{position:absolute;top:13px;left:50%;transform:translateX(-50%);width:30%;height:16px;border-radius:9999px;background:var(--color-ink);z-index:2}
.pr-phone-screen{position:relative;width:100%;aspect-ratio:var(--ar,9/19);border-radius:2rem;overflow:hidden;background:var(--color-night)}

/* hero index cells */
@media(max-width:639px){.pr-cellbtn:nth-last-child(1){grid-column:span 2}}

/* pinned chapters */
.pr-chap{position:relative;height:calc(var(--n)*100vh)}
.pr-chap-stick{position:sticky;top:0;height:100vh;overflow:hidden}
.pr-glow{position:absolute;left:50%;top:55%;width:60vw;height:60vw;max-width:900px;max-height:900px;transform:translate(-50%,-50%);border-radius:50%;filter:blur(160px);opacity:.12;pointer-events:none}
.pr-track{position:relative;z-index:1;display:flex;height:100%;width:calc(var(--n)*100vw);will-change:transform}
.pr-panel{position:relative;flex:0 0 100vw;height:100%;display:flex;align-items:center;padding:6rem 3rem 8rem}
.pr-panel-num{position:absolute;left:2vw;bottom:-6vh;font-family:var(--font-display);font-stretch:125%;font-weight:700;font-size:clamp(14rem,34vw,34rem);line-height:.8;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.5px rgb(220 235 230 / .07);-webkit-text-stroke:1.5px color-mix(in srgb,var(--pc) 22%,transparent);pointer-events:none;user-select:none}
.pr-panel-in{position:relative;z-index:2;max-width:1304px;width:100%;margin:0 auto;display:grid;grid-template-columns:5fr 7fr;gap:4rem;align-items:center}
.pr-kicker{display:flex;align-items:center;gap:.6rem;font-family:var(--font-mono),monospace;font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.2em;color:var(--color-paper-soft)}
.pr-kicker span{color:var(--color-em)}
.pr-kicker i{height:1px;width:2.5rem;background:var(--pc);opacity:.7}
.pr-name{font-family:var(--font-display);font-stretch:125%;font-size:clamp(2.6rem,5.6vw,5.4rem);font-weight:700;letter-spacing:-.045em;line-height:.95;margin-top:1.25rem;color:var(--color-paper)}
.pr-tag{margin-top:1rem;color:var(--color-em);font-weight:500;font-size:1.05rem}
.pr-copy{margin-top:1.1rem;max-width:32rem;color:var(--color-paper-soft);font-size:1rem;line-height:1.65}
.pr-tags{margin-top:1.6rem;display:flex;flex-wrap:wrap;gap:.5rem}
.pr-tags span{display:inline-flex;align-items:center;gap:.45rem;padding:.3rem .65rem;font-family:var(--font-mono),monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--color-paper-soft);border:1px solid var(--color-rule-light)}
.pr-tags span::before{content:'';width:5px;height:5px;background:var(--pc)}
.pr-panel-vis{position:relative;display:flex;align-items:center;justify-content:center}
.pr-panel-vis.browser .pr-browser{width:100%}
.pr-panel-vis.phone .pr-phone{width:min(16rem,calc((100vh - 15rem) * .4737))}
.pr-floater{position:absolute;display:inline-flex;align-items:center;gap:.5rem;padding:.45rem .8rem;font-family:var(--font-mono),monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:.14em;color:var(--color-paper);background:rgb(5 10 9 / .92);border:1px solid var(--color-rule-light);animation:prFloat 6s ease-in-out infinite;white-space:nowrap;z-index:3}
.pr-floater::before{content:'';width:6px;height:6px;background:var(--pc)}
.pr-floater-a{left:0;top:10%}
.pr-floater-b{right:0;bottom:12%;animation-delay:-3s}
.pr-count{position:absolute;right:3rem;top:6.5rem;z-index:5;font-family:var(--font-mono),monospace;font-size:12px;color:var(--color-paper-soft);letter-spacing:.08em}
.pr-count span{color:var(--color-paper)}
.pr-hud{position:absolute;left:0;right:0;bottom:2rem;z-index:5;max-width:1400px;margin:0 auto;padding:0 3rem;display:flex;flex-direction:column;gap:.9rem}
.pr-hud-bar{width:100%;height:1px;background:var(--color-rule-light)}
.pr-hud-bar i{display:block;height:2px;margin-top:-.5px;transform-origin:0 50%;background:var(--color-em)}
.pr-hud-items{display:flex;gap:.25rem;flex-wrap:wrap}
.pr-hud-items button{position:relative;font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;padding:.45rem .8rem .45rem 1.4rem;border:1px solid transparent;background:none;color:var(--color-paper-faint);cursor:pointer;transition:color .25s,border-color .25s}
.pr-hud-items button::before{content:'';position:absolute;left:.6rem;top:50%;width:5px;height:5px;margin-top:-2.5px;background:var(--pc);opacity:.4;transition:opacity .25s}
.pr-hud-items button:hover{color:var(--color-paper)}
.pr-hud-items button.on{color:var(--color-paper);border-color:var(--color-rule-light)}
.pr-hud-items button.on::before{opacity:1}
@media(max-width:1024px){
  .pr-chap{height:auto}
  .pr-chap-stick{position:static;height:auto;overflow:visible}
  .pr-track{flex-direction:column;width:100%;transform:none!important}
  .pr-panel{flex:none;width:100%;height:auto;padding:5rem 1.25rem;overflow:hidden;border-bottom:1px solid var(--color-rule-light)}
  .pr-panel-in{grid-template-columns:1fr;gap:3rem}
  .pr-par{transform:none!important;opacity:1!important}
  .pr-hud,.pr-count,.pr-glow{display:none}
  .pr-panel-num{font-size:11rem;bottom:auto;top:1.5rem;left:auto;right:-1rem}
  .pr-panel-vis.phone .pr-phone{width:15rem}
}
@media(min-width:640px) and (max-width:1024px){.pr-panel{padding:5rem 2rem}}
@media(max-width:639px){.pr-floater{display:none}}

/* order flow (paper) */
.pr-eco-plot{position:relative;margin-top:4.5rem;aspect-ratio:1000/400}
.pr-eco-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.pr-lane-band{fill:rgb(23 50 46 / .045);stroke:rgb(23 50 46 / .1);stroke-width:1}
.pr-eco-track{fill:none;stroke:var(--color-rule-strong);stroke-width:2;stroke-dasharray:3 7;stroke-linecap:round}
.pr-eco-fill{fill:none;stroke:url(#prEcoGrad);stroke-width:3.5;stroke-linecap:round}
.pr-node{fill:var(--color-paper);stroke:rgb(23 50 46 / .4);stroke-width:2;transition:fill .4s,stroke .4s}
.pr-node.on{fill:var(--color-em);stroke:var(--color-ink)}
.pr-node-ping{fill:none;stroke:var(--color-em);stroke-width:2;transform-box:fill-box;transform-origin:center;animation:prPing 1.8s ease-out infinite}
@keyframes prPing{from{transform:scale(1);opacity:.8}to{transform:scale(2.8);opacity:0}}
.pr-dot{fill:var(--color-ink);stroke:var(--color-em);stroke-width:3}
.pr-lane-name{position:absolute;left:.4%;transform:translateY(-50%);font-family:var(--font-mono),monospace;font-size:clamp(.58rem,.9vw,.72rem);text-transform:uppercase;letter-spacing:.14em;color:var(--color-char-faint);line-height:1.5}
.pr-lane-name b{display:block;color:var(--color-ink);font-weight:600}
.pr-eco-label{position:absolute;transform:translate(-50%,-100%);text-align:center;width:15%;min-width:6.5rem;opacity:.3;transition:opacity .5s}
.pr-eco-label.on{opacity:1}
.pr-eco-label b{display:block;font-family:var(--font-display);font-stretch:112%;font-size:clamp(.74rem,1.2vw,1.02rem);font-weight:600;line-height:1.25;color:var(--color-ink)}
.pr-eco-label span{display:block;margin-top:.2rem;font-size:clamp(.62rem,.9vw,.8rem);color:var(--color-char-soft);line-height:1.35}
.pr-eco-list{display:none}
@media(max-width:900px){
  .pr-eco-plot{display:none}
  .pr-eco-list{display:block;margin-top:3rem;margin-left:1.05rem;border-left:1px solid var(--color-rule-strong);padding-left:1.75rem}
  .pr-eco-list li{position:relative;display:flex;gap:1rem;padding:0 0 2.25rem}
  .pr-eco-list li:last-child{padding-bottom:0}
  .pr-eco-list em{position:absolute;left:-2.85rem;top:0;width:2.1rem;height:2.1rem;background:var(--color-ink);color:var(--color-em);display:flex;align-items:center;justify-content:center;font-style:normal;font-family:var(--font-mono),monospace;font-size:.7rem}
  .pr-eco-list small{display:block;font-family:var(--font-mono),monospace;font-size:.66rem;text-transform:uppercase;letter-spacing:.14em;color:var(--color-char-faint)}
  .pr-eco-list b{display:block;margin-top:.25rem;font-family:var(--font-display);font-stretch:112%;font-size:1.15rem;font-weight:600;color:var(--color-ink)}
  .pr-eco-list span{display:block;margin-top:.2rem;color:var(--color-char-soft);font-size:.94rem;line-height:1.55}
}

/* explorer (mint band, ink interface window) */
.pr-exp-grid{display:grid;grid-template-columns:1fr 1.1fr;gap:5rem;align-items:center}
@media(max-width:1024px){.pr-exp-grid{grid-template-columns:1fr;gap:3rem}}
.pr-tab{position:relative;display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--color-rule-strong);color:inherit;font:inherit;cursor:pointer;padding:1.35rem 0}
.pr-tab:last-child{border-bottom:1px solid var(--color-rule-strong)}
.pr-tab-head{display:flex;align-items:baseline;gap:1rem}
.pr-tab small{font-family:var(--font-mono),monospace;font-size:.72rem;color:var(--color-char-faint);transition:color .3s}
.pr-tab h3{font-family:var(--font-display);font-stretch:112%;font-size:clamp(1.25rem,2.3vw,1.85rem);font-weight:600;letter-spacing:-.025em;color:var(--color-char-faint);transition:color .3s}
.pr-tab.on small{color:var(--color-ink)}
.pr-tab.on h3,.pr-tab:hover h3{color:var(--color-ink)}
.pr-tab p{color:var(--color-char-soft);font-size:.95rem;line-height:1.6;max-width:30rem;padding:.7rem 0 0 2.15rem}
.pr-tab-fill{position:absolute;left:0;bottom:-1px;height:2px;width:100%;transform-origin:0 50%;background:var(--color-ink)}
.pr-tab-fill.run{animation:prFill 6s linear forwards}
.pr-tab-fill.hold{opacity:.4}
@keyframes prFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.pr-stage2{position:relative;border-radius:6px;border:1px solid rgb(5 10 9 / .3);background:var(--color-ink);color:var(--color-paper);min-height:25rem;padding:1.5rem;box-shadow:0 40px 80px -40px rgb(5 10 9 / .7);overflow:hidden;background-image:radial-gradient(60% 50% at 100% 0%,rgb(39 82 75 / .55),transparent 70%)}
.pr-stage-bar{position:relative;display:flex;align-items:center;gap:.375rem;margin:-1.5rem -1.5rem 1.5rem;padding:0 1.25rem;height:36px;border-bottom:1px solid rgb(220 235 230 / .1)}
.pr-stage-bar i{width:8px;height:8px;background:rgb(220 235 230 / .25)}
.pr-stage-bar i.em{background:var(--color-em)}
.pr-stage-bar span{margin-left:auto;font-family:var(--font-mono),monospace;font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;color:var(--color-paper-faint)}
.pr-stage2>div:last-child{position:relative}

.pr-sched{display:grid;grid-template-columns:repeat(5,1fr);gap:.5rem}
.pr-sched-h{font-family:var(--font-mono),monospace;font-size:.68rem;text-transform:uppercase;letter-spacing:.1em;color:var(--color-paper-soft);text-align:center}
.pr-cell{display:block;height:3.3rem;border:1px dashed rgb(220 235 230 / .14)}
.pr-cell.t1{background:rgb(24 203 150 / .2);border:1px solid rgb(24 203 150 / .45)}
.pr-cell.t2{background:rgb(77 123 115 / .3);border:1px solid rgb(143 184 174 / .35)}
.pr-cell.t3{background:rgb(220 235 230 / .1);border:1px solid var(--color-paper);animation:prGap 1.8s ease-in-out infinite}
@keyframes prGap{0%,100%{box-shadow:0 0 0 0 rgb(220 235 230 / .35)}50%{box-shadow:0 0 0 6px rgb(220 235 230 / 0)}}
.pr-legend{margin-top:1.25rem;font-size:.75rem;color:var(--color-paper-soft);display:flex;align-items:center;gap:.5rem}
.pr-legend i{display:inline-block;width:10px;height:10px;margin-left:.6rem}
.pr-legend i.t1{background:rgb(24 203 150 / .6);margin-left:0}
.pr-legend i.t3{background:rgb(220 235 230 / .2);border:1px solid var(--color-paper)}

.pr-gps{position:relative;height:18rem;overflow:hidden;background:var(--color-night);border:1px solid rgb(220 235 230 / .08)}
.pr-gps-grid{position:absolute;inset:0;background-image:linear-gradient(rgb(220 235 230 / .07) 1px,transparent 1px),linear-gradient(90deg,rgb(220 235 230 / .07) 1px,transparent 1px);background-size:34px 34px}
.pr-ring{position:absolute;left:50%;top:46%;width:8rem;height:8rem;margin:-4rem 0 0 -4rem;border-radius:50%;border:1.5px solid rgb(24 203 150 / .6);animation:prRadar 2.6s ease-out infinite}
@keyframes prRadar{from{transform:scale(.3);opacity:.9}to{transform:scale(2.4);opacity:0}}
.pr-fence{position:absolute;left:50%;top:46%;width:11rem;height:11rem;margin:-5.5rem 0 0 -5.5rem;border-radius:50%;border:1px dashed rgb(220 235 230 / .3)}
.pr-pin{position:absolute;left:50%;top:46%;width:14px;height:14px;margin:-7px 0 0 -7px;background:var(--color-em);box-shadow:0 0 0 5px rgb(24 203 150 / .22)}
.pr-pill{position:absolute;left:50%;bottom:1.1rem;transform:translateX(-50%);display:inline-flex;align-items:center;gap:.45rem;padding:.45rem .9rem;font-size:.8rem;font-weight:500;background:var(--color-ink);border:1px solid rgb(24 203 150 / .5);color:var(--color-em);white-space:nowrap}
.pr-pill-static{position:static;transform:none;margin-top:1.4rem}

.pr-comp-chips{display:flex;gap:.5rem;margin-bottom:1rem}
.pr-comp-chips span{font-family:var(--font-mono),monospace;font-size:.68rem;letter-spacing:.12em;padding:.25rem .65rem;border:1px solid rgb(143 184 174 / .45);color:var(--color-mint)}
.pr-comp-row{display:flex;align-items:center;gap:.9rem;padding:.95rem 0;border-bottom:1px solid rgb(220 235 230 / .08)}
.pr-comp-row b{font-weight:500;font-size:.95rem}
.pr-comp-row em{margin-left:auto;font-style:normal;font-family:var(--font-mono),monospace;font-size:.72rem;text-transform:uppercase;letter-spacing:.1em}
.pr-comp-row em.ok{color:var(--color-em)}
.pr-comp-row em.warn{color:var(--color-paper)}
.pr-tick{width:1.5rem;height:1.5rem;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.pr-tick.ok{background:rgb(24 203 150 / .16);color:var(--color-em)}
.pr-tick.warn{border:1px solid rgb(220 235 230 / .35)}
.pr-tick.warn i{width:7px;height:7px;background:var(--color-paper);animation:prGap 1.8s ease-in-out infinite}

.pr-bars{display:flex;align-items:flex-end;gap:.6rem;height:12.5rem;padding:0 .25rem;border-bottom:1px solid rgb(220 235 230 / .12)}
.pr-bars i{flex:1;display:block;background:linear-gradient(to top,var(--color-pine),var(--color-em))}

.pr-chat{display:flex;flex-direction:column;gap:1rem;padding-top:.5rem}
.pr-bub{max-width:82%;padding:.8rem 1.1rem;font-size:.92rem;line-height:1.5}
.pr-bub.me{align-self:flex-end;background:rgb(220 235 230 / .08);border:1px solid rgb(220 235 230 / .1)}
.pr-bub.ai{background:rgb(24 203 150 / .12);border:1px solid rgb(24 203 150 / .35);border-left:2px solid var(--color-em)}
.pr-chat-slot{display:grid}
.pr-chat-slot>*{grid-area:1/1}
.pr-typing{align-self:start;display:flex;gap:.3rem;padding:.9rem 1.1rem;width:fit-content;background:rgb(24 203 150 / .1)}
.pr-typing i{width:6px;height:6px;background:var(--color-em);animation:prBounce 1s ease-in-out infinite}
.pr-typing i:nth-child(2){animation-delay:.15s}
.pr-typing i:nth-child(3){animation-delay:.3s}
@keyframes prBounce{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-4px);opacity:1}}

@media(prefers-reduced-motion:reduce){
  .pr-rings span,.pr-float,.pr-floater,.pr-node-ping,.pr-ring,.pr-cell.t3,.pr-tick.warn i,.pr-typing i{animation:none!important}
  .pr-tab-fill.run{animation:none;transform:scaleX(1)}
}
`;
