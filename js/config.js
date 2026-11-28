// Settings you may want to change live here.

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const SLOTS = ["Breakfast", "Lunch", "Dinner"];

// Open Food Facts limits search requests, so only the first few ingredients are looked up.
export const MAX_NUTRITION_LOOKUPS = 8;
export const OFF_DELAY_MS = 1200;     // pause between Open Food Facts searches
export const OFF_TIMEOUT_MS = 10000;  // give up on a slow search after this long
