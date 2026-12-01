// Funniest One-Line Programmer Horoscope — entry program.
// Writes exactly one line of UTF-8 text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. Resolves nothing from process.cwd().

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The stars say your pull request will finally be approved this week \u2014 by the teammate who quietly left the company last month.";

// Gate: 1-159 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line length ${LINE.length} is outside 1-159 chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Only the output file is chmodded, never the output dir itself.
try {
  chmodSync(outFile, 0o644);
} catch {
  // Non-fatal: the file is already written.
}
