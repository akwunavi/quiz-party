import { beforeEach, expect, it, vi } from 'vitest'
import type { LoadedPack } from '../packLoader'
import { exportPackCsv } from '../exportCsv'
import { inspectMedia, mediaLinks, packMediaSize } from '../mediaUpload'

const bucket = vi.hoisted(() => ({
  list: vi.fn(),
  getPublicUrl: (path: string) => ({ data: { publicUrl: 'https://storage.example/' + path } }),
}))
vi.mock('../supabase', () => ({ supabase: { storage: { from: () => bucket } } }))
vi.mock('../imageCompress', () => ({ compressImage: vi.fn() }))

const original = 'pack-original/clip.mp3'
const bank = 'pack-bank/image.webp'
const copy = {
  id: 'copy',
  rounds: [{
    mechanic: 'sprint', title_lines: ['Раунд'], timer_seconds: 30,
    rules_audio: original,
    questions: [{
      id: 'q', question_text: '?', answer: { mode: 'free_text', correct: 'да' },
      media: { question: [bank], voice: original, answer: [bank] },
    }],
  }],
} as unknown as LoadedPack

beforeEach(() => { bucket.list.mockReset() })

it('в CSV копии работают ссылки на банк и исходный пакет без выгрузки содержимого папок', async () => {
  const links = await mediaLinks(copy)
  expect(links.map(l => l.path)).toEqual([original, bank])
  expect(bucket.list).not.toHaveBeenCalled()
  const csv = exportPackCsv(copy, new Map(links.map(l => [l.path, l.url])))
  expect(csv).toContain('https://storage.example/' + bank)
  expect(csv).toContain('https://storage.example/' + original)
})

it('не добавляет в публичные ссылки параметры подписанного адреса, чужой URL и выход из папки', async () => {
  const url = 'https://storage.example/object/sign/quiz-media/pack-original/%63lip.mp3?token=private'
  const links = await mediaLinks({
    id: 'copy', settings: [url, 'https://external.example/file.jpg', 'pack-copy/../unrelated.mp3'], rounds: [],
  })
  expect(links).toEqual([{ path: original, url: 'https://storage.example/' + original }])
})

it('различает размер папки копии и общий объём уникальных файлов по ссылкам', async () => {
  bucket.list.mockImplementation(async (dir: string) => ({
    data: [
      { name: dir === 'pack-original' ? 'clip.mp3' : 'image.webp', metadata: { size: 1048576 } },
      { name: 'unrelated.jpg', metadata: { size: 4194304 } },
    ],
    error: null,
  }))
  expect(await packMediaSize(copy.id)).toBe(5)
  expect(await inspectMedia(copy)).toEqual({ missing: [], usedMb: 2 })
  expect(bucket.list.mock.calls.map(([dir]) => dir)).toEqual(['pack-copy', 'pack-original', 'pack-bank'])
})

it('учитывает вторую страницу папки и не выдаёт ошибку чтения за пустую папку', async () => {
  const page = Array.from({ length: 500 }, (_, i) => ({ name: String(i), metadata: { size: 1024 } }))
  bucket.list.mockResolvedValueOnce({ data: page, error: null })
    .mockResolvedValueOnce({ data: [{ name: 'clip.mp3', metadata: { size: 1048576 } }], error: null })
    .mockResolvedValueOnce({ data: null, error: {} })
  expect(await packMediaSize('original')).toBe(1.5)
  expect(bucket.list.mock.calls[1][1].offset).toBe(500)
  await expect(inspectMedia(copy)).rejects.toThrow('проверить файлы')
})
