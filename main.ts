import { mkdirSync, writeFileSync } from "node:fs";

// The Midnight Toast Recipe Contest — one short recipe, 1–600 chars.
// One slice of white bread, four pantry staples only: butter, sugar,
// instant coffee, cocoa. The twist is tiramisu at midnight: coffee butter
// on hot toast, eaten standing in the fridge light at 12:47 a.m. — the
// coffee keeps you up, the toast is why you got up.
const RECIPE =
  "Midnight tiramisu toast, 12:47 a.m. Toast one thick slice of white bread until the edges turn dark gold. Mash 1 tablespoon soft butter with 1 teaspoon sugar, then stir in 1 teaspoon instant coffee dissolved in 1 teaspoon hot water. Spread the coffee butter thick over the hot toast, dust with cocoa, and eat it standing in the fridge light before the butter melts off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");

// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226: second in-session edit; entry unchanged, output identical.
