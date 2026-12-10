// The Robots Moved In — one-line joke entry for make.fun.
//
// The joke is built on a chore everyone with a dishwasher already knows:
// scraping and rinsing every plate before the machine will "wash" it. The
// robot appliance was supposed to take that job off my hands. Instead of
// doing the work, it took a promotion — it supervises, and I still do the
// scraping, now to its standard. That reversal (the takeover is a promotion
// for the robot, not a relief for me) is the twist, and it only works for
// this specific gadget and this specific routine.
//
// Angles considered and dropped:
// - A vacuum leaving dirt at my feet like a cat with a dead mouse: the cat
//   is the funny part, and the vacuum-with-opinions beat is well worn.
// - A fridge locking the cheese drawer for my diet: a familiar template.
// - A thermostat heating the empty house: passive, no reversal.
// - A doorbell roasting my social life: not a chore being taken over.
// - A washing machine locking its door "to think": a mood, not a twist.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My dishwasher refuses to start until I've scraped every plate properly \u2014 the robot didn't take over my chore, it promoted itself to supervising me doing it.";

// Gate self-checks: UTF-8 text, 1-240 characters, not only whitespace,
// exactly one line, and the two key phrases the joke turns on.
const chars = [...line].length;
if (chars < 1 || chars > 240) {
  throw new Error(`line must be 1-240 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
for (const phrase of ["scraped every plate", "promoted itself"]) {
  if (!line.includes(phrase)) {
    throw new Error(`line is missing key phrase: ${phrase}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${chars} characters, ${Buffer.byteLength(line, "utf8")} bytes`);
