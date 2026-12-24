import { useState } from 'react'
import { keeps, common, dishes, isSauce, pantry, pickFor, shelves, weekOn } from './dishes.js'
import { leftovers, amount, closestFirst, eatenOn, kcalPerServing, missing, scaled, shoppingList, today } from './kitchen.js'
import { example, useKitchen } from './store.js'

const toggle = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item])
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const TABS = { Cook, 'My kitchen': MyKitchen, Shopping, Calories }

export default function App() {
  const [state, setState] = useKitchen()
  const [tab, setTab] = useState('Cook')
  const patch = (changes) => setState((s) => ({ ...s, ...changes }))
  const all = [...state.recipes, ...dishes]
  // A dish leaves the shopping plan once nothing is missing, so running out later doesn't refill the list.
  const setHave = (have) => patch({
    have,
    planned: all.filter((d) => state.planned.includes(d.name) && missing(d, have).length > 0).map((d) => d.name),
  })
  const open = (t) => {
    setTab(t)
    scrollTo(0, 0)
  }
  const Screen = TABS[tab]
  const link = (t) => <button key={t} aria-current={t === tab ? 'page' : undefined} onClick={() => open(t)}>{t}</button>

  return (
    <>
      <header>
        <h1>7 Ingredients</h1>
        <button className="gear" popoverTarget="settings" aria-label="Settings">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 7h9m6 0h3M3 17h3m6 0h9" /><circle cx="15" cy="7" r="3" /><circle cx="9" cy="17" r="3" />
          </svg>
        </button>
      </header>
      <Settings people={state.people} patch={patch} />
      <nav aria-label="Main">{['Cook', 'My kitchen', 'Shopping'].map(link)}</nav>
      <main><Screen state={state} patch={patch} all={all} setHave={setHave} setTab={open} /></main>
      <footer>{link('Calories')}</footer>
    </>
  )
}

function QuickStart({ setHave, have, setTab }) {
  const [picked, setPicked] = useState([])
  return (
    <section className="tinted">
      <h2>What do you have?</h2>
      <p>Tap a few foods. You can add the rest later.</p>
      <Chips names={common} picked={picked} onPick={setPicked} />
      <button className="primary" disabled={picked.length === 0} onClick={() => setHave([...new Set([...have, ...picked])])}>Show my dinners</button>
      <div className="buttons">
        <button onClick={() => setTab('My kitchen')}>See all foods</button>
        <button onClick={() => setHave(example.have)}>Try an example</button>
      </div>
    </section>
  )
}

function Settings({ people, patch }) {
  return (
    <div id="settings" popover="auto" role="dialog" aria-label="Settings">
      <div className="people" role="group" aria-label="How many people">
        <button aria-label="Fewer people" disabled={people <= 1} onClick={() => patch({ people: people - 1 })}>−</button>
        <span role="status">Cooking for {people}</span>
        <button aria-label="More people" disabled={people >= 12} onClick={() => patch({ people: people + 1 })}>+</button>
      </div>
      <p className="muted">Recipes and your shopping list change to match.</p>
    </div>
  )
}

function Cook({ state, patch, all, setHave, setTab }) {
  const { have, people } = state

  if (have.every(isSauce)) return <QuickStart have={have} setHave={setHave} setTab={setTab} />

  const ready = all.filter((d) => missing(d, have).length === 0)
  const pick = ready.length ? pickFor(today(), ready) : closestFirst(all, have)[0]

  return (
    <section>
      <h2>Cook now</h2>
      <p className="muted">{ready.length ? 'You have everything for these.' : "Nothing yet, but you're close to this one."}</p>
      <ul>
        <Dish dish={pick} label={ready.length ? "Tonight's pick" : 'Closest'} state={state} patch={patch} setHave={setHave} />
        {ready.filter((d) => d !== pick).map((d) => <Dish key={d.name} dish={d} state={state} patch={patch} setHave={setHave} />)}
      </ul>
      <button onClick={() => setTab('Shopping')}>Willing to shop? See more dinners</button>
    </section>
  )
}

function Dish({ dish, label, state, patch, setHave }) {
  const { have, people, planned, recipes, goal, log } = state
  const need = missing(dish, have)
  const kcal = kcalPerServing(dish)
  const portions = scaled(dish, people)
  const isPlanned = planned.includes(dish.name)

  return (
    <li>
      <details className="dish" name="dish" onToggle={(e) => e.target === e.currentTarget && e.currentTarget.open && e.currentTarget.firstElementChild.scrollIntoView({ block: 'nearest' })}>
        <summary>
          {dish.name}
          {label && <span className="label">{label}</span>}
          <small>{[dish.minutes && `${dish.minutes} minutes`, dish.own ? `serves ${dish.servings}` : people !== 2 && `for ${people}`, kcal !== null && `about ${kcal} calories each`].filter(Boolean).join(', ')}</small>
          {need.length > 0 && <small>Missing: {need.join(', ')}</small>}
        </summary>
        <ul className="ingredients">
          {Object.entries(portions.items).map(([name, qty]) => <li key={name}>{name}<small>{amount(name, qty)}</small></li>)}
          {Object.entries(portions.flavor).map(([name, qty]) => <li key={name}>{name}<small>{amount(name, qty)}, for flavor</small></li>)}
        </ul>
        {need.length > 0 && (
          <div role="group" aria-label="Have one of these already?">
            <h3>Have one of these already?</h3>
            <Chips names={need} picked={have} onPick={setHave} />
          </div>
        )}
        {dish.flavor && (
          <div role="group" aria-label="Flavor">
            <h3>Flavor</h3>
            <p className="muted">Worth adding, but you can cook without it. Tap what you have and we'll remember.</p>
            <Chips names={Object.keys(dish.flavor)} picked={have} onPick={setHave} />
          </div>
        )}
        <ol>{dish.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <p className="muted">Have salt and pepper? Add a pinch as you cook, then taste before serving.</p>
        <p className="muted"><strong>Leftovers:</strong> in the fridge within 2 hours. {leftovers(dish)} Reheat until steaming. Not sure how old they are? Throw them out.</p>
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

function MyKitchen({ state, patch, all, setHave }) {
  const { have, myFoods, recipes } = state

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
            <Chips names={Object.keys(foods)} picked={have} onPick={setHave} />
          </div>
        ))}
        {myFoods.length > 0 && <div role="group" aria-label="Added by you"><h3>Added by you</h3><Chips names={myFoods} picked={have} onPick={setHave} /></div>}
      </section>
      <section>
        <details>
          <summary>How long does food last?</summary>
          <ul>
            <li><span>Cooked dinners<small>3 to 4 days in the fridge</small></span></li>
            <li><span>Cooked rice<small>1 day in the fridge, to be careful</small></span></li>
            {Object.entries(keeps).map(([name, time]) => <li key={name}><span>{name}<small>{time}</small></span></li>)}
          </ul>
          <p className="muted">Bad food can look and smell fine, so go by the days. Times from <a href="https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts">foodsafety.gov</a> and <a href="https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/shelf-stable-food">USDA</a>. The rice time is the UK health service's stricter advice.</p>
        </details>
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

function Shopping({ state, patch, all, setHave }) {
  const { have, people, planned } = state
  const plan = all.filter((d) => planned.includes(d.name))
  const list = shoppingList(plan.map((d) => scaled(d, people)), have)
  const close = closestFirst(all, have).filter((d) => missing(d, have).length > 0)
  const row = (dish) => <Dish key={dish.name} dish={dish} state={state} patch={patch} setHave={setHave} />
  const week = weekOn(today())
  const seven = [...new Set(week.flatMap((d) => Object.keys(d.items)))].filter((name) => !isSauce(name))

  return (
    <>
      <section>
        <h2>To buy</h2>
        {list.length === 0 ? <p className="muted">Your list is empty. Add a dinner below.</p>
          : <p className="muted">For {people}: {plan.map((d) => d.name).join(', ')}</p>}
        <ul>
          {list.map(({ name, qty }) => (
            <li key={name}>
              <span>{name}<small>{amount(name, qty)}</small>{keeps[name] && <small>{keeps[name]}</small>}</span>
              <button aria-label={`Got ${name}`} onClick={() => setHave([...have, name])}>Got it</button>
            </li>
          ))}
        </ul>
        {plan.length > 0 && <button onClick={() => patch({ planned: [] })}>Clear list</button>}
      </section>
      <section className="tinted">
        <h2>Seven foods, a week of dinners</h2>
        <p>A different dinner every day from the same seven foods, so less goes bad.</p>
        <p><strong>Buy:</strong> {seven.join(', ')}</p>
        <ul className="week">{week.map((d, i) => <li key={d.name}><strong>{DAYS[i]}</strong> {d.name}</li>)}</ul>
        <button className="primary" onClick={() => patch({ planned: [...new Set([...planned, ...week.filter((d) => missing(d, have).length > 0).map((d) => d.name)])] })}>Add this week's food</button>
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
