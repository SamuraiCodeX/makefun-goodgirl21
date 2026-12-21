// Kitchen perfumery, Good Girl-inspired: bright almond/coffee opening,
// white-floral heart, warm tonka-cacao-vanilla base. Grams are for a
// beginner-friendly 10 g concentrate diluted to roughly 15% strength.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;
const REQUIRED_NOTES = [
  "almond",
  "coffee",
  "tuberose",
  "jasmine sambac",
  "tonka bean",
  "cacao",
  "vanilla",
] as const;

const recipeLines: string[] = [
  "Good Girl-inspired kitchen perfume — 10g concentrate at ~15% in 57g perfumer's alcohol (carrier, not a note).",
  "Weigh: almond oil 1.2g, coffee absolute 1.0g, tuberose absolute 2.2g, jasmine sambac absolute 2.0g, tonka bean absolute 1.6g, cacao absolute 1.0g, vanilla absolute 1.0g.",
  "1) Into a clean glass vial add tuberose + jasmine sambac first, then almond + coffee, finally tonka + cacao + vanilla; swirl 2 minutes, seal, rest 48 hours so the florals marry.",
  "2) Pour in the alcohol slowly, cap, shake 30 seconds. Macerate in a dark, cool cupboard 4 weeks: shake daily in week 1, then once a week.",
  "3) Chill overnight, coffee-filter into a spray bottle, cure 1 final week before wearing; label with the date and ingredients, and test on a blotter before skin.",
  "Safety: patch-test 1 drop on the inner elbow and wait 24 hours; stop if red, itchy, or burning. Flammable — keep from heat, eyes, broken skin, children, and pets; external use only, never ingest.",
];

function validate(lines: string[]): string {
  const text = lines.join("\n").trim();
  if (text.length > LIMIT) {
    throw new Error(`recipe is ${text.length} chars, limit is ${LIMIT}`);
  }
  const lower = text.toLowerCase();
  for (const note of REQUIRED_NOTES) {
    if (!lower.includes(note)) throw new Error(`missing required note: ${note}`);
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), validate(recipeLines) + "\n", "utf8");
