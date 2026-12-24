import { toBuy } from './kitchen.js'

// Approximate calories: [unit, calories, per amount]. Names match the example kitchen so foods are reused.
const G = (kcal) => ['g', kcal, 100]
const ML = (kcal) => ['ml', kcal, 100]
const EACH = (kcal) => ['each', kcal, 1]
export const pantry = {
  'Avocado': EACH(240), 'Bell peppers': EACH(31), 'Black beans': G(91), 'Black olives': G(116), 'Bread slices': EACH(80), 'Broccoli': G(34),
  'Butter': G(717), 'Canned tomatoes': G(25), 'Carrots': EACH(25), 'Cherry tomatoes': G(18),
  'Chicken breast': G(120), 'Chickpeas': G(139), 'Coconut milk': ML(200), 'Cucumber': EACH(45), 'Curry powder': G(325),
  'Eggs': EACH(72), 'Frozen peas': G(77), 'Garlic cloves': EACH(4), 'Greek yogurt': G(97),
  'Ground beef': G(176), 'Honey': G(304), 'Lemon': EACH(17), 'Lime': EACH(20), 'Mushrooms': G(22), 'Noodles, dry': G(384),
  'Olive oil': ML(810), 'Onions': EACH(44), 'Pasta, dry': G(357), 'Potatoes': G(77),
  'Red lentils, dry': G(358), 'Rice, dry': G(365), 'Salmon': G(208), 'Salsa': G(29), 'Sesame oil': ML(810),
  'Soy sauce': ML(60), 'Spinach': G(23), 'Spring onions': EACH(5), 'Sweet potatoes': G(86), 'Sweetcorn': G(86), 'Tofu, firm': G(144),
  'Tortillas': EACH(140), 'Tuna, canned': G(116),
}

// Every dish serves 2 and has 7 ingredients. Water, salt and pepper aren't counted.
export const dishes = [
  { name: 'Lemon garlic chicken with rice', minutes: 30,
    items: { 'Chicken breast': 300, 'Broccoli': 250, 'Rice, dry': 150, 'Garlic cloves': 3, 'Lemon': 1, 'Olive oil': 15, 'Butter': 15 },
    steps: ['Cook the rice by its packet.', 'Slice the chicken thinly and fry in the oil for 6 to 8 minutes, until no pink is left.', 'Add chopped garlic, small broccoli florets and a splash of water. Cover for 4 minutes.', 'Stir in the butter and lemon juice, and serve over the rice.'] },
  { name: 'Tomato and spinach pasta', minutes: 25,
    items: { 'Pasta, dry': 180, 'Canned tomatoes': 400, 'Spinach': 100, 'Garlic cloves': 2, 'Onions': 1, 'Olive oil': 15, 'Black olives': 50 },
    steps: ['Fry the chopped onion in the oil for 5 minutes, then add the garlic for 1 minute.', 'Add the tomatoes and simmer while you boil the pasta.', 'Stir the spinach into the sauce until it wilts.', 'Mix in the drained pasta and the olives.'] },
  { name: 'Creamy chickpea curry', minutes: 30,
    items: { 'Chickpeas': 240, 'Coconut milk': 200, 'Canned tomatoes': 200, 'Onions': 1, 'Garlic cloves': 2, 'Curry powder': 8, 'Rice, dry': 150 },
    steps: ['Cook the rice by its packet.', 'Soften the chopped onion and garlic in a few spoons of the coconut milk for 5 minutes.', 'Stir in the curry powder, then the tomatoes, drained chickpeas and the rest of the coconut milk.', 'Simmer for 15 minutes and serve with the rice.'] },
  { name: 'Black bean and avocado tacos', minutes: 15,
    items: { 'Tortillas': 4, 'Black beans': 240, 'Sweetcorn': 100, 'Avocado': 1, 'Salsa': 80, 'Lime': 1, 'Onions': 1 },
    steps: ['Warm the drained beans and sweetcorn with half the salsa and mash them a little.', 'Warm the tortillas in a dry pan.', 'Fill with the beans, sliced avocado and finely chopped onion.', 'Finish with the rest of the salsa and a squeeze of lime.'] },
  { name: 'Veggie egg fried rice', minutes: 25,
    items: { 'Rice, dry': 150, 'Eggs': 3, 'Frozen peas': 100, 'Carrots': 1, 'Soy sauce': 30, 'Garlic cloves': 2, 'Sesame oil': 10 },
    steps: ['Cook the rice by its packet and drain it well.', 'Fry the finely diced carrot in the oil for 4 minutes, then add the garlic and peas for 2 minutes.', 'Push everything aside and scramble the eggs in the space until set.', 'Add the rice and soy sauce and fry until hot all the way through.'] },
  { name: 'Shakshuka with avocado', minutes: 30,
    items: { 'Eggs': 4, 'Canned tomatoes': 400, 'Bell peppers': 1, 'Onions': 1, 'Avocado': 1, 'Olive oil': 15, 'Bread slices': 4 },
    steps: ['Fry the sliced onion and pepper in the oil for 8 minutes.', 'Add the tomatoes and simmer for 8 minutes, until thick.', 'Make four dips, crack in the eggs, cover, and cook for 5 to 8 minutes until set.', 'Top with sliced avocado and serve with toast.'] },
  { name: 'Roast salmon and potatoes', minutes: 45,
    items: { 'Salmon': 260, 'Potatoes': 400, 'Broccoli': 250, 'Lemon': 1, 'Olive oil': 20, 'Garlic cloves': 2, 'Butter': 10 },
    steps: ['Heat the oven to 200°C (400°F). Roast small potato chunks in the oil for 25 minutes.', 'Add the broccoli and salmon. Top the salmon with chopped garlic and the butter.', 'Roast for 12 to 15 minutes, until the salmon flakes easily.', 'Squeeze over the lemon.'] },
  { name: 'Red lentil soup', minutes: 35,
    items: { 'Red lentils, dry': 150, 'Carrots': 2, 'Onions': 1, 'Garlic cloves': 2, 'Curry powder': 6, 'Canned tomatoes': 400, 'Olive oil': 15 },
    steps: ['Fry the chopped onion and carrots in the oil for 6 minutes.', 'Stir in the garlic and curry powder for 1 minute.', 'Add rinsed lentils, the tomatoes and 600 ml of water.', 'Simmer for 20 to 25 minutes, until soft, then season.'] },
  { name: 'Greek chicken wraps', minutes: 20,
    items: { 'Chicken breast': 300, 'Tortillas': 4, 'Greek yogurt': 100, 'Cucumber': 1, 'Cherry tomatoes': 150, 'Black olives': 40, 'Olive oil': 10 },
    steps: ['Slice the chicken thinly and fry in the oil for 6 to 8 minutes, until no pink is left.', 'Chop the cucumber and tomatoes.', 'Spread the tortillas with yogurt.', 'Fill with chicken, vegetables and olives, then roll up.'] },
  { name: 'Sticky tofu noodles', minutes: 25,
    items: { 'Noodles, dry': 150, 'Tofu, firm': 280, 'Broccoli': 200, 'Soy sauce': 30, 'Honey': 15, 'Garlic cloves': 2, 'Sesame oil': 15 },
    steps: ['Pat the tofu dry, cube it, and fry in the oil for 8 to 10 minutes, until golden.', 'Boil the noodles, adding the broccoli for the last 3 minutes.', 'Add the garlic to the tofu for 1 minute, then the soy sauce and honey.', 'Toss in the drained noodles and broccoli.'] },
  { name: 'Lemon tuna pasta', minutes: 15,
    items: { 'Pasta, dry': 180, 'Tuna, canned': 145, 'Frozen peas': 100, 'Lemon': 1, 'Garlic cloves': 2, 'Olive oil': 20, 'Cherry tomatoes': 150 },
    steps: ['Boil the pasta, adding the peas for the last 3 minutes. Save a cup of the water.', 'Warm the garlic in the oil for 1 minute, then add the drained tuna.', 'Add the pasta, peas, lemon juice and a splash of the saved water.', 'Stir in the halved cherry tomatoes.'] },
  { name: 'Loaded sweet potatoes', minutes: 55,
    items: { 'Sweet potatoes': 600, 'Black beans': 240, 'Sweetcorn': 100, 'Salsa': 80, 'Greek yogurt': 60, 'Avocado': 1, 'Lime': 1 },
    steps: ['Heat the oven to 200°C (400°F). Prick the sweet potatoes and bake for 45 to 50 minutes, until soft.', 'Warm the drained beans and sweetcorn with the salsa.', 'Split the potatoes and fill with the beans.', 'Top with avocado, yogurt and lime juice.'] },
  { name: 'Mushroom and spinach omelette', minutes: 20,
    items: { 'Eggs': 5, 'Mushrooms': 200, 'Spinach': 80, 'Cherry tomatoes': 150, 'Butter': 15, 'Onions': 1, 'Bread slices': 2 },
    steps: ['Fry the sliced onion and mushrooms in half the butter for 8 minutes. Add the halved tomatoes and spinach until wilted, then set aside.', 'Melt the rest of the butter and pour in the beaten eggs.', 'When the eggs are nearly set, add the vegetables, fold, and cook until set.', 'Cut in half and serve with toast.'] },
  { name: 'Beef and pepper rice bowls', minutes: 25,
    items: { 'Ground beef': 250, 'Rice, dry': 150, 'Bell peppers': 2, 'Soy sauce': 30, 'Honey': 10, 'Garlic cloves': 2, 'Spring onions': 3 },
    steps: ['Cook the rice by its packet.', 'Brown the beef for 6 to 8 minutes, until no pink is left.', 'Add the sliced peppers and garlic for 4 minutes, then the soy sauce and honey.', 'Serve over the rice with sliced spring onions.'] },
]

// shortcut: repeats every 14 days, add more dishes to the list for a longer run
export const dishOn = (date) => dishes[(Date.parse(date) / 86_400_000) % dishes.length]

// Turns a dish into a recipe, reusing foods you already have and adding the rest with none in stock.
export function toRecipe(dish, foods, newId) {
  const all = [...foods]
  const items = Object.entries(dish.items).map(([name, qty]) => {
    const [unit, kcal, per] = pantry[name]
    let food = all.find((f) => f.name.toLowerCase() === name.toLowerCase() && f.unit === unit)
    if (!food) all.push((food = { id: newId(), name, unit, kcal, per, have: 0 }))
    return { foodId: food.id, qty }
  })
  return { foods: all, recipe: { id: newId(), name: dish.name, servings: 2, items, steps: dish.steps } }
}

// Every dish with what you'd still need to buy, fewest missing ingredients first.
export function closestDishes(foods, newId) {
  return dishes
    .map((dish) => {
      const { recipe, foods: withDish } = toRecipe(dish, foods, newId)
      return { dish, missing: toBuy([recipe], withDish) }
    })
    .sort((a, b) => a.missing.length - b.missing.length)
}
