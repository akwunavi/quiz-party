import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Rects } from '../layoutRects'
import { LayoutConflict, LayoutUnavailable, saveScreenLayouts } from '../layoutStore'

const db = vi.hoisted(() => ({
  from: vi.fn(), select: vi.fn(), eq: vi.fn(), single: vi.fn(), rpc: vi.fn(),
}))
vi.mock('../supabase', () => ({ supabase: db }))

const rects = (x: number): Rects => ({
  v: 2, imgs: [], images: [], text: { x, y: 0, w: 0.4, h: 0.3 },
})
const load = (service: unknown) => db.single.mockResolvedValue({ data: { service }, error: null })

beforeEach(() => {
  vi.resetAllMocks()
  db.from.mockReturnValue(db)
  db.select.mockReturnValue(db)
  db.eq.mockReturnValue(db)
  db.rpc.mockResolvedValue({ data: 'saved', error: null })
})

describe('ручная компоновка при одновременной правке вопроса', () => {
  it('передаёт только компоновку и сохраняет чужую правку второго экрана', async () => {
    const answer = rects(0.1), question = rects(0.2)
    load({ word1: 'Лес', layout: { answer } })
    await saveScreenLayouts('q', 'r', { question }, { word1: 'Сад' })
    expect(db.eq.mock.calls).toEqual([['id', 'q'], ['round_id', 'r']])
    expect(db.rpc).toHaveBeenCalledWith('save_editor_layout', {
      p_round_id: 'r', p_question_id: 'q', p_expected: { answer }, p_draft: { question, answer },
    })
  })

  it('не затирает тот же экран, изменённый после открытия, даже при сбросе', async () => {
    load({ layout: { question: rects(0.3) } })
    await expect(saveScreenLayouts('q', 'r', { question: null }, {})).rejects.toBeInstanceOf(LayoutConflict)
    expect(db.rpc).not.toHaveBeenCalled()
  })

  it('сброс последнего экрана удаляет ключ', async () => {
    const base = { layout: { answer: rects(0.1) } }
    load(base)
    await expect(saveScreenLayouts('q', 'r', { answer: null }, base)).resolves.toEqual({})
    expect(db.rpc.mock.calls[0][1].p_draft).toBeNull()
  })

  it('разрешает повтор при потере подтверждения и другом порядке ключей jsonb', async () => {
    const question = rects(0.4)
    load({ layout: { question: { images: [], text: question.text, imgs: [], v: 2 } } })
    db.rpc.mockResolvedValue({ data: 'unchanged', error: null })
    await expect(saveScreenLayouts('q', 'r', { question }, {})).resolves.toEqual({ layout: { question } })
  })

  it('не подтверждает запись при гонке между чтением и RPC', async () => {
    load({})
    db.rpc.mockResolvedValue({ data: 'conflict', error: null })
    await expect(saveScreenLayouts('q', 'r', { question: rects(0) }, {})).rejects.toBeInstanceOf(LayoutConflict)
    expect(db.rpc.mock.calls[0][1].p_expected).toBeNull()
  })

  it('при старом сервере не откатывается к перезаписи service', async () => {
    load({})
    db.rpc.mockResolvedValue({ error: { code: 'PGRST202' } })
    await expect(saveScreenLayouts('q', 'r', { question: rects(0) }, {})).rejects.toBeInstanceOf(LayoutUnavailable)
    expect(db.from).toHaveBeenCalledTimes(1)
  })

  it('не считает пустой ответ успешным', async () => {
    load({})
    db.rpc.mockResolvedValue({ data: null, error: null })
    await expect(saveScreenLayouts('q', 'r', { question: rects(0) }, {})).rejects.toThrow('не подтверждено')
  })
})
