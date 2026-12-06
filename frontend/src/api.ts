export interface HelloResponse {
  message: string
  timestamp: string
}

export async function fetchHello(name: string): Promise<HelloResponse> {
  const res = await fetch(`/api/hello?name=${encodeURIComponent(name)}`)
  if (!res.ok) {
    throw new Error(`Backend antwortete mit ${res.status}`)
  }
  return res.json()
}
