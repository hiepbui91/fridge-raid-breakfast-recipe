import { mkdirSync, writeFileSync } from "node:fs";

// Fridge Raid Breakfast: The $5 Student Recipe Contest — make.fun bounty
// u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.
// The program writes one original 10-minute, high-protein student breakfast
// recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.
const recipe = `One-Pan Cheesy Veggie Egg Scramble
Serves 1 · 10 minutes · about $1.40 · ~27g protein (eggs 12g, cheese 7g, yogurt 5g, bread 3g)

Ingredients
- 2 eggs
- 1 slice bread
- 1 handful (80g) frozen mixed veg
- 30g grated cheese
- 2 tbsp Greek yogurt
- 1 tsp butter or oil
- Salt, pepper, smoked paprika, chilli flakes

Steps
1. Melt the butter in a pan over medium heat; tip in the frozen veg and fry 3 minutes until hot and dry.
2. Beat the eggs with a pinch of salt, pepper and paprika, pour over the veg and stir gently for 2 minutes until just set.
3. Toast the bread. Fold the cheese through the eggs off the heat until melty.
4. Pile the scramble on the toast, top with yogurt and chilli flakes. Eat straight away.`;

// The gate requires 1–1000 UTF-8 characters, not only whitespace.
if ([...recipe].length < 1 || [...recipe].length > 1000 || recipe.trim().length === 0) {
  throw new Error("recipe fails the 1-1000 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
