export type Option = {key:string; text:string}

// Invalid editor drafts must never eliminate an option or invent an order.
export function signOrder(items: Option[], correct?: string) {
  const keys = Array.from(correct ?? '')
  if (keys.length !== items.length || new Set(keys).size !== items.length) return items
  const byKey = new Map(items.map(item => [item.key, item]))
  if (!keys.every(k => byKey.has(k))) return items
  return keys.map(k => byKey.get(k)!)
}

export function signColumns(items: Option[], narrow: boolean) {
  const n = items.length
  if (n <= 2) return Math.max(n,1)
  const long = items.some(item => item.text.length > 26 || item.text.split(/\s+/).some(word => word.length > 15))
  if (n <= 4 && !narrow && !long) return n
  return n <= 4 ? 2 : Math.ceil(n / 2)
}
