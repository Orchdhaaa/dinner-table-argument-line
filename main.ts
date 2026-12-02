import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Salt is the only seasoning that matters, and every spice rack is just a museum of good intentions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = ENTRY.trim();

if (entry.length < 1 || entry.length > 180) {
  console.error(`entry is ${entry.length} characters, must be 1-180`);
  process.exit(1);
}

if (/[\r\n]/.test(entry)) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(
  `wrote ${entry.length} characters (${Buffer.byteLength(entry, "utf8")} bytes) to ${join(outDir, "entry.txt")}`,
);
