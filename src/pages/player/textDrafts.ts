// Черновик живёт в одной вкладке и не участвует в очереди, ставках и лимите правок.
const prefix = 'qp-text-draft:'

export function forgetTextDrafts() {
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (key.startsWith(prefix)) sessionStorage.removeItem(key)
    }
  } catch { /* хранилище недоступно */ }
}

export function textDrafts(game: string, team: string, round: string) {
  // При запрете sessionStorage сохраняем ввод хотя бы между карточками.
  const memory = new Map<string, string | null>()
  const key = (question: string) => prefix + JSON.stringify([game, team, round, question])
  function save(question: string, raw: string | null) {
    memory.set(question, raw)
    try {
      if (raw === null) sessionStorage.removeItem(key(question))
      else sessionStorage.setItem(key(question), raw)
    } catch { /* в памяти остаётся последняя редакция */ }
  }
  return {
    clear(question: string) { save(question, null) },
    read(question: string, value: string): string {
      try {
        const raw = memory.has(question) ? memory.get(question) : sessionStorage.getItem(key(question))
        const saved = raw && JSON.parse(raw)
        if (saved?.base === value && typeof saved.text === 'string') return saved.text
      } catch { /* повреждённый или недоступный черновик */ }
      return value
    },
    write(question: string, value: string, text: string) {
      const raw = text.trim() === value ? null : JSON.stringify({ base: value, text })
      save(question, raw)
    },
  }
}
