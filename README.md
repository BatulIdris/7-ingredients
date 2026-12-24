# 7 Ingredients

Every day, one new dish, only seven ingredients.

**[Open the app](https://batulidris.github.io/7-ingredients/)**

Most calorie apps tell you what you ate. 7 Ingredients starts earlier: what can I cook with what I have, what do I need to buy, and how does it fit my goal?

## Try it in a minute

1. Press **Load the example kitchen**.
2. **Today** opens with a seven-ingredient dish of the day, and shows a recipe you already have everything for. Log a serving and the cup fills towards the goal.
3. **Shopping** lists only what the planned tacos are missing. Press **Got it** on each item.
4. **Recipes** now lets you cook the tacos, which takes the ingredients off the shelf.

## Run it

```sh
npm install
npm run dev
npm test
```

## How it works

- React and Vite, with no server. Data is saved in your browser with `localStorage`, so it stays on one device.
- `src/kitchen.js` holds the calculations as plain functions, separate from the screens, so they can be tested without a browser.
- The shopping list adds up every planned recipe before subtracting what you have, so two recipes can't both count the same eggs.
- The dish of the day comes from a list of 14 seven-ingredient dishes in `src/dishes.js`, picked by date, so everyone sees the same dish and nothing needs a server.
- **What can I make?** ranks every dish by how few ingredients you'd still need to buy, reusing the shopping list calculation.
- Example calories are approximate. Use the numbers on your own packets.
