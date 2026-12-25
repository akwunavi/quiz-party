import { beforeEach, expect, it, vi } from 'vitest'
import { findOrphans, findMissing, mediaLinks, packMediaSize } from '../mediaUpload'

const io = vi.hoisted(() => ({ list: vi.fn(), rows: vi.fn() }))
vi.mock('../supabase', () => ({ supabase: {
  storage: { from: () => ({ list: io.list, getPublicUrl: (path: string) => ({ data: { publicUrl: 'https://test/' + path } }) }) },
  from: (table: string) => ({
    select() { return this }, order() { return this },
    async range() {
      const data = io.rows(table)
      return { data, count: data.length }
    },
  }),
} }))

const pack = { id: 'a', rounds: [{ questions: [{ media: { question: ['pack-a/f1000.jpg', 'pack-b/source.png'] } }] }] }
beforeEach(() => {
  vi.clearAllMocks()
  const files = Array.from({ length: 1001 }, (_, i) => ({ name: 'f' + i + '.jpg', metadata: { size: 1048576 } }))
  io.list.mockImplementation(async (_, { offset, limit }) => ({ data: files.slice(offset, offset + limit) }))
  io.rows.mockImplementation((table: string) => {
    if (table === 'packs') return [{ settings: { lobby_music: 'pack-a/f0.jpg' } }]
    if (table === 'pack_rounds') return [{ rules_audio: 'pack-a/f1.jpg' }]
    return [{ media: { answer: ['pack-a/f2.jpg', 'https://example.test/storage/v1/object/public/quiz-media/pack-a/%663.jpg?v=2#fragment'] } }]
  })
})

it('видит всю папку и не предлагает файлы, используемые копией, банком или настройками', async () => {
  const files = await findOrphans(pack)
  expect(files).toHaveLength(996)
  expect(files[0].path).toBe('pack-a/f4.jpg')
  expect(files[files.length - 1].path).toBe('pack-a/f999.jpg')
  expect(await findMissing(pack)).toEqual([])
  expect(await packMediaSize('a')).toBe(1001)
  expect(await mediaLinks(pack)).toContainEqual({ path: 'pack-b/source.png', url: 'https://test/pack-b/source.png' })
})

it('при отказе хранилища не объявляет файлы потерянными', async () => {
  io.list.mockResolvedValueOnce({ error: Error('offline') })
  await expect(findMissing(pack)).rejects.toThrow(/список файлов/)
})

it('при обрыве чтения ссылок не предлагает удаление', async () => {
  io.rows.mockImplementationOnce(() => { throw new Error('offline') })
  await expect(findOrphans(pack)).rejects.toThrow('offline')
})

it('сохраняет медиа при наличии параметров ссылки в открытой форме', async () => {
  const refs = { id: 'a', rounds: [{ questions: [{ media: { answer: ['pack-a/f17.jpg?v=3'] } }] }] }
  expect((await findOrphans(refs)).some(file => file.path === 'pack-a/f17.jpg')).toBe(false)
})
