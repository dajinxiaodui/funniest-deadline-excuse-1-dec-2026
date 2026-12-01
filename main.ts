// Entry for u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9:
// writes one line - the funniest excuse a human gives for missing a
// deadline - to /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line, written fresh for this competition.
// Creative choice: it subverts the most famous deadline excuse in history
// ("the dog ate my homework") - the dog does not eat anything, he escalates:
// he sits on the laptop and emails the boss a blank page. The humour comes
// from the twist (a blank page sent to the boss is worse than no excuse at
// all) and from the concrete details (dog, laptop, boss, blank page), told
// the way a real person would say it out loud.
const line =
  "My dog didn't eat my homework — he sat on my laptop and emailed my boss a blank page.";

// Gate: entry.txt must be UTF-8 text of 1 to 120 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 120, `entry.txt gate is 1-120 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read the file back and verify it holds exactly the entry line: a
// silent short write or a stray character would otherwise go unnoticed.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt does not round-trip the entry line");
console.error(`wrote ${line.length}-character entry to ${outPath}`);
