// One Line: The Funniest Excuse for Being Late to Work
// Writes a single excuse (max 160 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late, my alarm declared war, I negotiated a ceasefire, and my bed granted me asylum.";

// The bounty allows one line of at most 160 characters, so fail loudly
// rather than ship an entry the judge would have to truncate.
if (excuse.length < 1 || excuse.length > 160) {
  throw new Error(
    `Excuse must be 1-160 characters, got ${excuse.length}: ${excuse}`,
  );
}
if (excuse.includes("\n")) {
  throw new Error("Excuse must be a single line, no newlines allowed.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
