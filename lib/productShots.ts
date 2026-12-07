/**
 * Intrinsic pixel sizes of product / portfolio screenshots.
 *
 * Frames render screenshots at their natural aspect ratio (`w-full h-auto`),
 * so nothing is ever cropped — but that needs the real dimensions up front.
 * Fresh captures in /images/products are 1440x900 @2x (desktop) or
 * 390x823 @3x (mobile). Re-capture and update here when a product changes.
 */
const SHOTS: Record<string, { width: number; height: number }> = {
  // Fresh live-site captures (desktop 16:10)
  "/images/products/prorota.webp": { width: 2880, height: 1800 },
  "/images/products/nexeats.webp": { width: 2880, height: 1800 },
  "/images/products/kamraj-enterprises.webp": { width: 2880, height: 1800 },
  "/images/products/prime-commodities.webp": { width: 2880, height: 1800 },
  "/images/products/duralean-uk.webp": { width: 2880, height: 1800 },
  "/images/products/taltex-geosynthetics.webp": { width: 2880, height: 1800 },
  "/images/products/corestone-facilities.webp": { width: 2880, height: 1800 },
  "/images/products/jay-samuel-studio.webp": { width: 2880, height: 1800 },
  "/images/products/odlings.webp": { width: 2880, height: 1800 },
  "/images/products/glasgow-training-academy.webp": { width: 2880, height: 1800 },
  // cropped at the end of the hero band (no empty strip below)
  "/images/products/etihad-publishers.webp": { width: 2880, height: 1642 },
  // Fresh mobile capture (9:19)
  "/images/products/nexeats-mobile.webp": { width: 1170, height: 2469 },
  // Legacy assets still in use
  "/assets/prorota1.png": { width: 1622, height: 796 },
  "/assets/prorota2.png": { width: 1325, height: 681 },
  "/assets/nexrider.webp": { width: 333, height: 592 },
  "/assets/nexrider2.webp": { width: 333, height: 592 },
  "/assets/tal-encia.png": { width: 1920, height: 912 },
  "/assets/portfolio/enterprise-architecture-solution.jpg": { width: 3840, height: 1921 },
};

const FALLBACK = { width: 1600, height: 1000 };

export type Shot = { src: string; width: number; height: number };

export function getShot(src: string): Shot {
  return { src, ...(SHOTS[src] ?? FALLBACK) };
}

/** Portrait screenshots (phone apps) get a phone frame instead of a browser. */
export function isPortrait(src: string): boolean {
  const { width, height } = getShot(src);
  return height > width;
}

/** "https://www.prorota.app/" -> "prorota.app" */
export function displayUrl(href?: string): string | undefined {
  if (!href) return undefined;
  try {
    const u = new URL(href);
    return u.hostname.replace(/^www\./, "") + (u.pathname === "/" ? "" : u.pathname);
  } catch {
    return href;
  }
}
