import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One-line classic cheeseburger: bun, thin patty, American cheese,
// pickles, diced onion, ketchup and mustard, wrapped to steam.
// Revision r24-rework: salted patty, steam-melt wrap ending. Synced to entry.txt.
const entry =
  "Toast a soft bun; sear a salted 45g beef patty 90s a side, melt American cheese on it, stack pickles, diced onion, ketchup and mustard, wrap to steam-melt.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
for (const must of ["bun", "patty", "cheese", "pickles", "onion"]) {
  if (!entry.toLowerCase().includes(must)) {
    console.error(`recipe check failed: missing ${must}`);
    process.exit(1);
  }
}
if (entry.includes("  ") || !entry.includes("45g")) {
  console.error("form check failed: double space or patty weight missing");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
