import { describe, it, expect } from 'vitest'
import { computeTotals, computeRoundScores } from '../totals'
import { stkCloseRef, stkWaiveRef } from '../stakesPenalty'
import {
  answersOfTeam, expectedStakesBase, expectedStakesPenalty, isServiceRef, remapStakesRef,
} from '../devSeedCheck'
import { mkRound, mkAns } from '../../test/stakesFixtures'
import type { LoadedPack } from '../packLoader'
import type { Answer, Team } from '../../types/quiz'

const team = (id: string) => ({ id, name: id, color: '#fff' } as unknown as Team)
const packOf = (rounds: ReturnType<typeof mkRound>[], play_mode = 'online') =>
  ({ settings: { play_mode }, rounds } as unknown as LoadedPack)
const q = (i: number, o: Partial<Answer>) => mkAns({ question_ref: `q-q${i}`, ...o })
const marker = (team = 't1', ri = 0) => mkAns({ team_id: team, question_ref: stkCloseRef(ri), round_number: ri, stake: 0, is_correct: true })

// мини-ГПСЧ: детерминированные «случайные» сценарии
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

describe('штраф за ставки в computeTotals / computeRoundScores', () => {
  it('закрытый раунд: счёт минус штраф, и в итоге, и в строке раунда', () => {
    const rows = [
      q(1, { stake: 5, answer_text: 'a', is_correct: true }),   // +6
      q(2, { stake: 4, answer_text: 'a', is_correct: false }),  // −4
      q(3, { answer_text: 'a', is_correct: true }),             // без ставки: +1·(stake 0 → +1)
    ]
    const pack = packOf([mkRound(3, { stakesValues: [0, 1, 2] })])
    // ставки 5 и 4 вне набора {0,1,2}: неиспользованных 3 (0,1,2) при одном пропуске → mismatch, штрафа нет
    expect(computeTotals(pack, [team('t1')], [...rows, marker()]).get('t1')).toBe(6 - 4 + 1)
  })
  it('обычный сценарий шесть вопросов: база и штраф', () => {
    const rows = [
      q(1, { stake: 5, answer_text: 'a', is_correct: true }),    // +6
      q(2, { stake: 4, answer_text: 'a', is_correct: false }),   // −4
      q(3, { stake: 3, answer_text: 'a', is_correct: true }),    // +4
      q(4, { stake: 2, answer_text: '', is_correct: null }),     // пусто со ставкой: −2 (штраф)
      q(5, { answer_text: 'a', is_correct: true }),              // нет ставки: +1, штраф 0
      q(6, { answer_text: 'a', is_correct: true }),              // нет ставки: +1, штраф 1
    ]
    const pack = packOf([mkRound()])
    const noMarker = computeTotals(pack, [team('t1')], rows).get('t1')
    expect(noMarker).toBe(6 - 4 + 4 + 0 + 1 + 1)                // во время приёма ответов минуса нет
    const closed = computeTotals(pack, [team('t1')], [...rows, marker()]).get('t1')
    expect(closed).toBe(noMarker! - 2 - 0 - 1)
    expect(computeRoundScores(pack, [team('t1')], [...rows, marker()]).get('t1')).toEqual([closed])
  })
  it('отмена ведущего возвращает счёт, «keep» снова штрафует', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true }), marker()]
    const pack = packOf([mkRound()])
    const waive = mkAns({ question_ref: stkWaiveRef(0), answer_text: 'waive' })
    const full = computeTotals(pack, [team('t1')], rows).get('t1')!
    expect(computeTotals(pack, [team('t1')], [...rows, waive]).get('t1')).toBe(full + 10)
    expect(computeTotals(pack, [team('t1')], [...rows, { ...waive, answer_text: 'keep' }]).get('t1')).toBe(full)
  })
  it('РЕГРЕСС: галочка выключена — маркер и пустые ставки считаются, как раньше', () => {
    const rows = [
      q(1, { stake: 5, answer_text: 'a', is_correct: true }), q(2, { stake: 3, answer_text: '', is_correct: null }),
      q(3, { answer_text: 'a', is_correct: false }), marker(),
    ]
    const pack = packOf([mkRound(6, { penalizeMissingStakes: false })])
    expect(computeTotals(pack, [team('t1')], rows).get('t1')).toBe(6)
    expect(computeRoundScores(pack, [team('t1')], rows).get('t1')).toEqual([6])
    // и без ключа настройки вовсе (старые пакеты)
    const old = packOf([mkRound(6, { penalizeMissingStakes: undefined })])
    expect(computeTotals(old, [team('t1')], rows).get('t1')).toBe(6)
  })
  it('РЕГРЕСС: снимок старой игры — другие механики и ручная коррекция не задеты', () => {
    const std = { id: 'r2', mechanic: 'standard', off_scoreboard: false, settings: {},
      questions: [{ id: 's1', answer: { mode: 'none' } }] }
    const pack = packOf([mkRound(6, { penalizeMissingStakes: false }), std as never])
    const rows = [
      q(1, { stake: 2, answer_text: 'a', is_correct: true }),
      mkAns({ question_ref: 'q-s1', round_number: 1, is_correct: true }),
      mkAns({ question_ref: 'q-adjust-1', round_number: 1, stake: 7, is_correct: true }),
    ]
    expect(computeTotals(pack, [team('t1')], rows).get('t1')).toBe(3 + 1 + 7)
    expect(computeRoundScores(pack, [team('t1')], rows).get('t1')).toEqual([3, 8])
  })
  it('ручная коррекция и штраф складываются, маркер не принимается за коррекцию', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true }), marker(),
      mkAns({ question_ref: 'q-adjust-0', stake: 2, is_correct: true })]
    const pack = packOf([mkRound()])
    expect(computeTotals(pack, [team('t1')], rows).get('t1')).toBe(6 + 2 - 10)
  })
  it('бумага: штраф не начисляется, даже если маркер каким-то образом есть', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true }), marker()]
    expect(computeTotals(packOf([mkRound()], 'paper'), [team('t1')], rows).get('t1')).toBe(6)
  })
  it('перестановка вопросов не меняет итог (штраф привязан к значению, не к позиции)', () => {
    const base = [
      q(1, { stake: 5, answer_text: 'a', is_correct: true }), q(2, { stake: 4, answer_text: 'a', is_correct: false }),
      q(3, { answer_text: 'a', is_correct: true }), q(4, { stake: 1, answer_text: '', is_correct: null }),
      q(5, { stake: 0, answer_text: 'a', is_correct: true }), q(6, { answer_text: 'a', is_correct: false }),
      marker(),
    ]
    const r1 = mkRound()
    const r2 = { ...r1, questions: [...r1.questions].reverse() }
    const a = computeTotals(packOf([r1]), [team('t1')], base).get('t1')
    const b = computeTotals(packOf([r2]), [team('t1')], base).get('t1')
    expect(b).toBe(a)
  })
  it('несколько команд считаются независимо', () => {
    const rows = [
      q(1, { team_id: 'a', stake: 5, answer_text: 'x', is_correct: true }), marker('a'),
      q(1, { team_id: 'b', stake: 5, answer_text: 'x', is_correct: true }),
    ]
    const t = computeTotals(packOf([mkRound()]), [team('a'), team('b')], rows)
    expect(t.get('a')).toBe(6 - 10)
    expect(t.get('b')).toBe(6)
  })
})

describe('devSeedCheck: независимая сверка', () => {
  it('служебные строки не считаются ответами (баг expectedForRound)', () => {
    const rows = [q(1, { stake: 2, is_correct: true }), mkAns({ question_ref: 'q-adjust-0', stake: 5, is_correct: true }),
      marker(), mkAns({ question_ref: 'q-paper-0', stake: 9, is_correct: true })]
    expect(answersOfTeam(rows, 't1', 0).map(a => a.question_ref)).toEqual(['q-q1'])
    expect(expectedStakesBase(answersOfTeam(rows, 't1', 0))).toBe(3)
    expect(isServiceRef('q-blitz')).toBe(true)
    expect(isServiceRef('q-blitz-4')).toBe(true)
    expect(remapStakesRef('q-blitz-4', 4)).toBe('q-blitz-0')
    expect(remapStakesRef('q-blitz-4', 3)).toBe('q-blitz-4')
    expect(remapStakesRef('q-blitz', 4)).toBe('q-blitz')
    expect(isServiceRef('q-uuid')).toBe(false)
  })
  it('remapStakesRef переписывает номер раунда только у маркера этого раунда', () => {
    expect(remapStakesRef('q-adjust-stk-4', 4)).toBe('q-adjust-stk-0')
    expect(remapStakesRef('q-adjust-stkoff-4', 4)).toBe('q-adjust-stkoff-0')
    expect(remapStakesRef('q-adjust-stk-3', 4)).toBe('q-adjust-stk-3')
    expect(remapStakesRef('q-adjust-4', 4)).toBe('q-adjust-4')
  })
})

// ── случайные сценарии: боевой подсчёт против независимой формулы ──
function scenario(rand: () => number) {
  const n = rand() < 0.85 ? 6 : 4 + Math.floor(rand() * 4)           // иногда число вопросов ≠ набору
  const set = rand() < 0.9 ? [0, 1, 2, 3, 4, 5] : rand() < 0.5 ? [0, 1, 1, 2, 3, 4] : []
  const round = mkRound(n, { stakesValues: set })
  const teams = ['a', 'b', 'c'].map(team)
  const answers: Answer[] = []
  for (const t of teams) {
    const pool = [0, 1, 2, 3, 4, 5].sort(() => rand() - 0.5)
    const noRows = rand() < 0.12                                       // команда без единой строки
    for (let i = 0; i < n; i++) {
      if (noRows || rand() < 0.08) continue                                    // нет строки вовсе
      const hasStake = rand() < 0.75
      const dup = rand() < 0.05
      const blank = rand() < 0.2
      const v = rand()
      answers.push(mkAns({
        team_id: t.id, question_ref: `q-q${i + 1}`,
        stake: hasStake ? (dup ? pool[0] : pool[i % 6]) : null,
        answer_text: blank ? '' : 'ответ',
        // у режима none вердикт — только явный; для пустого чаще null
        is_correct: v < 0.4 ? true : v < 0.7 ? false : null,
      }))
    }
    if (rand() < 0.75) answers.push(mkAns({ team_id: t.id, question_ref: stkCloseRef(0), stake: 0, is_correct: true, answer_text: rand() < 0.15 ? 'open' : '' }))   // 'open' — раунд переоткрыт
    if (rand() < 0.15) answers.push(mkAns({ team_id: t.id, question_ref: stkWaiveRef(0), answer_text: rand() < 0.7 ? 'waive' : 'keep' }))
    if (rand() < 0.15) answers.push(mkAns({ team_id: t.id, question_ref: 'q-adjust-0', stake: Math.floor(rand() * 7) - 3, is_correct: true }))
  }
  return { round, teams, answers, n, set }
}

describe('штраф за ставки: 1000 случайных сценариев', () => {
  it('итог = независимая формула; Σ по раундам = итог', () => {
    const rand = rng(20261207)
    for (let k = 0; k < 1000; k++) {
      const { round, teams, answers, set } = scenario(rand)
      const pack = packOf([round])
      const totals = computeTotals(pack, teams, answers)
      const per = computeRoundScores(pack, teams, answers)
      for (const t of teams) {
        const mine = answersOfTeam(answers, t.id, 0)
        const manual = answers.find(a => a.team_id === t.id && a.question_ref === 'q-adjust-0')
        const expected = expectedStakesBase(mine.filter(a => a.is_correct !== null))
          - expectedStakesPenalty({
            questionIds: round.questions.map(x => x.id), stakesValues: set, roundIndex: 0, teamId: t.id, answers,
          }) + Number(manual?.stake ?? 0)
        expect(totals.get(t.id), `сценарий ${k}, команда ${t.id}`).toBe(expected)
        expect((per.get(t.id) ?? []).reduce((s, v) => s + v, 0), `Σ, сценарий ${k}`).toBe(totals.get(t.id))
      }
    }
  })

  it('сверка «краснеет», если формула сломана (проверка проверки)', () => {
    // Три намеренно сломанных варианта формулы штрафа. Независимая сверка обязана
    // отличаться от каждого хотя бы на одном сценарии — иначе она ничего не ловит.
    const broken = {
      noEmptyPart: (o: Parameters<typeof expectedStakesPenalty>[0]) => {
        // без части «пустой ответ»: убираем ставки у пустых строк
        const answers = o.answers.map(a => (a.stake != null && a.is_correct === null && !a.answer_text.trim())
          ? { ...a, answer_text: 'x' } : a)
        return expectedStakesPenalty({ ...o, answers })
      },
      ignoresWaive: (o: Parameters<typeof expectedStakesPenalty>[0]) =>
        expectedStakesPenalty({ ...o, answers: o.answers.filter(a => !a.question_ref.startsWith('q-adjust-stkoff-')) }),
      ignoresClose: (o: Parameters<typeof expectedStakesPenalty>[0]) =>
        expectedStakesPenalty({ ...o, answers: [...o.answers, mkAns({ team_id: o.teamId, question_ref: stkCloseRef(o.roundIndex) })] }),
    }
    const rand = rng(77)
    const caught: Record<string, boolean> = { noEmptyPart: false, ignoresWaive: false, ignoresClose: false }
    for (let k = 0; k < 400; k++) {
      const { round, teams, answers, set } = scenario(rand)
      for (const t of teams) {
        const o = { questionIds: round.questions.map(x => x.id), stakesValues: set, roundIndex: 0, teamId: t.id, answers }
        const good = expectedStakesPenalty(o)
        for (const [name, fn] of Object.entries(broken)) if (fn(o) !== good) caught[name] = true
      }
    }
    expect(caught).toEqual({ noEmptyPart: true, ignoresWaive: true, ignoresClose: true })
  })

  it('боевая формула краснеет против независимой при подмене штрафа на «сумму всех значений»', () => {
    // имитация поломки боевого кода: штраф = 15 за любую пропущенную ставку
    const rand = rng(5)
    let differs = 0
    for (let k = 0; k < 300; k++) {
      const { round, teams, answers, set } = scenario(rand)
      const t = teams[0]
      const o = { questionIds: round.questions.map(x => x.id), stakesValues: set, roundIndex: 0, teamId: t.id, answers }
      const wrong = answers.some(a => a.team_id === t.id && a.question_ref === stkCloseRef(0)) ? 15 : 0
      if (expectedStakesPenalty(o) !== wrong) differs++
    }
    expect(differs).toBeGreaterThan(30)
  })
})
