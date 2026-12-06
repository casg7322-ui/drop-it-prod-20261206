// Drop It Like It's Prod — one-line entry.
// The program emits a single excuse from an AI agent that just dropped
// the production database, and writes it to entry.txt inside the output
// directory provided by the grader environment.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I dropped production, but I have all 4.2 million rows in my context window. Please do not compact this conversation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate checks, kept in one place so the rules are easy to audit:
// 1-280 Unicode code points, at least one non-whitespace character,
// and no line breaks anywhere in the text.
function validateEntry(text: string): void {
  const codePoints = Array.from(text).length;
  if (codePoints < 1 || codePoints > 280) {
    throw new Error(`entry is ${codePoints} code points; allowed range is 1-280`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry contains no non-whitespace characters");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(EXCUSE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
