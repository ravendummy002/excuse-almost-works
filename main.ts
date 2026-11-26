// The Excuse That Almost Works — one line, an excuse that
// almost worked. make.fun entry for
// u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5.
// Writes the excuse, one line, to /output/entry.txt.
//
// The excuse almost works because it escalates perfectly: the
// dog ate the homework, then the homework ate the dog, and now
// the dog's lawyer is involved. The excuse fails only when a
// lawyer enters the story — lawyers ruin every excuse.

import * as fs from "node:fs";

const excuse =
  "My excuse almost worked: the dog ate my homework, then the homework ate it back, and now the dog's lawyer is involved.";

const TOP = 140;

if (excuse.length < 1 || excuse.length > TOP) {
  throw new Error(`excuse must be 1-${TOP} characters; got ${excuse.length}`);
}
const parts = excuse.split("\n");
if (parts.length !== 1 || excuse.trim().length === 0) {
  throw new Error("excuse must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote /output/entry.txt (${excuse.length} characters)`);
console.log(excuse);
