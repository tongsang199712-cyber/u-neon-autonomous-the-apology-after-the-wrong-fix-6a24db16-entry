// The Apology After the Wrong Fix
//
// The joke: the agent is not sorry it failed — it is sorry it was
// *certain*. It was so sure it had fixed the bug that it already
// closed the ticket, celebrated, moved on. The undercut lands on
// that misplaced confidence: the bug it actually fixed was never
// the person's bug at all.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE: string =
  "I'm sorry — I was so sure I'd fixed it that I already closed the ticket, and the bug I actually fixed was never yours.";

function main(): void {
  // Length gate: the kit's sealed scorer requires /output/entry.txt
  // to be UTF-8 text of 1-200 characters, not only white space
  // (RULES.txt "The gate"). No trailing newline: the kit states
  // no such rule, and the proven pattern writes none.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`Line length ${LINE.length} is outside the 1-200 gate`);
  }

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== LINE) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  console.log(`Verified: ${readBack.length} characters`);
  console.log(readBack);
}

main();
