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
  const packs = cachedPacks()
  // ничего не загружено (переход раньше первой загрузки пакета) — узнать нечем, спрашиваем сессию
  if (packs.length === 0) return true
  return packs.some(p => p.rounds.some(r => stakesPenaltyActive(r, p.settings?.play_mode)))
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
    // откат — НЕ инверсия записанного, а пересчёт по СВЕЖЕЙ сессии: пока наш переход проигрывал
    // CAS, игра могла уйти куда-то ещё (проектор сам перешёл на разбор) — тогда маркеры должны
    // отражать ту фазу, а не прежнюю
    return async () => { await reconcileStakesMarkers(pack, cur.game_id) }
  } catch (e) {
    console.warn('штраф за ставки: не записан маркер при переходе', e)
  }
}

/** Привести маркеры в соответствие со СВЕЖЕЙ сессией: закрыть там, где раунд закрыт, переоткрыть
 *  там, где игра снова принимает ответы. Возвращает число записанных строк. Ничего не берёт из
 *  чьего-то снимка (опрос пульта — смесь двух снимков). */
export async function reconcileStakesMarkers(
  pack: LoadedPack, gameId: string, opts: { reopen?: boolean } = { reopen: true },
): Promise<number> {
  const fresh = await room.readSession(getRoomId())
  if (!fresh || fresh.game_id !== gameId) return 0
  const [teams, answers] = await Promise.all([room.listTeams(gameId), room.listAnswers(gameId)])
  const ids = teams.map(t => t.id)
  const view = gameViewOf(pack, fresh)
  const rows = [
    ...markerRows(gameId, markersToWrite(pack, ids, answers, view), serverIso()),
    ...(opts.reopen ? markerRows(gameId, markersToReopen(pack, ids, answers, view), serverIso(), STK_OPEN) : []),
  ]
  if (rows.length === 0) return 0
  await room.upsertAnswers(rows)
  return rows.length
}

/** Страховка пульта: только ЗАКРЫВАЕТ (переоткрывает основной путь — переходы), по свежему состоянию:
 *  игра вернулась к приёму ответов — не закрывает; команда, пришедшая после закрытия, маркера не получает. */
export const closeStakesRounds = (pack: LoadedPack, gameId: string): Promise<number> =>
  reconcileStakesMarkers(pack, gameId, { reopen: false })

/** «НЕ ШТРАФОВАТЬ» (waive) / «ВЕРНУТЬ» (keep) для команды в раунде. */
export async function setStakesWaive(
  gameId: string, teamId: string, ri: number, waive: boolean,
): Promise<void> {
  await room.upsertAnswers([{
    team_id: teamId, game_id: gameId, question_ref: stkWaiveRef(ri), round_number: ri,
    answer_text: waive ? 'waive' : 'keep', stake: 0, is_correct: true, updated_at: serverIso(),
  }])
}
