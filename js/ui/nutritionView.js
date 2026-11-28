import { el, clear } from "../utils/dom.js";

export function renderNutrition(box, estimate) {
    clear(box);

    const t = estimate.totals;
    const stats = el("div", undefined, "nutStats");
    [
        [Math.round(t.kcal) + " kcal", "Calories"],
        [Math.round(t.protein) + " g", "Protein"],
        [Math.round(t.carbs) + " g", "Carbs"],
        [Math.round(t.fat) + " g", "Fat"],
    ].forEach(([value, label]) => {
        const stat = el("div", undefined, "nutStat");
        stat.append(el("strong", value, "nutValue"), el("span", label, "nutKey"));
        stats.append(stat);
    });
    box.append(stats);

    const table = el("table", undefined, "nutTable");
    const head = el("tr");
    ["Ingredient", "Amount", "Per 100 g (kcal, protein, carbs, fat)", "Counted"].forEach((h) => head.append(el("th", h)));
    table.append(head);

    estimate.rows.forEach((r) => {
        const tr = el("tr");
        tr.append(el("td", r.name), el("td", r.measure || "Not listed"));
        if (r.per100) {
            const p = r.per100;
            tr.append(el("td", p.kcal + " kcal, " + p.protein + " g, " + p.carbs + " g, " + p.fat + " g"));
        } else {
            tr.append(el("td", r.status === "limited" ? "Skipped (rate limit)" : "No match found", "note"));
        }
        tr.append(el("td", r.per100 && r.grams ? "≈ " + r.grams + " g" : "No"));
        table.append(tr);
    });
    box.append(table);

    box.append(el("p",
        "Counted total: " + Math.round(t.kcal) + " kcal · " +
        Math.round(t.protein) + " g protein · " + Math.round(t.carbs) + " g carbs · " + Math.round(t.fat) + " g fat.",
        "nutTotal"));

    let coverage = "Based on " + estimate.counted + " of " + estimate.all + " ingredients. Only weights like 200g can be counted. ";
    if (estimate.all > estimate.looked) coverage += "Only the first " + estimate.looked + " ingredients were searched. ";
    if (estimate.limited) coverage += "Open Food Facts hit its rate limit — wait a minute and try again. ";
    coverage += "Values come from packaged products, so treat them as a rough guide.";
    box.append(el("p", coverage, "note"));
}
