import { describe, it, expect } from 'vitest'
import { currentMazeJudge, mazeJudgeAction, mazeJudgeMatches, planMazeJudge, withMazeJudge } from '../mazeJudgeFlow'
import { mazeChoose, mazeListenDone, mazeOpenTurn, mazeStartListen, mazeVerdict, newMaze } from '../maze'
import type { Answer, MazeState } from '../../types/quiz'

const scope = { round: 1, game: 'g' }
const rng = () => 0.5
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }
function answering(deadline = '2026-12-09T10:00:30.000Z'): MazeState {
  let s = ok(mazeOpenTurn(newMaze(scope, ['a', 'b'], {}, rng), 10))
  s = ok(mazeChoose(s, s.cur!.team, 1, 10, rng, 'p'))
  return ok(mazeListenDone(ok(mazeStartListen(s, 0, 15)), deadline))
}
const ans = (team: string, text: string, extra: Partial<Answer> = {}): Answer =>
  ({ id: 'x', team_id: team, game_id: 'g', question_ref: 'q', round_number: 1, answer_text: text, stake: null, is_correct: null, updated_at: '', ...extra } as Answer)
const track = { correct: 'Queen — Bohemian Rhapsody', accept: ['Квин'] }
const entry = (d: MazeState, verdict: 'ok' | 'miss' | 'maybe', by?: 'auto' | 'host') =>
  ({ team: d.cur!.team, text: 'x', verdict, reason: 'exact' as const, at: 't', by, round: 1, game: 'g' })

describe('автопроверка лабиринта', () => {
  it('действие по вердикту', () => {
    expect(mazeJudgeAction('ok')).toBe('correct')
    expect(mazeJudgeAction('miss')).toBe('wrong')
    expect(mazeJudgeAction('maybe')).toBe('wait')
  })
  it('withMazeJudge: кладёт вердикт в cur, повтор — null, чужая команда и не та стадия — null', () => {
    const d = answering()
    const j = ok(withMazeJudge(d, entry(d, 'miss', 'auto'), scope))
    expect(currentMazeJudge(j, scope)).toMatchObject({ verdict: 'miss', track: d.cur!.track, turn: 0 })
    expect(withMazeJudge(j, entry(d, 'miss', 'auto'), scope)).toBeNull()
    expect(currentMazeJudge(ok(withMazeJudge(j, entry(d, 'ok', 'host'), scope)), scope)!.verdict).toBe('ok')
    expect(withMazeJudge(d, { ...entry(d, 'ok'), team: 'zzz' }, scope)).toBeNull()
    expect(withMazeJudge({ ...d, stage: 'listen' }, entry(d, 'ok'), scope)).toBeNull()
  })
  it('вердикт привязан к ходу, раунду и игре', () => {
    const d = answering()
    const j = ok(withMazeJudge(d, entry(d, 'ok'), scope))
    expect(mazeJudgeMatches(j, scope)).toBe(true)
    expect(mazeJudgeMatches(j, { round: 2, game: 'g' })).toBe(false)
    expect(mazeJudgeMatches(j, { round: 1, game: 'h' })).toBe(false)
    expect(mazeJudgeMatches({ ...j, cur: { ...j.cur!, turn: 5 } }, scope)).toBe(false)
    expect(currentMazeJudge(d, scope)).toBeNull()
  })
  it('вердикт сохраняется в ходе: верно → ход записан, cur.judge остаётся', () => {
    const d = answering()
    const j = ok(withMazeJudge(d, entry(d, 'ok', 'auto'), scope))
    const v = ok(mazeVerdict(j, d.cur!.team, true, 'auto', 'n', { pathLen: 5 }))
    expect(v.cur!.judge!.verdict).toBe('ok')
  })
  it('planMazeJudge: судит только ответ текущей команды во время приёма', () => {
    const d = answering()
    const t = d.cur!.team
    expect(planMazeJudge({ enabled: true, d, ans: ans(t, 'Queen — Bohemian Rhapsody'), track, scope })!.verdict).toBe('ok')
    expect(planMazeJudge({ enabled: false, d, ans: ans(t, 'Queen'), track, scope })).toBeNull()
    expect(planMazeJudge({ enabled: true, d, ans: ans('other', 'Queen'), track, scope })).toBeNull()
    expect(planMazeJudge({ enabled: true, d, ans: ans(t, '  '), track, scope })).toBeNull()
    expect(planMazeJudge({ enabled: true, d, ans: ans(t, 'Queen', { is_correct: false }), track, scope })).toBeNull()
    expect(planMazeJudge({ enabled: true, d: { ...d, stage: 'listen' }, ans: ans(t, 'Queen'), track, scope })).toBeNull()
    const judged = ok(withMazeJudge(d, entry(d, 'miss'), scope))
    expect(planMazeJudge({ enabled: true, d: judged, ans: ans(t, 'Queen'), track, scope })).toBeNull()
    expect(planMazeJudge({ enabled: true, d, ans: ans(t, 'Queen', { accepted_at: '2026-12-09T10:05:00.000Z' }), track, scope })).toBeNull()   // опоздал
  })
})
