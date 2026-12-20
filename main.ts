// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze (refactored)
// slug: u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fifth snooze. You set me for a 6 a.m. run last night; your blanket has custody now, so I'm sending your 9 a.m. meeting a ransom note.";
const GATE = { minChars: 1, maxChars: 139 };
const chars = [...ENTRY].length;

if (chars < GATE.minChars || ENTRY.trim().length === 0) {
  throw new Error("gate failed: blank entry");
}
if (chars > GATE.maxChars || ENTRY.includes("\n")) {
  throw new Error(`gate failed: ${chars} chars, one line only`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${chars} chars`);
