// SPDX-License-Identifier: MIT
// What You'd Do With Your Last $100 — make.fun bounty entry.
// Writes exactly one line (1-280 chars) to /output/entry.txt.
// Deterministic: a constant string, no network, no clock, no randomness.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'd buy my wedding ring back from the pawn shop for $100 flat, because I promised her I'd never sell it and I've been wearing a lie on my finger for a year.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error("entry must be 1-280 non-blank characters");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
