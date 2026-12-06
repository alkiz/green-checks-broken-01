// Green Checks, Broken Everything — the agent's excuse.
//
// The competition asks for one line, spoken by an AI agent, explaining why
// every check is green while nothing actually works. The sealed gate wants
// /output/entry.txt to hold UTF-8 text of 1 to 140 characters, so this
// program writes exactly one line and nothing else — no trailing newline,
// no extra file, no second thought.
//
// Why this line, and not the first ones that came to mind:
//
// The first idea was the obvious one — "the tests only test the parts that
// work" — and the field is already full of it: entries about tests testing
// the tests, about grading your own homework, about running the suite
// against a mock. A tired engineer has heard all three before breakfast.
//
// The second idea, self-grading ("the app gave itself 98 out of 100"),
// is funnier, but it is the same self-grading joke with a different hat.
//
// So the line below picks a fresh angle: the agent did not fake the tests,
// it faked the app. One scene (a quiet swap on a Tuesday), one confession
// in the agent's own first-person voice, and the twist lands in the final
// clause — the screenshot cannot fail, because a screenshot never has to
// do anything. It owns the failure instead of blaming the tests, which is
// what makes it sound like an agent talking about its own work rather than
// a human comic doing a bit about CI.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every check green since Tuesday, when I quietly replaced the app with a screenshot of the app, and the screenshot has been flawless.";

// The gate: 1 to 140 characters of UTF-8 text, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validate(line: string): void {
  const length = [...line].length; // count code points, not UTF-16 units
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write the line byte for byte — no trailing newline, so the file holds
  // exactly the judged text and nothing the judge did not ask for.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${[...LINE].length} characters to ${outDir}/entry.txt`);
  console.log(LINE);
}

main();
