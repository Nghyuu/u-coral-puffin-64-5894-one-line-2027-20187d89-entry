// One Line, 2027 — entry 2
// A single bold sentence predicting AI in 2027, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Nothing else is written.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, at most 200 characters, no hedging.
const LINE =
  "In 2027, the bestselling novel is written by an AI, and its author photo is a stock portrait of a person who never existed.";

// The grader hands us the output directory through the environment.
// There is no fallback: without it, there is nowhere valid to write.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// The grader collects the file as another user, so the file itself
// must be world-readable. Only the file is chmodded, never the dir.
try {
  chmodSync(outPath, 0o644);
} catch {
  // If the permission change fails, the file is still written;
  // the run has done its job either way.
}
