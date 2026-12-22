import { describe, it, expect } from 'vitest'
import type { GameState, Team, Answer } from '../../types/quiz'
import type { LoadedPack } from '../roundMeta'
import { reviewRound, limitOf, parseBid, turnOrder, type Wager } from '../wager'
import { finaleSnapshot } from '../finalePlan'
import { computeRoundScores, computeTotals } from '../totals'

const topics = Array.from({ length: 10 }, (_, i) => 'id' + i)
const w: Wager = {
  game: 'g',
  round: 0,
  rev: 1,
  phase: 'closed',
  deadline: 0,
  order: ['a'],
  topics,
  removed: topics.slice(1),
}
const pack = {
  rounds: [
    { mechanic: 'wager', settings: {}, title_lines: ['Последняя тема'], questions: topics.map((id) => ({ id })) },
  ],
} as LoadedPack
const teams = [{ id: 'a', name: 'A' }] as Team[]
describe('Последняя тема', () => {
  it('хранит точный счёт, разрешает только десятые', () => {
    expect(limitOf(12.59)).toBe(125)
    expect(limitOf(-1)).toBe(0)
    expect(parseBid('0', 0)).toBe(0)
    expect(parseBid('4,2', 125)).toBe(42)
    expect(parseBid('4.2', 125)).toBe(42)
    for (const x of ['', '-1', '1,05', '12.6', '1e1']) expect(parseBid(x, 125)).toBeNull()
  })
  it('порядок от последнего к первому сохраняется в каждом круге', () => {
    const ids = turnOrder(['a', 'b', 'c', 'd'].map((id) => ({ id })) as Team[], { a: 1, b: 2, c: 3, d: 4 })
    expect(Array.from({ length: 9 }, (_, i) => ids[i % ids.length]).join('')).toBe('dcbadcbad')
  })
  it('в общий разбор попадает только сыгранный вопрос этой игры', () => {
    const gs = {
      phase: 'show_answers',
      round_number: 0,
      game_id: 'g',
      melody: { wagers: { 0: w } },
    } as unknown as GameState
    expect(reviewRound(gs, pack.rounds[0]).questions).toEqual([{ id: 'id0' }])
    expect(reviewRound({ ...gs, game_id: 'other' }, pack.rounds[0]).questions).toEqual([])
  })
  it.each([-4.2, 0, 4.2])('вклад %s только в закрытом раунде финала', (stake) => {
    const a = { team_id: 'a', round_number: 0, question_ref: 'q-id0', is_correct: true } as Answer
    const rows = [a, { ...a, question_ref: 'q-paper-wager-0', stake }]
    expect(computeTotals(pack, teams, [a]).get('a')).toBe(0)
    expect(computeRoundScores(pack, teams, rows).get('a')).toEqual([stake])
    for (const show_scoreboard_after of [true, false]) {
      const p = {
        ...pack,
        rounds: pack.rounds.map((r) => ({ ...r, settings: { ...r.settings, show_scoreboard_after } })),
      }
      const snap = finaleSnapshot(p as LoadedPack, teams, rows, 'secret')
      expect(snap.totals.get('a')).toBe(stake)
      expect(snap.plan?.closedRounds).toEqual([0])
      expect(snap.plan?.openRounds).toEqual([])
    }
  })
})
