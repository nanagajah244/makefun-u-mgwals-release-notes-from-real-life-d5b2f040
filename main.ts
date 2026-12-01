// Release Notes From Real Life — one brutally honest changelog line.
// Writes exactly one line to /output/entry.txt (UTF-8, no trailing newline).
// Mirrors the sealed gate: 1-160 chars, non-whitespace, single line.
// Deterministic: no Date, no random, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v1.4.0: Charger cable now works at exactly one angle. That angle has moved.";
const OUTPUT_PATH = "/output/entry.txt";

// Mirror of the sealed gate: 1-160 chars (UTF-8), non-whitespace, single line.
function validateEntry(entry: string): void {
  const charCount = [...entry].length;
  if (charCount < 1 || charCount > 160) {
    throw new Error(`entry must be 1-160 chars, got ${charCount}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (Buffer.byteLength(entry, "utf8") > 160) {
    throw new Error("entry must fit in 160 UTF-8 bytes");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
