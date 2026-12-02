import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest one-line excuse for missing the morning standup.
// A smart fridge that locks the kitchen until you meal-prep, and a
// negotiation with an appliance over your own breakfast — concrete,
// unexpected, and it lands in a single breath.
const entry =
  "My smart fridge locked the kitchen until I meal-prepped, so I missed standup negotiating with an appliance over my own breakfast.";

// Gate: the sealed scorer only accepts entry.txt of 1-180 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 180 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-180 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
