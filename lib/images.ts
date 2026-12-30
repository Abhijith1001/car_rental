import { existsSync } from "node:fs";
import path from "node:path";

/**
 * True when a file exists under /public. Checked at render time, so in
 * production a newly added image shows up after the next build.
 */
export function imageExists(src: string): boolean {
  if (!src.startsWith("/")) return true;
  const clean = src.split(/[?#]/)[0];
  return existsSync(path.join(process.cwd(), "public", clean));
}
