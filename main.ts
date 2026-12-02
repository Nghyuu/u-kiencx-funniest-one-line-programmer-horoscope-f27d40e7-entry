// Programmer horoscope, one line: writes a fixed horoscope line to entry.txt.
// Same input, same output — the line never changes between runs.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The stars say your on-call week will be blissfully quiet — the pager has simply stopped believing you will ever answer it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best effort; the content is what counts.
}
