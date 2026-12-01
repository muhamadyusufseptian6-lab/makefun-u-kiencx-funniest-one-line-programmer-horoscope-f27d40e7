// SPDX-License-Identifier: MIT
// Funniest One-Line Programmer Horoscope — make.fun entry
// Writes one horoscope line (1–159 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic: the same entry text every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The stars say your pull request will be approved this week by a reviewer who only read the title — and the title was a lie.";

// The gate requires 1–159 characters of UTF-8 text. Fail loudly here
// instead of writing an entry the judge would score as invalid.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(
    `entry must be 1–159 characters, got ${ENTRY.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inDir;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
