import type { Answer } from '../types/quiz'

// В answers уникальны team_id и question_ref. Без номера раунда второй блиц
// той же команды перезаписывал результат первого.
const legacyRef = 'q-blitz'
export const blitzRef = (round: number) => `${legacyRef}-${round}`

export function blitzResultFor(rows: Answer[], teamId: string, round: number, gameId?: string) {
  const ref = blitzRef(round)
  let legacy: Answer | undefined
  for (const a of rows) {
    if (a.team_id !== teamId || a.round_number !== round) continue
    if (gameId !== undefined && a.game_id !== gameId) continue
    if (a.question_ref === ref) return a
    if (a.question_ref === legacyRef) legacy = a
  }
  return legacy
}

// В старом локальном экспорте и при восстановлении возможны оба ключа.
// В CSV и при заливке в облако оставляем один итог на команду и раунд.
// Все строки входного массива принадлежат одной игре.
type Row = Pick<Answer, 'team_id' | 'question_ref' | 'round_number'>
export function normalizeBlitzRefs<T extends Row>(rows: T[]): T[] {
  if (!rows.some(a => a.question_ref === legacyRef)) return rows
  const key = (a: Row) => `${a.team_id}|${a.round_number}`
  const current = new Set(rows.filter(a => a.question_ref === blitzRef(a.round_number)).map(key))
  return rows.filter(a => a.question_ref !== legacyRef || !current.has(key(a)))
    .map(a => a.question_ref === legacyRef ? { ...a, question_ref: blitzRef(a.round_number) } : a)
}
