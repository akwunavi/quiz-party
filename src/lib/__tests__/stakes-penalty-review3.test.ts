// Третье ревью 10.85 (a438dbd): стёртый ответ и ответ с другого телефона; часы `updated_at`.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { clearedStillApplies, answerTextForStake, resolveStake } from '../stakesPenalty'

describe('ВАЖНО 2: флаг «стёрто» не затирает ответ, вписанный с другого телефона', () => {
  // что телефон A отправит вместе со ставкой — ровно как PlayerPage.setStake
  const textOnStake = (o: { local?: string; clearedAt?: number; server?: { text: string; at: number } }) =>
    answerTextForStake(o.local, o.server?.text, clearedStillApplies(o.clearedAt, o.server))

  it('A стёр в 1000, B вписал «Пушкин» в 2000, A ставит ставку → уйдёт «Пушкин», а не пустота', () => {
    expect(textOnStake({ clearedAt: 1000, server: { text: 'Пушкин', at: 2000 } })).toBe('Пушкин')
  })
  it('сервер ещё показывает СТАРЫЙ текст (до стирания) — не воскрешаем, уходит пустой', () => {
    expect(textOnStake({ clearedAt: 1000, server: { text: 'Старый', at: 500 } })).toBe('')
  })
  it('сервер уже принял пустое стирание — по-прежнему пусто', () => {
    expect(textOnStake({ clearedAt: 1000, server: { text: '', at: 1200 } })).toBe('')
  })
  it('стирания не было — берём серверный', () => {
    expect(textOnStake({ server: { text: 'С другого', at: 100 } })).toBe('С другого')
  })
  it('нового локального ответа после стирания — он главнее всего', () => {
    expect(textOnStake({ local: 'новый', clearedAt: 1000, server: { text: 'Пушкин', at: 2000 } })).toBe('новый')
  })
})

describe('ПРИДИРКА 3: localAt и serverAt — в одних часах (базы)', () => {
  it('ставка поставлена в 10_000 по часам базы; строка с updated_at из того же времени 9_000 — локальное держится', () => {
    expect(resolveStake({ local: 4, server: 1, pending: false, localAt: 10_000, serverAt: 9_000 })).toBe(4)
  })
})

describe('ПРИДИРКА 3: очередь пишет updated_at по часам базы, не телефона', () => {
  const upsertAnswers = vi.fn()
  beforeEach(() => {
    vi.resetModules(); upsertAnswers.mockReset().mockResolvedValue(undefined)
    let store: Record<string, string> = {}
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v },
      removeItem: (k: string) => { delete store[k] }, clear: () => { store = {} },
    })
    vi.doMock('../transport', () => ({ room: { upsertAnswers: (...a: unknown[]) => upsertAnswers(...a) } }))
    vi.doMock('../serverClock', () => ({ serverIso: () => '2031-01-01T00:00:00.000Z', serverNow: () => 0 }))
  })
  it('в строке, ушедшей на сервер, updated_at = serverIso() (телефон со сдвигом часов не врёт)', async () => {
    const { enqueueAnswer, flush } = await import('../answerQueue')
    await enqueueAnswer({ team_id: 't1', game_id: 'g', question_ref: 'q-1', round_number: 0, answer_text: 'a', stake: 3 })
    await flush()
    expect(upsertAnswers.mock.calls[0][0][0].updated_at).toBe('2031-01-01T00:00:00.000Z')
  })
})
