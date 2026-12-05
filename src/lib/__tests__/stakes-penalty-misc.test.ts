import { describe, it, expect, vi, beforeEach } from 'vitest'
import { validatePack } from '../validate'
import { exportAnswersCsv } from '../exportAnswers'
import { mkRound, mkAns } from '../../test/stakesFixtures'
import type { LoadedPack } from '../packLoader'
import type { Team } from '../../types/quiz'

const upsertAnswers = vi.fn()
vi.mock('../transport', () => ({ room: { upsertAnswers: (...a: unknown[]) => upsertAnswers(...a) } }))
function lsStub() {
  let store: Record<string, string> = {}
  return {
    getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v },
    removeItem: (k: string) => { delete store[k] }, clear: () => { store = {} },
  }
}
beforeEach(() => { vi.resetModules(); upsertAnswers.mockReset(); vi.stubGlobal('localStorage', lsStub()) })

const base = { team_id: 't1', game_id: 'g', question_ref: 'q-q1', round_number: 0 }

describe('телефон: ответ с другого телефона не затирает ставку (10.85)', () => {
  it('withStake: ключа stake нет, если ставка неизвестна', async () => {
    const { withStake } = await import('../answerQueue')
    expect('stake' in withStake({ ...base, answer_text: 'a' }, null)).toBe(false)
    expect('stake' in withStake({ ...base, answer_text: 'a' }, undefined)).toBe(false)
    expect(withStake({ ...base, answer_text: 'a' }, 0)).toMatchObject({ stake: 0 })   // ставка 0 — тоже ставка
    expect(withStake({ ...base, answer_text: 'a' }, 4)).toMatchObject({ stake: 4 })
  })
  it('в сервер уходит запись БЕЗ ключа stake', async () => {
    const { enqueueAnswer, flush, withStake } = await import('../answerQueue')
    upsertAnswers.mockResolvedValue(undefined)
    await enqueueAnswer(withStake({ ...base, answer_text: 'исправил' }, null))
    await flush()
    const sent = upsertAnswers.mock.calls[0][0][0]
    expect('stake' in sent).toBe(false)
    expect(sent.answer_text).toBe('исправил')
  })
  it('запись без ключа stake не теряет ещё не отправленную ставку из очереди', async () => {
    const { enqueueAnswer, flush, withStake } = await import('../answerQueue')
    // сеть лежит: обе записи остаются в очереди, потом уходит одна склеенная
    upsertAnswers.mockRejectedValueOnce(new Error('offline'))
    await enqueueAnswer(withStake({ ...base, answer_text: '' }, 3))
    await enqueueAnswer(withStake({ ...base, answer_text: 'ответ' }, null))
    upsertAnswers.mockResolvedValue(undefined)
    await flush()
    const last = upsertAnswers.mock.calls.at(-1)![0][0]
    expect(last).toMatchObject({ answer_text: 'ответ', stake: 3 })
  })
})

describe('редактор: проверка пакета со штрафом за ставки', () => {
  const pack = (round: ReturnType<typeof mkRound>, play_mode = 'online') => ({
    id: 'p', name: 'P', status: 'draft', theme: 'classic', settings: { play_mode },
    rounds: [{ ...round, title_lines: ['Р'], rules: ['правило'], timer_seconds: 30 }],
  }) as unknown as LoadedPack
  const texts = (p: LoadedPack) => validatePack(p).map(x => x.text).filter(t => t.startsWith('Штраф за ставки'))
  it('6 вопросов и набор 0–5 — замечаний нет', () => expect(texts(pack(mkRound()))).toEqual([]))
  it('число вопросов ≠ значений — замечание', () =>
    expect(texts(pack(mkRound(5))).join()).toMatch(/вопросов 5, а значений ставок 6/))
  it('повтор в наборе — замечание', () =>
    expect(texts(pack(mkRound(4, { stakesValues: [0, 1, 1, 2] }))).join()).toMatch(/повтор/))
  it('галочка выключена — не проверяем', () =>
    expect(texts(pack(mkRound(5, { penalizeMissingStakes: false })))).toEqual([]))
  it('на бумаге — замечание, что не действует', () =>
    expect(texts(pack(mkRound(), 'paper')).join()).toMatch(/на бумаге/))
})

describe('выгрузка ответов: метки штрафа', () => {
  it('маркер и отмена подписаны, а не «Ручная коррекция»', () => {
    const pack = { rounds: [{ ...mkRound(), title_lines: ['Р'] }] } as unknown as LoadedPack
    const teams = [{ id: 't1', name: 'Т', color: '#fff' }] as unknown as Team[]
    const csv = exportAnswersCsv(pack, teams, [
      mkAns({ question_ref: 'q-adjust-stk-0' }), mkAns({ question_ref: 'q-adjust-stkoff-0', answer_text: 'waive' }),
      mkAns({ question_ref: 'q-adjust-0', stake: 2 }),
    ])
    expect(csv).toMatch(/Штраф за ставки — раунд закрыт/)
    expect(csv).toMatch(/Штраф за ставки — решение ведущего/)
    expect(csv).toMatch(/Ручная коррекция/)
  })
})
