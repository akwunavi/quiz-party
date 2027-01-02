import type { AnswerUpsert } from './types'

function isPhase(value: number | null | undefined): value is 1 | 2 | 3 {
  return value === 1 || value === 2 || value === 3
}

/** Только в «3 попытках» stake обозначает фазу. По 0019 её назначает сервер,
 *  и за время доставки фаза могла продвинуться. Более ранняя строка не подходит.
 *  Для ставок сохраняем точное совпадение, если ставка была указана. */
export function matchesReceipt(row: AnswerUpsert, saved: AnswerUpsert, kind?: 'reveal'): boolean {
  const stakeMatches = kind === 'reveal'
    ? isPhase(row.stake) && isPhase(saved.stake) && saved.stake >= row.stake && !!row.answer_text.trim()
    : row.stake === undefined || row.stake === saved.stake
  return row.game_id === saved.game_id && row.team_id === saved.team_id
    && row.round_number === saved.round_number && row.question_ref === saved.question_ref
    && row.answer_text === saved.answer_text && stakeMatches
}
