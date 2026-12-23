import { useEffect, useState } from 'react'

const KEY = 'cute-kitchen'
export const empty = { goal: 0, foods: [], recipes: [], planned: [], log: [] }

// Calories are approximate; every food can be replaced with the numbers on your own packet.
export const example = {
  goal: 2000,
  foods: [
    { id: 'egg', name: 'Eggs', unit: 'each', kcal: 72, per: 1, have: 6 },
    { id: 'rice', name: 'Rice, dry', unit: 'g', kcal: 365, per: 100, have: 500 },
    { id: 'spinach', name: 'Spinach', unit: 'g', kcal: 23, per: 100, have: 120 },
    { id: 'tortilla', name: 'Tortillas', unit: 'each', kcal: 140, per: 1, have: 2 },
    { id: 'beans', name: 'Black beans', unit: 'g', kcal: 91, per: 100, have: 0 },
    { id: 'cheddar', name: 'Cheddar', unit: 'g', kcal: 403, per: 100, have: 80 },
  ],
  recipes: [
    { id: 'r1', name: 'Egg fried rice', servings: 2, items: [{ foodId: 'egg', qty: 3 }, { foodId: 'rice', qty: 150 }, { foodId: 'spinach', qty: 60 }] },
    { id: 'r2', name: 'Bean and cheese tacos', servings: 2, items: [{ foodId: 'tortilla', qty: 4 }, { foodId: 'beans', qty: 240 }, { foodId: 'cheddar', qty: 60 }] },
  ],
  planned: ['r2'],
  log: [],
}

function load() {
  const saved = localStorage.getItem(KEY)
  if (!saved) return empty
  try {
    return { ...empty, ...JSON.parse(saved) }
  } catch {
    localStorage.setItem(`${KEY}-unreadable`, saved) // keep a copy before the next save replaces it
    return empty
  }
}

// shortcut: data lives in one browser, move to a database with sign-in when you need it on two devices
export function useKitchen() {
  const [state, setState] = useState(load)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state])
  return [state, setState]
}
