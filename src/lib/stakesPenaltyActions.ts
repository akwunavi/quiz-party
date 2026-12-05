// ═══ Штраф за ставки: запись маркера закрытия и отмены (пульт ведущего) ═══
// Чистая логика — lib/stakesPenalty.ts; здесь только запись в answers.
// Служебные ключи `q-adjust-stk-*` защищены триггером 0018 (префикс q-adjust-):
// игрок со своего телефона их записать не может. Маркер пишется ОДНИМ upsert
// (CLAUDE.md: пачку не гонять через очередь ответов), повтор идемпотентен:
// ключ (team_id, question_ref) один, значения всегда те же.

import { room } from './transport'
import type { LoadedPack } from './packLoader'
import type { Answer } from '../types/quiz'
import { serverIso } from './serverClock'
import { markersToWrite, stkCloseRef, stkWaiveRef, type StakesGameView } from './stakesPenalty'

export function markerRows(
  gameId: string, items: { ri: number; teamId: string }[], now: string,
) {
  return items.map(({ ri, teamId }) => ({
    team_id: teamId, game_id: gameId, question_ref: stkCloseRef(ri), round_number: ri,
    answer_text: '', stake: 0, is_correct: true, updated_at: now,
  }))
}

/** Записать маркеры закрытия там, где раунд уже закрыт, а маркера ещё нет.
 *  Возвращает число записанных строк (0 — писать было нечего). */
export async function closeStakesRounds(
  pack: LoadedPack, gameId: string, teamIds: string[], answers: Answer[], game: StakesGameView,
): Promise<number> {
  const todo = markersToWrite(pack, teamIds, answers, game)
  if (todo.length === 0) return 0
  await room.upsertAnswers(markerRows(gameId, todo, serverIso()))
  return todo.length
}

/** «НЕ ШТРАФОВАТЬ» (waive) / «ВЕРНУТЬ» (keep) для команды в раунде. */
export async function setStakesWaive(
  gameId: string, teamId: string, ri: number, waive: boolean,
): Promise<void> {
  await room.upsertAnswers([{
    team_id: teamId, game_id: gameId, question_ref: stkWaiveRef(ri), round_number: ri,
    answer_text: waive ? 'waive' : 'keep', stake: 0, is_correct: true, updated_at: serverIso(),
  }])
}
