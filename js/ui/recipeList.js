import { el, clear } from "../utils/dom.js";

export function renderRecipes(container, meals, onOpen) {
    clear(container);
    meals.forEach((meal, index) => {
        const card = el("article", undefined, "recipeCard");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "View recipe: " + meal.name);

        const media = el("div", undefined, "cardImage");
        const img = document.createElement("img");
        img.src = meal.thumb;
        img.alt = meal.name;
        img.loading = "lazy";
        img.decoding = "async";
        media.append(img, el("span", String(index + 1).padStart(2, "0"), "cardIndex"));
        if (meal.category) media.append(el("span", meal.category, "cardCategory"));

        const info = el("div", undefined, "cardInfo");
        info.append(
            el("h3", meal.name, "cardTitle"),
            el("span", "View recipe →", "cardLink")
        );

        card.addEventListener("click", () => onOpen(meal.id));
        card.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            onOpen(meal.id);
        });

        card.append(media, info);
        container.append(card);
    });
}
