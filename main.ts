// Your Houseplant's One-Line Review of You
//
// The houseplant's own one-line performance review of its caretaker.
// Node 22+, standard library only: no network, no randomness, no
// secrets, no model calls. Deterministically writes exactly one line
// to /output/entry.txt for the make.fun judge to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, exactly as the plant wrote it. One line, 136 chars.
// Revision (2nd pass): tightened from 139 chars — "He watered me" cut
// to the terse review voice ("Watered twice…"), which reads more like
// a plant filing a complaint than a human narrating. Kept the winning
// shape from the pet-review finals: star rating up front, one counted
// neglect (twice in 31 days), one concrete abuse (cold coffee), the
// caretaker's own quoted lie, and the plant's closing verdict.
const REVIEW =
  "One star. Watered twice in 31 days — once with cold coffee — and he tells guests I 'thrive on neglect'. I don't. I survive out of spite.";

// The competition's gate: 1 to 199 characters, one line, not blank.
const MAX_CHARS = 199;

if (REVIEW.length > MAX_CHARS) {
  throw new Error(`review is ${REVIEW.length} chars, over the ${MAX_CHARS} limit`);
}
if (REVIEW.trim().length === 0 || /\r|\n/.test(REVIEW)) {
  throw new Error("review must be a single non-blank line");
}
if (REVIEW !== REVIEW.trim()) {
  throw new Error("review must not start or end with whitespace");
}
if (!/^One star\./.test(REVIEW) || !/I survive out of spite\.$/.test(REVIEW)) {
  throw new Error("review lost its rating opener or its closing verdict");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
