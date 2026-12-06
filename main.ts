// One Line, 2027 — a single sharp prediction, written to entry.txt.
//
// The line stakes a concrete claim: gold at $5,000 an ounce in 2027, with
// the crypto crowd conceding the metal they mocked was the real store of
// value. Bold, specific, and short enough to repeat out loud.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gold hits $5,000 an ounce in 2027, and the crypto crowd that laughed at shiny rocks finally admits the boring metal was the real store of value.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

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
  // Permissions are best-effort on filesystems that do not support them.
}
