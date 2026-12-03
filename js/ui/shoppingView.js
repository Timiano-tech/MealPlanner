import { el, button, clear } from "../utils/dom.js";

export function renderShopping(container, items, checked, onToggle, onReset) {
    clear(container);
    if (items.length === 0) {
        const empty = el("div", undefined, "emptyState");
        empty.append(
            el("p", "Your list is waiting.", "emptyTitle"),
            el("p", "Plan a meal above and everything you need will land here, combined into one list.", "note")
        );
        container.append(empty);
        return;
    }

    const summary = el("div", undefined, "shoppingSummary");
    const count = el("span", "", "shoppingCount");
    const bar = el("div", undefined, "shoppingProgressBar");
    const fill = el("div", undefined, "shoppingProgressFill");
    bar.append(fill);

    const update = () => {
        const boxes = [...list.querySelectorAll("input[type=checkbox]")];
        const done = boxes.filter((box) => box.checked).length;
        count.textContent = done + " of " + items.length + " picked up";
        fill.style.width = Math.round((done / items.length) * 100) + "%";
        reset.hidden = done === 0;
    };

    const reset = button("Reset list", () => onReset && onReset(), "shoppingReset");
    summary.append(count, bar, reset);
    container.append(summary);

    const list = el("ul", undefined, "shopList");
    items.forEach((item) => {
        const isChecked = checked.includes(item.name.toLowerCase());
        const li = el("li", undefined, isChecked ? "shopItem isChecked" : "shopItem");
        const label = el("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = isChecked;
        box.addEventListener("change", () => {
            li.classList.toggle("isChecked", box.checked);
            onToggle(item.name.toLowerCase(), box.checked);
            update();
        });
        const text = item.name + (item.measures.length ? " — " + item.measures.join(" + ") : "");
        label.append(box, el("span", text));
        li.append(label);
        list.append(li);
    });

    container.append(list);
    update();
}
