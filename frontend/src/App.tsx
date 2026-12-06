import { useEffect, useState } from 'react'
import { fetchHello, type HelloResponse } from './api.ts'

export default function App() {
  const [name, setName] = useState('Welt')
  const [data, setData] = useState<HelloResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = (n: string) => {
    setError(null)
    fetchHello(n)
      .then(setData)
      .catch((e: Error) => setError(e.message))
  }

  useEffect(() => load('Welt'), [])

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>knockmeout</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          load(name)
        }}
      >
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">Backend fragen</button>
      </form>
      {error && <p style={{ color: 'crimson' }}>Fehler: {error}</p>}
      {data && (
        <p>
          {data.message} <small>({new Date(data.timestamp).toLocaleString('de-DE')})</small>
        </p>
      )}
    </main>
  )
}
