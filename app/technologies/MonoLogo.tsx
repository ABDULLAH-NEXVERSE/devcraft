import React from "react";
import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiVite,
  SiNodedotjs,
  SiLaravel,
  SiFlutter,
  SiKotlin,
  SiWordpress,
  SiPython,
  SiCpanel,
  SiCloudflare,
  SiFigma,
  SiGooglesearchconsole,
} from "react-icons/si";
import { Palette, Cpu } from "lucide-react";

/**
 * Monochrome technology mark (inherits currentColor). Brand colours would
 * break the palette, so logos render as single-colour glyphs.
 */
const MAP: [string, IconType][] = [
  ["next", SiNextdotjs],
  ["react", SiReact],
  ["vite", SiVite],
  ["node", SiNodedotjs],
  ["laravel", SiLaravel],
  ["flutter", SiFlutter],
  ["kotlin", SiKotlin],
  ["wordpress", SiWordpress],
  ["python", SiPython],
  ["cpanel", SiCpanel],
  ["aws", SiCloudflare],
  ["figma", SiFigma],
  ["seo", SiGooglesearchconsole],
];

export function MonoLogo({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const n = name.toLowerCase();
  const hit = MAP.find(([k]) => n.includes(k));
  if (hit) {
    const Icon = hit[1];
    return <Icon className={className} aria-hidden />;
  }
  if (n.includes("canva")) return <Palette className={className} aria-hidden />;
  return <Cpu className={className} aria-hidden />;
}
