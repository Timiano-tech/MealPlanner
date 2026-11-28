// Tiny helpers for building page elements safely (textContent never runs HTML).

export function $(id) {
    return document.getElementById(id);
}

export function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
}

export function button(text, onClick, className) {
    const b = el("button", text, className);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
}

export function clear(node) {
    node.replaceChildren();
}
