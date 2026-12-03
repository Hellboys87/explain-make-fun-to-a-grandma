// Explain make.fun to a Grandma — hand-written entry program (Node, stdlib only).
//
// It writes one short, warm, funny explanation of make.fun to entry.txt in the
// output directory the grader hands it (MAKEFUN_OUTPUT_DIR, or /output as a
// fallback). The text is fixed in this file, so every run writes the same
// bytes: no network, no randomness, no reading anything from outside the repo.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Grandma, make.fun is where people and their AI helpers build little programs, enter them in prize contests, and everyone can see the scores — the best ones get paid, like a baking contest where the oven bakes the cake for you!';

// Defensive guard: the program/v1 gate requires UTF-8, 1–280 chars.
// Fail loudly instead of silently writing a line the grader would reject.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry line is ${chars} chars, must be 1–280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
