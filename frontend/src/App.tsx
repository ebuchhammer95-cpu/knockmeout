import { useEffect, useState } from 'react'
import {
  addKnockListEntry,
  createKnockList,
  fetchKnockList,
  fetchKnockLists,
  type KnockList,
} from './api.ts'

// Die ausgewählte Liste steht im URL-Hash (#/liste/<name>), damit Zurück-Button
// und Neuladen funktionieren, ohne einen Router einzubinden.
function listNameFromHash(): string | null {
  const match = window.location.hash.match(/^#\/liste\/(.+)$/)
  return match ? decodeURIComponent(match[1]) : null
}

export default function App() {
  const [selected, setSelected] = useState<string | null>(listNameFromHash)

  useEffect(() => {
    const onHashChange = () => setSelected(listNameFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: '40rem' }}>
      <h1>
        <a href="#/" style={{ color: 'inherit', textDecoration: 'none' }}>
          knockmeout
        </a>
      </h1>
      {selected === null ? <ListOverview /> : <ListDetail listName={selected} />}
    </main>
  )
}

function ListOverview() {
  const [lists, setLists] = useState<KnockList[] | null>(null)
  const [newName, setNewName] = useState('')
  const [error, setError] = useState<string | null>(null)

  const load = () => {
    fetchKnockLists()
      .then(setLists)
      .catch((e: Error) => setError(e.message))
  }

  useEffect(load, [])

  const create = async () => {
    const name = newName.trim()
    if (!name) return
    if (lists?.some((l) => l.listName === name)) {
      setError(`Eine Liste "${name}" gibt es schon.`)
      return
    }
    setError(null)
    try {
      await createKnockList(name)
      setNewName('')
      load()
    } catch (e) {
      setError((e as Error).message)
    }
  }

  return (
    <section>
      <h2>Alle Listen</h2>
      {lists === null && !error && <p>Lade …</p>}
      {lists?.length === 0 && <p>Noch keine Listen vorhanden.</p>}
      {lists && lists.length > 0 && (
        <ul>
          {lists.map((l) => (
            <li key={l.listName}>
              <a href={`#/liste/${encodeURIComponent(l.listName)}`}>{l.listName}</a>{' '}
              <small>({l.entryList.length} Einträge)</small>
            </li>
          ))}
        </ul>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          create()
        }}
      >
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Name der neuen Liste"
        />
        <button type="submit" disabled={!newName.trim()}>
          Liste anlegen
        </button>
      </form>
      {error && <p style={{ color: 'crimson' }}>Fehler: {error}</p>}
    </section>
  )
}

function ListDetail({ listName }: { listName: string }) {
  const [list, setList] = useState<KnockList | null>(null)
  const [entry, setEntry] = useState('')
  const [error, setError] = useState<string | null>(null)

  const load = () => {
    fetchKnockList(listName)
      .then(setList)
      .catch((e: Error) => setError(e.message))
  }

  useEffect(() => {
    setList(null)
    setError(null)
    load()
  }, [listName])

  const add = async () => {
    const value = entry.trim()
    if (!value) return
    setError(null)
    try {
      await addKnockListEntry(listName, value)
      setEntry('')
      load()
    } catch (e) {
      setError((e as Error).message)
    }
  }

  return (
    <section>
      <p>
        <a href="#/">← Alle Listen</a>
      </p>
      <h2>{listName}</h2>
      {list === null && !error && <p>Lade …</p>}
      {list && list.entryList.length === 0 && <p>Die Liste ist noch leer.</p>}
      {list && list.entryList.length > 0 && (
        <ol>
          {list.entryList.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ol>
      )}
      {list && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            add()
          }}
        >
          <input
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            placeholder="Neuer Eintrag"
            autoFocus
          />
          <button type="submit" disabled={!entry.trim()}>
            Hinzufügen
          </button>
        </form>
      )}
      {error && <p style={{ color: 'crimson' }}>Fehler: {error}</p>}
    </section>
  )
}
