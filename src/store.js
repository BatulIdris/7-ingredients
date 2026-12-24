import { useEffect, useState } from 'react'
import { pantry } from './dishes.js'

const KEY = '7-ingredients-2'
const FIRST_VERSION = '7-ingredients'
const empty = { people: 2, have: ['Cooking oil'], myFoods: [], recipes: [], planned: [], goal: 0, log: [] }

export const example = {
  ...empty,
  have: ['Cooking oil', 'Soy sauce', 'Eggs', 'Rice', 'Tortillas', 'Bell peppers', 'Spinach'],
}

// The first version stored amounts and calories for each food. Its data is left in place, only read.
export function fromFirstVersion({ foods = [], recipes = [], goal = 0, log = [] }) {
  const renamed = { 'Olive oil': 'Cooking oil', 'Tuna, canned': 'Canned tuna' }
  const rename = (name) => renamed[name] ?? name.replace(/, (dry|firm)$/, '')
  const food = (id) => foods.find((f) => f.id === id)
  const own = recipes.filter((r) => !r.steps && r.id !== 'r1' && r.id !== 'r2')
  return {
    ...empty,
    goal,
    log,
    have: [...new Set([...empty.have, ...foods.filter((f) => f.have > 0).map((f) => rename(f.name))])],
    myFoods: [...new Set(foods.map((f) => rename(f.name)).filter((name) => !(name in pantry)))],
    recipes: own.map((r) => ({
      name: r.name, own: true, minutes: null, servings: r.servings, steps: [],
      items: Object.fromEntries(r.items.map((i) => [rename(food(i.foodId).name), null])),
      kcal: Math.round(r.items.reduce((sum, i) => sum + (food(i.foodId).kcal / food(i.foodId).per) * i.qty, 0) / r.servings),
    })),
  }
}

function load() {
  const saved = localStorage.getItem(KEY)
  const first = localStorage.getItem(FIRST_VERSION)
  try {
    if (saved) return { ...empty, ...JSON.parse(saved) }
    return first ? fromFirstVersion(JSON.parse(first)) : empty
  } catch {
    if (saved) localStorage.setItem(`${KEY}-unreadable`, saved) // keep a copy before the next save replaces it
    return empty
  }
}

// shortcut: data lives in one browser, move to a database with sign-in when you need it on two devices
export function useKitchen() {
  const [state, setState] = useState(load)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state])
  return [state, setState]
}
