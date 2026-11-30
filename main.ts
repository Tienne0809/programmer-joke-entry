// The One-Liner Room: Funniest Programmer Joke
// Writes a single one-line programmer joke to /output/entry.txt.
// Deterministic: same bytes on every run, no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The reviewer approved my PR in 30 seconds flat, then left 14 comments — every single one on code I'd already deleted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
