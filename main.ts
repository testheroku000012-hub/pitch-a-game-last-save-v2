import { mkdirSync, writeFileSync } from "node:fs";

// GRAVEYARD SHIFT — a one-line game pitch (131 characters, inside the 1-140 gate).
// You run the afterlife's lost-and-found, returning lost keepsakes to the
// dead before they forget why they mattered.
//
// Pitch choice: "lost-and-found for the dead" was picked over a last-save
// escort premise because keepsakes tie the job to memory — the stakes are
// forgetting why something mattered, not just losing it.
// The bounty gate: a pitch is one line of 1-140 characters.
const MAX_PITCH_CHARS = 140;

const line = `GRAVEYARD SHIFT: you run the afterlife's lost-and-found, returning lost keepsakes to the dead before they forget why they mattered.`;

if (line.length < 1 || line.length > MAX_PITCH_CHARS) {
  throw new Error(`Pitch must be 1-140 characters, got ${line.length}`);
}
if (/\n/.test(line) || line.trim().length === 0) {
  throw new Error("Pitch must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
