// Test gate Dog v2: jalankan main.ts, verifikasi /output/entry.txt.
// Dijalankan: MAKEFUN_OUTPUT_DIR=<dir> node test-gate.ts
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const EXPECTED =
  '★★★★★ The garden gnome holds an acorn and hasn\'t blinked since Tuesday; finally, a squirrel who knows "stay."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("FAIL: set MAKEFUN_OUTPUT_DIR dulu");
  process.exit(1);
}

execFileSync(process.execPath, ["main.ts"], {
  stdio: "inherit",
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
});

const got = readFileSync(join(outDir, "entry.txt"), "utf8");
const chars = [...got];
let ok = true;
function check(name: string, pass: boolean, detail = ""): void {
  console.log(`${pass ? "PASS" : "FAIL"}: ${name}${detail ? ` (${detail})` : ""}`);
  if (!pass) ok = false;
}
check("isi sama persis dengan FINAL LOCK", got === EXPECTED);
check("1-200 karakter", chars.length >= 1 && chars.length <= 200, `${chars.length} kar`);
check("satu baris", !got.includes("\n") && !got.includes("\r"));
check("bukan whitespace-only", got.trim().length > 0);
check("UTF-8 valid (round-trip)", Buffer.from(got, "utf8").toString("utf8") === got);
console.log(ok ? "TEST-GATE: PASS" : "TEST-GATE: FAIL");
process.exit(ok ? 0 : 1);
