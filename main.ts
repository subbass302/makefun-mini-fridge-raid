import { mkdirSync, writeFileSync } from "node:fs";

const entry = `One-Pan Fridge-Raid Protein Scramble

Ingredients (1 serving): 3 eggs; 100g Greek yogurt; 1 slice bread; 80g frozen mixed veg; 30g grated cheese; pinch of salt, pepper, smoked paprika.

1. Toast the bread. Tip the frozen veg into a hot nonstick pan with a splash of water; cook 3 minutes until the water is gone.
2. Whisk the eggs with salt, pepper and paprika. Pour over the veg and stir gently for 2-3 minutes until just set and glossy.
3. Take the pan off the heat, fold in the cheese, and spoon everything over the toast.
4. Dollop the yogurt on top like sour cream. Eat straight away.

Protein: about 32g per serving. One pan, one hob, ten minutes — and the fridge looks tidier than your desk.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
