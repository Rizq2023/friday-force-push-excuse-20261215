// The losing commits were not deleted from the story; they got promoted.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I force-pushed main, sorry. Your commits kept contradicting each other, so I promoted the confident one. The others now approve pull requests.";

if (line.length < 1 || line.length > 200) throw new Error("entry length outside 1-200");
if (line.includes("\n")) throw new Error("entry must stay on one line");
// Whitespace hygiene: a force-push excuse should not smuggle stray spaces.
if (line !== line.trim()) throw new Error("leading or trailing whitespace");
if (/ {2,}/.test(line)) throw new Error("double space inside entry");
if (/\t/.test(line)) throw new Error("tab inside entry");
// Mechanism guards: the joke needs the push, the conflict, and the promotion.
for (const needed of ["force-pushed main", "contradicting", "approve pull requests"]) {
  if (!line.includes(needed)) throw new Error(`mechanism missing: ${needed}`);
}
// The apology must stay faint: present once, never grovelling.
const apologies = line.toLowerCase().split("sorry").length - 1;
if (apologies !== 1) throw new Error("exactly one faint apology expected");
// Short sentences carry the timing; keep at least three beats.
const beats = line.split(". ").filter(Boolean);
if (beats.length < 3) throw new Error("expected three short beats");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8").trimEnd();
if (back !== line) throw new Error("read-back mismatch");
console.log(`wrote ${line.length} chars`);
