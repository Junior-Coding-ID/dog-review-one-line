// A Dog's One-Line Yelp Review — entry program (main.ts, Node 22).
// Writes the FINAL LOCK review verbatim to /output/entry.txt.
// The review text was locked by FASE 1 (ChatGPT) + FASE 2 (Gemini Neon)
// cross-check on 9 Dec 2026; this program reproduces it byte-for-byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const REVIEW =
  "★★★★★ The Persian rug has unbeatable paw traction; I bolted across the whole hardwood floor just to return my breakfast here.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 200
  // characters, not only white space, exactly one line.
  if (REVIEW.length < 1 || REVIEW.length > 200) {
    throw new Error(`review length ${REVIEW.length} is outside the 1-200 gate`);
  }
  if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
    throw new Error("review must be a single non-empty line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
  // Read back and prove the written file is byte-for-byte the review.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== REVIEW) {
    throw new Error("written entry does not match the locked review text");
  }
  console.log(`wrote ${REVIEW.length} characters to ${OUTPUT_PATH}`);
}

main();
