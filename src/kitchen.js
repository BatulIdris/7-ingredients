// The kitchen logic, kept free of React so it can be tested on its own.
// dish: { name, minutes, servings, items: { [food name]: amount }, steps }
// have: the names of the foods you've ticked
import { pantry } from './dishes.js'

export const missing = (dish, have) => Object.keys(dish.items).filter((name) => !have.includes(name))

export const closestFirst = (dishes, have) =>
  dishes.toSorted((a, b) => missing(a, have).length - missing(b, have).length)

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
  const total = Object.entries(dish.items).reduce((sum, [name, qty]) => {
    const [, kcal, per] = pantry[name]
    return sum + (kcal / per) * qty
  }, 0)
  return Math.round(total / dish.servings)
}

export const eatenOn = (log, date) =>
  log.filter((e) => e.date === date).reduce((sum, e) => sum + e.kcal, 0)

// en-CA formats as YYYY-MM-DD in the user's own time zone; toISOString would use UTC.
export const today = () => new Date().toLocaleDateString('en-CA')
