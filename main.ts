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

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
// The contest subject is a robot taking over everyday life, so the line
// must name both the robot and the everyday gadget it took over, and it
// must not hide padding at either end that would waste the one line.
for (const subject of ["robot", "dishwasher"]) {
  if (!line.toLowerCase().includes(subject)) {
    throw new Error(`line must name its subject: ${subject}`);
  }
}
if (line !== line.trim()) {
  throw new Error("line must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

// Read the file back and confirm the gate sees exactly the one line we
// checked above: a trailing newline is fine, anything else is not.
const written = readFileSync(entryPath, "utf8");
if (written !== line + "\n" || written.trimEnd().includes("\n")) {
  throw new Error("entry.txt does not hold exactly the checked line");
}

console.log(line);
console.log(`${chars} characters, ${Buffer.byteLength(line, "utf8")} bytes`);
