# 7 Ingredients

Dinner from what you already have. Tap what's in your kitchen and see what you can cook tonight.

**[Open the app](https://batulidris.github.io/7-ingredients/)**

You get home hungry, find a recipe, and realize you're missing the main ingredient. 7 Ingredients starts from what you already have. It's made for tired students who still want a dinner that tastes good, with a short shopping list and less wasted food.

## The main goal

It has to be easy. People open this app hungry and tired, so it should never overwhelm them: a few taps, one clear answer, and anything extra stays out of the way. If a new feature makes dinner harder to find, it doesn't go in.

## Try it in a minute

1. Tap a few foods you have and press **Show my dinners**, or press **Try an example**.
2. **Cook** shows only dinners you have everything for, with tonight's pick first. Tap one for the steps.
3. **Shopping** shows dinners you're close to. Press **Add to shopping** on one, then **Got it** on each item, and it moves to Cook.
4. **Add this week's food** plans a week of dinners from the same seven foods.

## Run it

```sh
npm install
npm run dev
npm test
```

## How it works

- React and Vite, with no server. Data is saved in your browser with `localStorage`, so it stays on one device.
- `src/kitchen.js` holds the logic as plain functions, separate from the screens, so it can be tested without a browser.
- You tap foods instead of typing amounts. It's faster when you're hungry, but the app can't tell if you have too little of something.
- Every dinner lists exactly seven ingredients, plus salt and pepper. Flavor counts toward the seven, but missing a spice never hides a dinner.
- Tapping a spice inside a recipe saves it, so nobody has to list a whole spice rack before cooking.
- Recipes are for two. Cooking for more? Change it once in settings, the icon in the corner. Every amount, and the shopping list, scales to match.
- Short notes say how long food lasts, using foodsafety.gov and USDA times. Leftover rice uses the UK health service's stricter one-day advice.
- The shopping list adds up every planned dish, so two dishes that share eggs ask for enough eggs.
- Tonight's pick comes from the dinners you can already cook, and changes with the date. Each week's seven dishes share seven foods, and the ones that spoil first are used first. Sauces, spices and oil aren't counted in those weekly seven.
- Calories are optional and approximate.
