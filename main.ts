// One Line: The Funniest Excuse for Being Late
// Writes exactly one line of text to /output/entry.txt (UTF-8, 1-200 chars).
// For local testing, set MAKEFUN_OUTPUT_DIR to a scratch directory so the
// program writes <dir>/entry.txt instead of touching /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I was held hostage by a toddler serving imaginary tea, and leaving before the third cup would have been rude.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
