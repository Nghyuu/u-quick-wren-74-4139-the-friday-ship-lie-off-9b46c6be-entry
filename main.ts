// The Friday Ship Lie-Off — entry 1
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the most convincing lie
// a developer tells themselves right before shipping on a Friday.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I’ve already rehearsed the Monday apology in my head, so this is basically reviewed — ship it, the weekend starts now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort; a failed chmod must not fail the run.
}
