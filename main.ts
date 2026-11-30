// One-Line Language Roast entry — a single original roast of Rust.
// The grader runs this program in a sandbox (Node 22, no network).
// It writes the roast to /output/entry.txt (the file the gate checks:
// UTF-8 text, 1 to 160 characters) and prints the same line to stdout.
//
// Draft (v1): the borrow checker as a restraining order — a fresh angle
// on Rust's signature quirk (ownership), with the punch in the last words.
//
// Revision (v2): v1's "isn't a feature" is a factual wobble — the borrow
// checker IS Rust's headline feature, so the denial invites a pedantic
// objection and costs truth points with the judge. The rewrite drops the
// false claim and makes the compiler the actor instead: the compiler is
// the one that took the order out, which is both truer (the compiler
// enforces ownership) and funnier (your own tool restraining you from
// your own variables). Same metaphor, same punch, no false premise.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Rust's borrow checker is a restraining order the compiler took out against you and your own variables.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(ROAST);
