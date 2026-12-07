import { describe, it, expect } from 'vitest'
import { currentDuelJudge, duelJudgeAction, duelJudgeMatches, planDuelJudge, withDuelJudge } from '../duelJudgeFlow'
import { duelBid, duelMatchOf, duelNext, duelOpenBids, duelPass, duelStartAnswer, duelVerdict, newDuel } from '../duel'
import type { Answer, DuelState } from '../../types/quiz'

const scope = { round: 1, game: 'g' }
const rng = () => 0.5
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }
function answering(): DuelState {
  let s = ok(duelOpenBids(ok(duelNext(newDuel(scope, ['a', 'b'], {}, 1, rng), rng))))
  const [p, q] = duelMatchOf(s)!.teams
  s = ok(duelPass(ok(duelBid(s, p, 5)), q))
  return ok(duelStartAnswer(s, '2026-12-07T10:00:30.000Z'))
}
const ans = (team: string, text: string, extra: Partial<Answer> = {}): Answer =>
  ({ id: 'x', team_id: team, game_id: 'g', question_ref: 'q', round_number: 1, answer_text: text, stake: null, is_correct: null, updated_at: '', ...extra } as Answer)
const track = { correct: 'Queen — Bohemian Rhapsody', accept: ['Квин'] }
const entry = (d: DuelState, verdict: 'ok' | 'miss' | 'maybe', by?: 'auto' | 'host') =>
  ({ team: d.order![0], text: 'x', verdict, reason: 'exact' as const, at: 't', by, round: 1, game: 'g' })

describe('автопроверка дуэли', () => {
  it('действие по вердикту', () => {
    expect(duelJudgeAction('ok')).toBe('correct')
    expect(duelJudgeAction('miss')).toBe('wrong')
    expect(duelJudgeAction('maybe')).toBe('wait')
  })
  it('withDuelJudge: кладёт вердикт, повтор того же — null, чужая команда — null', () => {
    const d = answering()
    const j = ok(withDuelJudge(d, entry(d, 'miss', 'auto'), scope))
    expect(currentDuelJudge(j, scope)).toMatchObject({ verdict: 'miss', track: 0, turn: 0 })
    expect(withDuelJudge(j, entry(j, 'miss', 'auto'), scope)).toBeNull()
    expect(withDuelJudge(j, entry(j, 'ok', 'host'), scope)).not.toBeNull()
    expect(withDuelJudge(d, { ...entry(d, 'ok'), team: d.order![1] }, scope)).toBeNull()
  })
  it('вердикт чужого раунда/игры или чужого хода не считается своим', () => {
    const d = answering()
    const j = ok(withDuelJudge(d, entry(d, 'ok'), scope))
    expect(duelJudgeMatches(j.judge, j, { round: 2, game: 'g' })).toBe(false)
    expect(duelJudgeMatches(j.judge, j, { round: 1, game: 'h' })).toBe(false)
    const second = ok(duelVerdict(j, false))   // ход ушёл ко второй
    expect(currentDuelJudge(second, scope)).toBeNull()
  })
  it('вне приёма ответа вердикт не пишется', () => {
    const d = ok(duelVerdict(answering(), true))
    expect(withDuelJudge(d, entry(answering(), 'ok'), scope)).toBeNull()
  })
  it('planDuelJudge: судит ответ текущей команды, ровно один раз', () => {
    const d = answering()
    const t = d.order![0]
    expect(planDuelJudge({ enabled: true, d, ans: ans(t, 'queen bohemian rhapsody'), track, scope })?.verdict).toBe('ok')
    expect(planDuelJudge({ enabled: false, d, ans: ans(t, 'queen bohemian rhapsody'), track, scope })).toBeNull()
    expect(planDuelJudge({ enabled: true, d, ans: ans(d.order![1], 'queen'), track, scope })).toBeNull()
    expect(planDuelJudge({ enabled: true, d, ans: ans(t, '  '), track, scope })).toBeNull()
    expect(planDuelJudge({ enabled: true, d, ans: ans(t, 'queen', { is_correct: true }), track, scope })).toBeNull()
    const judged = ok(withDuelJudge(d, entry(d, 'maybe'), scope))
    expect(planDuelJudge({ enabled: true, d: judged, ans: ans(t, 'queen'), track, scope })).toBeNull()
  })
  it('planDuelJudge: ответ, принятый после дедлайна, не судится; вне answering — null', () => {
    const d = answering()
    const late = ans(d.order![0], 'queen bohemian rhapsody', { accepted_at: '2026-12-07T10:00:40.000Z' })
    expect(planDuelJudge({ enabled: true, d, ans: late, track, scope })).toBeNull()
    expect(planDuelJudge({ enabled: true, d: { ...d, stage: 'result' }, ans: ans(d.order![0], 'queen'), track, scope })).toBeNull()
  })
})
