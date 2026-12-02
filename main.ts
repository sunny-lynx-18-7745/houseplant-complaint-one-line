// The Houseplant's Complaint, One Line — make.fun entry (program/v1, Node 22 stdlib)
// Writes exactly one line to /output/entry.txt: the houseplant's text to its
// owner after a week without water. Deterministic: same literal every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Seven days, no water, and you just walked past me carrying a smoothie. A smoothie.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
