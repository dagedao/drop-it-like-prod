// Drop It Like It's Prod — make.fun entry (program/v1).
// Copies entry.txt to /output/entry.txt and exits immediately.
// The gate only accepts 1-280 characters, so refuse to write a bad line.
// Validation trims the trailing newline first: the line itself, not the
// file's final newline, is what the judge reads and the gate counts.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trimEnd();
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`Line must be 1-280 non-blank characters, got ${line.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`Wrote ${line.length} characters to ${join(outDir, "entry.txt")}:`);
console.log(line);
