// Quantum One-Liner Sprint — writes one quantum one-liner to /output/entry.txt.
// Deterministic: no Date, no randomness, no input. Same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Qubit 7 decohered at 03:14:07. It was both the correct answer and a rounding error, so I filed it under 'observed' and moved on.";

// The gate allows 1-280 characters: refuse to write anything outside it,
// so a future edit to the line can never silently produce an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
