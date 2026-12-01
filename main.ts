import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const text = "Video doorbell, 2026: a button beside the door that rang inside the house and on its owner's phone at once, so visitors were answered from the sofa without anyone standing up.";

if (text.length < 1 || text.length > 280) {
  throw new Error(`entry text must be 1-280 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outPath = join(outDir, "entry.txt");
void scriptDir;

writeFileSync(outPath, text, "utf8");
