import { el, button, clear } from "../utils/dom.js";

export function renderRecipes(container, meals, onOpen) {
    clear(container);
    meals.forEach((meal, index) => {
        const card = el("article", undefined, "recipeCard");

        const media = el("div", undefined, "cardImage");
        const img = document.createElement("img");
        img.src = meal.thumb;
        img.alt = meal.name;
        img.loading = "lazy";
        media.append(img, el("span", String(index + 1).padStart(2, "0"), "cardIndex"));
        if (meal.category) media.append(el("span", meal.category, "cardCategory"));

        const info = el("div", undefined, "cardInfo");
        info.append(
            el("h3", meal.name, "cardTitle"),
            button("View recipe →", () => onOpen(meal.id), "cardLink")
        );

        card.append(media, info);
        container.append(card);
    });
}
