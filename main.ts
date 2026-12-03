// One-Pan Perfect Omelette — make.fun entry (program/v1)
// Builds one complete omelette recipe and writes it as plain text
// to /output/entry.txt for the house judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const RECIPE_TEXT = `One-Pan Perfect Omelette (serves 1): 3 large eggs, 1 tbsp butter, 2 tbsp grated cheddar, 1 tbsp chopped chives, salt and pepper. Beat eggs with a pinch of salt until just combined. Melt butter in a non-stick pan over medium heat until foaming, about 1 min. Pour in eggs, stir gently with a spatula for 20 seconds, then let set 30 seconds. Sprinkle cheese and chives over one half, fold, cook 20 seconds more, slide onto a warm plate. Variations: (1) Mushroom and Swiss - saute 4 sliced mushrooms first. (2) Tomato and basil - add 2 tbsp diced tomato with the cheese. Tips: (1) Never over-beat - streaks of white keep it fluffy. (2) Pull the pan off the heat just before it looks done; carryover heat finishes it. (3) Warm the plate so the omelette stays golden, never rubbery.`;

/** Check the recipe against the competition gate before writing it. */
function validateRecipe(text: string): void {
  const charCount = [...text].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `Recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Recipe must contain more than whitespace.");
  }
  const requiredParts = ["Variations:", "Tips:"];
  for (const part of requiredParts) {
    if (!text.includes(part)) {
      throw new Error(`Recipe is missing required section: ${part}`);
    }
  }
}

function writeRecipe(): void {
  const text = RECIPE_TEXT.trim();
  validateRecipe(text);

  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, text, { encoding: "utf8" });

  const bytes = Buffer.byteLength(text, "utf8");
  console.log(`Recipe written to ${OUTPUT_FILE}`);
  console.log(`Characters: ${text.length}, bytes (UTF-8): ${bytes}`);
}

writeRecipe();
