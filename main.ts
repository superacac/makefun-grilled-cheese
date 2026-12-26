import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence = "Spread 1 tbsp butter on the outsides of two 1/2-inch sourdough slices, sandwich 2 oz grated sharp cheddar, then pan-fry on low 4-5 min per side until golden and melted, covering only the first 2 min.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
