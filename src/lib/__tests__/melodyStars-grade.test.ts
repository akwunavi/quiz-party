// ═══ Звёздные плитки: множитель в gradeMelody ВНУТРИ CAS, один раз; подсчёт сходится ═══
// Фейковое хранилище — независимая эмуляция CAS (свой счётчик версий), как в melodyActions-order.test.ts.
import { describe, it, expect, beforeEach, vi } from 'vitest'
import type { Answer, GameState, Team } from '../../types/quiz'
import type { CasResult, SessionPatch } from '../transport/types'
import type { LoadedPack } from '../packLoader'
import { computeTotals, computeRoundScores } from '../totals'

vi.mock('../room', () => ({ getRoomId: () => 'room1' }))

const STARS = { round: 1, game: 'g1', mult: 2 as const, keys: ['0-0'] }
const BASE: GameState = {
  id: 1, game_id: 'g1', pack_id: null, phase: 'question', round_number: 1,
  question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [],
  updated_at: 't0', melody: {}, state_rev: 0,
}

function makeFakeRoom() {
  let session: GameState = { ...BASE }
  const patchAnswerCalls: { id: string; patch: { is_correct?: boolean; stake?: number } }[] = []
  let casCalls = 0
  /** сделать перед N-й попыткой CAS чужую запись (конфликт версий) */
  let conflictOnCas: ((s: GameState) => GameState) | null = null
  const apply = (patch: SessionPatch) => {
    const before = JSON.stringify({ ...session, state_rev: undefined, updated_at: undefined })
    session = { ...session, ...patch } as GameState
    if (JSON.stringify({ ...session, state_rev: undefined, updated_at: undefined }) !== before) session.state_rev = (session.state_rev ?? 0) + 1
  }
  return {
    get: () => session, set: (s: GameState) => { session = s }, patchAnswerCalls,
    get casCalls() { return casCalls }, reset() { casCalls = 0; conflictOnCas = null; patchAnswerCalls.length = 0 },
    setConflict(fn: (s: GameState) => GameState) { conflictOnCas = fn },
    async readSession(): Promise<GameState | null> { return { ...session } },
    async patchSession(_r: string | null, patch: SessionPatch) { apply(patch) },
    async casSession(_r: string | null, rev: number, patch: SessionPatch): Promise<CasResult> {
      casCalls++
      if (conflictOnCas) { const f = conflictOnCas; conflictOnCas = null; session = { ...f(session), state_rev: (session.state_rev ?? 0) + 1 } }
      if (session.state_rev !== rev) return { ok: false, current: { ...session } }
      apply(patch)
      return { ok: true, stateRev: session.state_rev as number }
    },
    async patchAnswer(id: string, patch: { is_correct?: boolean; stake?: number }) { patchAnswerCalls.push({ id, patch }) },
  }
}
const fake = makeFakeRoom()
vi.mock('../transport', () => ({ get room() { return fake } }))

const ans = (over: Partial<Answer> = {}): Answer => ({
  id: 'ans-1', team_id: 'team-a', game_id: 'g1', question_ref: 'q-mel-0-0',
  round_number: 1, answer_text: 'ответ', stake: null, is_correct: null, updated_at: 't0', ...over,
})
const answeringState = (over: Partial<GameState['melody'] & object> = {}): GameState =>
  ({ ...BASE, melody: { key: '0-0', stage: 'answering', turn: 0, stars: STARS, ...over } })

describe('gradeMelody: звёздная плитка', () => {
  beforeEach(() => { fake.reset(); fake.set({ ...BASE }) })

  it('первая команда, ставка 3 сек: 2 балла × 2 = 4 — и в stake, и в wonPts', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState())
    await gradeMelody(fake.get(), ans(), true, 3)
    expect(fake.patchAnswerCalls).toEqual([{ id: 'ans-1', patch: { is_correct: true, stake: 4 } }])
    expect(fake.get().melody).toMatchObject({ stage: 'reveal', wonPts: 4, wonTeam: 'team-a' })
  })

  it('ставка 8 сек: 1 × 3 = 3 (×3)', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState({ stars: { ...STARS, mult: 3 } }))
    await gradeMelody(fake.get(), ans(), true, 8)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(3)
  })

  it('вторая команда: ½ тоже умножается (×2 → 1, ×3 → 1.5)', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState({ stage: 'passed', turn: 1 }))
    await gradeMelody(fake.get(), ans(), true, 3)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(1)
    fake.reset(); fake.set(answeringState({ stage: 'passed', turn: 1, stars: { ...STARS, mult: 3 } }))
    await gradeMelody(fake.get(), ans(), true, 3)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(1.5)
  })

  it('секунды берутся из лота свежего cur: урезанная 2→6 даёт 1 балл, а устаревший bidSec экрана игнорируется (10.91)', async () => {
    const { gradeMelody } = await import('../melodyActions')
    const lot = { key: '0-0', openAt: 't', eff: { 'team-a': 6 }, raw: { 'team-a': 2 }, capped: ['team-a'], void: [] as string[] }
    fake.set(answeringState({ lot, stars: undefined }))
    await gradeMelody(fake.get(), ans(), true, 2)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(1)
    fake.reset(); fake.set(answeringState({ lot }))                           // со звездой ×2 → 2
    await gradeMelody(fake.get(), ans(), true, 2)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(2)
  })

  it('обычная плитка в раунде со звёздами — без множителя', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState({ key: '0-1' }))
    await gradeMelody(fake.get(), ans({ question_ref: 'q-mel-0-1' }), true, 3)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(2)
  })

  it('звёзды ДРУГОГО раунда/игры не действуют', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState({ stars: { ...STARS, round: 0 } }))
    await gradeMelody(fake.get(), ans(), true, 3)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(2)
    fake.reset(); fake.set(answeringState({ stars: { ...STARS, game: 'другая' } }))
    await gradeMelody(fake.get(), ans(), true, 3)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(2)
  })

  it('неверный ответ на звёздной плитке — 0, не минус и не множитель', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState())
    await gradeMelody(fake.get(), ans(), false, 3)
    expect(fake.patchAnswerCalls[0].patch).toEqual({ is_correct: false, stake: 0 })
  })

  it('ГОНКА: CAS отклонён чужой записью и повторён — множитель применён ОДИН раз', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState())
    // между чтением и записью кто-то (проектор) дописал в мешок своё — версия уехала, первая попытка не пройдёт
    fake.setConflict(s => ({ ...s, melody: { ...s.melody, audio: { state: 'ready' } } }))
    await gradeMelody(fake.get(), ans(), true, 3)
    expect(fake.casCalls).toBe(2)
    expect(fake.patchAnswerCalls).toHaveLength(1)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(4)          // не 8
    expect(fake.get().melody?.wonPts).toBe(4)
  })

  it('ГОНКА: пока CAS повторялся, ведущий успел убрать звёзды — очки по свежему состоянию (×1)', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState())
    fake.setConflict(s => ({ ...s, melody: { ...s.melody, stars: { ...STARS, keys: [] } } }))
    await gradeMelody(fake.get(), ans(), true, 3)
    expect(fake.patchAnswerCalls[0].patch.stake).toBe(2)
  })

  it('повторное «Верно» после записи — «кнопка устарела», второго умножения нет', async () => {
    const { gradeMelody } = await import('../melodyActions')
    fake.set(answeringState())
    const stale = fake.get()
    await gradeMelody(stale, ans(), true, 3)
    await expect(gradeMelody(stale, ans(), true, 3)).rejects.toThrow(/устарела/)
    expect(fake.patchAnswerCalls).toHaveLength(1)
    expect(fake.get().melody?.wonPts).toBe(4)
  })
})

// ── подсчёт: stake уже умножен, totals.ts про звёзды не знает и обязан сойтись с computeRoundScores ──
describe('подсчёт: звёздные stake', () => {
  const pack = {
    settings: {},
    rounds: [{ id: 'r', mechanic: 'melody', off_scoreboard: false, settings: {}, questions: [] }],
  } as unknown as LoadedPack
  const teams = [{ id: 'a', name: 'A', color: '#fff' }, { id: 'b', name: 'B', color: '#000' }] as unknown as Team[]
  const mel = (team: string, key: string, correct: boolean | null, stake: number | null): Answer =>
    ({ id: team + key, team_id: team, game_id: 'g', question_ref: `q-mel-${key}`, round_number: 0,
      answer_text: 'x', stake, is_correct: correct, updated_at: '' } as Answer)

  it('звёздные и обычные плитки вперемешку: сумма = Σ stake верных, раундовая строка сходится с итогом', () => {
    const answers = [
      mel('a', '0-0', true, 4),      // звезда ×2, ставка ≤5
      mel('a', '0-1', true, 1),      // обычная, ставка 6+
      mel('a', '0-2', false, 0),
      mel('b', '0-3', true, 1),      // вторая команда на звезде ×2
      mel('b', '1-0', true, 1.5),    // вторая команда на звезде ×3
    ]
    const totals = computeTotals(pack, teams, answers)
    const per = computeRoundScores(pack, teams, answers)
    expect(totals.get('a')).toBe(5)
    expect(totals.get('b')).toBe(2.5)
    for (const t of teams) expect(per.get(t.id)!.reduce((x, y) => x + y, 0)).toBe(totals.get(t.id))
  })

  it('1000 случайных раундов: totals ≡ Σ computeRoundScores и ≡ независимая сумма stake верных', () => {
    let seed = 12345
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
    for (let it = 0; it < 1000; it++) {
      const answers: Answer[] = []
      let expectA = 0
      for (let k = 0; k < 6; k++) {
        const mult = rnd() < 0.4 ? (rnd() < 0.5 ? 2 : 3) : 1
        const base = [2, 1, 0.5][Math.floor(rnd() * 3)]
        const correct = rnd() < 0.6
        const stake = correct ? base * mult : 0
        if (correct) expectA += stake
        answers.push(mel('a', `0-${k}`, correct, stake))
      }
      const total = computeTotals(pack, teams, answers).get('a')!
      const per = computeRoundScores(pack, teams, answers).get('a')!
      expect(total).toBeCloseTo(expectA, 9)
      expect(per.reduce((x, y) => x + y, 0)).toBeCloseTo(total, 9)
    }
  })
})
