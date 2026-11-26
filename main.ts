// danu-uh-oh-r3 — "The Agent's Uh-Oh" (Round 3)
// The one word an AI agent says when it realises it has no idea:
// it stops pretending to know and punts the problem down the road.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Punting";

// The bounty gate: exactly one word, at most 99 characters.
// Whitespace splitting keeps the check honest about the one-word rule.
const WORDS = ENTRY.trim().split(/\s+/);
if (WORDS.length !== 1) {
  throw new Error(`Entry must be exactly one word, got ${WORDS.length}.`);
}
if (ENTRY.length > 99) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, over the 99-character limit.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
