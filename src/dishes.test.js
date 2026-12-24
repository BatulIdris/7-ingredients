import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dishes, dishOn, isSauce, pantry, weekOn, weeks } from './dishes.js'
import { kcalPerServing } from './kitchen.js'

test('each week is 7 dishes made from exactly 7 foods, sauces aside', () => {
  for (const week of weeks) {
    assert.equal(week.length, 7)
    assert.equal(new Set(week.flatMap((d) => Object.keys(d.items)).filter((n) => !isSauce(n))).size, 7)
  }
})

test('every dish has known foods, at most 7, and a believable calorie count', () => {
  assert.equal(new Set(dishes.map((d) => d.name)).size, dishes.length)
  for (const dish of dishes) {
    const names = Object.keys(dish.items)
    names.forEach((name) => assert.ok(pantry[name], `${dish.name}: ${name}`))
    assert.ok(names.length <= 7, dish.name)
    const kcal = kcalPerServing(dish)
    assert.ok(kcal > 300 && kcal < 900, `${dish.name}: ${kcal}`)
  }
})

test('Monday to Sunday cooks through one week in order, across a new year', () => {
  const days = Array.from({ length: 7 }, (_, i) => new Date(Date.UTC(2026, 11, 28 + i)).toISOString().slice(0, 10))
  assert.deepEqual(days.map(dishOn), weekOn(days[0]))
  assert.notEqual(weekOn('2027-01-04'), weekOn(days[0]))
})
