// Nutrition per 100 g.
// Cache results.
import { getJson } from "./http.js";
import { readJson, writeJson } from "../utils/storage.js";
import { OFF_TIMEOUT_MS } from "../config.js";

const CACHE_KEY = "nutritionCache";

function round(value) {
    return Math.round((Number(value) || 0) * 10) / 10;
}

// Pick best product match.
export function pickBest(hits, term) {
    const usable = hits.filter((p) => p.nutriments && typeof p.nutriments["energy-kcal_100g"] === "number");
    const firstWord = term.split(" ")[0];
    const nameOf = (p) => (p.product_name || "").toLowerCase();
    const match = usable.find((p) => nameOf(p).includes(term)) ||
        usable.find((p) => nameOf(p).includes(firstWord)) ||
        usable[0];
    if (!match) return null;

    const n = match.nutriments;
    return {
        product: match.product_name || "Unnamed product",
        kcal: round(n["energy-kcal_100g"]),
        protein: round(n["proteins_100g"]),
        carbs: round(n["carbohydrates_100g"]),
        fat: round(n["fat_100g"]),
        sugars: round(n["sugars_100g"]),
    };
}

export function isCached(ingredient) {
    return ingredient.toLowerCase() in readJson(CACHE_KEY, {});
}

// Return null if none found.
export async function getPer100g(ingredient) {
    const term = ingredient.toLowerCase();
    const cache = readJson(CACHE_KEY, {});
    if (term in cache) return cache[term];

    // CORS search endpoint.
    const url = "https://search.openfoodfacts.org/search?q=" + encodeURIComponent(term) +
        "&page_size=12&fields=product_name,nutriments";
    const data = await getJson(url, OFF_TIMEOUT_MS);

    const result = pickBest(data.hits || [], term);
    cache[term] = result;
    writeJson(CACHE_KEY, cache);
    return result;
}
