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
export const common = ['Eggs', 'Rice', 'Pasta', 'Tortillas', 'Chicken breast', 'Ground beef', 'Black beans', 'Canned tomatoes', 'Onions', 'Potatoes', 'Bell peppers', 'Soy sauce']

// Optional spices and sauces that suit each dish. They never count as missing.
const tastier = {
  'Chicken and pepper rice bowls': ['Garlic powder', 'Ginger', 'Oyster sauce', 'Chili oil'],
  'Chicken fajita tacos': ['Cumin', 'Chili powder', 'Garlic powder', 'Salsa'],
  'Spinach and pepper egg wraps': ['Turmeric', 'Cumin', 'Chili powder'],
  'Spinach egg fried rice': ['Garlic powder', 'Ginger', 'Sesame oil', 'Chili oil'],
  'Black bean and egg tacos': ['Cumin', 'Chili powder', 'Garlic powder', 'Salsa'],
  'Salsa beans and rice': ['Cumin', 'Chili powder', 'Garlic powder'],
  'Rice and bean burritos': ['Cumin', 'Paprika', 'Chili powder'],
  'Beef and tomato pasta': ['Italian herbs', 'Garlic powder', 'Cinnamon', 'Chili powder'],
  'Beef and potato hash': ['Paprika', 'Garlic powder', 'Old Bay'],
  'Lentil bolognese': ['Italian herbs', 'Garlic powder', 'Paprika'],
  'Lentil and potato curry': ['Ginger', 'Garlic powder', 'Chili powder', 'Cinnamon'],
  'Carrot and lentil soup': ['Cumin', 'Ginger', 'Turmeric', 'Chili oil'],
  'Crispy potatoes with curried lentils': ['Ginger', 'Garlic powder', 'Chili powder'],
  'Roast carrot and tomato pasta': ['Italian herbs', 'Garlic powder', 'Chili powder'],
  'Lemon garlic chicken with rice': ['Paprika', 'Italian herbs', 'Old Bay'],
  'Tomato and spinach pasta': ['Italian herbs', 'Chili powder'],
  'Creamy chickpea curry': ['Ginger', 'Chili powder', 'Cinnamon'],
  'Black bean and avocado tacos': ['Cumin', 'Chili powder', 'Paprika', 'Salsa'],
  'Veggie egg fried rice': ['Ginger', 'Oyster sauce', 'Chili oil'],
  'Shakshuka with avocado': ['Cumin', 'Paprika', 'Chili powder'],
  'Roast salmon and potatoes': ['Old Bay', 'Paprika', 'Italian herbs'],
  'Red lentil soup': ['Ginger', 'Turmeric', 'Chili oil'],
  'Greek chicken wraps': ['Italian herbs', 'Paprika', 'Garlic powder'],
  'Sticky tofu noodles': ['Ginger', 'Oyster sauce', 'Chili oil'],
  'Lemon tuna pasta': ['Italian herbs', 'Chili powder', 'Old Bay'],
  'Loaded sweet potatoes': ['Cumin', 'Chili powder', 'Cinnamon'],
  'Mushroom and spinach omelette': ['Garlic powder', 'Paprika'],
  'Beef and pepper rice bowls': ['Ginger', 'Oyster sauce', 'Chili oil'],
}

// One shop, one dish a day: each week uses the same 7 foods. Sauces, salt and pepper aren't counted.
// Dishes using the food that spoils first come first, starting on Monday.
export const weeks = [
  [
    { name: 'Chicken and pepper rice bowls', minutes: 30,
      items: { 'Chicken breast': 450, 'Rice': 225, 'Bell peppers': 2, 'Soy sauce': 30, 'Cooking oil': 15 },
      steps: ['Cook the rice by its packet.', 'Slice the chicken thinly and fry in the oil for 6 to 8 minutes, until no pink is left.', 'Add the sliced peppers for 4 minutes, then the soy sauce.', 'Serve over the rice.'] },
    { name: 'Chicken fajita tacos', minutes: 20,
      items: { 'Chicken breast': 450, 'Tortillas': 6, 'Bell peppers': 2, 'Cooking oil': 15 },
      steps: ['Slice the chicken and peppers into strips.', 'Fry in the oil for 8 to 10 minutes, until the chicken has no pink left.', 'Warm the tortillas in a dry pan.', 'Fill the tortillas and add any toppings you like.'] },
    { name: 'Spinach and pepper egg wraps', minutes: 15,
      items: { 'Eggs': 6, 'Tortillas': 3, 'Spinach': 150, 'Bell peppers': 1, 'Cooking oil': 15 },
      steps: ['Fry the diced pepper in the oil for 4 minutes, then wilt in the spinach.', 'Add the beaten eggs and stir until set.', 'Warm the tortillas, fill and roll up.'] },
    { name: 'Spinach egg fried rice', minutes: 25,
      items: { 'Rice': 225, 'Eggs': 4, 'Spinach': 150, 'Bell peppers': 1, 'Soy sauce': 30, 'Cooking oil': 15 },
      steps: ['Cook the rice by its packet and drain it well.', 'Fry the diced pepper in the oil for 4 minutes, then wilt in the spinach.', 'Push it aside and scramble the eggs in the space until set.', 'Add the rice and soy sauce and fry until hot all the way through.'] },
    { name: 'Black bean and egg tacos', minutes: 15,
      items: { 'Black beans': 400, 'Eggs': 3, 'Tortillas': 6, 'Cooking oil': 10 },
      steps: ['Warm the drained beans with a splash of water and mash them a little.', 'Scramble the eggs in the oil until set.', 'Fill warm tortillas with the beans and eggs.'] },
    { name: 'Salsa beans and rice', minutes: 25,
      items: { 'Rice': 225, 'Black beans': 400, 'Bell peppers': 2, 'Salsa': 120, 'Cooking oil': 15 },
      steps: ['Cook the rice by its packet.', 'Fry the diced peppers in the oil for 5 minutes.', 'Add the drained beans and salsa and simmer for 5 minutes.', 'Serve over the rice.'] },
    { name: 'Rice and bean burritos', minutes: 25,
      items: { 'Rice': 150, 'Black beans': 400, 'Tortillas': 6, 'Salsa': 120 },
      steps: ['Cook the rice by its packet.', 'Warm the drained beans with the salsa, then stir in the rice.', 'Fill the tortillas and roll up.', 'Toast them in a dry pan for 2 minutes a side.'] },
  ],
  [
    { name: 'Beef and tomato pasta', minutes: 30,
      items: { 'Ground beef': 300, 'Pasta': 270, 'Canned tomatoes': 400, 'Onions': 1, 'Carrots': 1 },
      steps: ['Brown the beef for 6 to 8 minutes, until no pink is left.', 'Add the finely chopped onion and carrot for 5 minutes.', 'Add the tomatoes and simmer for 12 minutes while you boil the pasta.', 'Mix together.'] },
    { name: 'Beef and potato hash', minutes: 35,
      items: { 'Ground beef': 300, 'Potatoes': 750, 'Onions': 1, 'Cooking oil': 15 },
      steps: ['Fry small potato cubes in the oil with a lid on for 15 minutes, stirring now and then.', 'Take them out and brown the beef and chopped onion for 8 minutes, until no pink is left.', 'Put the potatoes back and fry until crisp.'] },
    { name: 'Lentil bolognese', minutes: 35,
      items: { 'Red lentils': 150, 'Pasta': 225, 'Canned tomatoes': 400, 'Onions': 1, 'Cooking oil': 15 },
      steps: ['Fry the chopped onion in the oil for 5 minutes.', 'Add the rinsed lentils, tomatoes and enough water to cover by 3 cm (1 inch). Simmer for 20 minutes, until soft.', 'Boil the pasta and mix it in.'] },
    { name: 'Lentil and potato curry', minutes: 40,
      items: { 'Red lentils': 200, 'Potatoes': 500, 'Canned tomatoes': 400, 'Onions': 1, 'Cumin': 2, 'Turmeric': 1, 'Cooking oil': 15 },
      steps: ['Fry the chopped onion in the oil for 5 minutes, then stir in the cumin and turmeric.', 'Add small potato cubes, the rinsed lentils, tomatoes and enough water to cover by 3 cm (1 inch).', 'Simmer for 25 minutes, until the potatoes are soft.'] },
    { name: 'Carrot and lentil soup', minutes: 35,
      items: { 'Red lentils': 200, 'Carrots': 4, 'Canned tomatoes': 400, 'Onions': 1, 'Cooking oil': 15 },
      steps: ['Fry the chopped onion and carrots in the oil for 6 minutes.', 'Add the rinsed lentils, tomatoes and enough water to cover by 5 cm (2 inches).', 'Simmer for 25 minutes, until soft, then season.'] },
    { name: 'Crispy potatoes with curried lentils', minutes: 45,
      items: { 'Potatoes': 750, 'Red lentils': 200, 'Carrots': 2, 'Onions': 1, 'Cumin': 2, 'Turmeric': 1, 'Cooking oil': 25 },
      steps: ['Heat the oven to 200°C (400°F). Roast potato chunks in most of the oil for 40 minutes.', 'Fry the chopped onion and carrots in the rest of the oil for 6 minutes, then add the cumin and turmeric.', 'Add the rinsed lentils and enough water to cover by 3 cm (1 inch) and simmer for 20 minutes.', 'Serve the lentils over the potatoes.'] },
    { name: 'Roast carrot and tomato pasta', minutes: 35,
      items: { 'Pasta': 270, 'Carrots': 4, 'Canned tomatoes': 400, 'Onions': 1, 'Cooking oil': 20 },
      steps: ['Heat the oven to 200°C (400°F). Roast sliced carrots and onion in the oil for 25 minutes.', 'Stir in the tomatoes and roast for 5 more minutes.', 'Boil the pasta and mix it in.'] },
  ],
].map((week) => week.map((dish) => ({ ...dish, servings: 3 })))

// More to choose from, each using at most 7 foods.
const ideas = [
  { name: 'Lemon garlic chicken with rice', minutes: 30,
    items: { 'Chicken breast': 300, 'Broccoli': 250, 'Rice': 150, 'Garlic cloves': 3, 'Lemon': 1, 'Cooking oil': 15, 'Butter': 15 },
    steps: ['Cook the rice by its packet.', 'Slice the chicken thinly and fry in the oil for 6 to 8 minutes, until no pink is left.', 'Add chopped garlic, small broccoli florets and a splash of water. Cover for 4 minutes.', 'Stir in the butter and lemon juice, and serve over the rice.'] },
  { name: 'Tomato and spinach pasta', minutes: 25,
    items: { 'Pasta': 180, 'Canned tomatoes': 400, 'Spinach': 100, 'Garlic cloves': 2, 'Onions': 1, 'Cooking oil': 15, 'Black olives': 50 },
    steps: ['Fry the chopped onion in the oil for 5 minutes, then add the garlic for 1 minute.', 'Add the tomatoes and simmer while you boil the pasta.', 'Stir the spinach into the sauce until it wilts.', 'Mix in the drained pasta and the olives.'] },
  { name: 'Creamy chickpea curry', minutes: 30,
    items: { 'Chickpeas': 240, 'Coconut milk': 200, 'Canned tomatoes': 200, 'Onions': 1, 'Garlic cloves': 2, 'Cumin': 1.5, 'Turmeric': 0.5, 'Rice': 150 },
    steps: ['Cook the rice by its packet.', 'Soften the chopped onion and garlic in a few spoons of the coconut milk for 5 minutes.', 'Stir in the cumin and turmeric, then the tomatoes, drained chickpeas and the rest of the coconut milk.', 'Simmer for 15 minutes and serve with the rice.'] },
  { name: 'Black bean and avocado tacos', minutes: 15,
    items: { 'Tortillas': 4, 'Black beans': 240, 'Sweetcorn': 100, 'Avocado': 1, 'Lime': 1, 'Onions': 1 },
    steps: ['Warm the drained beans and sweetcorn with a splash of water and mash them a little.', 'Warm the tortillas in a dry pan.', 'Fill with the beans, sliced avocado and finely chopped onion.', 'Finish with a squeeze of lime.'] },
  { name: 'Veggie egg fried rice', minutes: 25,
    items: { 'Rice': 150, 'Eggs': 3, 'Frozen peas': 100, 'Carrots': 1, 'Soy sauce': 30, 'Garlic cloves': 2, 'Sesame oil': 10 },
    steps: ['Cook the rice by its packet and drain it well.', 'Fry the finely diced carrot in the oil for 4 minutes, then add the garlic and peas for 2 minutes.', 'Push everything aside and scramble the eggs in the space until set.', 'Add the rice and soy sauce and fry until hot all the way through.'] },
  { name: 'Shakshuka with avocado', minutes: 30,
    items: { 'Eggs': 4, 'Canned tomatoes': 400, 'Bell peppers': 1, 'Onions': 1, 'Avocado': 1, 'Cooking oil': 15, 'Bread slices': 4 },
    steps: ['Fry the sliced onion and pepper in the oil for 8 minutes.', 'Add the tomatoes and simmer for 8 minutes, until thick.', 'Make a dip for each egg, crack them in, cover, and cook for 5 to 8 minutes until set.', 'Top with sliced avocado and serve with toast.'] },
  { name: 'Roast salmon and potatoes', minutes: 45,
    items: { 'Salmon': 260, 'Potatoes': 400, 'Broccoli': 250, 'Lemon': 1, 'Cooking oil': 20, 'Garlic cloves': 2, 'Butter': 10 },
    steps: ['Heat the oven to 200°C (400°F). Roast small potato chunks in the oil for 25 minutes.', 'Add the broccoli and salmon. Top the salmon with chopped garlic and the butter.', 'Roast for 12 to 15 minutes, until the salmon flakes easily.', 'Squeeze over the lemon.'] },
  { name: 'Red lentil soup', minutes: 35,
    items: { 'Red lentils': 150, 'Carrots': 2, 'Onions': 1, 'Garlic cloves': 2, 'Cumin': 1, 'Canned tomatoes': 400, 'Cooking oil': 15 },
    steps: ['Fry the chopped onion and carrots in the oil for 6 minutes.', 'Stir in the garlic and cumin for 1 minute.', 'Add rinsed lentils, the tomatoes and enough water to cover by 5 cm (2 inches).', 'Simmer for 20 to 25 minutes, until soft, then season.'] },
  { name: 'Greek chicken wraps', minutes: 20,
    items: { 'Chicken breast': 300, 'Tortillas': 4, 'Greek yogurt': 100, 'Cucumber': 1, 'Cherry tomatoes': 150, 'Black olives': 40, 'Cooking oil': 10 },
    steps: ['Slice the chicken thinly and fry in the oil for 6 to 8 minutes, until no pink is left.', 'Chop the cucumber and tomatoes.', 'Spread the tortillas with yogurt.', 'Fill with chicken, vegetables and olives, then roll up.'] },
  { name: 'Sticky tofu noodles', minutes: 25,
    items: { 'Noodles': 150, 'Tofu': 280, 'Broccoli': 200, 'Soy sauce': 30, 'Honey': 15, 'Garlic cloves': 2, 'Sesame oil': 15 },
    steps: ['Pat the tofu dry, cube it, and fry in the oil for 8 to 10 minutes, until golden.', 'Boil the noodles, adding the broccoli for the last 3 minutes.', 'Add the garlic to the tofu for 1 minute, then the soy sauce and honey.', 'Toss in the drained noodles and broccoli.'] },
  { name: 'Lemon tuna pasta', minutes: 15,
    items: { 'Pasta': 180, 'Canned tuna': 145, 'Frozen peas': 100, 'Lemon': 1, 'Garlic cloves': 2, 'Cooking oil': 20, 'Cherry tomatoes': 150 },
    steps: ['Boil the pasta, adding the peas for the last 3 minutes. Save a cup of the water.', 'Warm the garlic in the oil for 1 minute, then add the drained tuna.', 'Add the pasta, peas, lemon juice and a splash of the saved water.', 'Stir in the halved cherry tomatoes.'] },
  { name: 'Loaded sweet potatoes', minutes: 55,
    items: { 'Sweet potatoes': 600, 'Black beans': 240, 'Sweetcorn': 100, 'Salsa': 80, 'Greek yogurt': 60, 'Avocado': 1, 'Lime': 1 },
    steps: ['Heat the oven to 200°C (400°F). Prick the sweet potatoes and bake for 45 to 50 minutes, until soft.', 'Warm the drained beans and sweetcorn with the salsa.', 'Split the potatoes and fill with the beans.', 'Top with avocado, yogurt and lime juice.'] },
  { name: 'Mushroom and spinach omelette', minutes: 20,
    items: { 'Eggs': 5, 'Mushrooms': 200, 'Spinach': 80, 'Cherry tomatoes': 150, 'Butter': 15, 'Onions': 1, 'Bread slices': 2 },
    steps: ['Fry the sliced onion and mushrooms in half the butter for 8 minutes. Add the halved tomatoes and spinach until wilted, then set aside.', 'Melt the rest of the butter and pour in the beaten eggs.', 'When the eggs are nearly set, add the vegetables, fold, and cook until set.', 'Cut to share and serve with toast.'] },
  { name: 'Beef and pepper rice bowls', minutes: 25,
    items: { 'Ground beef': 250, 'Rice': 150, 'Bell peppers': 2, 'Soy sauce': 30, 'Honey': 10, 'Garlic cloves': 2, 'Spring onions': 3 },
    steps: ['Cook the rice by its packet.', 'Brown the beef for 6 to 8 minutes, until no pink is left.', 'Add the sliced peppers and garlic for 4 minutes, then the soy sauce and honey.', 'Serve over the rice with sliced spring onions.'] },
].map((dish) => ({ ...dish, servings: 2 }))

export const dishes = [...weeks.flat(), ...ideas].map((dish) => ({ ...dish, extras: tastier[dish.name] }))

const dayNumber = (date) => Date.parse(date) / 86_400_000

// A different dish from the list each day, going back to the start after the last one.
export const pickFor = (date, list) => list[dayNumber(date) % list.length]

// Day 0 (1 January 1970) was a Thursday, so adding 3 makes each week start on Monday.
// shortcut: repeats every 2 weeks, add more weeks for a longer run
export const weekOn = (date) => weeks[Math.floor((dayNumber(date) + 3) / 7) % weeks.length]
