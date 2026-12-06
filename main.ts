// Quantum One-Liner Sprint — one funny line, spoken by a quantum computer.
//
// The program writes exactly one line (at most 280 characters) to
// /output/entry.txt. The line is a constant: no clock, no randomness,
// no input, so every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Qubit 7 decohered at 14:03. Cat status: alive and dead. Ticket closed: cannot reproduce.";

// The gate allows 1-280 characters: refuse to write anything outside it,
// so a future edit to the line can never silently produce an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
