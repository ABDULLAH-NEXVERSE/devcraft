import { existsSync } from "node:fs";
import path from "node:path";

/** Author photos that aren't in /public yet fall back to initials instead of a 404. */
export function avatarOrNull(src: string): string | null {
  try {
    return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, ""))) ? src : null;
  } catch {
    return null;
  }
}
