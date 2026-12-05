// ═══ Штраф за ставки: запись маркера закрытия и отмены (пульт ведущего) ═══
// Чистая логика — lib/stakesPenalty.ts; здесь только запись в answers.
// Служебные ключи `q-adjust-stk-*` защищены триггером 0018 (префикс q-adjust-):
// игрок со своего телефона их записать не может. Маркер пишется ОДНИМ upsert
// (CLAUDE.md: пачку не гонять через очередь ответов), повтор идемпотентен:
// ключ (team_id, question_ref) один, значения всегда те же.

import { room } from './transport'
import type { LoadedPack } from './packLoader'
import { serverIso } from './serverClock'
import type { GameState } from '../types/quiz'
import type { SessionPatch } from './transport/types'
import { loadPack, cachedPacks } from './packLoader'
import { getRoomId } from './room'
import {
  markersToWrite, markersToReopen, stkCloseRef, stkWaiveRef, stakesPenaltyActive, gameViewOf,
  STK_OPEN,
} from './stakesPenalty'

export function markerRows(
  gameId: string, items: { ri: number; teamId: string }[], now: string, state: '' | typeof STK_OPEN = '',
) {
  return items.map(({ ri, teamId }) => ({
    team_id: teamId, game_id: gameId, question_ref: stkCloseRef(ri), round_number: ri,
    answer_text: state, stake: 0, is_correct: true, updated_at: now,
  }))
}

/** В загруженных (в памяти этой вкладки) паках есть раунд с включённой галочкой штрафа.
 *  Без сети: слепой переход без `from` не должен читать состояние ради штрафа там, где
 *  штрафа нет вовсе (0 лишних запросов для остальных механик). */
export function stakesPenaltyPossible(): boolean {
  return cachedPacks().some(p => p.rounds.some(r => stakesPenaltyActive(r, p.settings?.play_mode)))
}

/** Общее место записи маркера (lib/gameActions.ts:nav → вызывается ПОСЛЕ проверки
 *  «откуда жали», ДО записи перехода): куда бы ни вёл переход — с пульта, с
 *  проектора, автоматом, — раунд со штрафом закрывается (или, при возврате на приём
 *  ответов, переоткрывается) тут же. Ошибка НИКОГДА не блокирует игру: страховка —
 *  эффект-закрыватель на пульте (AdminPage.ResultsPanel). Игры без раунда со
 *  штрафом не платят ни одного лишнего запроса (пакет берётся из кеша).
 *  Возвращает «откат»: если сам переход потом не состоялся (StaleNavError), navGuard
 *  вернёт маркеры в прежнее состояние (закрытый → 'open', открытый → закрытый) —
 *  иначе раунд остался бы «закрыт» при игре, всё ещё принимающей ответы. */
export async function stakesBeforeNav(cur: GameState, patch: SessionPatch): Promise<void | (() => Promise<void>)> {
  try {
    if (!cur.pack_id) return
    const pack = await loadPack(cur.pack_id)
    if (!pack.rounds.some(r => stakesPenaltyActive(r, pack.settings?.play_mode))) return
    const view = gameViewOf(pack, { ...cur, ...patch } as GameState)
    const [teams, answers] = await Promise.all([room.listTeams(cur.game_id), room.listAnswers(cur.game_id)])
    const ids = teams.map(t => t.id)
    const toClose = markersToWrite(pack, ids, answers, view)
    const toOpen = markersToReopen(pack, ids, answers, view)
    const rows = [
      ...markerRows(cur.game_id, toClose, serverIso()),
      ...markerRows(cur.game_id, toOpen, serverIso(), STK_OPEN),
    ]
    if (rows.length === 0) return
    await room.upsertAnswers(rows)
    return async () => {
      await room.upsertAnswers([
        ...markerRows(cur.game_id, toClose, serverIso(), STK_OPEN),
        ...markerRows(cur.game_id, toOpen, serverIso()),
      ])
    }
  } catch (e) {
    console.warn('штраф за ставки: не записан маркер при переходе', e)
  }
}

/** Страховка пульта: записать маркеры закрытия там, где раунд закрыт, а маркера ещё нет.
 *  Ничего не берёт из «снимка» вызвавшего: заново читает сессию, команды и ответы и
 *  решает по СВЕЖЕМУ состоянию (опрос пульта — смесь двух снимков: после «Назад»
 *  игра могла уже вернуться к приёму ответов, а команда — появиться позже закрытия).
 *  Возвращает число записанных строк (0 — писать было нечего). */
export async function closeStakesRounds(pack: LoadedPack, gameId: string): Promise<number> {
  const fresh = await room.readSession(getRoomId())
  if (!fresh || fresh.game_id !== gameId) return 0
  const [teams, answers] = await Promise.all([room.listTeams(gameId), room.listAnswers(gameId)])
  const todo = markersToWrite(pack, teams.map(t => t.id), answers, gameViewOf(pack, fresh))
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
