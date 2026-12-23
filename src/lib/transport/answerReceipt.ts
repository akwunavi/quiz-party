import type { AnswerUpsert } from './types'

/** Ответ без явной ставки сохраняет ставку, которая уже была в базе. */
export function matchesReceipt(row: AnswerUpsert, saved: AnswerUpsert): boolean {
  return row.game_id === saved.game_id && row.team_id === saved.team_id
    && row.round_number === saved.round_number && row.question_ref === saved.question_ref
    && row.answer_text === saved.answer_text && (row.stake === undefined || row.stake === saved.stake)
}
