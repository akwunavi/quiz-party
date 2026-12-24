import type { MatchAnswer } from '../types/quiz'

// В файле пары записаны слитно. «10Б» не должна стать «1 → 0Б».
export function matchLines(answer: MatchAnswer): string[] {
  const keys = [...answer.left].sort((a, b) => b.length - a.length)
  return answer.correct_pairs.map(pair => {
    const left = keys.find(k => pair.startsWith(k) && answer.right.includes(pair.slice(k.length)))
    if (!left) return pair
    const right = pair.slice(left.length)
    return `${left} → ${answer.right_labels?.[answer.right.indexOf(right)] || right}`
  })
}

// Кавычки CSV не мешают Excel выполнить формулу из имени команды или ответа.
export function csvCell(value: unknown): string {
  const text = String(value ?? '')
  const prefix = /^\s*[=+@-]/.test(text) && !/^[+-]?\d+(?:[.,]\d+)?$/.test(text) ? "'" : ''
  return '"' + prefix + text.replace(/"/g, '""') + '"'
}
