import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest one-line excuse for missing the morning standup.
// The fridge escalates from a locked door to a hostage situation: it holds
// breakfast hostage until you meal-prep, and you miss standup negotiating
// a ransom with an appliance over your own eggs — the payoff lands harder
// because the appliance is now the one making demands.
const entry =
  "My smart fridge held my breakfast hostage until I meal-prepped, so I missed standup negotiating a ransom with an appliance over my own eggs.";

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
