// Turns a measure such as "200g" or "1 1/2 kg" into grams.
// Measures like "2 tbsp" or "1 cup" cannot be converted reliably, so they return null.

const UNITS = {
    g: 1, gram: 1, grams: 1,
    kg: 1000,
    ml: 1,
    l: 1000, litre: 1000, litres: 1000, liter: 1000, liters: 1000,
    oz: 28.35, ounce: 28.35, ounces: 28.35,
    lb: 453.6, lbs: 453.6, pound: 453.6, pounds: 453.6,
};

function toNumber(text) {
    let total = 0;
    text.trim().split(/\s+/).forEach((part) => {
        if (part.includes("/")) {
            const [top, bottom] = part.split("/");
            total += Number(top) / Number(bottom);
        } else {
            total += Number(part);
        }
    });
    return total;
}

export function parseGrams(measure) {
    if (!measure) return null;
    const m = measure.toLowerCase().trim().match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+)\s*([a-z]+)/);
    if (!m) return null;
    const factor = UNITS[m[2]];
    if (!factor) return null;
    const amount = toNumber(m[1]);
    return Number.isFinite(amount) ? Math.round(amount * factor) : null;
}
