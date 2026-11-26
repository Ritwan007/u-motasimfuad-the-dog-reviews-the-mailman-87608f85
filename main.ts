// Entry for make.fun competition "The Dog Reviews the Mailman"
// (u-motasimfuad-the-dog-reviews-the-mailman-87608f85).
// Writes a single one-line review (<=200 chars) to /output/entry.txt.
// Revised: fail loudly instead of writing an entry that would fail the gate.
// Revised again: name the output path once, so the gate check and the write
// cannot drift apart if the path ever changes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Five stars. He comes every day, I bark, he leaves. I have never lost a single mailman.";

const OUTPUT_FILE = "/output/entry.txt";

const MAX_CHARS = 200; // the competition's gate cap

const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`Line is ${length} characters; the gate requires 1-${MAX_CHARS} non-blank characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
console.log(`Wrote ${length} characters to ${OUTPUT_FILE}`);
