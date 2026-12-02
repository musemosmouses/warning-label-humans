import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line honest warning label for the box of a human being. Final line.
const entry =
  "WARNING: Runs on coffee, Wi-Fi, and validation; overheats when ignored; may restart friendships without warning; contents settle during adulthood.";

// The gate allows 1-180 characters and at most 25 words; this label is 146 characters, 19 words. Write it out.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
