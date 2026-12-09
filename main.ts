// Entry program for the make.fun bounty "One Line, One Whole Story".
//
// The entire story is a single sentence stored below as a constant.
// Running this program writes that sentence (plus one trailing newline)
// to entry.txt inside the directory given by MAKEFUN_OUTPUT_DIR, or
// /output when the variable is not set. Nothing about the output
// depends on time, environment, or input, so repeated runs are
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY_LINE =
  "She married the lighthouse keeper for the view, buried him by spring, and kept the light burning for forty years - not for the ships, but so no one would ever see her dig.";

function chosenOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  const dir = chosenOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), STORY_LINE + "\n", "utf8");
}

main();
