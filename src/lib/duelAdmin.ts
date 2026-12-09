// ═══ «Дуэль мелодий»: что показывает ПУЛЬТ ведущего — чистые решения без DOM, сети и часов (10.128, HANDOFF §3hd, этап 4) ═══
// Компонент `pages/admin/DuelControls.tsx` только раскладывает готовые решения по разметке: на какой ленте стадий мы, какая кнопка
// главная, какие секунды ещё можно назвать, кому доступно «всё-таки верно», сколько ушло на ответ.
import type { Answer, DuelBid, DuelState, GameState } from '../types/quiz'
import { DUEL_MAX_BID, allowedBids } from './duelAuction'
import { duelRowRef, duelTrackWinner, duelTurnTeam, duelMatchOf, duelOf, duelUndoBid } from './duel'

/** Лента стадий пульта: Тема · Торг · Отрывок · Ответ · Разбор (как `ph()` в макете). Конец (`done`) — тоже «Разбор». */
export const DUEL_STEPS = ['Тема', 'Торг', 'Отрывок', 'Ответ', 'Разбор'] as const
export function duelStep(d: Pick<DuelState, 'stage'>): number {
  switch (d.stage) {
    case 'idle': case 'topic': return 0
    case 'bidding': return 1
    case 'listen': case 'listen2': return 2
    case 'answering': case 'answering2': return 3
    default: return 4
  }
}

/** Есть ли ещё матчи после текущего (кнопка «Следующая пара» или «К итогам»). */
export function duelHasMore(d: DuelState, tracks?: number): boolean {
  if (d.stage === 'done') return false
  if (tracks != null && d.track + 1 >= tracks) return false     // треки раунда кончились — «К итогам», а не новая пара без звука
  const len = d.schedule[d.circle]?.length ?? 0
  return d.match + 1 < len || d.circle + 1 < d.circles
}

export type DuelMainKind = 'start' | 'to_bids' | 'close_bids' | 'playing' | 'waiting' | 'next' | 'to_final' | 'finish'
/** Главная кнопка внизу. `live` — состояние, а не действие: отрывок играет на проекторе сам, ответ ждём (кнопка живая — по нажатию
 *  объяснит, но ничего не пишет). `team` — чьё имя/цвет в подписи, `sec` — секунды в подписи. */
export interface DuelMain { kind: DuelMainKind; live: boolean; team: string | null; sec: number | null }

export function duelMain(d: DuelState, answerLeftSec: number, secondListenSec: number, tracks?: number): DuelMain {
  const last = [...d.bids].reverse().find(b => b.sec != null)
  switch (d.stage) {
    case 'idle': return { kind: 'start', live: false, team: null, sec: null }
    case 'topic': return { kind: 'to_bids', live: false, team: null, sec: null }
    case 'bidding': return { kind: 'close_bids', live: false, team: last?.team ?? null, sec: last?.sec ?? null }
    case 'listen': return { kind: 'playing', live: true, team: d.order?.[0] ?? null, sec: d.win?.sec ?? null }
    case 'listen2': return { kind: 'playing', live: true, team: d.order?.[1] ?? null, sec: secondListenSec }
    case 'answering': case 'answering2': return { kind: 'waiting', live: true, team: d.order?.[d.turn ?? 0] ?? null, sec: answerLeftSec }
    case 'result': return { kind: duelHasMore(d, tracks) ? 'next' : 'to_final', live: false, team: null, sec: null }
    default: return { kind: 'finish', live: false, team: null, sec: null }
  }
}

export interface DuelBidChoice { sec: number; allowed: boolean }
/** Сетка ставок 10…1: «можно» — строго ниже последней названной. Недоступные остаются на месте (серые, но живые — объясняют). */
export function duelBidChoices(d: Pick<DuelState, 'bids'>, max = DUEL_MAX_BID): DuelBidChoice[] {
  const ok = new Set(allowedBids(d.bids, max))
  return Array.from({ length: max }, (_, i) => max - i).map(sec => ({ sec, allowed: ok.has(sec) }))
}

/** Последняя названная ставка (секунды) — «ниже N с» в подписи сетки. */
export function duelLastBid(bids: DuelBid[]): number | null {
  for (let i = bids.length - 1; i >= 0; i--) if (bids[i].sec != null) return bids[i].sec
  return null
}

/** Нужны ли действия торга вслух: команда, чей ход, и что можно (пас — только после первой ставки; отмена — если есть что отменять). */
export function duelBidControls(d: DuelState): { team: string | null; canPass: boolean; canUndo: boolean } {
  const team = duelTurnTeam(d)
  return { team, canPass: !!team && duelLastBid(d.bids) != null, canUndo: duelUndoBid(d) != null }
}

/** Строка журнала торга: ход за ходом ({team, sec|null}). */
export const duelBidLog = (d: Pick<DuelState, 'bids'>): DuelBid[] => d.bids

/** Строка ответа команды в треке (`q-duel-<раунд>-<трек>`). */
export const duelAnswerRow = (answers: Answer[], round: number, track: number, team: string | null | undefined): Answer | undefined =>
  team ? answers.find(a => a.team_id === team && a.question_ref === duelRowRef(round, track)) : undefined

/** Кому предложить «✓ Всё-таки верно»: у команды есть ответ (текст), вердикт «неверно» уже стоит (или строка пришла позже хода — вердикта нет), очко матча никто не взял
 *  (решение ведущего 5: если очко взяла вторая — автоматически не начисляем, кнопки нет), и место позволяет очко — первая/вторая.
 *  Пока вторая слушает/отвечает — только первая; после разбора — любая из двух, у кого есть ответ.
 *  `paper` — игра на бумаге: ответ вслух, строки нет; кнопка у каждой из кандидатов, очка которых ещё нет. */
export function duelOverrideTeams(d: DuelState, answers: Answer[], round: number, paper = false): string[] {
  const order = d.order ?? []
  let cand: string[]
  if (d.stage === 'listen2' || d.stage === 'answering2') cand = order.slice(0, 1)
  else if (d.stage === 'result' && !duelTrackWinner(d, d.track)) cand = order.slice(0, 2)
  else return []
  return cand.filter(t => {
    const row = duelAnswerRow(answers, round, d.track, t)
    // бумага (этап 7): ответ вслух, строки ответа после «✗» нет — «всё-таки верно» доступно команде, у которой очка ещё нет
    if (paper) return !row || row.is_correct !== true
    // is_correct пуст — ответ дошёл ПОСЛЕ того, как ход ушёл по времени (позднее письмо с телефона): «всё-таки верно» тоже нужно (10.132)
    return !!row && row.is_correct !== true && !!row.answer_text?.trim()
  })
}

/** За сколько секунд ответили: от конца отрывка (дедлайн − время на ответ) до серверного `accepted_at`. null — нет данных/странно. */
export function duelAnswerTime(ans: Pick<Answer, 'accepted_at'> | undefined, deadline: string | undefined, answerSec: number): number | null {
  const at = ans?.accepted_at ? Date.parse(ans.accepted_at) : NaN
  const dl = deadline ? Date.parse(deadline) : NaN
  if (!Number.isFinite(at) || !Number.isFinite(dl)) return null
  const sec = (at - (dl - answerSec * 1000)) / 1000
  return sec >= 0 && sec <= answerSec + 5 ? Math.round(sec * 10) / 10 : null
}

/** Команды матча в порядке торга и сколько очков получила команда в этом матче (для «+N» на карточке в разборе). */
export function duelMatchTeams(d: DuelState): string[] { return duelMatchOf(d)?.teams ?? [] }

/** Строки сыгранных матчей, в которых вердикт есть в состоянии, а в строке ответа его нет (сеть упала между CAS и `patchAnswer`). */
export function duelNeedsHeal(gs: Pick<GameState, 'melody' | 'round_number' | 'game_id'>, answers: Answer[]): boolean {
  const d = duelOf(gs.melody, { round: gs.round_number, game: gs.game_id })
  if (!d) return false
  for (const r of d.done) for (const x of r.res) {
    if (x.correct == null) continue
    const row = answers.find(a => a.team_id === x.team && a.question_ref === duelRowRef(gs.round_number, r.track))
    if (row ? row.is_correct == null : x.correct) return true
  }
  return false
}

