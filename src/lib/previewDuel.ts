// ═══ «Дуэль мелодий»: подставное состояние для предпросмотра редактора (10.130, HANDOFF §3hd, этап 6) ═══
// Предпросмотр рисует БОЕВОЙ экран проектора (`DuelBoard`) на состоянии `melody.duel`, собранном здесь по стадиям макета
// (docs-dev/plans/2026-12-07-melody-duel-mockup.html): тема → торг → отрывок → время на ответ → отрывок второй → время второй →
// разбор. Ничего не пишется и не играет — экран в режиме `preview` не делает ни записей, ни звука. Чистая функция: время приходит снаружи.
import type { DuelBid, DuelState } from '../types/quiz'
import { duelOutcome } from './duelAuction'
import { duelSettingsOf } from './duel'

export const DUEL_PREVIEW_STAGES = [
  { key: 'topic', label: 'Тема' },
  { key: 'bidding', label: 'Торг' },
  { key: 'listen', label: 'Отрывок' },
  { key: 'answering', label: 'Время на ответ' },
  { key: 'listen2', label: 'Отрывок второй' },
  { key: 'answering2', label: 'Время второй' },
  { key: 'result', label: 'Разбор' },
] as const

/** Журнал торга макета (А 10 → Б 7 → А 4), приведённый к верхней границе раунда: строго убывающие целые ≥ 1. */
export function previewBidSeconds(max: number): number[] {
  const out: number[] = []
  for (const v of [max, Math.round(max * 0.7), Math.round(max * 0.4)]) {
    if (v >= 1 && (out.length === 0 || v < out[out.length - 1])) out.push(v)
  }
  return out
}

/** `nowMs` — серверное «сейчас» (для дедлайна ответа), `teams` — id фиктивных команд (≥ 4), `track` — номер трека в раунде. */
export function previewDuelState(
  settings: unknown, round: number, track: number, stage: string, teams: string[], nowMs: number,
): DuelState {
  const st = duelSettingsOf(settings)
  const [a, b, c, e] = teams
  const secs = previewBidSeconds(st.maxBidSec)
  const full: DuelBid[] = secs.map((sec, i) => ({ team: i % 2 === 0 ? a : b, sec }))
  // торг на экране «Торг» ещё идёт: берём столько ставок, чтобы итога не было (при маленькой верхней границе — меньше)
  let open = full
  while (open.length > 0 && duelOutcome([a, b], open)) open = open.slice(0, -1)
  const outcome = duelOutcome([a, b], full)
  const win = outcome ? { team: outcome.winner, sec: outcome.sec } : { team: a, sec: secs[secs.length - 1] ?? 1 }
  const order = outcome?.order ?? [a, b]
  const base: DuelState = {
    round, game: '', startScores: { [a]: 14, [b]: 17, [c]: 9, [e]: 11 }, pts: { [a]: 0, [b]: 0, [c]: 0, [e]: 0 },
    circles: st.circles, schedule: [[{ teams: [a, b] }, { teams: [c, e] }]], circle: 0, match: 0, track, stage: 'topic', bids: [], done: [],
  }
  const deadline = new Date(nowMs + st.answerSec * 700).toISOString()   // на экране «Ответ» — ~70 % времени осталось
  switch (stage) {
    case 'bidding': return { ...base, stage: 'bidding', bids: open }
    case 'listen': return { ...base, stage: 'listen', bids: full, win, order, turn: 0 }
    case 'answering': return { ...base, stage: 'answering', bids: full, win, order, turn: 0, startSec: 0, deadline }
    case 'listen2': return { ...base, stage: 'listen2', bids: full, win, order, turn: 1, startSec: 0 }
    case 'answering2': return { ...base, stage: 'answering2', bids: full, win, order, turn: 1, startSec: 0, deadline }
    case 'result': {
      // первая не угадала, вторая угадала: 1 очко второй (в `order[1]`)
      const second = order[1], first = order[0]
      return { ...base, stage: 'result', bids: full, win, order, turn: 1, startSec: 0,
        pts: { ...base.pts, [second]: 1 },
        done: [{ track, circle: 0, order, res: [{ team: first, pts: 0, correct: false }, { team: second, pts: 1, correct: true }] }] }
    }
    default: return base
  }
}
