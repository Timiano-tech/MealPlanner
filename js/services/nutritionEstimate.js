// Estimates the nutrition of a recipe from Open Food Facts data.
// Only ingredients with a weight (such as 200g) can be added to the total.
import { getPer100g, isCached } from "../api/nutrition.js";
import { parseGrams } from "./measures.js";
import { MAX_NUTRITION_LOOKUPS, OFF_DELAY_MS } from "../config.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function estimateRecipe(meal, onProgress) {
    const items = meal.ingredients.slice(0, MAX_NUTRITION_LOOKUPS);
    const rows = [];
    let limited = false;

    for (let i = 0; i < items.length; i += 1) {
        const { name, measure } = items[i];
        onProgress(i + 1, items.length, name);

        let per100 = null;
        let status = "ok";

        if (limited) {
            status = "limited";
        } else {
            try {
                const wasCached = isCached(name);
                per100 = await getPer100g(name);
                if (!wasCached && i < items.length - 1) await sleep(OFF_DELAY_MS);
            } catch (error) {
                limited = true;
                status = "limited";
            }
        }
        if (status === "ok" && !per100) status = "missing";

        rows.push({ name, measure, grams: parseGrams(measure), per100, status });
    }

    const totals = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
    let counted = 0;
    rows.forEach((r) => {
        if (r.per100 && r.grams) {
            counted += 1;
            const factor = r.grams / 100;
            totals.kcal += r.per100.kcal * factor;
            totals.protein += r.per100.protein * factor;
            totals.carbs += r.per100.carbs * factor;
            totals.fat += r.per100.fat * factor;
        }
    });

    return { rows, totals, counted, looked: items.length, all: meal.ingredients.length, limited };
}
