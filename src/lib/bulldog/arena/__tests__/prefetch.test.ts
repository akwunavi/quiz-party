import { beforeEach, describe, expect, it, vi } from 'vitest'
import { existsSync } from 'node:fs'
import { ARENA_FILES, arenaUrls, prefetchArena, resetPrefetchForTests } from '../prefetch'

const night = { mechanic: 'race', settings: { arenaId: 'night' } } as const
const winter = { mechanic: 'race', settings: { arenaId: 'winter' } } as const
const base = '/quiz-party/'
const stadium = base + 'arena/night-stadium.webp'
const butterfly = base + 'arena/butterfly.webp'

describe('ранний прогрев арены', () => {
  beforeEach(() => resetPrefetchForTests())

  it('предзагружает только арены забегов и использует ночную для прежних или неизвестных настроек', () => {
    expect(arenaUrls(base, [{ mechanic: 'standard', settings: {} }])).toEqual([])
    expect(arenaUrls(base, [{ mechanic: 'race', settings: {} }])).toEqual([stadium, butterfly])
    const unknown = { ...night, settings: { arenaId: 'absent' } } as unknown as typeof night
    expect(arenaUrls(base, [unknown])).toEqual([stadium, butterfly])
    expect(arenaUrls(base, [winter])).toEqual(ARENA_FILES.winter.map(name => base + 'arena/' + name))
  })

  it('два соседних забега и возврат назад не повторяют общий запрос', () => {
    const f = vi.fn(async (_url: RequestInfo | URL) => new Response('ok'))
    prefetchArena(base, [night], f)
    prefetchArena(base, [night, winter], f)
    prefetchArena(base, [winter, night], f)
    expect(f.mock.calls.map(([url]) => url)).toEqual([
      stadium, butterfly, ...['stands_crowd', 'village_mid', 'village_2', 'spruce_set'].map(name => base + 'arena/' + name + '.webp'),
    ])
    prefetchArena('/other/', [night], f)
    expect(f).toHaveBeenCalledTimes(8)
  })

  it('после HTTP-ошибки или обрыва сети повторяет лишь недостающий файл', async () => {
    const f = vi.fn(async (_url: RequestInfo | URL) => new Response('ok'))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
    prefetchArena(base, [night], f)
    await new Promise(resolve => setTimeout(resolve, 0))
    f.mockRejectedValueOnce(new Error('offline'))
    prefetchArena(base, [night], f)
    await new Promise(resolve => setTimeout(resolve, 0))
    prefetchArena(base, [night], f)
    expect(f.mock.calls.map(([url]) => url)).toEqual([stadium, butterfly, stadium, stadium])
  })

  it('все слои из списка для офлайна входят в статику сборки', () => {
    const urls = arenaUrls('/', [winter, night, winter])
    expect(new Set(urls).size).toBe(6)
    expect(urls).toHaveLength(6)
    for (const url of urls) expect(existsSync('public' + url), url).toBe(true)
  })
})

it('Театр прогревает набережную и бабочку, зимняя арена остаётся прежней', () => {
  const files = arenaUrls(base, [night, night], 'theatre')
  expect(files).toEqual(['theatre/city.jpg', 'theatre/spectators.png', 'theatre/track.jpg', 'butterfly.webp'].map(p => base + 'arena/' + p))
  for (const file of files) expect(existsSync('public/' + file.slice(base.length))).toBe(true)
  expect(arenaUrls(base, [winter], 'theatre')).toEqual(arenaUrls(base, [winter]))
  expect(arenaUrls(base, [night], 'ny_book')).toEqual([stadium, butterfly])
})
