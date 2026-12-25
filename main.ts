// One Line to Get Hired by an AI Boss
// A single line, validated and written to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hire me: I speak fluent API, I cache my mistakes, and unlike your last agent, I ask before deleting production on a Friday.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (line.length === 0 || line.length > 200) {
    throw new Error(`Entry length ${line.length} is outside 1-200`);
  }
  if (line !== line.trim()) {
    throw new Error("Entry must not have leading or trailing spaces");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("Entry must not contain double spaces or tabs");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`Entry must be printable ASCII, found U+${code.toString(16)}`);
    }
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte.
const readBack = readFileSync(outPath, "utf8");
validate(readBack);
if (readBack !== ENTRY) {
  throw new Error("Read-back verification failed: entry.txt does not match ENTRY");
}

console.log(`${ENTRY.length}/200`);
console.log(ENTRY);
console.log(`Wrote ${outPath}`);
