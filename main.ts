// whole-story — entry program for the make.fun bounty
// "One Line, One Whole Story".
//
// The deliverable is one sentence that contains an entire story.
// This program keeps that sentence in a constant and, when run,
// writes it (with a single trailing newline) to a file named
// entry.txt inside the output directory. The directory comes from
// the MAKEFUN_OUTPUT_DIR environment variable; if that variable is
// unset or blank, /output is used instead. The output depends only
// on the constant below, so every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story itself: one line, one sentence, with a beginning, a
// middle, and a twist held back for the final clause.
const ENTRY_TEXT =
  "She married the lighthouse keeper for the view, buried him by spring, and kept the light burning for forty years - not for the ships, but so no one would ever see her dig.";

// Resolve where the entry file should land.
function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured.trim() !== "") {
    return configured;
  }
  return "/output";
}

// Write the story line to <output dir>/entry.txt, creating the
// directory first when it does not already exist.
function writeEntry(): void {
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT + "\n", { encoding: "utf8" });
}

writeEntry();
