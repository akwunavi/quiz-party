import { beforeEach, describe, expect, it, vi } from 'vitest'

const db = vi.hoisted(() => {
  const remove = vi.fn(async () => ({ error: null }))
  const list = vi.fn(async () => ({ data: [{ name: 'clip.mp3' }, { name: 'extra.png' }], error: null }))
  const rpc = vi.fn(async () => ({ data: true, error: null }))
  const rows: Record<string, unknown[]> = { packs: [], pack_rounds: [], pack_questions: [] }
  const state = { partial: false }
  const from = (key: string) => ({
    select: () => ({ order: () => ({
      range: async (start: number) => ({
        data: rows[key].slice(start, start + 1), error: null, count: state.partial ? null : rows[key].length,
      }),
    }) }),
  })
  return { rows, state, rpc, remove, supabase: { rpc, from, storage: { from: () => ({ list, remove }) } } }
})
vi.mock('../supabase', () => ({ supabase: db.supabase }))
vi.mock('../imageCompress', () => ({ compressImage: vi.fn() }))

import { deleteOrphans, findOrphans, findMissing } from '../mediaUpload'

const pack = { id: 'demo', rounds: [] }
const path = 'pack-demo/clip.mp3'
const other = 'pack-demo/extra.png'
describe('Очистка после переноса вопроса', () => {
  beforeEach(() => {
    db.state.partial = false
    db.remove.mockClear()
    for (const key of Object.keys(db.rows)) db.rows[key] = []
  })
  it('проверяет все страницы и ссылки за пределами исходного пакета', async () => {
    db.rows.pack_questions = [{ media: {} }, { media: { answer: [path] } }]
    expect(await findOrphans(pack)).toEqual([{ path: other, size: 0 }])
    db.rows.pack_rounds = [{ settings: { themes: [{ tiles: [{ audio: other }] }] } }]
    expect(await findOrphans(pack)).toEqual([])
    db.rows.pack_questions = []
    db.rows.packs = [{ settings: { bg_music: path } }]
    expect(await findOrphans(pack)).toEqual([])
  })
  it('сохраняет файл с абсолютным URL и проверяет медиа из другой папки', async () => {
    const url = 'https://storage.example/storage/v1/object/public/quiz-media/pack-demo/%63lip.mp3?origin=quiz#start'
    db.rows.pack_questions = [{ media: { voice: url } }]
    expect(await findOrphans(pack)).toEqual([{ path: other, size: 0 }])
    const foreign = 'pack-other/missing.jpg'
    expect(await findMissing({ ...pack, rounds: [{ questions: [{ media: [foreign, path] }] }] })).toEqual([foreign])
  })
  it('останавливает удаление всей партии при появлении новой ссылки', async () => {
    const found = await findOrphans(pack)
    db.rows.pack_questions = [{ media: { question: [path] } }]
    await expect(deleteOrphans(found)).rejects.toThrow('уже используются')
    expect(db.remove).not.toHaveBeenCalled()
  })
  it('при неполном чтении или без доступа владельца не удаляет файлы', async () => {
    const found = await findOrphans(pack)
    db.rpc.mockResolvedValueOnce({ data: false, error: null })
    await expect(deleteOrphans(found)).rejects.toThrow('владельца')
    db.state.partial = true
    await expect(deleteOrphans(found)).rejects.toThrow('Очистка отменена')
    expect(db.remove).not.toHaveBeenCalled()
  })
  it('владелец может удалить свободные файлы после перепроверки', async () => {
    await deleteOrphans(await findOrphans(pack))
    expect(db.remove).toHaveBeenCalledWith([path, other])
  })
})
