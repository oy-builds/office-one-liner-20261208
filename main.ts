// The Office One-Liner Open — one joke about office life.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I told standup my only blocker was 'waiting on feedback,' which is office for 'I haven't started and nobody can prove it.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
