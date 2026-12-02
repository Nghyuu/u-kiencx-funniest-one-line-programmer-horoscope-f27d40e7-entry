// Horoscope entry: writes a single one-line programmer horoscope to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The line is written bare, with no trailing newline, so the file holds
// exactly the horoscope and nothing else.
const line =
  "The stars say your Friday deploy will go perfectly — the code you shipped was never actually merged.";

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best effort; never fail the run over them.
}
