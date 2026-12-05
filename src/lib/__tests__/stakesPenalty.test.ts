import { describe, it, expect, vi } from 'vitest'
import {
  computeStakesPenalty, stakesPenaltyActive, stakesRoundClosed, markersToWrite,
  stakesSetProblem, stakesPhoneSummary, stakeValuesOf, stkCloseRef, stkWaiveRef,
  isStakesServiceRef, PENALIZE_TEAM_WITHOUT_ROWS,
} from '../stakesPenalty'
import type { LoadedPack } from '../packLoader'
import type { Answer } from '../../types/quiz'

import { mkRound, mkAns, type R } from '../../test/stakesFixtures'

const q = (i: number, o: Partial<Answer>) => mkAns({ question_ref: `q-q${i}`, ...o })
const marker = (team = 't1', ri = 0) => mkAns({ team_id: team, question_ref: stkCloseRef(ri), stake: 0, is_correct: true })

describe('stakesPenalty: применимость', () => {
  it('галочка по умолчанию выключена — штрафа нет', () => {
    const r = mkRound(6, { penalizeMissingStakes: undefined })
    expect(stakesPenaltyActive(r)).toBe(false)
    expect(computeStakesPenalty(r, 0, 't1', [q(1, { answer_text: 'a' }), marker()]).applied).toBe(0)
  })
  it('только stakes_unique', () => {
    expect(stakesPenaltyActive(mkRound(6, {}, { mechanic: 'stakes_free' } as Partial<R>))).toBe(false)
  })
  it('бумага штрафа не знает', () => {
    expect(stakesPenaltyActive(mkRound(), 'paper')).toBe(false)
    expect(stakesPenaltyActive(mkRound(), 'online')).toBe(true)
  })
  it('набор по умолчанию 0–5', () => {
    expect(stakeValuesOf(mkRound(6, { stakesValues: undefined }))).toEqual([0, 1, 2, 3, 4, 5])
  })
})

describe('stakesPenalty: неиспользованные ставки', () => {
  // 6 вопросов, ставки на 1–4 вопросах: использованы 5,4,3,2 → не использованы 0,1
  const rows = [
    q(1, { stake: 5, answer_text: 'a', is_correct: true }), q(2, { stake: 4, answer_text: 'a', is_correct: true }),
    q(3, { stake: 3, answer_text: 'a', is_correct: true }), q(4, { stake: 2, answer_text: 'a', is_correct: true }),
    q(5, { answer_text: 'a', is_correct: true }), q(6, { answer_text: 'a', is_correct: true }),
  ]
  it('неиспользованные идут по возрастанию вопросам без ставки', () => {
    const r = computeStakesPenalty(mkRound(), 0, 't1', [...rows, marker()])
    expect(r.lines.map(l => [l.index, l.value])).toEqual([[4, 0], [5, 1]])
    expect(r.amount).toBe(1)
    expect(r.applied).toBe(1)
  })
  it('пока раунд не закрыт — только предпросмотр', () => {
    const r = computeStakesPenalty(mkRound(), 0, 't1', rows)
    expect(r.closed).toBe(false)
    expect(r.amount).toBe(1)
    expect(r.applied).toBe(0)
  })
  it('ставка 0 — поставленная: штрафа за неё нет', () => {
    const six = [0, 1, 2, 3, 4, 5].map(i => q(i + 1, { stake: i, answer_text: 'a', is_correct: true }))
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...six, marker()]).amount).toBe(0)
  })
  it('ставка 0 не использована — штраф за вопрос без ставки равен 0', () => {
    const five = [1, 2, 3, 4, 5].map(i => q(i, { stake: i, answer_text: 'a', is_correct: true }))
    const r = computeStakesPenalty(mkRound(), 0, 't1', [...five, q(6, { answer_text: 'a', is_correct: true }), marker()])
    expect(r.lines).toEqual([{ questionId: 'q6', index: 5, kind: 'unused', value: 0 }])
    expect(r.applied).toBe(0)
  })
  it('сумма не зависит от того, КАКИЕ вопросы остались без ставки', () => {
    const base = (skip: number[]) => [1, 2, 3, 4, 5, 6].map((i, k) =>
      q(i, { stake: skip.includes(i) ? null : [5, 4, 3, 2, 1, 0][k], answer_text: 'a', is_correct: true }))
    // ставки по вопросам одинаковые, пропущены разные пары: сумма = сумме значений пропущенных
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...base([1, 2]), marker()]).amount).toBe(9)   // не использованы 5 и 4
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...base([5, 6]), marker()]).amount).toBe(1)   // 1 и 0
  })
  it('вообще без ставок: вычитается сумма набора (15)', () => {
    const none = [1, 2, 3, 4, 5, 6].map(i => q(i, { answer_text: 'a', is_correct: false }))
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...none, marker()]).applied).toBe(15)
  })
})

describe('stakesPenalty: пустой ответ со ставкой', () => {
  it('ставка без ответа и без вердикта — минус ставка', () => {
    const full = [1, 2, 3, 4, 5, 6].map((i, k) => q(i, { stake: k, answer_text: k === 3 ? '' : 'a', is_correct: k === 3 ? null : true }))
    const r = computeStakesPenalty(mkRound(), 0, 't1', [...full, marker()])
    expect(r.lines).toEqual([{ questionId: 'q4', index: 3, kind: 'empty', value: 3 }])
    expect(r.applied).toBe(3)
  })
  it('явный вердикт ведущего уважается: без двойного вычитания', () => {
    const full = [1, 2, 3, 4, 5, 6].map((i, k) => q(i, { stake: k, answer_text: '', is_correct: false }))
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...full, marker()]).amount).toBe(0)
  })
  it('текст есть, проверить нечем (режим none) — «не проверено», без штрафа, с предупреждением', () => {
    const full = [1, 2, 3, 4, 5, 6].map((i, k) => q(i, { stake: k, answer_text: 'что-то', is_correct: null }))
    const r = computeStakesPenalty(mkRound(), 0, 't1', [...full, marker()])
    expect(r.amount).toBe(0)
    expect(r.unchecked).toBe(6)
    expect(r.warnings.join()).toMatch(/не проверено/)
  })
  it('пробелы вместо ответа — тоже пусто', () => {
    const full = [1, 2, 3, 4, 5, 6].map((i, k) => q(i, { stake: k, answer_text: k === 5 ? '   ' : 'a', is_correct: k === 5 ? null : true }))
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...full, marker()]).applied).toBe(5)
  })
  it('обе части складываются', () => {
    const rows = [
      q(1, { stake: 5, answer_text: '', is_correct: null }),          // пусто со ставкой 5
      q(2, { stake: 4, answer_text: 'a', is_correct: true }), q(3, { stake: 3, answer_text: 'a', is_correct: true }),
      q(4, { stake: 2, answer_text: 'a', is_correct: true }), q(5, { stake: 1, answer_text: 'a', is_correct: true }),
      q(6, { answer_text: 'a', is_correct: true }),                    // нет ставки, не использована 0
    ]
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...rows, marker()]).applied).toBe(5)
  })
})

describe('stakesPenalty: несовпадение набора и числа вопросов', () => {
  const some = (n: number) => Array.from({ length: n }, (_, i) =>
    q(i + 1, { stake: i < n - 1 ? 5 - i : null, answer_text: 'a', is_correct: true }))
  it('5 вопросов при 6 значениях — «неиспользованные» не начисляются, предупреждение', () => {
    const r = computeStakesPenalty(mkRound(5), 0, 't1', [...some(5), marker()])
    expect(r.status).toBe('mismatch')
    expect(r.applied).toBe(0)
    expect(r.warnings[0]).toMatch(/вопросов 5, а значений ставок 6/)
  })
  it('часть «пустой ответ» при несовпадении всё равно действует', () => {
    const rows = [q(1, { stake: 3, answer_text: '', is_correct: null }), q(2, { answer_text: 'a' })]
    const r = computeStakesPenalty(mkRound(2), 0, 't1', [...rows, marker()])
    expect(r.status).toBe('mismatch')
    expect(r.applied).toBe(3)
  })
  it('повтор в наборе — mismatch', () => {
    expect(stakesSetProblem([0, 1, 1, 2], 4)).toMatch(/повтор/)
    expect(stakesSetProblem([], 0)).toMatch(/пуст/)
    expect(stakesSetProblem([0, 1, 2], 3)).toBeNull()
  })
  it('повторная ставка команды — однозначно распределить нельзя, штраф за непоставленные не начислен', () => {
    const rows = [q(1, { stake: 5 }), q(2, { stake: 5 }), q(3, { stake: 3 }), q(4, { stake: 2 }), q(5, { stake: 1 }), q(6, {})]
      .map(a => ({ ...a, answer_text: 'a', is_correct: true as boolean | null }))
    const r = computeStakesPenalty(mkRound(), 0, 't1', [...rows, marker()])
    expect(r.status).toBe('mismatch')
    expect(r.applied).toBe(0)
  })
})

describe('stakesPenalty: команда без строк и отмена штрафа', () => {
  it('команда без единой строки ШТРАФУЕТСЯ на сумму набора (решение ведущего)', () => {
    expect(PENALIZE_TEAM_WITHOUT_ROWS).toBe(true)
    const r = computeStakesPenalty(mkRound(), 0, 't1', [marker()])
    expect(r.status).toBe('no_rows')
    expect(r.amount).toBe(15)
    expect(r.applied).toBe(15)
    // без маркера (раунд не закрыт) — только «будет», не вычтено
    expect(computeStakesPenalty(mkRound(), 0, 't1', []).applied).toBe(0)
    expect(computeStakesPenalty(mkRound(), 0, 't1', []).amount).toBe(15)
    // отмена ведущим снимает
    const off = mkAns({ question_ref: stkWaiveRef(0), answer_text: 'waive' })
    expect(computeStakesPenalty(mkRound(), 0, 't1', [marker(), off]).applied).toBe(0)
  })
  it('отмена: waive обнуляет, keep возвращает', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true }), marker()]
    const off = mkAns({ question_ref: stkWaiveRef(0), answer_text: 'waive' })
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...rows, off]).applied).toBe(0)
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...rows, off]).waived).toBe(true)
    const back = { ...off, answer_text: 'keep' }
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...rows, back]).applied).toBe(10)
  })
  it('маркер и отмена чужой команды / чужого раунда не действуют', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true })]
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...rows, marker('t2')]).closed).toBe(false)
    expect(computeStakesPenalty(mkRound(), 0, 't1', [...rows, marker('t1', 1)]).closed).toBe(false)
  })
  it('служебные ключи узнаются', () => {
    expect(isStakesServiceRef('q-adjust-stk-2')).toBe(true)
    expect(isStakesServiceRef('q-adjust-stkoff-2')).toBe(true)
    expect(isStakesServiceRef('q-adjust-2')).toBe(false)
  })
})

describe('stakesRoundClosed: фазы', () => {
  const g = (phase: string, extra = {}) => ({ phase, round_number: 1, question_index: 0, ...extra })
  const r = mkRound()
  it('приём ответов — не закрыт', () => {
    for (const ph of ['round_intro', 'question', 'recap', 'answer_time']) expect(stakesRoundClosed(r, 1, g(ph))).toBe(false)
  })
  it('разбор, табло, перерыв, подсчёт, финал — закрыт', () => {
    for (const ph of ['show_answers', 'scoreboard', 'break', 'counting', 'finale']) expect(stakesRoundClosed(r, 1, g(ph))).toBe(true)
  })
  it('прошлые раунды закрыты, будущие нет', () => {
    expect(stakesRoundClosed(r, 0, g('question'))).toBe(true)
    expect(stakesRoundClosed(r, 2, g('finale'))).toBe(false)
  })
  it('after_question: закрыт на последнем вопросе, когда ответ показан', () => {
    const aq = mkRound(6, {}, { answers_reveal: 'after_question' } as Partial<R>)
    expect(stakesRoundClosed(aq, 1, g('question', { question_index: 5, reveal: false }))).toBe(false)
    expect(stakesRoundClosed(aq, 1, g('question', { question_index: 4, reveal: true }))).toBe(false)
    expect(stakesRoundClosed(aq, 1, g('question', { question_index: 5, reveal: true }))).toBe(true)
  })
})

describe('markersToWrite / запись', () => {
  const pack = { settings: { play_mode: 'online' }, rounds: [mkRound(), mkRound()] } as unknown as LoadedPack
  const game = { phase: 'show_answers', round_number: 0, question_index: 0 }
  const rows = [q(1, { stake: 5 }), q(1, { team_id: 't2', stake: 1 })]
  it('пишет маркер только командам без него, и только если в раунде есть ответы', () => {
    expect(markersToWrite(pack, ['t1', 't2'], rows, game)).toEqual([{ ri: 0, teamId: 't1' }, { ri: 0, teamId: 't2' }]) // t2 без строк — тоже получает маркер
    expect(markersToWrite(pack, ['t1', 't2'], [...rows, marker('t1')], game)).toEqual([{ ri: 0, teamId: 't2' }])
    expect(markersToWrite(pack, ['t1'], [], game)).toEqual([])
  })
  it('идемпотентно: после записи писать нечего', () => {
    const after = [...rows, marker('t1'), marker('t2')]
    expect(markersToWrite(pack, ['t1', 't2'], after, game)).toEqual([])
  })
  it('раунд без галочки или на бумаге маркеров не получает', () => {
    const off = { settings: {}, rounds: [mkRound(6, { penalizeMissingStakes: false })] } as unknown as LoadedPack
    expect(markersToWrite(off, ['t1'], rows, game)).toEqual([])
    const paper = { settings: { play_mode: 'paper' }, rounds: [mkRound()] } as unknown as LoadedPack
    expect(markersToWrite(paper, ['t1'], rows, game)).toEqual([])
  })
  it('маркер — stake 0, is_correct true, нужный ключ и раунд (под защиту триггера 0018)', async () => {
    vi.resetModules()
    vi.doMock('../supabase', () => ({ supabase: {} }))
    vi.doMock('../transport', () => ({ room: {} }))
    const { markerRows } = await import('../stakesPenaltyActions')
    const [m] = markerRows('g1', [{ ri: 3, teamId: 'tt' }], 'now')
    expect(m).toMatchObject({ team_id: 'tt', game_id: 'g1', question_ref: 'q-adjust-stk-3', round_number: 3, stake: 0, is_correct: true })
    expect(m.question_ref.startsWith('q-adjust-')).toBe(true)
    vi.doUnmock('../transport')
  })
  it('closeStakesRounds перечитывает свежее состояние; setStakesWaive пишет одним вызовом', async () => {
    const calls: unknown[][] = []
    let sess: Record<string, unknown> = { game_id: 'g', phase: 'show_answers', round_number: 0, question_index: 0 }
    let list: unknown[] = rows
    vi.resetModules()
    vi.doMock('../supabase', () => ({ supabase: {} }))
    vi.doMock('../room', () => ({ getRoomId: () => 'r' }))
    vi.doMock('../packLoader', () => ({ loadPack: async () => pack, cachedPacks: () => [pack] }))
    vi.doMock('../transport', () => ({ room: {
      readSession: async () => sess, listTeams: async () => [{ id: 't1' }, { id: 't2' }],
      listAnswers: async () => list, upsertAnswers: async (r: unknown[]) => { calls.push(r) },
    } }))
    const mod = await import('../stakesPenaltyActions')
    // t2 без строк, но другие отвечали и маркера ни у кого нет — маркер получают обе
    list = [...rows, q(1, { team_id: 't2', stake: 1 })]
    expect(await mod.closeStakesRounds(pack, 'g')).toBe(2)
    expect(calls).toHaveLength(1)
    // игра вернулась к приёму ответов (пульт опросил позже) — свежее состояние запрещает закрывать
    sess = { game_id: 'g', phase: 'question', round_number: 0, question_index: 3 }
    expect(await mod.closeStakesRounds(pack, 'g')).toBe(0)
    expect(calls).toHaveLength(1)
    // другая игра — ничего
    sess = { game_id: 'other', phase: 'show_answers', round_number: 0, question_index: 0 }
    expect(await mod.closeStakesRounds(pack, 'g')).toBe(0)
    await mod.setStakesWaive('g', 't1', 2, true)
    expect(calls[1][0]).toMatchObject({ question_ref: 'q-adjust-stkoff-2', answer_text: 'waive', round_number: 2 })
    vi.doUnmock('../transport')
  })
})

describe('stakesPhoneSummary', () => {
  it('что видит сервер: ставки и ответы по вопросам', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a' }), q(2, { stake: 2, answer_text: '' }), q(3, { answer_text: 'b' })]
    const s = stakesPhoneSummary(mkRound(4), 't1', rows)
    expect(s.placed.sort()).toEqual([2, 5])
    expect(s.withoutStake).toEqual([2, 3])
    expect(s.withoutAnswer).toEqual([1, 3])
  })
  it('чужие строки не считаются', () => {
    const s = stakesPhoneSummary(mkRound(2), 't1', [q(1, { team_id: 't2', stake: 1, answer_text: 'a' })])
    expect(s.withoutStake).toEqual([0, 1])
  })
})

describe('markersToWrite: команда без строк и опоздавшая', () => {
  const game = { phase: 'show_answers', round_number: 0, question_index: 0 }
  const pack = { settings: {}, rounds: [mkRound()] } as unknown as Parameters<typeof markersToWrite>[0]
  it('при закрытии маркер получают ВСЕ существующие команды, и штраф у «пустой» применяется', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true })]
    const todo = markersToWrite(pack, ['t1', 'tEmpty'], rows, game)
    expect(todo.map(x => x.teamId)).toEqual(['t1', 'tEmpty'])
    const written = todo.map(x => marker(x.teamId, x.ri))
    expect(computeStakesPenalty(mkRound(), 0, 'tEmpty', [...rows, ...written]).applied).toBe(15)
  })
  it('команда, пришедшая ПОСЛЕ закрытия, маркер за этот раунд не получает и не штрафуется', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true }), marker('t1')]
    expect(markersToWrite(pack, ['t1', 'tLate'], rows, game)).toEqual([])
    expect(computeStakesPenalty(mkRound(), 0, 'tLate', rows).applied).toBe(0)
  })
  it('а команда с ответами, которой маркер не дописался, его по-прежнему получает', () => {
    const rows = [q(1, { stake: 5, answer_text: 'a', is_correct: true }), q(1, { team_id: 't2', stake: 1, answer_text: 'a', is_correct: true }), marker('t1')]
    expect(markersToWrite(pack, ['t1', 't2'], rows, game)).toEqual([{ ri: 0, teamId: 't2' }])
  })
})
