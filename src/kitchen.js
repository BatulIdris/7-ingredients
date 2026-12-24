// The kitchen logic, kept free of React so it can be tested on its own.
// dish: { name, minutes, servings, items: { [food name]: amount }, steps }
// flavor: more items that make up the 7 but are never needed, so they don't count as missing
// have: the names of the foods you've ticked
import { pantry } from './dishes.js'

export const missing = (dish, have) => Object.keys(dish.items).filter((name) => !have.includes(name))

export const closestFirst = (dishes, have) =>
  dishes.toSorted((a, b) => missing(a, have).length - missing(b, have).length)

// Your own recipes have no amounts, so there is nothing to scale.
export function scaled(dish, people) {
  const scale = (items = {}) => Object.fromEntries(Object.entries(items).map(([name, qty]) => [name, qty && (qty * people) / dish.servings]))
  return { ...dish, items: scale(dish.items), flavor: scale(dish.flavor) }
}

// Whole eggs and onions, rounded up so you never buy too few. Teaspoons go to the nearest half, grams and ml to the nearest 5.
export function amount(name, qty) {
  if (!qty) return ''
  const [unit] = pantry[name]
  if (unit === 'tsp') return `${Math.max(0.5, Math.round(qty * 2) / 2)} tsp`
  return unit === 'each' ? `${Math.ceil(qty - 1e-9)}` : `${Math.max(5, Math.round(qty / 5) * 5)} ${unit}`
}

// Adds up every planned dish first, so two dishes sharing a food ask for enough of it.
export function shoppingList(planned, have) {
  const need = new Map()
  for (const [name, qty] of planned.flatMap((dish) => Object.entries(dish.items))) {
    if (!have.includes(name)) need.set(name, (need.get(name) ?? 0) + qty)
  }
  return [...need].map(([name, qty]) => ({ name, qty }))
}

// Your own recipes carry the calories you typed in, or null.
export function kcalPerServing(dish) {
  if (dish.own) return dish.kcal
  const total = Object.entries({ ...dish.items, ...dish.flavor }).reduce((sum, [name, qty]) => {
    const [, kcal, per] = pantry[name]
    return sum + (kcal / per) * qty
  }, 0)
  return Math.round(total / dish.servings)
}

export const eatenOn = (log, date) =>
  log.filter((e) => e.date === date).reduce((sum, e) => sum + e.kcal, 0)

// en-CA formats as YYYY-MM-DD in the user's own time zone; toISOString would use UTC.
export const today = () => new Date().toLocaleDateString('en-CA')

// US advice allows 3 to 4 days for rice too; the UK's NHS says 1, so rice gets the careful answer.
export const leftovers = (dish) => (Object.keys(dish.items).some((name) => /\brice\b/i.test(name)) ? 'Eat them within 1 day, because rice goes bad faster than you think.' : 'Eat them within 3 to 4 days.')
