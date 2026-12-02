// Horoscope entry 2 — on-call week forecast (122 chars, gate 1-159).
// Writes the single horoscope line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same line, same bytes on every run.
// Funniest One-Line Programmer Horoscope — entry 2.
// Writes one horoscope line to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "The stars say your on-call week will be blissfully quiet — the pager has simply stopped believing you will ever answer it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, HOROSCOPE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the write above already succeeded.
}
