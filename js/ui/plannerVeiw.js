import { el, button, clear } from "../utils/dom.js";
import { DAYS, SLOTS } from "../config.js";
import { slotKey } from "../services/planner.js";

export function renderPlanner(container, plan, onOpen, onRemove) {
    clear(container);
    const table = el("table", undefined, "planTable");

    const head = el("tr");
    head.append(el("th", ""));
    DAYS.forEach((d) => head.append(el("th", d.slice(0, 3))));
    table.append(head);

    SLOTS.forEach((slot) => {
        const row = el("tr");
        row.append(el("th", slot));
        DAYS.forEach((day) => {
            const cell = el("td");
            const meal = plan[slotKey(day, slot)];
            if (meal) {
                cell.append(
                    button(meal.name, () => onOpen(meal.id), "planMeal"),
                    button("Remove", () => onRemove(day, slot), "planRemove")
                );
            } else {
                cell.append(el("span", "—", "planEmpty"));
            }
            row.append(cell);
        });
        table.append(row);
    });
    container.append(table);
}
