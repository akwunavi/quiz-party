import { supabase } from './supabase'
import { isLocalMode } from './transport/mode'
import { localPinHeaders } from './transport/localPin'
import { room } from './transport'
import { updateMelodyBag } from './sessionBag'
import { serverIso, serverNow } from './serverClock'
import { uuid } from './uuid'
import { autocheck } from './autocheck'
import { computeTotals } from './totals'
import { wagerOf, turnOrder, limitOf, survivor, type Wager } from './wager'
import type { GameState, Team } from '../types/quiz'
import type { LoadedPack } from './roundMeta'

type Reply = {
  legacy?: string[]
  ready?: string[]
  sent?: string[]
  sheet?: Record<string, string>
  cap?: number
  bid?: number | null
  reply?: string | null
}
export async function topic(w: Wager, op: string, fields: Record<string, unknown> = {}): Promise<Reply> {
  const p = { game: w.game, round: w.round, rev: w.rev, op, ...fields }
  if (isLocalMode()) {
    const res = await fetch('/api/topic', {
      method: 'POST',
      headers: { ...localPinHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    })
    const data = await res.json()
    if (!res.ok) throw Error(data.error || 'Нет подтверждения')
    return data
  }
  const { data, error } = await supabase.rpc('topic_action', { p })
  if (error) throw Error(error.code === 'PGRST202' ? 'Требуется миграция 0024 для тайных ставок' : error.message)
  return data
}
export async function registerWager(
  name: string,
  color: string,
  game: string,
  icon: string | null,
  team: string,
): Promise<Team> {
  const key = 'qp-ticket-' + game + '-' + team
  const ticket = localStorage.getItem(key) ?? uuid()
  localStorage.setItem(key, ticket)
  const p = { name, color, game, icon, team, ticket, op: 'register' }
  if (isLocalMode()) {
    const res = await fetch('/api/topic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    })
    const data = await res.json()
    if (!res.ok) throw Error(data.error || 'Нет подтверждения')
    return data
  }
  const { data, error } = await supabase.rpc('topic_action', { p })
  if (error) throw Error(error.code === 'PGRST202' ? 'Требуется миграция 0024 для тайных ставок' : error.message)
  return data
}
export function personal(w: Wager, team: string, op: string, fields: Record<string, unknown> = {}) {
  const key = 'qp-ticket-' + w.game + '-' + team
  const ticket = localStorage.getItem(key)
  if (!ticket) throw Error('Нужен телефон, с которого команда зарегистрировалась')
  // Запрос на границе озвучки и таймера привязан к одному и тому же вопросу.
  const source = op === 'answer' ? { qid: survivor(w), sourcePhase: w.phase } : {}
  return topic(w, op, { team, ticket, ...fields, ...source })
}
export async function change(gs: GameState, next: Wager) {
  const result = await updateMelodyBag(
    gs,
    (bag) => {
      const current = wagerOf({ ...gs, melody: bag })
      if (current?.rev !== wagerOf(gs)?.rev) return null
      return { ...bag, wagers: { ...bag.wagers, [gs.round_number]: { ...next, rev: next.rev + 1 } } }
    },
    3,
    (s) =>
      s.game_id === gs.game_id &&
      s.pack_id === gs.pack_id &&
      s.round_number === gs.round_number &&
      s.phase === 'question',
  )
  if (result.status !== 'written') throw Error('Ход уже изменился')
}
export async function begin(gs: GameState, pack: LoadedPack, teams: Team[]) {
  teams = teams.filter((t) => t.game_id === gs.game_id)
  if (!teams.length) throw Error('Нет команд')
  const board = gs.melody?.lastBoard
  await change(gs, {
    game: gs.game_id,
    round: gs.round_number,
    rev: 0,
    order: turnOrder(teams, board?.game === gs.game_id ? board.places : {}),
    topics: pack.rounds[gs.round_number].questions.filter((q) => !q.hidden).map((q) => q.id),
    removed: [],
    phase: 'choose',
    deadline: 0,
  })
}
export async function openBids(gs: GameState, pack: LoadedPack, w: Wager) {
  const [teams, answers] = await Promise.all([room.listTeams(w.game), room.listAnswers(w.game)])
  const totals = computeTotals({ ...pack, rounds: pack.rounds.slice(0, w.round) }, teams, answers)
  const caps = Object.fromEntries(w.order.map((id) => [id, limitOf(totals.get(id) ?? 0)]))
  await topic(w, 'prepare', { caps })
  await change(gs, { ...w, phase: 'bid', deadline: serverNow() + 60000 })
}
export async function closeAnswers(gs: GameState, pack: LoadedPack, w: Wager) {
  const q = pack.rounds[w.round].questions.find((q) => q.id === survivor(w))
  if (w.phase !== 'checking') throw Error('Приём ещё не завершён')
  const { sheet } = await topic(w, 'review')
  if (!q || !sheet || w.order.some((id) => sheet[id] == null)) throw Error('Список ответов неполный')
  const rows = w.order.map((team_id) => ({
    team_id,
    game_id: w.game,
    round_number: w.round,
    question_ref: 'q-' + q.id,
    answer_text: sheet[team_id],
    is_correct: !!sheet[team_id] && autocheck(q.answer, sheet[team_id]) === true,
    updated_at: serverIso(),
  }))
  await room.upsertAnswers(rows)
  await change(gs, { ...w, phase: 'closed' })
}
