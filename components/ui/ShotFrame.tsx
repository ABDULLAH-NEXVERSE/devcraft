"use client";

import React, { useRef, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { getShot, isPortrait } from "@/lib/productShots";

export interface ShotFrameProps {
  src: string;
  alt: string;
  /** Shown in the browser address bar, e.g. "prorota.app". */
  url?: string;
  /** Next/Image `sizes` — how wide the frame renders at each breakpoint. */
  sizes?: string;
  priority?: boolean;
  /** Cursor-tracking 3D tilt (mouse only, disabled for reduced motion). */
  tilt?: boolean;
  /** "dark" for dark sections, "light" for the cream/white sections. */
  tone?: "dark" | "light";
  /** Force a frame; defaults to phone for portrait shots, browser otherwise. */
  kind?: "browser" | "phone";
  className?: string;
}

const TILT_DEG = 7;

/**
 * Product screenshot in a browser / phone frame.
 * The image always renders at its intrinsic aspect ratio (w-full h-auto),
 * so no text, logo or UI edge is ever cropped at any viewport.
 */
export function ShotFrame({
  src,
  alt,
  url,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  tilt = true,
  tone = "dark",
  kind,
  className = "",
}: ShotFrameProps) {
  const shot = getShot(src);
  const frame = kind ?? (isPortrait(src) ? "phone" : "browser");
  const reduce = useReducedMotion();
  const canTilt = tilt && !reduce;

  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 150, damping: 18, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 150, damping: 18, mass: 0.4 });
  const rotateY = useTransform(sx, [0, 1], [-TILT_DEG, TILT_DEG]);
  const rotateX = useTransform(sy, [0, 1], [TILT_DEG, -TILT_DEG]);
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(520px circle at ${glowX} ${glowY}, rgb(24 203 150 / 0.14), transparent 55%)`;

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!canTilt || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const light = tone === "light";
  const ring = light
    ? "border-char/15 shadow-[0_30px_70px_-30px_rgb(5_10_9/0.4)]"
    : "border-paper/10 shadow-[0_40px_90px_-30px_rgb(5_10_9/0.85)]";

  const img = (
    <Image
      src={shot.src}
      alt={alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      quality={95}
      priority={priority}
      className="block h-auto w-full select-none"
      draggable={false}
    />
  );

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/frame relative [perspective:1000px] ${className}`}
    >

      <motion.div
        style={canTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className={
          frame === "phone"
            ? "relative mx-auto w-full max-w-[290px]"
            : "relative w-full"
        }
      >
        {frame === "browser" ? (
          <div
            className={`relative overflow-hidden rounded-md border ${ring} ${light ? "bg-paper" : "bg-jet"}`}
          >
            {/* Browser chrome */}
            <div
              className={`flex h-8 items-center gap-1.5 border-b px-3 sm:h-9 sm:px-4 ${
                light ? "border-char/10 bg-paper" : "border-paper/10 bg-jet"
              }`}
            >
              <span className={`h-2 w-2 ${light ? "bg-char/25" : "bg-paper/25"}`} />
              <span className={`h-2 w-2 ${light ? "bg-char/25" : "bg-paper/25"}`} />
              <span className="h-2 w-2 bg-em" />
              {url && (
                <span
                  className={`ml-3 flex h-5 min-w-0 max-w-[60%] flex-1 items-center gap-1.5 truncate px-2.5 font-mono text-[10px] sm:text-[11px] ${
                    light ? "bg-char/[0.06] text-char/60" : "bg-paper/[0.06] text-paper/55"
                  }`}
                >
                  <span className="shrink-0 text-em">https://</span>
                  <span className="truncate">{url}</span>
                </span>
              )}
            </div>
            {img}
          </div>
        ) : (
          <div
            className={`relative rounded-[2.4rem] border bg-jet p-[7px] ${ring}`}
          >
            <span className="absolute left-1/2 top-[13px] z-10 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-jet" />
            <div className="overflow-hidden rounded-[2rem]">{img}</div>
          </div>
        )}

        {/* Glass glow: cursor-tracked sheen + border highlight */}
        {canTilt && (
          <motion.div
            aria-hidden
            style={{ background: glare }}
            className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/frame:opacity-100 ${
              frame === "phone" ? "rounded-[2.4rem]" : "rounded-md"
            }`}
          />
        )}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 ring-1 ring-inset transition duration-500 ${
            light ? "ring-char/5" : "ring-paper/5"
          } group-hover/frame:ring-em/50 ${frame === "phone" ? "rounded-[2.4rem]" : "rounded-md"}`}
        />
      </motion.div>
    </div>
  );
}

