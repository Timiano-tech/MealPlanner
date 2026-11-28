// Entry point: connects the API modules, the plan and the page.
import { searchMeals, filterByIngredient, filterByCategory, getCategories, getMeal } from "./api/meals.js";
import { getPlan, setMeal, removeMeal, clearPlan, plannedIds } from "./services/planner.js";
import { buildShoppingList } from "./services/shopping.js";
import { estimateRecipe } from "./services/nutritionEstimate.js";
import { renderRecipes } from "./ui/recipeList.js";
import { renderRecipe } from "./ui/recipeDetail.js";
import { renderPlanner } from "./ui/plannerView.js";
import { renderShopping } from "./ui/shoppingView.js";
import { renderNutrition } from "./ui/nutritionView.js";
import { readJson, writeJson } from "./utils/storage.js";
import { $, el } from "./utils/dom.js";

const dialog = $("recipeDialog");
let shoppingRun = 0;

// Recipe results

function setStatus(text) {
    $("status").textContent = text;
}

async function showMeals(loader) {
    setStatus("Loading recipes...");
    try {
        const meals = await loader();
        renderRecipes($("results"), meals, openMeal);
        setStatus(meals.length ? meals.length + " recipes found." : "No recipes found. Try another search.");
    } catch (error) {
        $("results").replaceChildren();
        setStatus("Could not load recipes. Check your connection and try again.");
    }
}

// Recipe dialog

async function openMeal(id) {
    try {
        const meal = await getMeal(id);
        renderRecipe(dialog, meal, {
            onAdd: (day, slot) => {
                setMeal(day, slot, meal);
                refreshPlanner();
                dialog.close();
                $("plannerSection").scrollIntoView({ behavior: "smooth" });
            },
            onEstimate: async (box, btn) => {
                btn.disabled = true;
                const progress = el("p", "Looking up ingredients...", "note");
                box.replaceChildren(progress);
                const estimate = await estimateRecipe(meal, (done, total, name) => {
                    progress.textContent = "Looking up " + name + " (" + done + " of " + total + ")...";
                });
                renderNutrition(box, estimate);
                btn.disabled = false;
            },
        });
        if (!dialog.open) dialog.showModal();
    } catch (error) {
        setStatus("Could not open that recipe. Please try again.");
    }
}

// Planner and shopping list

function refreshPlanner() {
    renderPlanner($("planner"), getPlan(), openMeal, (day, slot) => {
        removeMeal(day, slot);
        refreshPlanner();
    });
    refreshShopping();
}

async function refreshShopping() {
    const run = ++shoppingRun;
    const ids = plannedIds();
    const checked = readJson("shoppingChecked", []);

    if (ids.length === 0) {
        renderShopping($("shopping"), [], checked, () => { });
        return;
    }
    try {
        const meals = await Promise.all(ids.map(getMeal));
        if (run !== shoppingRun) return; // a newer update is already running
        renderShopping($("shopping"), buildShoppingList(meals), checked, (name, isChecked) => {
            const current = readJson("shoppingChecked", []).filter((n) => n !== name);
            if (isChecked) current.push(name);
            writeJson("shoppingChecked", current);
        });
    } catch (error) {
        $("shopping").replaceChildren(el("p", "Could not build the shopping list right now.", "note"));
    }
}

// Start up

async function init() {
    $("searchForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const term = $("searchInput").value.trim();
        $("categorySelect").value = "";
        if ($("searchMode").value === "ingredient") {
            showMeals(() => filterByIngredient(term));
        } else {
            showMeals(() => searchMeals(term));
        }
    });

    $("categorySelect").addEventListener("change", (e) => {
        if (e.target.value) showMeals(() => filterByCategory(e.target.value));
    });

    $("clearPlan").addEventListener("click", () => {
        clearPlan();
        refreshPlanner();
    });

    refreshPlanner();
    showMeals(() => searchMeals("chicken"));

    try {
        const categories = await getCategories();
        categories.forEach((c) => $("categorySelect").append(new Option(c, c)));
    } catch (error) {
        // The category list is optional, so the app still works without it.
    }
}

init();
