import React, { useId } from "react";
import { LOGO } from "@/lib/brand/logo";

/*
 * The real DevCraft logo — vectorised from public/newlogo.png (letter shapes,
 * spacing and V are the asset's own), with the official sparkle on the V.
 *   tone="light"  → on light backgrounds: original letter grey
 *   tone="dark"   → on dark backgrounds: off-white letters
 *   tone="deep"   → for big dark showcases: letters in a deep-forest gradient,
 *                   so the emerald V and white sparkle carry the mark
 */
type LogoTone = "light" | "dark" | "deep";

export function Logo({
  tone = "light",
  className = "",
  title = "DevCraft",
  symbolOnly = false,
  glow = false,
}: {
  tone?: LogoTone;
  className?: string;
  title?: string;
  symbolOnly?: boolean;
  /** soft emerald bloom behind the V (dark tones only) */
  glow?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [vx0, vy0, vx1, vy1] = LOGO.vBox;
  const top = Math.min(vy0, LOGO.hairV[1]) - 4;
  const viewBox = symbolOnly
    ? `${vx0 - 6} ${top} ${vx1 - vx0 + 12} ${vy1 - top + 6}`
    : `0 0 ${LOGO.width} ${LOGO.height}`;
  const letterFill = tone === "light" ? LOGO.letterColor : tone === "dark" ? "#DCEBE6" : `url(#lg${uid})`;
  const cx = (vx0 + vx1) / 2;
  const cy = LOGO.hairH[1];

  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <title>{title}</title>
      <defs>
        <linearGradient id={`lg${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#27524B" />
          <stop offset="100%" stopColor="#17322E" />
        </linearGradient>
        <radialGradient id={`gl${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#18CB96" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#18CB96" stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow && tone !== "light" && <ellipse cx={cx} cy={cy} rx={(vx1 - vx0) * 0.95} ry={(vy1 - vy0) * 0.8} fill={`url(#gl${uid})`} />}
      {!symbolOnly && <path d={LOGO.letters} fill={letterFill} fillRule="evenodd" />}
      <path d={LOGO.v} fill="#18CB96" fillRule="evenodd" />
      <g data-sparkle style={{ transformOrigin: `${cx}px ${cy}px`, transformBox: "view-box" }}>
        <path d={LOGO.star} fill="#FFFFFF" />
        <path
          d={`M${LOGO.hairH[0]} ${LOGO.hairH[1]}H${LOGO.hairH[2]}M${LOGO.hairV[0]} ${LOGO.hairV[1]}V${LOGO.hairV[3]}`}
          stroke="#FFFFFF"
          strokeOpacity={0.75}
          strokeWidth={LOGO.hairW}
        />
      </g>
    </svg>
  );
}
