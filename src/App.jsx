import { useState } from 'react'
import { dishes, isSauce, pantry, pickFor, shelves, weekOn } from './dishes.js'
import { amount, closestFirst, eatenOn, kcalPerServing, missing, scaled, shoppingList, today } from './kitchen.js'
import { example, useKitchen } from './store.js'

const toggle = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item])
const TABS = { Cook, 'My kitchen': MyKitchen, Shopping, Calories }

export default function App() {
  const [state, setState] = useKitchen()
  const [tab, setTab] = useState('Cook')
  const patch = (changes) => setState((s) => ({ ...s, ...changes }))
  const open = (t) => {
    setTab(t)
    scrollTo(0, 0)
  }
  const Screen = TABS[tab]
  const link = (t) => <button key={t} aria-current={t === tab ? 'page' : undefined} onClick={() => open(t)}>{t}</button>

  return (
    <>
      <header><h1>7 Ingredients</h1></header>
      <nav aria-label="Main">{['Cook', 'My kitchen', 'Shopping'].map(link)}</nav>
      <main><Screen state={state} patch={patch} all={[...state.recipes, ...dishes]} setTab={open} /></main>
      <footer>{link('Calories')}</footer>
    </>
  )
}

function Cook({ state, patch, all, setTab }) {
  const { have, people } = state

  if (have.every(isSauce)) {
    return (
      <section className="tinted">
        <h2>What's in your kitchen?</h2>
        <p>Tap the foods you have and see what's for dinner.</p>
        <div className="buttons">
          <button className="primary" onClick={() => setTab('My kitchen')}>Tap what I have</button>
          <button onClick={() => patch({ have: example.have })}>Try an example</button>
        </div>
      </section>
    )
  }

  const ready = all.filter((d) => missing(d, have).length === 0)
  const pick = ready.length ? pickFor(today(), ready) : closestFirst(all, have)[0]

  return (
    <section>
      <h2>Cook now</h2>
      <div className="people" role="group" aria-label="How many people">
        <button aria-label="Fewer people" disabled={people <= 1} onClick={() => patch({ people: people - 1 })}>−</button>
        <span role="status">Cooking for {people}</span>
        <button aria-label="More people" disabled={people >= 12} onClick={() => patch({ people: people + 1 })}>+</button>
      </div>
      <p className="muted">{ready.length ? 'You have everything for these.' : "Nothing yet, but you're close to this one."}</p>
      <ul>
        <Dish dish={pick} label={ready.length ? "Tonight's pick" : 'Closest'} state={state} patch={patch} />
        {ready.filter((d) => d !== pick).map((d) => <Dish key={d.name} dish={d} state={state} patch={patch} />)}
      </ul>
      <button onClick={() => setTab('Shopping')}>Willing to shop? See more dinners</button>
    </section>
  )
}

function Dish({ dish, label, state, patch }) {
  const { have, people, planned, recipes, goal, log } = state
  const need = missing(dish, have)
  const kcal = kcalPerServing(dish)
  const isPlanned = planned.includes(dish.name)

  return (
    <li>
      <details className="dish">
        <summary>
          {dish.name}
          {label && <span className="label">{label}</span>}
          <small>{[dish.minutes && `${dish.minutes} minutes`, dish.own && `serves ${dish.servings}`, kcal !== null && `about ${kcal} calories each`].filter(Boolean).join(', ')}</small>
          {need.length > 0 && <small>Missing: {need.join(', ')}</small>}
        </summary>
        <ul className="ingredients">
          {Object.entries(scaled(dish, people).items).map(([name, qty]) => <li key={name}>{name}<small>{amount(name, qty)}</small></li>)}
        </ul>
        <ol>{dish.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <p className="muted">Salt and pepper are up to you. Put leftovers in the fridge within 2 hours and reheat until steaming. Eat leftover rice within a day.</p>
        <div className="buttons">
          {goal > 0 && kcal !== null && (
            <button onClick={() => patch({ log: [...log, { id: crypto.randomUUID(), date: today(), name: dish.name, kcal }] })}>Log {kcal} calories</button>
          )}
          {dish.own && (
            <button onClick={() => confirm(`Remove ${dish.name}?`) && patch({ recipes: recipes.filter((r) => r !== dish), planned: planned.filter((p) => p !== dish.name) })}>Remove recipe</button>
          )}
        </div>
      </details>
      {need.length > 0 && (
        <button aria-pressed={isPlanned} onClick={() => patch({ planned: toggle(planned, dish.name) })}>
          {isPlanned ? 'On your list' : 'Add to shopping'}
        </button>
      )}
    </li>
  )
}

function Chips({ names, picked, onPick }) {
  return (
    <div className="buttons">
      {names.map((name) => <button key={name} type="button" className="chip" aria-pressed={picked.includes(name)} onClick={() => onPick(toggle(picked, name))}>{name}</button>)}
    </div>
  )
}

function AddRecipe({ state, patch, all }) {
  const [picked, setPicked] = useState([])
  const [message, setMessage] = useState('')

  function save(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const name = f.get('name').trim()
    if (all.some((d) => d.name.toLowerCase() === name.toLowerCase())) return setMessage('There is already a dish with that name.')
    if (picked.length === 0) return setMessage('Tap at least one ingredient.')
    patch({
      recipes: [...state.recipes, {
        name, own: true, servings: Number(f.get('servings')),
        minutes: Number(f.get('minutes')) || null,
        kcal: f.get('kcal') === '' ? null : Number(f.get('kcal')),
        items: Object.fromEntries(picked.map((p) => [p, null])),
        steps: [...new Set(f.get('steps').split('\n').map((s) => s.trim()).filter(Boolean))],
      }],
    })
    setPicked([])
    setMessage(`Saved ${name}.`)
    e.target.reset()
  }

  return (
    <section>
      <details>
        <summary>Add your own recipe</summary>
        <form onSubmit={save}>
          <label className="wide">Name <input name="name" required pattern=".*\S.*" /></label>
          <fieldset>
            <legend>Tap its ingredients</legend>
            <Chips names={[...Object.keys(pantry), ...state.myFoods]} picked={picked} onPick={setPicked} />
          </fieldset>
          <label className="wide">Steps, one per line <textarea name="steps" rows="4" /></label>
          <label>Serves <input name="servings" type="number" min="1" step="1" defaultValue="2" required /></label>
          <label>Minutes (optional) <input name="minutes" type="number" min="1" step="1" /></label>
          <label>Calories a serving (optional) <input name="kcal" type="number" min="0" step="1" /></label>
          <button className="primary">Save recipe</button>
        </form>
      </details>
      <p role="status">{message}</p>
    </section>
  )
}

function MyKitchen({ state, patch, all }) {
  const { have, myFoods, recipes } = state
  const pick = (next) => patch({ have: next })

  function add(e) {
    e.preventDefault()
    const typed = new FormData(e.target).get('name').trim()
    const known = [...Object.keys(pantry), ...myFoods].find((n) => n.toLowerCase() === typed.toLowerCase())
    const name = known ?? typed
    patch({ myFoods: known ? myFoods : [...myFoods, name], have: [...new Set([...have, name])] })
    e.target.reset()
  }

  const unused = myFoods.filter((name) => !recipes.some((r) => name in r.items))

  return (
    <>
      <section>
        <h2>Tap what you have</h2>
        <p className="muted">Tap again when you run out.</p>
        {Object.entries(shelves).map(([shelf, foods]) => (
          <div key={shelf} role="group" aria-label={shelf}>
            <h3>{shelf}</h3>
            <Chips names={Object.keys(foods)} picked={have} onPick={pick} />
          </div>
        ))}
        {myFoods.length > 0 && <div role="group" aria-label="Added by you"><h3>Added by you</h3><Chips names={myFoods} picked={have} onPick={pick} /></div>}
      </section>
      <section>
        <h2>Something else?</h2>
        <p className="muted">Foods you add here can be used in your own recipes.</p>
        <form onSubmit={add}>
          <label className="wide">Food <input name="name" required pattern=".*\S.*" /></label>
          <button className="primary">Add food</button>
        </form>
        {unused.length > 0 && (
          <div className="buttons">
            {unused.map((name) => <button key={name} onClick={() => patch({ myFoods: myFoods.filter((n) => n !== name), have: have.filter((n) => n !== name) })}>Remove {name}</button>)}
          </div>
        )}
      </section>
      <AddRecipe state={state} patch={patch} all={all} />
    </>
  )
}

function Shopping({ state, patch, all }) {
  const { have, people, planned } = state
  const plan = all.filter((d) => planned.includes(d.name))
  const list = shoppingList(plan.map((d) => scaled(d, people)), have)
  const close = closestFirst(all, have).filter((d) => missing(d, have).length > 0)
  const row = (dish) => <Dish key={dish.name} dish={dish} state={state} patch={patch} />
  const week = weekOn(today())
  const seven = [...new Set(week.flatMap((d) => Object.keys(d.items)))].filter((name) => !isSauce(name))

  // A dish leaves the plan once nothing is missing, so running out later doesn't refill the list.
  function bought(name) {
    const next = [...have, name]
    patch({ have: next, planned: plan.filter((d) => missing(d, next).length > 0).map((d) => d.name) })
  }

  return (
    <>
      <section>
        <h2>To buy</h2>
        {list.length === 0 ? <p className="muted">Your list is empty. Add a dinner below.</p>
          : <p className="muted">For {people}: {plan.map((d) => d.name).join(', ')}</p>}
        <ul>
          {list.map(({ name, qty }) => (
            <li key={name}>
              <span>{name}<small>{amount(name, qty)}</small></span>
              <button aria-label={`Got ${name}`} onClick={() => bought(name)}>Got it</button>
            </li>
          ))}
        </ul>
        {plan.length > 0 && <button onClick={() => patch({ planned: [] })}>Clear list</button>}
      </section>
      <section>
        <h2>Need a few things</h2>
        <p className="muted">Fewest missing first.</p>
        <ul>{close.slice(0, 3).map(row)}</ul>
        <details>
          <summary>More dinners</summary>
          <ul>{close.slice(3).map(row)}</ul>
        </details>
      </section>
      <section className="tinted">
        <h2>Seven foods, a week of dinners</h2>
        <p>This week's seven: {seven.join(', ')}.</p>
        <button className="primary" onClick={() => patch({ planned: [...new Set([...planned, ...week.filter((d) => missing(d, have).length > 0).map((d) => d.name)])] })}>Add this week's food</button>
      </section>
    </>
  )
}

function Calories({ state, patch }) {
  const { goal, log } = state
  const date = today()
  const eaten = eatenOn(log, date)
  const left = goal - eaten

  function add(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    patch({ log: [...log, { id: crypto.randomUUID(), date, name: f.get('name').trim(), kcal: Number(f.get('kcal')) }] })
    e.target.reset()
  }

  return (
    <>
      <section className="cup-card">
        <div className="cup" aria-hidden="true">
          <div style={{ height: `${goal ? Math.min(100, (eaten / goal) * 100) : 0}%` }} />
        </div>
        <div>
          <h2><strong>{eaten}</strong> calories today</h2>
          <p>{goal === 0 ? 'Optional. Set a goal to log dishes from Cook.' : left >= 0 ? `${left} left of your ${goal} goal` : `${-left} over your ${goal} goal`}</p>
          <label>Daily goal
            <input type="number" min="0" step="1" value={goal || ''} placeholder="None"
              onChange={(e) => patch({ goal: Math.max(0, Math.round(Number(e.target.value))) })} />
          </label>
        </div>
      </section>
      <section>
        <h2>Eaten today</h2>
        <ul>
          {log.filter((e) => e.date === date).map((e) => (
            <li key={e.id}>
              <span>{e.name}<small>{e.kcal} calories</small></span>
              <button aria-label={`Remove ${e.name}`} onClick={() => patch({ log: log.filter((x) => x !== e) })}>Remove</button>
            </li>
          ))}
        </ul>
        <form onSubmit={add}>
          <label className="wide">Food <input name="name" required pattern=".*\S.*" /></label>
          <label>Calories <input name="kcal" type="number" min="0" step="1" required /></label>
          <button className="primary">Log it</button>
        </form>
      </section>
    </>
  )
}
