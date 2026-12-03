import { el, button, clear } from "../utils/dom.js";
import { DAYS, SLOTS } from "../config.js";
import { slotKey } from "../services/planner.js";

export function renderPlanSummary(container, plan) {
    clear(container);
    const total = DAYS.length * SLOTS.length;
    const filled = Object.values(plan).filter(Boolean).length;
    const percent = Math.round((filled / total) * 100);

    const text = el("div", undefined, "planSummaryText");
    text.append(
        el("strong", filled + " / " + total),
        el("span", filled === 0 ? "Meals planned this week" : "Meals on the table")
    );

    const meter = el("div", undefined, "planMeter");
    const fill = el("div", undefined, "planMeterFill");
    fill.style.width = percent + "%";
    meter.append(fill);

    container.append(text, meter);
}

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
                const open = button("", () => onOpen(meal.id), "planMeal");
                if (meal.thumb) {
                    const thumb = document.createElement("img");
                    thumb.src = meal.thumb;
                    thumb.alt = "";
                    thumb.loading = "lazy";
                    thumb.className = "planThumb";
                    open.append(thumb);
                }
                open.append(el("span", meal.name));
                cell.append(open, button("Remove", () => onRemove(day, slot), "planRemove"));
            } else {
                cell.append(el("span", "—", "planEmpty"));
            }
            row.append(cell);
        });
        table.append(row);
    });
    container.append(table);
}
