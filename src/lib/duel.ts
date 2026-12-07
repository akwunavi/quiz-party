// ═══ «Дуэль мелодий»: переходы состояния `melody.duel` (10.125, HANDOFF §3hd). Чистая логика: без сети и часов ═══
// Время (deadline, серверное «сейчас»), жребий (`rng`) и точка старта отрывка приходят снаружи. Каждый переход
// принимает свежее состояние и возвращает НОВОЕ или null — «нечего писать» (не та стадия, не тот ход, повтор).
// Так повторный клик/дубль таймера на втором экране не откатывает и не задваивает эффект (CLAUDE.md §5, мешок `melody`).
// Запись в базу (CAS через `updateMelodyBag`) — этап 2; здесь только расчёт.
//
// Ход матча: idle/result → topic (объявлена тема) → bidding (торг) → listen (играет победитель торга, `win.sec` с)
//   → answering (его ответ; верно — result, 2 очка; неверно/«Пас» — listen2) → listen2 (вторая слушает с ТОЙ ЖЕ точки)
//   → answering2 (верно — 1 очко) → result. Остальные команды тройки очков не получают и не играют.
import type { DuelBid, DuelMatch, DuelResult, DuelSettings, DuelState, MelodyState } from '../types/quiz'
import { DUEL_MAX_BID, duelBidTurn, duelOutcome, placeBid, placePass } from './duelAuction'
import { planCircle, rankByScore } from './duelSchedule'

export interface DuelScope { round: number; game: string }
export const DUEL_FIRST_POINTS = 2
export const DUEL_SECOND_POINTS = 1
export const DUEL_SECOND_LISTEN_SEC = 10

/** Привязка к раунду и игре: мешок между раундами не чистится, ключи повторяются (HANDOFF §3gv, 10.115). Старая/чужая запись — null. */
export function duelOf(m: MelodyState | undefined | null, scope: DuelScope): DuelState | null {
  const d = m?.duel
  if (!d || d.round !== scope.round || d.game !== scope.game) return null
  return d
}

export const duelSettingsOf = (s: unknown): Required<Pick<DuelSettings, 'secondListenSec' | 'maxBidSec' | 'circles'>> & DuelSettings => {
  const x = (s ?? {}) as DuelSettings
  const num = (v: unknown, def: number, lo: number, hi: number) => {
    const n = Number(v)
    return Number.isFinite(n) && n > 0 ? Math.min(hi, Math.max(lo, Math.round(n))) : def
  }
  return { ...x, secondListenSec: num(x.secondListenSec, DUEL_SECOND_LISTEN_SEC, 1, 60),
    maxBidSec: num(x.maxBidSec, DUEL_MAX_BID, 1, 30), circles: num(x.circles, 1, 1, 20) }
}

/** Матч, который идёт сейчас (или null, если расписание кончилось). */
export function duelMatchOf(d: DuelState): DuelMatch | null {
  return d.schedule[d.circle]?.[d.match] ?? null
}

/** Ключ строки ответа для подсчёта: `q-duel-<раунд>-<трек>` (HANDOFF §3hd). */
export const duelRowRef = (round: number, track: number) => `q-duel-${round}-${track}`

/** Свежее состояние: стадия idle, первый круг уже спланирован (по баллам на начало раунда). */
export function newDuel(
  scope: DuelScope, teams: string[], startScores: Record<string, number>, circles: number, rng: () => number,
): DuelState {
  const ranked = rankByScore(teams, startScores)
  return {
    round: scope.round, game: scope.game, startScores: { ...startScores }, pts: Object.fromEntries(teams.map(t => [t, 0])),
    circles: Math.max(1, Math.floor(circles) || 1), schedule: [planCircle(ranked, [], startScores, rng)],
    circle: 0, match: 0, track: -1, stage: 'idle', bids: [], done: [],
  }
}

/** idle/result → topic следующего матча. Круг кончился — планируется следующий (по очкам раунда); круги кончились — `done`. */
export function duelNext(d: DuelState, rng: () => number): DuelState | null {
  if (d.stage !== 'idle' && d.stage !== 'result') return null
  let { circle, match } = d
  let schedule = d.schedule
  if (d.stage === 'result') {
    match += 1
    if (match >= (schedule[circle]?.length ?? 0)) {
      circle += 1; match = 0
      if (circle >= d.circles) return { ...d, circle, match, stage: 'done', bids: [], win: undefined, order: undefined, turn: undefined, deadline: undefined, judge: undefined }
      if (!schedule[circle]) {
        const teams = Object.keys(d.pts)
        const next = planCircle(rankByScore(teams, d.pts), schedule, d.startScores, rng)
        if (next.length === 0) return { ...d, circle, match: 0, stage: 'done' }
        schedule = [...schedule, next]
      }
    }
  }
  if (!schedule[circle]?.[match]) return null
  return { ...d, schedule, circle, match, track: d.track + 1, stage: 'topic', bids: [], win: undefined, order: undefined,
    turn: undefined, startSec: undefined, deadline: undefined, judge: undefined }
}

/** topic → bidding. */
export function duelOpenBids(d: DuelState): DuelState | null {
  return d.stage === 'topic' ? { ...d, stage: 'bidding', bids: [] } : null
}

function afterBid(d: DuelState, bids: DuelBid[], m: DuelMatch): DuelState {
  const out = duelOutcome(m.teams, bids)
  if (!out) return { ...d, bids }
  return { ...d, bids, stage: 'listen', win: { team: out.winner, sec: out.sec }, order: out.order, turn: 0, judge: undefined }
}

/** Ставка команды (в её ход). Итог торга сам переводит матч в `listen`. */
export function duelBid(d: DuelState, team: string, sec: number, max = DUEL_MAX_BID): DuelState | null {
  const m = duelMatchOf(d)
  if (d.stage !== 'bidding' || !m) return null
  const bids = placeBid(m.teams, d.bids, team, sec, max)
  return bids ? afterBid(d, bids, m) : null
}

/** «Пас» команды (в её ход, не раньше первой ставки). */
export function duelPass(d: DuelState, team: string): DuelState | null {
  const m = duelMatchOf(d)
  if (d.stage !== 'bidding' || !m) return null
  const bids = placePass(m.teams, d.bids, team)
  return bids ? afterBid(d, bids, m) : null
}

/** Чей сейчас ход торга (null — не торг или торг закончен). */
export function duelTurnTeam(d: DuelState): string | null {
  const m = duelMatchOf(d)
  return d.stage === 'bidding' && m ? duelBidTurn(m.teams, d.bids) : null
}

/** Команда, которая сейчас слушает/отвечает (null вне этих стадий). */
export function duelActiveTeam(d: DuelState): string | null {
  if (d.stage !== 'listen' && d.stage !== 'answering' && d.stage !== 'listen2' && d.stage !== 'answering2') return null
  return d.order?.[d.turn ?? 0] ?? null
}

/** Точка старта отрывка: выбирается ОДИН раз (первая команда), вторая слушает с неё же. Уже выбрана — null. */
export function duelSetStart(d: DuelState, startSec: number): DuelState | null {
  if (d.startSec != null || !Number.isFinite(startSec) || startSec < 0) return null
  return d.stage === 'listen' ? { ...d, startSec } : null
}

/** listen → answering / listen2 → answering2: отрывок отыгран, идёт приём ответа до `deadline`. */
export function duelStartAnswer(d: DuelState, deadline: string): DuelState | null {
  if (d.stage === 'listen') return { ...d, stage: 'answering', deadline, judge: undefined }
  if (d.stage === 'listen2') return { ...d, stage: 'answering2', deadline, judge: undefined }
  return null
}

function finish(d: DuelState, res: DuelResult['res']): DuelState {
  const pts = { ...d.pts }
  for (const r of res) pts[r.team] = (pts[r.team] ?? 0) + r.pts
  const row: DuelResult = { track: d.track, circle: d.circle, res }
  return { ...d, stage: 'result', pts, done: [...d.done.filter(x => x.track !== d.track), row], deadline: undefined, judge: undefined }
}

/** Все участники матча с очками (кто не отвечал — 0, `correct: null`). */
function resultRows(d: DuelState, answered: { team: string; pts: number; correct: boolean }[]): DuelResult['res'] {
  const teams = duelMatchOf(d)?.teams ?? []
  const byTeam = new Map(answered.map(a => [a.team, a]))
  return teams.map(t => byTeam.get(t) ?? { team: t, pts: 0, correct: null })
}

/** Вердикт по текущему ответу (автопроверка, ведущий или «Пас» у ответа = `correct: false`).
 *  `team` — защита «откуда жали»: вердикт чужой команде/ушедшему ходу не пишется. */
export function duelVerdict(d: DuelState, correct: boolean, team?: string): DuelState | null {
  const who = d.order?.[d.turn ?? 0]
  if (!who || (team != null && team !== who)) return null
  if (d.stage === 'answering') {
    if (correct) return finish(d, resultRows(d, [{ team: who, pts: DUEL_FIRST_POINTS, correct: true }]))
    if (!d.order || d.order.length < 2) return finish(d, resultRows(d, [{ team: who, pts: 0, correct: false }]))
    return { ...d, stage: 'listen2', turn: 1, deadline: undefined, judge: undefined }
  }
  if (d.stage === 'answering2') {
    const first = d.order![0]
    const rows = [{ team: first, pts: 0, correct: false }, { team: who, pts: correct ? DUEL_SECOND_POINTS : 0, correct }]
    return finish(d, resultRows(d, rows))
  }
  return null
}

// «Всё-таки верно» у первой после балла второй автоматически НЕ начисляем (решение ведущего 5): после `result` — только `q-adjust`.

/** Ряды для подсчёта (`answers`): по строке на команду, отвечавшую в матче. `stake` = очки (1–2), `is_correct` = исход. */
export function duelAnswerRows(d: DuelState, round: number): { question_ref: string; team: string; is_correct: boolean; stake: number }[] {
  const out: { question_ref: string; team: string; is_correct: boolean; stake: number }[] = []
  for (const r of d.done) for (const x of r.res) {
    if (x.correct == null) continue
    out.push({ question_ref: duelRowRef(round, r.track), team: x.team, is_correct: x.correct, stake: x.correct ? x.pts : 0 })
  }
  return out
}
