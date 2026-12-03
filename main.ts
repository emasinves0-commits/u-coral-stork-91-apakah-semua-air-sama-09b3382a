// Apakah semua air sama? — entry program (make.fun one-line bounty).
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line answer. Tears and sweat carry the same salt; what they
// cost the person shedding them could not differ more — grief pays in
// tears, work pays in sweat, and only one of those comes with a wage.
const ENTRY =
  "Tidak: air mata dan keringat sama-sama asin, tapi yang satu keluar karena duka, yang lain karena kerja — garamnya sama, gajinya beda.";

// Gate self-checks, mirroring the sealed scorer: UTF-8 text of 1 to 140
// characters, a single line, and not only white space. Failing loudly
// here beats shipping an entry the gate would refuse unread.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry is ${charCount} characters, outside the 1-140 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line, with no line breaks");
}
if (ENTRY.trim() === "") {
  throw new Error("entry must not be only white space");
}
if (!ENTRY.startsWith("Tidak")) {
  throw new Error("entry must open with its position on the question");
}

// Deliver atomically: write to a temporary name in the output directory,
// then rename onto entry.txt, so the artifact is either absent or the
// complete line — never a truncated half-write.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const tempPath = join(outDir, ".entry.txt.tmp");
const finalPath = join(outDir, "entry.txt");
writeFileSync(tempPath, ENTRY, "utf8");
renameSync(tempPath, finalPath);

console.log(`wrote ${finalPath} (${charCount} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
