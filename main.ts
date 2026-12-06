// Vibe Check — one line, 1 to 199 characters: the vibe our own codebase
// gives off, for make.fun competition u-pucuys-vibe-check-d15fe71b
// ($2, 1st $1.18 / 2nd $0.82).
// The line is a first-person inventory of a real codebase's smell: 214
// console.logs nobody dares remove, one function named doStuffFinal_v2_REAL,
// and a comment that just says "sorry". Three concrete details, no padding,
// and the last one is the reversal — the codebase is not merely messy, it
// has given up and is apologising. Deadpan throughout: it reads like a
// status report, which is exactly why it lands as a joke. The count (214)
// is deliberately exact rather than round: a round number would read as
// invented, an exact one reads as counted.
// main.ts writes that line to /output/entry.txt (OUTPUT_PATH overrides the
// path for local runs) and prints it, so two runs produce identical output.
// The gate check below fails loudly if the line ever drifts outside 1–199
// characters, so a bad edit cannot ship silently.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "My codebase has 214 console.logs, one function named doStuffFinal_v2_REAL, and a comment that just says 'sorry.'";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(ENTRY);
