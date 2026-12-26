// One-Line Cheeseburger Recipe — make.fun entry generator.
// Writes the one-line recipe to entry.txt and prints JSON.
// No dependencies. Run with Node.js 22.6+ (type stripping handles .ts):
//   node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Revised for fast-food specificity: beef-fat-toasted bun, crisp smashed
// edges, American cheese, and the 60-second wrap that steams it all together.
const entry =
  "Toast bun in beef fat, smash salted patty thin till edges crisp, melt American cheese, add pickles, diced onion, ketchup, mustard; wrap 60s to steam.";

const MAX_CHARACTERS = 160;
if (entry.length === 0 || entry.length > MAX_CHARACTERS) {
  throw new Error(`Entry must be 1-${MAX_CHARACTERS} characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.trim() !== entry) {
  throw new Error("Entry must be trimmed");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
