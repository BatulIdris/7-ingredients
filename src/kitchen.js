// All the kitchen maths, kept free of React so it can be tested on its own.
// food:   { id, name, unit, kcal, per, have }   e.g. 365 kcal per 100 g, 500 g at home
// recipe: { id, name, servings, items: [{ foodId, qty }] }

export const round = (n) => Math.round(n * 100) / 100

const find = (foods, id) => foods.find((f) => f.id === id)

export function kcalPerServing(recipe, foods) {
  const total = recipe.items.reduce((sum, { foodId, qty }) => {
    const food = find(foods, foodId)
    return sum + (food.kcal / food.per) * qty
  }, 0)
  return Math.round(total / recipe.servings)
}

// What you still need to make all of these recipes, adding up ingredients they share.
export function toBuy(recipes, foods) {
  const need = new Map()
  for (const { foodId, qty } of recipes.flatMap((r) => r.items)) {
    need.set(foodId, (need.get(foodId) ?? 0) + qty)
  }
  return [...need]
    .map(([id, qty]) => ({ food: find(foods, id), qty: round(qty - find(foods, id).have) }))
    .filter(({ qty }) => qty > 0)
}

export function takeIngredients(recipe, foods) {
  return foods.map((food) => {
    const used = recipe.items.filter((i) => i.foodId === food.id).reduce((sum, i) => sum + i.qty, 0)
    return used ? { ...food, have: Math.max(0, round(food.have - used)) } : food
  })
}

export const eatenOn = (log, date) =>
  log.filter((e) => e.date === date).reduce((sum, e) => sum + e.kcal, 0)

// en-CA formats as YYYY-MM-DD in the user's own time zone; toISOString would use UTC.
export const today = () => new Date().toLocaleDateString('en-CA')
