// By 3 PM the morning coffee is a memory and the empty cup knows
// it. If it could text, it would not send a polite reminder; it
// would send the oldest late-night message there is, fully aware
// that the answer is yes and the refill is already being planned.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_LENGTH = 160;

const line =
  "'u up?' — your empty coffee cup at 3 PM, already knowing the answer.";

// Guard: the entry must be exactly one line.
if (line.includes("\n") || line.includes("\r")) {
  console.error("Entry must not contain a newline.");
  process.exit(1);
}

// Guard: keep the entry within the length limit, so the text
// stays a single breath rather than a speech.
if (line.length > MAX_ENTRY_LENGTH) {
  console.error(`Entry must be at most ${MAX_ENTRY_LENGTH} characters.`);
  process.exit(1);
}

console.log(line);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : process.cwd());

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
