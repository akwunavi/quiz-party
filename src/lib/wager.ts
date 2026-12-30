import type { GameState, Team } from '../types/quiz'
import type { LoadedRound } from './roundMeta'

export type Wager = {
  game: string
  round: number
  rev: number
  order: string[]
  topics: string[]
  removed: string[]
  phase: 'choose' | 'bid' | 'read' | 'answer' | 'checking' | 'closed'
  deadline: number
  extra?: string
  answerSec?: number
  readRev?: number
  text?: string
}
// timer_seconds in older packs was a hidden generic 30, never the wager time.
export function wagerSeconds(settings: unknown): number {
  const value = (settings as { wagerAnswerSec?: unknown } | null)?.wagerAnswerSec
  return typeof value === 'number' && Number.isInteger(value) && value >= 5 && value <= 600 ? value : 60
}

export function wagerCountdown(w: Wager, settings: unknown, now: number, extra?: string): Wager {
  if (extra ? w.phase !== 'answer' || now < w.deadline || !w.order.includes(extra) : w.phase !== 'read')
    throw Error('Ход уже изменился')
  const answerSec = extra ? 60 : wagerSeconds(settings)
  return { ...w, phase: 'answer', answerSec, extra, readRev: extra ? undefined : w.rev,
    deadline: now + answerSec * 1000 }
}

export function wagerProblem(round: LoadedRound, paper: boolean) {
  if (round.off_scoreboard) return '«Последняя тема» должна идти в зачёт'
  if (paper) return '«Последняя тема» требует телефонов'
  const qs = round.questions.filter((q) => !q.hidden)
  if (qs.length !== 10) return 'Подготовьте ровно 10 открытых тем'
  const names = qs.map((q) => q.service?.topic?.trim().toLowerCase())
  if (names.some((n) => !n || n.length > 42) || new Set(names).size !== 10)
    return 'Укажите 10 разных названий тем до 42 символов'
  if (qs.some((q) => !q.question_text.trim() || q.answer.mode !== 'free_text' || !q.answer.correct?.trim()))
    return 'Для каждой темы нужен вопрос со свободным ответом'
}
export function wagerOf(gs: GameState) {
  const w = gs.melody?.wagers?.[gs.round_number]
  return w?.game === gs.game_id && w.round === gs.round_number ? w : undefined
}
export function survivor(w?: Wager) {
  return w?.removed.length === 9 ? w.topics.find((id) => !w.removed.includes(id)) : undefined
}
export function reviewRound(gs: GameState, r: LoadedRound) {
  if (r.mechanic !== 'wager' || gs.phase !== 'show_answers') return r
  const w = wagerOf(gs)
  return { ...r, questions: r.questions.filter((q) => w?.phase === 'closed' && q.id === survivor(w)) }
}
export function turnOrder(teams: Team[], places: Record<string, number>, random = Math.random) {
  const ids = teams.map((t) => t.id)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids.sort((a, b) => (places[b] ?? Infinity) - (places[a] ?? Infinity))
}
export function parseBid(text: string, max: number) {
  const s = text.trim().replace(',', '.')
  if (!/^\d+([.]\d)?$/.test(s)) return null
  const v = Math.round(Number(s) * 10)
  return v <= max ? v : null
}
export const limitOf = (score: number) => Math.max(0, Math.floor(Math.round(score * 100) / 10))
