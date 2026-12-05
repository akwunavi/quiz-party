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
import type { GameState } from '../types/quiz'
import type { SessionPatch } from './transport/types'
import { loadPack } from './packLoader'
import {
  markersToWrite, markersToReopen, stkCloseRef, stkWaiveRef, stakesPenaltyActive, gameViewOf,
  STK_OPEN, type StakesGameView,
} from './stakesPenalty'

export function markerRows(
  gameId: string, items: { ri: number; teamId: string }[], now: string, state: '' | typeof STK_OPEN = '',
) {
  return items.map(({ ri, teamId }) => ({
    team_id: teamId, game_id: gameId, question_ref: stkCloseRef(ri), round_number: ri,
    answer_text: state, stake: 0, is_correct: true, updated_at: now,
  }))
}

/** Общее место записи маркера (lib/gameActions.ts:nav → вызывается ПОСЛЕ проверки
 *  «откуда жали», ДО записи перехода): куда бы ни вёл переход — с пульта, с
 *  проектора, автоматом, — раунд со штрафом закрывается (или, при возврате на приём
 *  ответов, переоткрывается) тут же. Ошибка НИКОГДА не блокирует игру: страховка —
 *  эффект-закрыватель на пульте (AdminPage.ResultsPanel). Игры без раунда со
 *  штрафом не платят ни одного лишнего запроса (пакет берётся из кеша). */
export async function stakesBeforeNav(cur: GameState, patch: SessionPatch): Promise<void> {
  try {
    if (!cur.pack_id) return
    const pack = await loadPack(cur.pack_id)
    if (!pack.rounds.some(r => stakesPenaltyActive(r, pack.settings?.play_mode))) return
    const view = gameViewOf(pack, { ...cur, ...patch } as GameState)
    const [teams, answers] = await Promise.all([room.listTeams(cur.game_id), room.listAnswers(cur.game_id)])
    const ids = teams.map(t => t.id)
    const now = serverIso()
    const rows = [
      ...markerRows(cur.game_id, markersToWrite(pack, ids, answers, view), now),
      ...markerRows(cur.game_id, markersToReopen(pack, ids, answers, view), now, STK_OPEN),
    ]
    if (rows.length > 0) await room.upsertAnswers(rows)
  } catch (e) {
    console.warn('штраф за ставки: не записан маркер при переходе', e)
  }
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
