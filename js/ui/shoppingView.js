import { el, clear } from "../utils/dom.js";

export function renderShopping(container, items, checked, onToggle) {
    clear(container);
    if (items.length === 0) {
        container.append(el("p", "Add meals to your plan to build a shopping list.", "note"));
        return;
    }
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
        });
        const text = item.name + (item.measures.length ? " — " + item.measures.join(" + ") : "");
        label.append(box, el("span", text));
        li.append(label);
        list.append(li);
    });
    container.append(list);
}
