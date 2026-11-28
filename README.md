# Meal Planner with Nutrition Facts

A meal planning app built with plain HTML, CSS and JavaScript. Search recipes, add them to a weekly plan, get a combined shopping list and estimate the nutrition of each recipe.

## How to run

1. Open this folder in VS Code.
2. Start the Live Server extension on index.html. A local server is needed because the code uses JavaScript modules.

No API keys are needed. TheMealDB uses its free public test key, and Open Food Facts needs no key.

## Folder structure

```
MealPlanner/
  index.html
  README.md
  css/
    styles.css
  js/
    main.js              starts the app and connects everything
    config.js            days, meal slots and limits
    api/                 one file per data source
      http.js            shared fetch helper with a timeout
      meals.js           TheMealDB recipes, categories and ingredients
      nutrition.js       Open Food Facts nutrition per 100 g, cached
    services/            logic with no page code
      planner.js         the weekly plan
      shopping.js        merges ingredients into one list
      measures.js        converts measures such as 200g into grams
      nutritionEstimate.js  builds the nutrition estimate for a recipe
    ui/                  everything that draws on the page
      recipeList.js
      recipeDetail.js
      plannerView.js
      shoppingView.js
      nutritionView.js
    utils/
      dom.js
      storage.js
```

## How the two APIs work together

1. TheMealDB gives the recipe and its ingredient list with measures.
2. For each of the first few ingredients, Open Food Facts is searched through its CORS-enabled Search-a-licious API and the best matching product is used for nutrition per 100 g.
3. Ingredients with a weight, such as 200g, are converted to grams and added to a total. Measures such as cups or tablespoons cannot be converted reliably, so they are shown but not counted.

## Things to know

* Nutrition is an estimate. Open Food Facts holds packaged products, so the match for a plain ingredient is approximate. The page says how many ingredients were counted.
* Open Food Facts limits how many searches you can make per minute. The app only searches the first 8 ingredients, waits between searches and caches every result in localStorage.
* TheMealDB supports one ingredient filter on the free key, so the ingredient search takes a single ingredient.
