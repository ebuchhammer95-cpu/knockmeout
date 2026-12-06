export interface HelloResponse {
  message: string
  timestamp: string
}

export interface KnockList {
  listName: string
  entryList: string[]
}

async function check(res: Response): Promise<Response> {
  if (!res.ok) {
    throw new Error(`Backend antwortete mit ${res.status}`)
  }
  return res
}

export async function fetchHello(name: string): Promise<HelloResponse> {
  const res = await check(await fetch(`/api/hello?name=${encodeURIComponent(name)}`))
  return res.json()
}

export async function fetchKnockLists(): Promise<KnockList[]> {
  const res = await check(await fetch('/api/knocklist'))
  return res.json()
}

export async function fetchKnockList(listName: string): Promise<KnockList> {
  const res = await check(await fetch(`/api/knocklist/${encodeURIComponent(listName)}`))
  return res.json()
}

export async function createKnockList(listName: string): Promise<KnockList> {
  const res = await check(
    await fetch('/api/knocklist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ listName }),
    }),
  )
  return res.json()
}

export async function addKnockListEntry(listName: string, entity: string): Promise<void> {
  await check(
    await fetch('/api/knocklist', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ listName, entity }),
    }),
  )
}
