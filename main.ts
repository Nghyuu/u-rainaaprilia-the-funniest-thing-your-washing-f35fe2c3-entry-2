// Entry 3 — "The Funniest Thing Your Washing Machine Would Say"
// Writes one first-person line in a washing machine's voice to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You stuff me like a suitcase, spin me at 1,200 RPM, then act surprised when I walk across the room — I'm not broken, I'm escaping.";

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
  // Best effort only; a failed chmod must not fail the run.
}
