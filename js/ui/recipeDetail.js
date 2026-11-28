import { el, button, clear } from "../utils/dom.js";
import { DAYS, SLOTS } from "../config.js";

function makeSelect(options) {
    const select = document.createElement("select");
    options.forEach((o) => select.append(new Option(o, o)));
    return select;
}

// Fills the dialog with one recipe. Returns the box where the nutrition table will appear.
export function renderRecipe(dialog, meal, handlers) {
    clear(dialog);
    const sheet = el("div", undefined, "sheet");
    dialog.append(sheet);

    const top = el("div", undefined, "sheetHead");
    top.append(el("h2", meal.name, "sheetTitle"), button("Close ✕", () => dialog.close(), "sheetClose"));
    sheet.append(top);

    const meta = [meal.category, meal.area].filter(Boolean).join("  /  ");
    if (meta) sheet.append(el("p", meta, "sheetMeta"));

    const img = document.createElement("img");
    img.src = meal.thumb;
    img.alt = meal.name;
    img.className = "detailPhoto";
    sheet.append(img);

    // Add to plan controls
    const daySelect = makeSelect(DAYS);
    const slotSelect = makeSelect(SLOTS);
    const addRow = el("div", undefined, "addRow");
    addRow.append(
        el("span", "Add to", "note"),
        daySelect,
        slotSelect,
        button("Add to plan →", () => handlers.onAdd(daySelect.value, slotSelect.value), "solidButton")
    );
    sheet.append(addRow);

    // Ingredients
    sheet.append(el("h3", "Ingredients"));
    const list = el("ul", undefined, "ingredientList");
    meal.ingredients.forEach((i) => list.append(el("li", (i.measure + " " + i.name).trim())));
    sheet.append(list);

    // Nutrition
    sheet.append(el("h3", "Nutrition estimate"));
    const box = el("div", undefined, "nutritionBox");
    const estimateBtn = button("Estimate nutrition", () => handlers.onEstimate(box, estimateBtn), "textButton");
    sheet.append(estimateBtn, box);

    // Instructions
    sheet.append(el("h3", "Method"));
    const method = el("div", undefined, "method");
    meal.instructions.split(/\r?\n/).filter((line) => line.trim()).forEach((line) => {
        method.append(el("p", line.trim(), "methodStep"));
    });
    sheet.append(method);

    if (meal.youtube) {
        const link = el("a", "Watch the video ↗", "videoLink");
        link.href = meal.youtube;
        link.target = "_blank";
        link.rel = "noopener";
        sheet.append(link);
    }
}
