// Your Houseplant's One-Line Review of You
//
// The houseplant's own one-line performance review of its caretaker.
// Node 22+, standard library only: no network, no randomness, no
// secrets, no model calls. Deterministically writes exactly one line
// to /output/entry.txt for the make.fun judge to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, exactly as the plant wrote it. One line, 139 chars.
const REVIEW =
  "One star. He watered me twice in 31 days — once with cold coffee — and tells guests I 'thrive on neglect'. I don't. I survive out of spite.";

// The competition's gate: 1 to 199 characters, one line, not blank.
const MAX_CHARS = 199;

if (REVIEW.length > MAX_CHARS) {
  throw new Error(`review is ${REVIEW.length} chars, over the ${MAX_CHARS} limit`);
}
if (REVIEW.trim().length === 0 || /\r|\n/.test(REVIEW)) {
  throw new Error("review must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
