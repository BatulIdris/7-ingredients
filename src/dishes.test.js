import { test } from 'node:test'
import assert from 'node:assert/strict'
import { keeps, common, dishes, isSauce, pantry, pickFor, weekOn, weeks } from './dishes.js'
import { kcalPerServing } from './kitchen.js'

test('each week is 7 dishes made from exactly 7 foods, sauces aside', () => {
  for (const week of weeks) {
    assert.equal(week.length, 7)
    assert.equal(new Set(week.flatMap((d) => Object.keys(d.items)).filter((n) => !isSauce(n))).size, 7)
  }
})

test('every dish has exactly 7 known ingredients and a believable calorie count', () => {
  assert.equal(new Set(dishes.map((d) => d.name)).size, dishes.length)
  for (const dish of dishes) {
    const names = [...Object.keys(dish.items), ...Object.keys(dish.flavor ?? {})]
    names.forEach((name) => assert.ok(pantry[name], `${dish.name}: ${name}`))
    assert.equal(new Set(names).size, 7, dish.name)
    assert.equal(names.length, 7, dish.name)
    const kcal = kcalPerServing(dish)
    assert.ok(kcal > 300 && kcal < 900, `${dish.name}: ${kcal}`)
  }
})

test('the first screen offers real foods', () => common.forEach((name) => assert.ok(pantry[name], name)))

test('the pick changes daily and goes back to the start of the list', () => {
  const picks = ['2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03'].map((d) => pickFor(d, ['a', 'b', 'c']))
  assert.equal(new Set(picks.slice(0, 3)).size, 3)
  assert.equal(picks[3], picks[0])
})

test('the weekly seven stays the same Monday to Sunday, then changes', () => {
  assert.equal(weekOn('2026-12-28'), weekOn('2027-01-03'))
  assert.notEqual(weekOn('2027-01-04'), weekOn('2027-01-03'))
})

test('every food you can tick is used in at least one dish', () => {
  const used = new Set(dishes.flatMap((d) => Object.keys({ ...d.items, ...d.flavor })))
  assert.deepEqual(Object.keys(pantry).filter((name) => !used.has(name)), [])
})

test('storage notes are for foods in the app', () => {
  assert.deepEqual(Object.keys(keeps).filter((name) => !pantry[name]), [])
})
