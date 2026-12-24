// Everything you can tick, grouped the way the My kitchen page shows it: [unit, calories, per amount].
const G = (kcal) => ['g', kcal, 100]
const ML = (kcal) => ['ml', kcal, 100]
const EACH = (kcal) => ['each', kcal, 1]
const TSP = ['tsp', 6, 1]
export const shelves = {
  'Meat, fish and protein': { 'Chicken breast': G(120), 'Ground beef': G(176), 'Eggs': EACH(72), 'Salmon': G(208), 'Canned tuna': G(116), 'Tofu': G(144) },
  'Rice, pasta, bread and beans': { 'Rice': G(365), 'Pasta': G(357), 'Noodles': G(384), 'Tortillas': EACH(140), 'Bread slices': EACH(80), 'Black beans': G(91), 'Chickpeas': G(139), 'Red lentils': G(358) },
  'Vegetables and fruit': { 'Onions': EACH(44), 'Garlic cloves': EACH(4), 'Bell peppers': EACH(31), 'Spinach': G(23), 'Carrots': EACH(25), 'Potatoes': G(77), 'Sweet potatoes': G(86), 'Broccoli': G(34), 'Mushrooms': G(22), 'Canned tomatoes': G(25), 'Cherry tomatoes': G(18), 'Frozen peas': G(77), 'Sweetcorn': G(86), 'Cucumber': EACH(45), 'Avocado': EACH(240), 'Spring onions': EACH(5), 'Black olives': G(116), 'Lemon': EACH(17), 'Lime': EACH(20) },
  'Dairy and coconut milk': { 'Butter': G(717), 'Greek yogurt': G(97), 'Coconut milk': ML(200) },
  'Oil and cooking sauces': { 'Cooking oil': ML(810), 'Soy sauce': ML(60), 'Salsa': G(29), 'Honey': G(304), 'Sesame oil': ML(810), 'Oyster sauce': ML(60), 'Chili oil': ML(810) },
  'Spices': { 'Garlic powder': TSP, 'Ginger': TSP, 'Cumin': TSP, 'Turmeric': TSP, 'Cinnamon': TSP, 'Chili powder': TSP, 'Paprika': TSP, 'Italian herbs': TSP, 'Old Bay': TSP },
}
export const pantry = Object.assign({}, ...Object.values(shelves))
export const isSauce = (name) => name in shelves['Oil and cooking sauces'] || name in shelves['Spices']
// Fridge times at 4°C (40°F) from foodsafety.gov and USDA. Foods with no official time found are left out.
export const keeps = {
  'Chicken breast': 'Raw: 1 to 2 days in the fridge, or freeze it',
  'Ground beef': 'Raw: 1 to 2 days in the fridge, or freeze it',
  'Salmon': 'Raw: 1 to 3 days in the fridge, or freeze it',
  'Eggs': '3 to 5 weeks in the fridge, in the shell',
  'Black beans': 'Opened can: 3 to 4 days in the fridge, in a tub',
  'Chickpeas': 'Opened can: 3 to 4 days in the fridge, in a tub',
  'Canned tomatoes': 'Opened can: 5 to 7 days in the fridge, in a tub',
}
export const common = ['Eggs', 'Rice', 'Pasta', 'Tortillas', 'Chicken breast', 'Ground beef', 'Black beans', 'Canned tomatoes', 'Onions', 'Potatoes', 'Bell peppers', 'Soy sauce']

// One shop, one dish a day: each week uses the same 7 foods. Sauces, salt and pepper aren't counted.
// Dishes using the food that spoils first come first, starting on Monday.
// `flavor` counts toward the 7 ingredients on screen, but a dish still works without it.
export const weeks = [
  [
    { name: 'Chicken and pepper rice bowls', minutes: 30,
      items: { 'Chicken breast': 300, 'Rice': 150, 'Bell peppers': 2, 'Soy sauce': 30, 'Cooking oil': 10 },
      flavor: { 'Garlic powder': 0.5, 'Honey': 15 },
      steps: ['Cook the rice by its packet.', 'Slice the chicken thinly and fry in the hot oil for 6 to 8 minutes, until browned with no pink left. Let it sit between stirs so it browns.', 'Add the sliced peppers for 4 minutes, then the soy sauce, honey and garlic powder. Cook for 1 minute, until sticky.', 'Serve over the rice.'] },
    { name: 'Chicken fajita tacos', minutes: 20,
      items: { 'Chicken breast': 300, 'Tortillas': 4, 'Bell peppers': 2, 'Cooking oil': 10 },
      flavor: { 'Cumin': 1, 'Garlic powder': 0.5, 'Salsa': 80 },
      steps: ['Slice the chicken and peppers into strips and toss with the cumin and garlic powder.', 'Fry in very hot oil for 8 to 10 minutes, until charred at the edges and the chicken has no pink left.', 'Warm the tortillas in a dry pan.', 'Fill the tortillas and top with salsa.'] },
    { name: 'Spinach and pepper egg wraps', minutes: 15,
      items: { 'Eggs': 4, 'Tortillas': 2, 'Spinach': 100, 'Bell peppers': 1, 'Cooking oil': 10 },
      flavor: { 'Cumin': 1, 'Chili powder': 0.5 },
      steps: ['Fry the diced pepper in the oil for 4 minutes with the cumin and chili powder, then wilt in the spinach.', 'Add the beaten eggs and stir until set.', 'Warm the tortillas, fill and roll up.'] },
    { name: 'Spinach egg fried rice', minutes: 25,
      items: { 'Rice': 150, 'Eggs': 3, 'Spinach': 100, 'Bell peppers': 1, 'Soy sauce': 30, 'Cooking oil': 10 },
      flavor: { 'Sesame oil': 5 },
      steps: ['Cook the rice by its packet and drain it well.', 'Fry the diced pepper in the oil for 4 minutes, then wilt in the spinach.', 'Push it aside and scramble the eggs in the space until set.', 'Add the rice and soy sauce and fry until hot all the way through. Finish with the sesame oil.'] },
    { name: 'Black bean and egg tacos', minutes: 15,
      items: { 'Black beans': 240, 'Eggs': 2, 'Tortillas': 4, 'Cooking oil': 5 },
      flavor: { 'Cumin': 1, 'Chili powder': 0.5, 'Salsa': 80 },
      steps: ['Warm the drained beans with the cumin, chili powder and a splash of water and mash them a little.', 'Scramble the eggs in the oil until set.', 'Fill warm tortillas with the beans and eggs, and top with salsa.'] },
    { name: 'Salsa beans and rice', minutes: 25,
      items: { 'Rice': 150, 'Black beans': 240, 'Bell peppers': 2, 'Salsa': 80, 'Cooking oil': 10 },
      flavor: { 'Cumin': 1, 'Garlic powder': 0.5 },
      steps: ['Cook the rice by its packet.', 'Fry the diced peppers in the oil for 5 minutes with the cumin and garlic powder.', 'Add the drained beans and salsa and simmer for 5 minutes.', 'Serve over the rice.'] },
    { name: 'Rice and bean burritos', minutes: 25,
      items: { 'Rice': 100, 'Black beans': 240, 'Tortillas': 4, 'Salsa': 80 },
      flavor: { 'Cumin': 1, 'Paprika': 0.5, 'Chili powder': 0.5 },
      steps: ['Cook the rice by its packet.', 'Warm the drained beans with the salsa, cumin, paprika and chili powder, then stir in the rice.', 'Fill the tortillas and roll up.', 'Toast them in a dry pan for 2 minutes a side.'] },
  ],
  [
    { name: 'Beef and tomato pasta', minutes: 30,
      items: { 'Ground beef': 200, 'Pasta': 160, 'Canned tomatoes': 400, 'Onions': 1, 'Carrots': 1 },
      flavor: { 'Italian herbs': 1.5, 'Garlic powder': 0.5 },
      steps: ['Brown the beef for 6 to 8 minutes, until no pink is left.', 'Add the finely chopped onion and carrot for 5 minutes.', 'Add the tomatoes, herbs and garlic powder and simmer for 12 minutes while you boil the pasta.', 'Mix together with a splash of the pasta water.'] },
    { name: 'Beef and potato hash', minutes: 35,
      items: { 'Ground beef': 200, 'Potatoes': 500, 'Onions': 1, 'Cooking oil': 10 },
      flavor: { 'Paprika': 1, 'Garlic powder': 0.5, 'Chili powder': 0.5 },
      steps: ['Fry small potato cubes in the oil with a lid on for 15 minutes, stirring now and then.', 'Take them out and brown the beef and chopped onion for 8 minutes, until no pink is left.', 'Put the potatoes back with the paprika, garlic powder and chili powder and fry without stirring much, until crisp.'] },
    { name: 'Lentil bolognese', minutes: 35,
      items: { 'Red lentils': 100, 'Pasta': 150, 'Canned tomatoes': 400, 'Onions': 1, 'Cooking oil': 10 },
      flavor: { 'Italian herbs': 1.5, 'Garlic powder': 0.5 },
      steps: ['Fry the chopped onion in the oil for 5 minutes.', 'Add the rinsed lentils, tomatoes, herbs, garlic powder and enough water to cover by 3 cm (1 inch). Simmer for 20 minutes, until soft.', 'Boil the pasta and mix it in.'] },
    { name: 'Lentil and potato curry', minutes: 40,
      items: { 'Red lentils': 135, 'Potatoes': 335, 'Canned tomatoes': 400, 'Onions': 1, 'Cumin': 2, 'Turmeric': 0.5, 'Cooking oil': 10 },
      steps: ['Fry the chopped onion in the oil for 8 minutes, until golden, then stir in the cumin and turmeric for 1 minute.', 'Add small potato cubes, the rinsed lentils, tomatoes and enough water to cover by 3 cm (1 inch).', 'Simmer for 25 minutes, until the potatoes are soft.'] },
    { name: 'Carrot and lentil soup', minutes: 35,
      items: { 'Red lentils': 135, 'Carrots': 3, 'Canned tomatoes': 400, 'Onions': 1, 'Cooking oil': 10 },
      flavor: { 'Cumin': 1, 'Ginger': 0.5 },
      steps: ['Fry the chopped onion and carrots in the oil for 6 minutes, then stir in the cumin and ginger.', 'Add the rinsed lentils, tomatoes and enough water to cover by 5 cm (2 inches).', 'Simmer for 25 minutes, until soft, then season.'] },
    { name: 'Crispy potatoes with curried lentils', minutes: 45,
      items: { 'Potatoes': 500, 'Red lentils': 135, 'Carrots': 2, 'Onions': 1, 'Cumin': 2, 'Turmeric': 0.5, 'Cooking oil': 15 },
      steps: ['Heat the oven to 200°C (400°F). Toss potato chunks in most of the oil and a third of the cumin, and roast for 40 minutes, until crisp.', 'Fry the chopped onion and carrots in the rest of the oil for 6 minutes, then add the turmeric and the rest of the cumin.', 'Add the rinsed lentils and enough water to cover by 3 cm (1 inch) and simmer for 20 minutes.', 'Serve the lentils over the potatoes.'] },
    { name: 'Roast carrot and tomato pasta', minutes: 35,
      items: { 'Pasta': 160, 'Carrots': 3, 'Canned tomatoes': 400, 'Onions': 1, 'Cooking oil': 15 },
      flavor: { 'Italian herbs': 1.5, 'Garlic powder': 0.5 },
      steps: ['Heat the oven to 200°C (400°F). Roast sliced carrots and onion in the oil, herbs and garlic powder for 30 minutes, until browned at the edges.', 'Stir in the tomatoes and roast for 5 more minutes.', 'Boil the pasta and mix it in.'] },
  ],
]

// More to choose from.
const ideas = [
  { name: 'Lemon garlic chicken with rice', minutes: 30,
    items: { 'Chicken breast': 300, 'Broccoli': 250, 'Rice': 150, 'Garlic cloves': 4, 'Lemon': 1, 'Cooking oil': 15, 'Butter': 15 },
    steps: ['Cook the rice by its packet.', 'Slice the chicken thinly and fry in the hot oil for 6 to 8 minutes, until browned with no pink left. Let it sit between stirs so it browns.', 'Add chopped garlic, small broccoli florets and a splash of water. Cover for 4 minutes.', 'Stir in the butter and lemon juice, and serve over the rice.'] },
  { name: 'Tomato and spinach pasta', minutes: 25,
    items: { 'Pasta': 180, 'Canned tomatoes': 400, 'Spinach': 100, 'Garlic cloves': 4, 'Onions': 1, 'Cooking oil': 15, 'Black olives': 50 },
    steps: ['Fry the chopped onion in the oil for 5 minutes, then add the garlic for 1 minute.', 'Add the tomatoes and simmer while you boil the pasta.', 'Stir the spinach into the sauce until it wilts.', 'Mix in the drained pasta and the olives.'] },
  { name: 'Creamy chickpea curry', minutes: 30,
    items: { 'Chickpeas': 240, 'Coconut milk': 200, 'Canned tomatoes': 200, 'Onions': 1, 'Garlic cloves': 4, 'Cumin': 2, 'Rice': 150 },
    steps: ['Cook the rice by its packet.', 'Soften the chopped onion and garlic in a few spoons of the coconut milk for 5 minutes.', 'Stir in the cumin, then the tomatoes, drained chickpeas and the rest of the coconut milk.', 'Simmer for 15 minutes and serve with the rice.'] },
  { name: 'Black bean and avocado tacos', minutes: 15,
    items: { 'Tortillas': 4, 'Black beans': 240, 'Sweetcorn': 100, 'Avocado': 1, 'Lime': 1, 'Onions': 1 },
    flavor: { 'Cumin': 1 },
    steps: ['Chop the onion finely and soak it in the lime juice while you cook.', 'Warm the drained beans and sweetcorn with the cumin and a splash of water and mash them a little.', 'Warm the tortillas in a dry pan.', 'Fill with the beans, sliced avocado and the limey onion.'] },
  { name: 'Veggie egg fried rice', minutes: 25,
    items: { 'Rice': 150, 'Eggs': 3, 'Frozen peas': 100, 'Carrots': 1, 'Soy sauce': 30, 'Cooking oil': 10 },
    flavor: { 'Chili oil': 5 },
    steps: ['Cook the rice by its packet and drain it well.', 'Fry the finely diced carrot in the oil for 4 minutes, then add the peas for 2 minutes.', 'Push everything aside and scramble the eggs in the space until set.', 'Add the rice and soy sauce and fry until hot all the way through. Finish with the chili oil.'] },
  { name: 'Shakshuka with toast', minutes: 30,
    items: { 'Eggs': 4, 'Canned tomatoes': 400, 'Bell peppers': 1, 'Onions': 1, 'Cooking oil': 15, 'Bread slices': 4 },
    flavor: { 'Cumin': 1.5 },
    steps: ['Fry the sliced onion and pepper in the oil for 8 minutes, then stir in the cumin.', 'Add the tomatoes and simmer for 8 minutes, until thick.', 'Make a dip for each egg, crack them in, cover, and cook for 5 to 8 minutes until set.', 'Serve with toast.'] },
  { name: 'Roast salmon and potatoes', minutes: 45,
    items: { 'Salmon': 260, 'Potatoes': 400, 'Broccoli': 250, 'Lemon': 1, 'Cooking oil': 20, 'Butter': 10 },
    flavor: { 'Old Bay': 1 },
    steps: ['Heat the oven to 200°C (400°F). Roast small potato chunks in the oil for 25 minutes.', 'Add the broccoli and salmon. Top the salmon with the Old Bay and butter.', 'Roast for 12 to 15 minutes, until the salmon flakes easily.', 'Squeeze over the lemon.'] },
  { name: 'Red lentil soup', minutes: 35,
    items: { 'Red lentils': 150, 'Carrots': 2, 'Onions': 1, 'Cumin': 1.5, 'Canned tomatoes': 400, 'Cooking oil': 15 },
    flavor: { 'Cinnamon': 0.5 },
    steps: ['Fry the chopped onion and carrots in the oil for 6 minutes.', 'Stir in the cumin and cinnamon for 1 minute.', 'Add rinsed lentils, the tomatoes and enough water to cover by 5 cm (2 inches).', 'Simmer for 20 to 25 minutes, until soft, then season.'] },
  { name: 'Greek chicken wraps', minutes: 20,
    items: { 'Chicken breast': 300, 'Tortillas': 4, 'Greek yogurt': 150, 'Cucumber': 1, 'Lemon': 1, 'Cooking oil': 15 },
    flavor: { 'Italian herbs': 2 },
    steps: ['Slice the chicken thinly and toss with the herbs and half the lemon juice.', 'Fry in the hot oil for 6 to 8 minutes, until browned with no pink left.', 'Mix the yogurt with the rest of the lemon juice and the chopped cucumber.', 'Spread it on the tortillas, add the chicken and roll up.'] },
  { name: 'Sticky tofu noodles', minutes: 25,
    items: { 'Noodles': 150, 'Tofu': 280, 'Broccoli': 200, 'Soy sauce': 30, 'Honey': 15, 'Garlic cloves': 3, 'Sesame oil': 15 },
    steps: ['Pat the tofu dry, cube it, and fry in the oil for 8 to 10 minutes, until golden.', 'Boil the noodles, adding the broccoli for the last 3 minutes.', 'Add the garlic to the tofu for 1 minute, then the soy sauce and honey.', 'Toss in the drained noodles and broccoli.'] },
  { name: 'Lemon tuna pasta', minutes: 15,
    items: { 'Pasta': 180, 'Canned tuna': 145, 'Frozen peas': 100, 'Lemon': 1, 'Garlic cloves': 3, 'Cooking oil': 20, 'Cherry tomatoes': 150 },
    steps: ['Boil the pasta, adding the peas for the last 3 minutes. Save a cup of the water.', 'Warm the garlic in the oil for 1 minute, then add the drained tuna.', 'Add the pasta, peas, lemon juice and a splash of the saved water.', 'Stir in the halved cherry tomatoes.'] },
  { name: 'Loaded sweet potatoes', minutes: 55,
    items: { 'Sweet potatoes': 600, 'Black beans': 240, 'Salsa': 80, 'Greek yogurt': 60, 'Avocado': 1, 'Lime': 1 },
    flavor: { 'Cumin': 1 },
    steps: ['Heat the oven to 200°C (400°F). Prick the sweet potatoes and bake for 45 to 50 minutes, until soft.', 'Warm the drained beans with the salsa and cumin.', 'Split the potatoes and fill with the beans.', 'Top with avocado, yogurt and lime juice.'] },
  { name: 'Mushroom and spinach omelette', minutes: 20,
    items: { 'Eggs': 5, 'Mushrooms': 200, 'Spinach': 80, 'Cherry tomatoes': 150, 'Butter': 15, 'Onions': 1, 'Bread slices': 2 },
    steps: ['Fry the sliced onion and mushrooms in half the butter for 10 minutes, until well browned. Add the halved tomatoes and spinach until wilted, then set aside.', 'Melt the rest of the butter and pour in the beaten eggs.', 'When the eggs are nearly set, add the vegetables, fold, and cook until set.', 'Cut to share and serve with toast.'] },
  { name: 'Beef and pepper rice bowls', minutes: 25,
    items: { 'Ground beef': 250, 'Rice': 150, 'Bell peppers': 2, 'Soy sauce': 30, 'Garlic cloves': 3, 'Spring onions': 3 },
    flavor: { 'Oyster sauce': 20 },
    steps: ['Cook the rice by its packet.', 'Brown the beef for 6 to 8 minutes, until no pink is left.', 'Add the sliced peppers and garlic for 4 minutes, then the soy sauce and oyster sauce.', 'Serve over the rice with sliced spring onions.'] },
]

// Every amount above is for 2 people.
export const dishes = [...weeks.flat(), ...ideas].map((dish) => ({ ...dish, servings: 2 }))

const dayNumber = (date) => Date.parse(date) / 86_400_000

// A different dish from the list each day, going back to the start after the last one.
export const pickFor = (date, list) => list[dayNumber(date) % list.length]

// Day 0 (1 January 1970) was a Thursday, so adding 3 makes each week start on Monday.
// shortcut: repeats every 2 weeks, add more weeks for a longer run
export const weekOn = (date) => weeks[Math.floor((dayNumber(date) + 3) / 7) % weeks.length]
