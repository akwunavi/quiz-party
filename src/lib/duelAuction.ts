// ═══ «Дуэль мелодий»: торг секундами (10.125, HANDOFF §3hd). Чистая логика: без сети, часов и случайностей ═══
// Правила (решения ведущего, 07.12.2026):
//  • торг идёт по кругу между командами матча (пара или тройка), начинает teams[0];
//  • ставка — целое число секунд 1…max (10), каждая следующая СТРОГО меньше предыдущей, можно сразу 1;
//  • «Пас» выбывает из торга; ДО ПЕРВОЙ ставки «Пас» нельзя (первая ставка обязательна, «10» = не торгуюсь);
//  • торг кончается, когда прозвучала ставка 1 с (ниже некуда) или осталась одна не спасовавшая команда;
//  • играет назвавшая меньше секунд (это всегда последняя ставка);
//  • очередь ответов: [победитель торга, продержавшаяся дольше, …] — в тройке дольше держится та, что ещё в торге
//    (чья ставка ниже — выше; не успевшая ходить — после ставивших), потом спасовавшие: кто позже, тот выше.
// Состояние — журнал `bids` (ставки и пасы в порядке хода), всё остальное считается из него; повторная
// команда после итога/не в свой ход возвращает null (нечего писать) — переходы идемпотентны.
import type { DuelBid } from '../types/quiz'

export const DUEL_MAX_BID = 10

export interface DuelOutcome { winner: string; sec: number; order: string[] }

const passedSet = (bids: DuelBid[]) => new Set(bids.filter(b => b.sec == null).map(b => b.team))
const lastBidOf = (bids: DuelBid[]): (DuelBid & { sec: number }) | null => {
  for (let i = bids.length - 1; i >= 0; i--) if (bids[i].sec != null) return bids[i] as DuelBid & { sec: number }
  return null
}

/** Итог торга или null, если торг идёт. */
export function duelOutcome(teams: string[], bids: DuelBid[]): DuelOutcome | null {
  const last = lastBidOf(bids)
  if (!last) return null
  const passed = passedSet(bids)
  const active = teams.filter(t => !passed.has(t))
  if (last.sec !== 1 && active.length > 1) return null
  const rest = teams.filter(t => t !== last.team)
  const idxOf = (t: string, pred: (b: DuelBid) => boolean) => {
    for (let i = bids.length - 1; i >= 0; i--) if (bids[i].team === t && pred(bids[i])) return i
    return -1
  }
  const lastSec = (t: string) => bids.filter(b => b.team === t && b.sec != null).map(b => b.sec as number).pop()
  const withBid = rest.filter(t => !passed.has(t) && lastSec(t) != null)
    .sort((a, b) => (lastSec(a) as number) - (lastSec(b) as number))
  const noAct = rest.filter(t => !passed.has(t) && lastSec(t) == null)   // порядок мест
  const gone = rest.filter(t => passed.has(t))
    .sort((a, b) => idxOf(b, x => x.sec == null) - idxOf(a, x => x.sec == null))
  return { winner: last.team, sec: last.sec, order: [last.team, ...withBid, ...noAct, ...gone] }
}

/** Чей ход в торге (null — торг закончен). */
export function duelBidTurn(teams: string[], bids: DuelBid[]): string | null {
  if (teams.length === 0 || duelOutcome(teams, bids)) return null
  const passed = new Set<string>()
  let cur = 0
  for (const b of bids) {
    if (b.team !== teams[cur]) return null          // битый журнал: лучше стоять, чем гадать
    if (b.sec == null) passed.add(b.team)
    let n = cur
    for (let k = 1; k <= teams.length; k++) {
      n = (cur + k) % teams.length
      if (!passed.has(teams[n])) break
    }
    cur = n
  }
  return teams[cur]
}

/** Допустима ли ставка `sec` от `team` (ход, диапазон, строго меньше предыдущей). */
export function canBid(teams: string[], bids: DuelBid[], team: string, sec: number, max = DUEL_MAX_BID): boolean {
  if (duelBidTurn(teams, bids) !== team) return false
  if (!Number.isInteger(sec) || sec < 1 || sec > max) return false
  const last = lastBidOf(bids)
  return !last || sec < last.sec
}

/** «Пас» допустим только в свой ход и только когда уже была ставка. */
export function canPass(teams: string[], bids: DuelBid[], team: string): boolean {
  return duelBidTurn(teams, bids) === team && lastBidOf(bids) != null
}

/** Новый журнал после ставки или null (нельзя / повтор). */
export function placeBid(teams: string[], bids: DuelBid[], team: string, sec: number, max = DUEL_MAX_BID): DuelBid[] | null {
  return canBid(teams, bids, team, sec, max) ? [...bids, { team, sec }] : null
}

/** Новый журнал после «Пас» или null. */
export function placePass(teams: string[], bids: DuelBid[], team: string): DuelBid[] | null {
  return canPass(teams, bids, team) ? [...bids, { team, sec: null }] : null
}

/** Подсказка экранам: какие секунды ещё можно назвать (от большей к меньшей). */
export function allowedBids(bids: DuelBid[], max = DUEL_MAX_BID): number[] {
  const last = lastBidOf(bids)
  const top = last ? Math.min(max, last.sec - 1) : max
  return Array.from({ length: Math.max(0, top) }, (_, i) => top - i)
}
