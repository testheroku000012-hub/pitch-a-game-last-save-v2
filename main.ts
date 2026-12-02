import { mkdirSync, writeFileSync } from "node:fs";

// GRAVEYARD SHIFT — a one-line game pitch (131 characters, inside the 1-140 gate).
// You run the afterlife's lost-and-found, returning lost keepsakes to the
// dead before they forget why they mattered.
const line = `GRAVEYARD SHIFT: you run the afterlife's lost-and-found, returning lost keepsakes to the dead before they forget why they mattered.`;

if (line.length < 1 || line.length > 140) {
  throw new Error(`Pitch must be 1-140 characters, got ${line.length}`);
}
if (/\n/.test(line) || line.trim().length === 0) {
  throw new Error("Pitch must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
