import { test } from 'node:test'
import assert from 'node:assert/strict'
import { eatenOn, kcalPerServing, takeIngredients, toBuy } from './kitchen.js'

const foods = [
  { id: 'egg', name: 'Eggs', unit: 'each', kcal: 72, per: 1, have: 3 },
  { id: 'rice', name: 'Rice', unit: 'g', kcal: 365, per: 100, have: 100 },
]
const friedRice = { id: 'a', servings: 2, items: [{ foodId: 'egg', qty: 2 }, { foodId: 'rice', qty: 100 }] }
const omelette = { id: 'b', servings: 1, items: [{ foodId: 'egg', qty: 3 }] }

test('calories are split across servings', () => {
  assert.equal(kcalPerServing(friedRice, foods), 255) // (144 + 365) / 2
})

test('a recipe you have everything for needs nothing', () => {
  assert.deepEqual(toBuy([friedRice], foods), [])
})

test('two recipes sharing an ingredient are added together', () => {
  assert.deepEqual(toBuy([friedRice, omelette], foods), [{ food: foods[0], qty: 2 }])
})

test('cooking uses ingredients up and never goes below zero', () => {
  assert.deepEqual(takeIngredients(friedRice, foods).map((f) => f.have), [1, 0])
  assert.equal(takeIngredients(omelette, [{ ...foods[0], have: 1 }])[0].have, 0)
})

test('only the chosen day is counted', () => {
  assert.equal(eatenOn([{ date: '2026-01-01', kcal: 300 }, { date: '2026-01-02', kcal: 500 }], '2026-01-02'), 500)
})
