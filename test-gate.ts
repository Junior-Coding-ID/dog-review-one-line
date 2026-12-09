// test-gate.ts — local gate check for the dog-review entry.
// Runs main.ts with Node, then verifies /output/entry.txt:
// exact match to the locked review, 1-200 chars, one line, valid UTF-8.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const EXPECTED =
  "★★★★★ The Persian rug has unbeatable paw traction; I bolted across the whole hardwood floor just to return my breakfast here.";

const failures: string[] = [];

try {
  execFileSync("node", ["main.ts"], { stdio: "inherit" });
} catch {
  failures.push("main.ts exited non-zero");
}

let entry = "";
try {
  entry = readFileSync("/output/entry.txt", "utf8");
} catch {
  failures.push("/output/entry.txt was not created");
}

if (entry !== EXPECTED) failures.push("entry.txt differs from the locked review");
if (entry.length < 1 || entry.length > 200) failures.push(`length ${entry.length} outside 1-200`);
if (entry.includes("\n")) failures.push("entry is not a single line");
if (entry.trim().length === 0) failures.push("entry is only whitespace");

if (failures.length > 0) {
  console.error("TEST-GATE FAIL:");
  for (const f of failures) console.error(` - ${f}`);
  process.exit(1);
}
console.log(`TEST-GATE PASS: entry.txt is exactly the locked review (${entry.length} chars, 1 line)`);
