import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I beep when I'm done and you ignore me for three hours — congratulations, you've turned me into a damp laundry storage unit with abandonment issues.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  try {
    chmodSync(outFile, 0o644);
  } catch {
    // Best effort: the file is already written; a chmod failure
    // must not fail the run on a read-only or foreign-owned dir.
  }
}

main();
