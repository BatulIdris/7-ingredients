import { test } from 'node:test'
import assert from 'node:assert/strict'
import { closestDishes, dishes, dishOn, pantry, toRecipe } from './dishes.js'
import { kcalPerServing } from './kitchen.js'

let n = 0
const newId = () => `id${n++}`

test('every dish has 7 known ingredients and a believable calorie count', () => {
  for (const dish of dishes) {
    const names = Object.keys(dish.items)
    assert.equal(names.length, 7, dish.name)
    names.forEach((name) => assert.ok(pantry[name], `${dish.name}: ${name}`))
    const { recipe, foods } = toRecipe(dish, [], newId)
    const kcal = kcalPerServing(recipe, foods)
    assert.ok(kcal > 300 && kcal < 900, `${dish.name}: ${kcal}`)
  }
})

test('each day in a two-week run has a different dish, across a month end', () => {
  const days = Array.from({ length: 14 }, (_, i) => new Date(Date.UTC(2026, 11, 25 + i)).toISOString().slice(0, 10))
  assert.equal(new Set(days.map((d) => dishOn(d).name)).size, 14)
})

test('foods you already have are reused, not duplicated', () => {
  const mine = { id: 'mine', name: 'eggs', unit: 'each', kcal: 80, per: 1, have: 6 }
  const { foods, recipe } = toRecipe(dishes.find((d) => d.items.Eggs), [mine], newId)
  assert.equal(foods.length, 7)
  assert.ok(recipe.items.some((i) => i.foodId === 'mine'))
})

test('dishes you can cook now come first, then the ones missing least', () => {
  const shakshuka = dishes.find((d) => d.name.startsWith('Shakshuka'))
  const { foods, recipe } = toRecipe(shakshuka, [], newId)
  const stocked = foods.map((f) => ({ ...f, have: recipe.items.find((i) => i.foodId === f.id).qty }))
  const ranked = closestDishes(stocked, newId)
  assert.equal(ranked.length, dishes.length)
  assert.equal(ranked[0].dish, shakshuka)
  assert.equal(ranked[0].missing.length, 0)
  const counts = ranked.map((r) => r.missing.length)
  assert.deepEqual(counts, counts.toSorted((a, b) => a - b))
})
