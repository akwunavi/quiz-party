// ═══ Подсчёт: строки после автопроверки = строки после ручной оценки (10.114) ═══
// totals.ts про автопроверку не знает: она пишет is_correct + stake тем же путём, что ведущий. Тест доказывает, что обе функции
// (computeTotals и сумма computeRoundScores) дают одно и то же — на настоящих строках из autoJudgeMelody и gradeMelody.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { Answer, GameState, Team } from '../../types/quiz'
import type { LoadedPack } from '../packLoader'
import type { CasResult, SessionPatch } from '../transport/types'
import { computeRoundScores, computeTotals } from '../totals'

vi.mock('../room', () => ({ getRoomId: () => 'room1' }))
const written: Record<string, Partial<Answer>> = {}
let session: GameState
const fake = {
  async readSession() { return { ...session } },
  async patchSession(_r: string | null, p: SessionPatch) { session = { ...session, ...p } as GameState },
  async casSession(_r: string | null, rev: number, p: SessionPatch): Promise<CasResult> {
    if (session.state_rev !== rev) return { ok: false, current: { ...session } }
    session = { ...session, ...p, state_rev: rev + 1 } as GameState
    return { ok: true, stateRev: rev + 1 }
  },
  async patchAnswer(id: string, p: Partial<Answer>) { written[id] = { ...written[id], ...p } },
}
vi.mock('../transport', () => ({ get room() { return fake } }))

const pack = { rounds: [{ id: 'r1', mechanic: 'melody', off_scoreboard: false, settings: {}, questions: [] }] } as unknown as LoadedPack
const teams = [{ id: 'a', name: 'А', color: '#fff' }, { id: 'b', name: 'Б', color: '#000' }] as unknown as Team[]
const mk = (id: string, team: string, ref: string, text: string): Answer =>
  ({ id, team_id: team, game_id: 'g1', question_ref: ref, round_number: 0, answer_text: text, stake: null, is_correct: null, updated_at: '' })
const gs0 = (melody: GameState['melody']): GameState => ({
  id: 1, game_id: 'g1', pack_id: null, phase: 'question', round_number: 0, question_index: 0, timer_started_at: null,
  reveal: false, completed_rounds: [], updated_at: 't', melody, state_rev: 0 })

beforeEach(() => { for (const k of Object.keys(written)) delete written[k] })
const merged = (rows: Answer[]) => rows.map(r => ({ ...r, ...written[r.id] }))
const sumRounds = (rows: Answer[]) => [...computeRoundScores(pack, teams, rows).values()].map(r => r.reduce((x, y) => x + y, 0))
const totals = (rows: Answer[]) => [...computeTotals(pack, teams, rows).values()]

describe('подсчёт: автопроверка и ручная оценка дают одинаковые баллы', () => {
  it('верный ответ первой команды (ставка 4 с): 2 балла обоими путями, обе функции сходятся', async () => {
    const { autoJudgeMelody, gradeMelody } = await import('../melodyActions')
    const rows = [mk('r-a', 'a', 'q-mel-0-0', 'ответ'), mk('bid-a', 'a', 'q-mel-0-0-bid', '4')]
    const melody = { key: '0-0', stage: 'answering' as const, order: ['a', 'b'], turn: 0 }
    session = gs0(melody); await autoJudgeMelody(session, rows[0], { verdict: 'ok', reason: 'exact' }, 4)
    const auto = merged(rows)
    for (const k of Object.keys(written)) delete written[k]
    session = gs0(melody); await gradeMelody(session, rows[0], true, 4)
    const manual = merged(rows)
    expect(totals(auto)).toEqual(totals(manual)); expect(totals(auto)).toEqual([2, 0])
    expect(sumRounds(auto)).toEqual(sumRounds(manual)); expect(sumRounds(auto)).toEqual(totals(auto))
  })
  it('звезда ×2 и вторая команда (½): те же числа обоими путями', async () => {
    const { autoJudgeMelody, gradeMelody } = await import('../melodyActions')
    const rows = [mk('r-b', 'b', 'q-mel-0-1', 'ответ'), mk('bid-b', 'b', 'q-mel-0-1-bid', '8')]
    const melody = { key: '0-1', stage: 'passed' as const, order: ['a', 'b'], turn: 1,
      stars: { round: 0, game: 'g1', mult: 2 as const, keys: ['0-1'], count: 1, drawn: ['0-1'] } }
    session = gs0(melody); await autoJudgeMelody(session, rows[0], { verdict: 'ok', reason: 'typo' }, 8)
    const auto = merged(rows)
    for (const k of Object.keys(written)) delete written[k]
    session = gs0(melody); await gradeMelody(session, rows[0], true, 8)
    const manual = merged(rows)
    expect(totals(auto)).toEqual(totals(manual)); expect(totals(auto)).toEqual([0, 1])
    expect(sumRounds(auto)).toEqual(totals(auto))
  })
  it('сомнительный/промах без оценки ведущего — баллов нет (is_correct остаётся пустым)', async () => {
    const { autoJudgeMelody } = await import('../melodyActions')
    const rows = [mk('r-a', 'a', 'q-mel-0-0', 'ответ'), mk('bid-a', 'a', 'q-mel-0-0-bid', '2')]
    session = gs0({ key: '0-0', stage: 'answering', order: ['a', 'b'], turn: 0 })
    await autoJudgeMelody(session, rows[0], { verdict: 'maybe', reason: 'part' }, 2)
    expect(totals(merged(rows))).toEqual([0, 0]); expect(sumRounds(merged(rows))).toEqual([0, 0])
  })
})
