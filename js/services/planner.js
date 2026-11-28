// The weekly plan. Each slot is saved as "Monday|Lunch" with a short meal summary.
import { readJson, writeJson } from "../utils/storage.js";

const KEY = "mealPlan";
let plan = readJson(KEY, {});

export function slotKey(day, slot) {
    return day + "|" + slot;
}

export function getPlan() {
    return plan;
}

export function setMeal(day, slot, meal) {
    plan[slotKey(day, slot)] = { id: meal.id, name: meal.name, thumb: meal.thumb };
    writeJson(KEY, plan);
}

export function removeMeal(day, slot) {
    delete plan[slotKey(day, slot)];
    writeJson(KEY, plan);
}

export function clearPlan() {
    plan = {};
    writeJson(KEY, plan);
}

// One id for every planned slot, so a meal planned twice appears twice.
export function plannedIds() {
    return Object.values(plan).map((m) => m.id);
}