import { test } from 'node:test'
import assert from 'node:assert/strict'
import { leftovers, amount, closestFirst, eatenOn, missing, scaled, shoppingList } from './kitchen.js'
import { fromFirstVersion } from './store.js'

const friedRice = { name: 'Fried rice', items: { Eggs: 2, 'Rice': 100 } }
const omelette = { name: 'Omelette', items: { Eggs: 3, Spinach: 50, Butter: 10 } }

test('missing lists only foods you have not ticked', () => {
  assert.deepEqual(missing(friedRice, ['Eggs']), ['Rice'])
  assert.deepEqual(missing(friedRice, ['Eggs', 'Rice']), [])
})

test('dishes missing the least come first', () => {
  assert.deepEqual(closestFirst([omelette, friedRice], ['Rice']), [friedRice, omelette])
})

test('two dishes sharing a food are added together, and ticked foods are left out', () => {
  assert.deepEqual(shoppingList([friedRice, omelette], ['Spinach', 'Butter']), [{ name: 'Eggs', qty: 5 }, { name: 'Rice', qty: 100 }])
})

test('only the chosen day is counted', () => {
  assert.equal(eatenOn([{ date: '2026-01-01', kcal: 300 }, { date: '2026-01-02', kcal: 500 }], '2026-01-02'), 500)
})

test('data from the first version carries over', () => {
  const next = fromFirstVersion({
    goal: 1800, log: [{ id: 'a' }],
    foods: [{ id: 'o', name: 'Olive oil', kcal: 810, per: 100, have: 0 }, { id: 'm', name: 'Mango', kcal: 100, per: 1, have: 2 }],
    recipes: [{ id: 'x', name: 'Mango bowl', servings: 2, items: [{ foodId: 'm', qty: 2 }] }, { id: 'y', name: 'Built in', steps: ['x'], servings: 2, items: [] }],
  })
  assert.deepEqual(next.have, ['Cooking oil', 'Mango'])
  assert.deepEqual(next.myFoods, ['Mango'])
  assert.deepEqual(next.recipes.map((r) => [r.name, r.kcal, r.items]), [['Mango bowl', 100, { Mango: null }]])
  assert.equal(next.goal, 1800)
})

test('amounts scale to the people you cook for, and own recipes stay as they are', () => {
  const dish = { servings: 3, items: { Eggs: 4, Rice: 225 } }
  const forTwo = scaled(dish, 2).items
  assert.equal(amount('Eggs', forTwo.Eggs), '3')
  assert.equal(amount('Rice', forTwo.Rice), '150 g')
  assert.equal(amount('Cumin', 1.33), '1.5 tsp')
  assert.equal(amount('Eggs', scaled(dish, 3).items.Eggs), '4')
  assert.deepEqual(scaled({ servings: 2, items: { Mango: null } }, 5).items, { Mango: null })
  assert.equal(amount('Mango', null), '')
})

test('leftovers with rice get the shorter time', () => {
  assert.match(leftovers({ items: { Rice: 150 } }), /1 day/)
  assert.match(leftovers({ items: { Pasta: 160 } }), /3 to 4 days/)
})
