import { useState } from 'react'
import { eatenOn, kcalPerServing, round, takeIngredients, toBuy, today } from './kitchen.js'
import { closestDishes, dishOn, toRecipe } from './dishes.js'
import { example, useKitchen } from './store.js'

const id = () => crypto.randomUUID()
const amount = (qty, unit) => (unit === 'each' ? `${qty}` : `${qty} ${unit}`)
const TABS = ['Today', 'Recipes', 'Kitchen', 'Shopping']

export default function App() {
  const [state, setState] = useKitchen()
  const [tab, setTab] = useState('Today')
  const patch = (changes) => setState((s) => ({ ...s, ...changes }))
  const Screen = { Today, Recipes, Kitchen, Shopping }[tab]

  return (
    <>
      <header><h1>7 Ingredients</h1></header>
      <nav aria-label="Main">
        {TABS.map((t) => (
          <button key={t} aria-current={t === tab ? 'page' : undefined} onClick={() => setTab(t)}>{t}</button>
        ))}
      </nav>
      <main>
        {state.foods.length === 0 && state.recipes.length === 0 && state.log.length === 0 && (
          <section className="welcome">
            <h2>Your kitchen is empty</h2>
            <p>Add the food you have in Kitchen, or look around with an example first.</p>
            <button className="primary" onClick={() => setState(example)}>Load the example kitchen</button>
          </section>
        )}
        <Screen state={state} patch={patch} />
      </main>
    </>
  )
}

function Today({ state, patch }) {
  const { goal, log, foods, recipes } = state
  const date = today()
  const eaten = eatenOn(log, date)
  const left = goal - eaten
  const ready = recipes.filter((r) => toBuy([r], foods).length === 0)
  const add = (name, kcal) => patch({ log: [...log, { id: id(), date, name, kcal }] })

  function quickAdd(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    add(f.get('name').trim(), Number(f.get('kcal')))
    e.target.reset()
  }

  return (
    <>
      <DishOfTheDay dish={dishOn(date)} state={state} patch={patch} />

      <section className="cup-card">
        <div className="cup" aria-hidden="true">
          <div style={{ height: `${goal ? Math.min(100, (eaten / goal) * 100) : 0}%` }} />
        </div>
        <div>
          <h2><strong>{eaten}</strong> calories today</h2>
          {goal > 0 && <p>{left >= 0 ? `${left} left of your ${goal} goal` : `${-left} over your ${goal} goal`}</p>}
          <label>Daily goal
            <input type="number" min="0" step="1" value={goal || ''} placeholder="None"
              onChange={(e) => patch({ goal: Math.max(0, Math.round(Number(e.target.value))) })} />
          </label>
        </div>
      </section>

      <WhatCanIMake state={state} patch={patch} />

      <section>
        <h2>Your recipes, ready to cook</h2>
        {ready.length === 0 && <p className="muted">Nothing yet. Recipes show up here when you have every ingredient.</p>}
        <ul>
          {ready.map((r) => {
            const kcal = kcalPerServing(r, foods)
            return (
              <li key={r.id}>
                <span>{r.name}<small>{kcal} calories a serving</small></span>
                <button onClick={() => add(r.name, kcal)}>Log a serving</button>
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2>Eaten today</h2>
        <ul>
          {log.filter((e) => e.date === date).map((e) => (
            <li key={e.id}>
              <span>{e.name}<small>{e.kcal} calories</small></span>
              <button aria-label={`Remove ${e.name}`} onClick={() => patch({ log: log.filter((x) => x.id !== e.id) })}>Remove</button>
            </li>
          ))}
        </ul>
        <form onSubmit={quickAdd}>
          <label className="wide">Something else <input name="name" required pattern=".*\S.*" /></label>
          <label>Calories <input name="kcal" type="number" min="0" step="1" required /></label>
          <button className="primary">Log it</button>
        </form>
      </section>
    </>
  )
}

function PlanDish({ dish, state, patch, className, children }) {
  const { foods, recipes, planned } = state
  const saved = recipes.find((r) => r.name === dish.name)
  const isPlanned = saved && planned.includes(saved.id)

  function plan() {
    if (saved) patch({ planned: [...planned, saved.id] })
    else {
      const { recipe, foods: withDish } = toRecipe(dish, foods, id)
      patch({ foods: withDish, recipes: [...recipes, recipe], planned: [...planned, recipe.id] })
    }
  }

  return (
    <button className={className} disabled={isPlanned} onClick={plan}>
      {isPlanned ? 'Planned' : children}
    </button>
  )
}

function WhatCanIMake({ state, patch }) {
  const ranked = closestDishes(state.foods, id)
  const row = ({ dish, missing }) => (
    <li key={dish.name}>
      <span>{dish.name}
        <small>{dish.minutes} minutes</small>
        <small>{missing.length ? `To buy: ${missing.map((m) => m.food.name).join(', ')}` : 'You have everything'}</small>
      </span>
      <PlanDish dish={dish} state={state} patch={patch}>Plan it</PlanDish>
    </li>
  )

  return (
    <section>
      <h2>What can I make?</h2>
      <p className="muted">
        {state.foods.some((f) => f.have > 0) ? 'Closest to what you have comes first. Plan one and the rest goes on your shopping list.'
          : "Add what's in your Kitchen and the closest dishes move to the top."}
      </p>
      <ul>{ranked.slice(0, 3).map(row)}</ul>
      <details>
        <summary>See all {ranked.length} dishes</summary>
        <ul>{ranked.slice(3).map(row)}</ul>
      </details>
    </section>
  )
}

function DishOfTheDay({ dish, state, patch }) {
  const { recipe, foods: withDish } = toRecipe(dish, state.foods, id)

  return (
    <section className="dish">
      <h2>Dish of the day: {dish.name}</h2>
      <p>{dish.minutes} minutes, serves 2, about {kcalPerServing(recipe, withDish)} calories a serving</p>
      <ul className="ingredients">
        {recipe.items.map((i) => {
          const food = withDish.find((f) => f.id === i.foodId)
          return <li key={food.name}>{food.name}<small>{amount(i.qty, food.unit)}</small></li>
        })}
      </ul>
      <Steps steps={dish.steps} />
      <PlanDish className="primary" dish={dish} state={state} patch={patch}>Plan it and add to shopping</PlanDish>
    </section>
  )
}

const Steps = ({ steps }) => (
  <details>
    <summary>How to make it</summary>
    <ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol>
  </details>
)

function Recipes({ state, patch }) {
  const { foods, recipes, planned, log } = state
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('')

  function addItem(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const item = { foodId: f.get('food'), qty: Number(f.get('qty')) }
    setItems([...items.filter((i) => i.foodId !== item.foodId), item])
    e.target.reset()
  }

  function save(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    patch({ recipes: [...recipes, { id: id(), name: f.get('name').trim(), servings: Number(f.get('servings')), items }] })
    setItems([])
    e.target.reset()
  }

  function cook(r) {
    patch({ foods: takeIngredients(r, foods), planned: planned.filter((p) => p !== r.id) })
    setMessage(`Cooked ${r.name}. Its ingredients are off your shelf.`)
  }

  function logServing(r) {
    patch({ log: [...log, { id: id(), date: today(), name: r.name, kcal: kcalPerServing(r, foods) }] })
    setMessage(`Logged a serving of ${r.name}.`)
  }

  const food = (foodId) => foods.find((f) => f.id === foodId)

  return (
    <>
      <section>
        <h2>Your recipes</h2>
        <p role="status" className="muted">{message}</p>
        {recipes.length === 0 && <p className="muted">No recipes yet. Add your first one below.</p>}
        <ul>
          {recipes.map((r) => {
            const missing = toBuy([r], foods)
            const isPlanned = planned.includes(r.id)
            return (
              <li key={r.id}>
                <span>{r.name}
                  <small>{kcalPerServing(r, foods)} calories a serving, serves {r.servings}</small>
                  <small>{missing.length ? `Missing: ${missing.map((m) => m.food.name).join(', ')}` : 'You have everything'}</small>
                  {r.steps && <Steps steps={r.steps} />}
                </span>
                <span className="actions">
                  <button disabled={missing.length > 0} onClick={() => cook(r)}>Cook it</button>
                  <button onClick={() => logServing(r)}>Log a serving</button>
                  <button aria-pressed={isPlanned} onClick={() => patch({ planned: isPlanned ? planned.filter((p) => p !== r.id) : [...planned, r.id] })}>
                    {isPlanned ? 'Planned' : 'Plan it'}
                  </button>
                  <button aria-label={`Remove ${r.name}`} onClick={() => confirm(`Remove ${r.name}?`) && patch({ recipes: recipes.filter((x) => x.id !== r.id), planned: planned.filter((p) => p !== r.id) })}>Remove</button>
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2>Add a recipe</h2>
        {foods.length === 0 ? <p className="muted">Add its ingredients in Kitchen first. Foods you don't have yet can be set to 0.</p> : (
          <>
            <form onSubmit={addItem}>
              <label className="wide">Ingredient
                <select name="food">{foods.map((f) => <option key={f.id} value={f.id}>{f.name} ({f.unit})</option>)}</select>
              </label>
              <label>Amount <input name="qty" type="number" min="0.01" step="any" required /></label>
              <button>Add ingredient</button>
            </form>
            <ul>
              {items.map((i) => (
                <li key={i.foodId}>
                  <span>{food(i.foodId).name}<small>{amount(i.qty, food(i.foodId).unit)}</small></span>
                  <button aria-label={`Remove ${food(i.foodId).name}`} onClick={() => setItems(items.filter((x) => x !== i))}>Remove</button>
                </li>
              ))}
            </ul>
            <form onSubmit={save}>
              <label className="wide">Recipe name <input name="name" required pattern=".*\S.*" /></label>
              <label>Serves <input name="servings" type="number" min="1" step="1" defaultValue="2" required /></label>
              <button className="primary" disabled={items.length === 0}>Save recipe</button>
            </form>
          </>
        )}
      </section>
    </>
  )
}

function Kitchen({ state, patch }) {
  const { foods, recipes } = state

  function addFood(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const n = (key) => Number(f.get(key))
    patch({ foods: [...foods, { id: id(), name: f.get('name').trim(), unit: f.get('unit'), kcal: n('kcal'), per: n('per'), have: n('have') }] })
    e.target.reset()
  }

  return (
    <>
      <section>
        <h2>On your shelf</h2>
        {foods.length === 0 && <p className="muted">Nothing here yet.</p>}
        <ul>
          {foods.map((f) => {
            const used = recipes.some((r) => r.items.some((i) => i.foodId === f.id))
            return (
              <li key={f.id}>
                <span>{f.name}<small>{f.kcal} calories per {f.unit === 'each' && f.per === 1 ? 'piece' : amount(f.per, f.unit)}{used && ', used in a recipe'}</small></span>
                <span className="actions">
                  <label className="have">
                    <input aria-label={`Amount of ${f.name}`} type="number" min="0" step="any" value={f.have}
                      onChange={(e) => patch({ foods: foods.map((x) => (x.id === f.id ? { ...x, have: Math.max(0, Number(e.target.value)) } : x)) })} />
                    {f.unit}
                  </label>
                  {!used && <button aria-label={`Remove ${f.name}`} onClick={() => patch({ foods: foods.filter((x) => x.id !== f.id) })}>Remove</button>}
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2>Add a food</h2>
        <p className="muted">Copy the calories from the packet, like 365 per 100 g.</p>
        <form onSubmit={addFood}>
          <label className="wide">Food <input name="name" required pattern=".*\S.*" /></label>
          <label>Measured in
            <select name="unit"><option>g</option><option>ml</option><option>each</option></select>
          </label>
          <label>Calories <input name="kcal" type="number" min="0" step="any" required /></label>
          <label>Per amount <input name="per" type="number" min="0.01" step="any" required /></label>
          <label>You have <input name="have" type="number" min="0" step="any" defaultValue="0" required /></label>
          <button className="primary">Add food</button>
        </form>
      </section>
    </>
  )
}

function Shopping({ state, patch }) {
  const { foods, recipes, planned } = state
  const plan = recipes.filter((r) => planned.includes(r.id))
  const list = toBuy(plan, foods)
  const bought = ({ food, qty }) =>
    patch({ foods: foods.map((f) => (f.id === food.id ? { ...f, have: round(f.have + qty) } : f)) })

  return (
    <section>
      <h2>To buy</h2>
      <p className="muted">
        {plan.length === 0 ? 'Press "Plan it" on a recipe and what you need appears here.'
          : list.length === 0 ? `You have everything for ${plan.map((r) => r.name).join(', ')}.`
          : `For ${plan.map((r) => r.name).join(', ')}`}
      </p>
      <ul>
        {list.map((item) => (
          <li key={item.food.id}>
            <span>{item.food.name}<small>{amount(item.qty, item.food.unit)}</small></span>
            <button aria-label={`Got ${item.food.name}`} onClick={() => bought(item)}>Got it</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
