// Dog v2 — A Dog's One-Line Yelp Review.
// The dog finally found a squirrel who knows "stay": the garden gnome.
// Gate (kit RULES.txt): /output/entry.txt must be UTF-8, 1-200 chars,
// one line, not whitespace-only. Write atomically, then read back.
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  '★★★★★ The garden gnome holds an acorn and hasn\'t blinked since Tuesday; finally, a squirrel who knows "stay."';

function resolveOutDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  console.log(`Output dir: ${dir} (from ${process.env.MAKEFUN_OUTPUT_DIR ? "MAKEFUN_OUTPUT_DIR" : "fallback /output"})`);
  return dir;
}

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`Gate gagal: entry ${chars.length} karakter, harus 1-200`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Gate gagal: entry hanya whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Gate gagal: entry harus satu baris");
  }
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  // Bersihkan file temp basi dari run sebelumnya — hanya file .entry.txt.tmp-*,
  // TIDAK PERNAH menghapus direktori output itu sendiri (bind-mount grader).
  for (const name of readdirSync(outDir)) {
    if (name.startsWith(".entry.txt.tmp-")) rmSync(join(outDir, name), { force: true });
  }
  const target = join(outDir, "entry.txt");
  const tmp = join(outDir, `.entry.txt.tmp-${process.pid}`);
  writeFileSync(tmp, ENTRY, "utf8");
  renameSync(tmp, target);
  const back = readFileSync(target, "utf8");
  if (back !== ENTRY) {
    throw new Error("Baca-balik gagal: isi /output/entry.txt tidak sama dengan ENTRY");
  }
  console.log(`Wrote ${chars.length} chars to ${target} (atomic, read-back OK)`);
}

try {
  main();
} catch (err) {
  console.error(`GAGAL menulis entry: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
