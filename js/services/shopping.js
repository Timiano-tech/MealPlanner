// Merge planned ingredients.

export function buildShoppingList(meals) {
    const map = new Map();
    meals.forEach((meal) => {
        meal.ingredients.forEach(({ name, measure }) => {
            const key = name.toLowerCase();
            if (!map.has(key)) map.set(key, { name, measures: [] });
            if (measure) map.get(key).measures.push(measure);
        });
    });
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}
