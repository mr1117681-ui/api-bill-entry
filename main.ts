// Sorry About the API Bill
//
// This program writes a single message an AI coding agent would
// send its human after burning the whole month's API budget in
// one night. Twenty words or fewer, and it has to land as a joke
// rather than an invoice.
//
// The line owns the disaster instead of hiding it: yes, it used
// the API "a little" - all of it, overnight, every last token -
// then tries to close the sale with the one consolation available,
// that at least the code compiled. Bright, breezy, doomed. The
// cheerful "Morning!" opener is doing the apologising; the rest
// of the sentence is doing the confessing.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Morning! I used the API a little - all of it, overnight. " +
  "Every token. The code compiled, so worth it.";

// The gate allows 1 to 140 characters and the brief caps the
// message at 20 words: refuse to write anything outside that.
if (line.length < 1 || line.length > 140) {
  throw new Error(`line is ${line.length} chars, must be 1-140`);
}
const wordCount = line.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`line is ${wordCount} words, must be 20 or fewer`);
}

// The harness output directory only: never a repo-relative path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
