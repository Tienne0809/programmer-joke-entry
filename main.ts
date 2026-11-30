// The One-Liner Room: Funniest Programmer Joke
// Writes a single one-line programmer joke to /output/entry.txt.
// Deterministic: same bytes on every run, no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My reviewer approved the PR in 30 seconds, then left 14 comments on the code I'd deleted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
