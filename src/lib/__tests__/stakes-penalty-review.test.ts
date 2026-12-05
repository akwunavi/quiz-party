// Находки ревью 10.85 к штрафу за ставки: Б1, В1–В4, П1–П3, П6.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { autocheck } from '../autocheck'
import {
  computeStakesPenalty, markersToWrite, markersToReopen, gameViewOf, stakesRoundClosed,
  resolveStake, answerTextForStake, stkCloseRef, STK_OPEN,
} from '../stakesPenalty'
import { computeTotals } from '../totals'
import { expectedStakesPenalty } from '../devSeedCheck'
import { validatePack } from '../validate'
import { mkRound, mkAns, type R } from '../../test/stakesFixtures'
import type { LoadedPack } from '../packLoader'
import type { Team } from '../../types/quiz'

const q = (i: number, o: object) => mkAns({ question_ref: `q-q${i}`, ...o })
const marker = (text = '', team = 't1') => mkAns({ team_id: team, question_ref: stkCloseRef(0), stake: 0, is_correct: true, answer_text: text })
const withModes = (answer: (i: number) => unknown, n = 6): R => {
  const r = mkRound(n)
  return { ...r, questions: r.questions.map((x, i) => ({ ...x, answer: answer(i) })) } as unknown as R
}
const six = (o: (k: number) => object) => [1, 2, 3, 4, 5, 6].map((i, k) => q(i, { stake: k, ...o(k) }))

describe('Б1: урезанный пакет телефона (нет correct*) — штраф и автопроверка не падают', () => {
  const stripped = [
    { mode: 'match', left: ['1', '2'], right: ['А', 'Б'] },                 // correct_pairs отсутствует
    { mode: 'choice', choices: [{ key: 'А', text: 'x' }] },                  // correct_choice отсутствует
    { mode: 'order', choices: [{ key: 'А', text: 'x' }] },
    { mode: 'free_text' },
    { mode: 'crossword_word' }, { mode: 'anagram', order: [] },
  ]
  it('autocheck возвращает null, а не TypeError', () => {
    for (const spec of stripped) expect(() => autocheck(spec as never, '1А,2Б')).not.toThrow()
    for (const spec of stripped) expect(autocheck(spec as never, '1А,2Б')).toBeNull()
  })
  it('раунд с match-вопросом на урезанном пакете, разбор, is_correct null: не падает, штраф верный', () => {
    const round = withModes(i => (i === 0 ? stripped[0] : stripped[1]))
    // вопрос 1: непустой ответ без вердикта; вопрос 2: пусто со ставкой 1; вопрос 6 без ставки (не использована 5)
    const rows = [
      q(1, { stake: 0, answer_text: '1А,2Б', is_correct: null }), q(2, { stake: 1, answer_text: '', is_correct: null }),
      q(3, { stake: 2, answer_text: 'А', is_correct: true }), q(4, { stake: 3, answer_text: 'А', is_correct: true }),
      q(5, { stake: 4, answer_text: 'А', is_correct: true }), q(6, { answer_text: 'А', is_correct: true }), marker(),
    ]
    const r = computeStakesPenalty(round, 0, 't1', rows)
    expect(r.lines.map(l => [l.kind, l.value])).toEqual([['empty', 1], ['unused', 5]])
    expect(r.applied).toBe(6)
    expect(r.unchecked).toBe(1)                              // проверить нечем — только предупреждение, не штраф
  })
})

describe('Фикстуры с автопроверкой (free_text / choice / match): ветка autocheck покрыта', () => {
  const modes = [
    { mode: 'free_text', correct: 'Париж', display: 'Париж' },
    { mode: 'choice', choices: [{ key: 'А', text: 'a' }, { key: 'Б', text: 'b' }], correct_choice: 'А', display: 'А' },
    { mode: 'match', left: ['1', '2'], right: ['А', 'Б'], correct_pairs: ['1А', '2Б'], display: '' },
  ]
  for (const spec of modes) {
    it(`${spec.mode}: непустой ответ без вердикта — штрафа за него нет при любом автовердикте`, () => {
      const round = withModes(() => spec)
      for (const text of ['Париж', 'Лондон', 'А', 'Б', '1А,2Б', '1Б,2А']) {
        const r = computeStakesPenalty(round, 0, 't1', [...six(() => ({ answer_text: text, is_correct: null })), marker()])
        expect(r.amount, `${spec.mode}/${text}`).toBe(0)
        expect(r.unchecked).toBe(0)                         // автовердикт есть — «не проверено» не пишем
      }
    })
    it(`${spec.mode}: пусто со ставкой — минус ставка`, () => {
      const round = withModes(() => spec)
      const rows = six(k => (k === 4 ? { answer_text: '', is_correct: null } : { answer_text: 'x', is_correct: true }))
      expect(computeStakesPenalty(round, 0, 't1', [...rows, marker()]).applied).toBe(4)
    })
  }
  it('«—», «?», «...» со ставкой — тоже пусто (как normalize боевого кода и независимая сверка)', () => {
    for (const junk of ['—', '?', '...', '  ! ']) {
      const rows = six(k => (k === 3 ? { answer_text: junk, is_correct: null } : { answer_text: 'x', is_correct: true }))
      const real = computeStakesPenalty(withModes(() => modes[0]), 0, 't1', [...rows, marker()]).applied
      const indep = expectedStakesPenalty({ questionIds: mkRound().questions.map(x => x.id), stakesValues: [0, 1, 2, 3, 4, 5], roundIndex: 0, teamId: 't1', answers: [...rows, marker()] })
      expect(real, junk).toBe(3)
      expect(indep, junk).toBe(3)
    }
  })
  it('totals на фикстуре с автопроверкой: верный ответ без вердикта считается автоматом, штрафа нет', () => {
    const round = withModes(() => modes[0])
    const pack = { settings: { play_mode: 'online' }, rounds: [round] } as unknown as LoadedPack
    const rows = six(() => ({ answer_text: 'Париж', is_correct: null }))
    const total = computeTotals(pack, [{ id: 't1' } as unknown as Team], [...rows, marker()]).get('t1')
    expect(total).toBe(21)    // Σ(ставка+1) = 21, штрафа нет
  })
})

describe('В1/В2: телефон — ответ и ставка с разных телефонов', () => {
  it('ставка шлёт серверный ответ, если локального нет (не пустую строку)', () => {
    expect(answerTextForStake(undefined, 'Лондон')).toBe('Лондон')
    expect(answerTextForStake('Мой', 'Лондон')).toBe('Мой')
    expect(answerTextForStake(undefined, undefined)).toBe('')
  })
  it('сервер побеждает устаревшее локальное', () => {
    expect(resolveStake({ local: 3, server: 5, pending: false, recentLocal: false })).toBe(5)
  })
  it('локальное побеждает, пока не подтверждено (очередь или только что поставлено)', () => {
    expect(resolveStake({ local: 3, server: 5, pending: true, recentLocal: false })).toBe(3)
    expect(resolveStake({ local: 3, server: undefined, pending: false, recentLocal: true })).toBe(3)
  })
  it('нет данных сервера — остаётся локальное; нет ничего — undefined', () => {
    expect(resolveStake({ local: 2, server: undefined, pending: false, recentLocal: false })).toBe(2)
    expect(resolveStake({ local: undefined, server: undefined, pending: false, recentLocal: false })).toBeUndefined()
  })
})

describe('В3/П7/П6: закрытие и переоткрытие раунда по состоянию игры', () => {
  const pack = {
    settings: { play_mode: 'online', info_slides: [{ id: 's', show_at: 'finale' }, { id: 'm', show_at: 'manual' }] },
    rounds: [mkRound()],
  } as unknown as LoadedPack
  const rows = [q(1, { stake: 5, answer_text: 'a' })]
  it('слайд «перед итогами» (info, show_at finale) закрывает последний раунд; ручной слайд — нет', () => {
    expect(gameViewOf(pack, { phase: 'info', round_number: 0, question_index: 0 }).phase).toBe('finale')
    expect(gameViewOf(pack, { phase: 'info', round_number: 0, question_index: 1 }).phase).toBe('info')
    expect(markersToWrite(pack, ['t1'], rows, gameViewOf(pack, { phase: 'info', round_number: 0, question_index: 0 }))).toHaveLength(1)
    expect(markersToWrite(pack, ['t1'], rows, gameViewOf(pack, { phase: 'info', round_number: 0, question_index: 1 }))).toHaveLength(0)
  })
  it('переоткрытый (open) маркер не закрывает: минуса при приёме ответов нет, дозапись снова закрывает', () => {
    const round = mkRound()
    const open = [...six(() => ({ answer_text: 'x', is_correct: true })).slice(0, 3), marker(STK_OPEN)]
    const r = computeStakesPenalty(round, 0, 't1', open)
    expect(r.closed).toBe(false)
    expect(r.applied).toBe(0)
    expect(r.amount).toBeGreaterThan(0)                     // предпросмотр остался
    expect(markersToWrite(pack, ['t1'], open, { phase: 'show_answers', round_number: 0, question_index: 0 })).toHaveLength(1)
  })
  it('возврат на приём ответов даёт переоткрытие; на разборе — нет', () => {
    const closed = [...rows, marker()]
    expect(markersToReopen(pack, ['t1'], closed, { phase: 'question', round_number: 0, question_index: 2 })).toEqual([{ ri: 0, teamId: 't1' }])
    expect(markersToReopen(pack, ['t1'], closed, { phase: 'show_answers', round_number: 0, question_index: 0 })).toEqual([])
    expect(markersToReopen(pack, ['t1'], [...rows, marker(STK_OPEN)], { phase: 'question', round_number: 0, question_index: 2 })).toEqual([])
  })
  it('after_question закрывается и на показанном ответе последнего вопроса', () => {
    const aq = mkRound(6, {}, { answers_reveal: 'after_question' } as Partial<R>)
    expect(stakesRoundClosed(aq, 0, { phase: 'question', round_number: 0, question_index: 5, reveal: true })).toBe(true)
  })
})

describe('В3/П1: общее место записи маркера — после проверки «откуда жали»', () => {
  const calls: { fn: string; arg?: unknown }[] = []
  let session: Record<string, unknown>
  let answers: unknown[]
  const pack = { settings: { play_mode: 'online' }, rounds: [mkRound()] }
  beforeEach(() => {
    calls.length = 0
    session = { game_id: 'g', pack_id: 'p', phase: 'answer_time', round_number: 0, question_index: 0, state_rev: 1 }
    answers = [mkAns({ question_ref: 'q-q1', stake: 5, answer_text: 'a' })]
    vi.resetModules()
    vi.doMock('../room', () => ({ getRoomId: () => 'r' }))
    vi.doMock('../supabase', () => ({ supabase: {} }))
    vi.doMock('../packLoader', () => ({ loadPack: async () => pack }))
    vi.doMock('../transport', () => ({
      room: {
        readSession: async () => session,
        casSession: async () => { calls.push({ fn: 'cas' }); return { ok: true } },
        patchSession: async () => { calls.push({ fn: 'patch' }) },
        listTeams: async () => [{ id: 't1' }],
        listAnswers: async () => answers,
        upsertAnswers: async (rows: unknown[]) => { calls.push({ fn: 'upsert', arg: rows }) },
      },
    }))
  })
  it('переход к разбору с from: сначала маркер, потом запись перехода', async () => {
    const { gotoAnswers } = await import('../gameActions')
    await gotoAnswers(0, false, { game_id: 'g', phase: 'answer_time', round_number: 0, question_index: 0 })
    expect(calls.map(c => c.fn)).toEqual(['upsert', 'cas'])
    expect((calls[0].arg as { question_ref: string; answer_text: string }[])[0]).toMatchObject({ question_ref: 'q-adjust-stk-0', answer_text: '' })
  })
  it('устаревший from: маркер НЕ пишется (необратимое — только после проверки)', async () => {
    const { gotoAnswers } = await import('../gameActions')
    await expect(gotoAnswers(0, false, { game_id: 'g', phase: 'question', round_number: 0, question_index: 3 })).rejects.toThrow()
    expect(calls).toEqual([])
  })
  it('переход без from (проектор/авто) тоже пишет маркер', async () => {
    const { showScoreboard } = await import('../gameActions')
    await showScoreboard()
    expect(calls.map(c => c.fn)).toEqual(['upsert', 'patch'])
  })
  it('возврат на приём ответов переоткрывает маркер', async () => {
    session.phase = 'show_answers'
    answers.push(mkAns({ question_ref: stkCloseRef(0), stake: 0, is_correct: true }))
    const { startAnswerTime } = await import('../gameActions')
    await startAnswerTime({ game_id: 'g', phase: 'show_answers', round_number: 0, question_index: 0 })
    expect((calls[0].arg as { answer_text: string }[])[0].answer_text).toBe(STK_OPEN)
  })
  it('нет раунда со штрафом — ни одного лишнего запроса', async () => {
    pack.rounds = [mkRound(6, { penalizeMissingStakes: false })]
    const { showScoreboard } = await import('../gameActions')
    await showScoreboard({ game_id: 'g', phase: 'answer_time', round_number: 0, question_index: 0 })
    expect(calls.map(c => c.fn)).toEqual(['cas'])
    pack.rounds = [mkRound()]
  })
  it('сбой записи маркера не блокирует переход', async () => {
    vi.resetModules()
    vi.doMock('../room', () => ({ getRoomId: () => 'r' }))
    vi.doMock('../supabase', () => ({ supabase: {} }))
    vi.doMock('../packLoader', () => ({ loadPack: async () => pack }))
    vi.doMock('../transport', () => ({
      room: {
        readSession: async () => session, casSession: async () => { calls.push({ fn: 'cas' }); return { ok: true } },
        patchSession: async () => {}, listTeams: async () => [{ id: 't1' }], listAnswers: async () => answers,
        upsertAnswers: async () => { throw new Error('offline') },
      },
    }))
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { gotoAnswers } = await import('../gameActions')
    await gotoAnswers(0, false, { game_id: 'g', phase: 'answer_time', round_number: 0, question_index: 0 })
    expect(calls.map(c => c.fn)).toEqual(['cas'])
  })
})

describe('В4: проверка набора считает только видимые вопросы', () => {
  const pack = (round: R) => ({ id: 'p', name: 'P', status: 'draft', theme: 'classic', settings: { play_mode: 'online' },
    rounds: [{ ...round, title_lines: ['Р'], rules: ['п'], timer_seconds: 30 }] }) as unknown as LoadedPack
  const texts = (p: LoadedPack) => validatePack(p).map(x => x.text).filter(t => t.startsWith('Штраф за ставки'))
  it('6 видимых + 1 скрытый — замечаний нет', () => {
    const r = mkRound(7); r.questions[6] = { ...r.questions[6], hidden: true } as never
    expect(texts(pack(r))).toEqual([])
  })
  it('7 вопросов, из них 2 скрыто → видимых 5 при 6 значениях — замечание', () => {
    const r = mkRound(7); r.questions[5] = { ...r.questions[5], hidden: true } as never; r.questions[6] = { ...r.questions[6], hidden: true } as never
    expect(texts(pack(r)).join()).toMatch(/вопросов 5, а значений ставок 6/)
  })
})

describe('П2: служебные строки штрафа не считаются «ответом» команды', () => {
  it('исходник HostScreen считает только ответы на вопросы раунда', async () => {
    const fs = await import('node:fs')
    const src = fs.readFileSync(new URL('../../pages/HostScreen.tsx', import.meta.url), 'utf8')
    expect(src).not.toMatch(/answers\.filter\(a => a\.team_id === t\.id && a\.answer_text\?\.trim\(\)\)\.length/)
    expect((src.match(/qRefs\.has\(a\.question_ref\)/g) ?? []).length).toBeGreaterThanOrEqual(2)
  })
})

describe('решение ведущего: команда без строк штрафуется (независимая сверка)', () => {
  it('сверка словами: без строк, с маркером — сумма набора 15; без маркера или с waive — 0', () => {
    const ids = mkRound().questions.map(x => x.id)
    const base = { questionIds: ids, stakesValues: [0, 1, 2, 3, 4, 5], roundIndex: 0, teamId: 't1' }
    expect(expectedStakesPenalty({ ...base, answers: [marker()] })).toBe(15)
    expect(expectedStakesPenalty({ ...base, answers: [] })).toBe(0)
    const off = mkAns({ question_ref: 'q-adjust-stkoff-0', answer_text: 'waive' })
    expect(expectedStakesPenalty({ ...base, answers: [marker(), off] })).toBe(0)
    expect(computeStakesPenalty(mkRound(), 0, 't1', [marker()]).applied).toBe(15)
  })
})
