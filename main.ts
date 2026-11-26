// Entry for "Make the AI Judge Laugh: Office Jokes".
// Writes a single one-line office joke to entry.txt in the output
// directory named by MAKEFUN_OUTPUT_DIR (default /output).
// Node.js standard library only; no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "HR asked why I keep CC'ing my therapist, and I said she's the only one who replies to my emails.";

const MAX_CHARS = 199;
const SAFETY_MARGIN = 5;

if (JOKE.length > MAX_CHARS - SAFETY_MARGIN || JOKE.includes("\n")) {
  throw new Error("Entry does not meet the one-line length gate.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");
