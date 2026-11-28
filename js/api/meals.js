// TheMealDB: recipes, categories and ingredients. The key 1 is the free public test key.
import { getJson } from "./http.js";

const BASE = "https://www.themealdb.com/api/json/v1/1";
const mealCache = new Map();

// TheMealDB stores each ingredient in numbered fields. This turns them into one clean list.
export function normalizeMeal(raw) {
    const ingredients = [];
    for (let i = 1; i <= 20; i += 1) {
        const name = (raw["strIngredient" + i] || "").trim();
        const measure = (raw["strMeasure" + i] || "").trim();
        if (name) ingredients.push({ name, measure });
    }
    return {
        id: raw.idMeal,
        name: raw.strMeal,
        category: raw.strCategory || "",
        area: raw.strArea || "",
        thumb: raw.strMealThumb,
        instructions: raw.strInstructions || "",
        youtube: raw.strYoutube || "",
        ingredients,
    };
}

// Short version used for result cards and the planner
function summary(meal) {
    return { id: meal.id, name: meal.name, thumb: meal.thumb };
}

export async function searchMeals(name) {
    const data = await getJson(BASE + "/search.php?s=" + encodeURIComponent(name));
    const meals = (data.meals || []).map(normalizeMeal);
    meals.forEach((m) => mealCache.set(m.id, m));
    return meals.map(summary);
}

export async function filterByIngredient(ingredient) {
    const term = ingredient.trim().replace(/\s+/g, "_");
    const data = await getJson(BASE + "/filter.php?i=" + encodeURIComponent(term));
    return (data.meals || []).map((m) => ({ id: m.idMeal, name: m.strMeal, thumb: m.strMealThumb }));
}

export async function filterByCategory(category) {
    const data = await getJson(BASE + "/filter.php?c=" + encodeURIComponent(category));
    return (data.meals || []).map((m) => ({ id: m.idMeal, name: m.strMeal, thumb: m.strMealThumb }));
}

export async function getCategories() {
    const data = await getJson(BASE + "/list.php?c=list");
    return (data.meals || []).map((m) => m.strCategory);
}

export async function getMeal(id) {
    if (mealCache.has(id)) return mealCache.get(id);
    const data = await getJson(BASE + "/lookup.php?i=" + encodeURIComponent(id));
    if (!data.meals) throw new Error("Meal not found");
    const meal = normalizeMeal(data.meals[0]);
    mealCache.set(id, meal);
    return meal;
}
