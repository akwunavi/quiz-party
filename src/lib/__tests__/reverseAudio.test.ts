// «Наоборот»: подготовка звука. fetch и OfflineAudioContext подменены — проверяем ветки отказа:
// при ЛЮБОЙ неудаче результат { ok: false }, оригинал не подставляется.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { prepareReversed, _resetReverseCache } from '../reverseAudio'
import { REVERSE_MAX_BYTES } from '../wavReverse'

type G = Record<string, unknown>
const g = globalThis as unknown as G
let saved: G

function fakeBuffer(sec: number, ch = 2, sr = 44100) {
  const data = Array.from({ length: ch }, () => Float32Array.from({ length: 8 }, (_, i) => i / 8))
  return { duration: sec, numberOfChannels: ch, sampleRate: sr, getChannelData: (c: number) => data[c] }
}
function useCtx(decode: () => Promise<unknown>) {
  g.OfflineAudioContext = class { decodeAudioData() { return decode() } }
}
function useFetch(bytes: number, headers: Record<string, string> = {}, ok = true) {
  g.fetch = vi.fn(async () => ({
    ok, headers: { get: (k: string) => headers[k.toLowerCase()] ?? null },
    arrayBuffer: async () => new ArrayBuffer(bytes), body: { cancel: async () => {} },
  }))
}

beforeEach(() => {
  _resetReverseCache()
  saved = { fetch: g.fetch, OfflineAudioContext: g.OfflineAudioContext }
  URL.createObjectURL = vi.fn(() => 'blob:rev-1')
  URL.revokeObjectURL = vi.fn()
})
afterEach(() => { g.fetch = saved.fetch; g.OfflineAudioContext = saved.OfflineAudioContext })

describe('prepareReversed', () => {
  it('успех: декодирует, разворачивает, отдаёт blob-адрес', async () => {
    useCtx(async () => fakeBuffer(30)); useFetch(1000)
    expect(await prepareReversed('a.mp3', 'x')).toEqual({ ok: true, url: 'blob:rev-1' })
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1)
  })
  it('браузер без декодера — отказ, сеть даже не трогаем', async () => {
    delete g.OfflineAudioContext; delete g.webkitOfflineAudioContext; useFetch(10)
    expect(await prepareReversed('a.mp3', 'x')).toEqual({ ok: false, reason: 'unsupported' })
    expect(g.fetch).not.toHaveBeenCalled()
  })
  it('по заголовку файл тяжелее 12 МБ — отказ, тело не качаем и не декодируем', async () => {
    const dec = vi.fn(async () => fakeBuffer(10)); useCtx(dec)
    useFetch(10, { 'content-length': String(REVERSE_MAX_BYTES + 1) })
    expect(await prepareReversed('a.mp3', 'x')).toEqual({ ok: false, reason: 'too_big' })
    expect(dec).not.toHaveBeenCalled()
  })
  it('заголовка нет, но скачанное тяжелее 12 МБ — отказ', async () => {
    const dec = vi.fn(async () => fakeBuffer(10)); useCtx(dec); useFetch(REVERSE_MAX_BYTES + 1)
    expect(await prepareReversed('a.mp3', 'x')).toEqual({ ok: false, reason: 'too_big' })
    expect(dec).not.toHaveBeenCalled()
  })
  it('длиннее 180 с — отказ без разворота', async () => {
    useCtx(async () => fakeBuffer(181)); useFetch(1000)
    expect(await prepareReversed('a.mp3', 'x')).toEqual({ ok: false, reason: 'too_long' })
    expect(URL.createObjectURL).not.toHaveBeenCalled()
  })
  it('ошибка декодера — отказ, не исключение', async () => {
    useCtx(async () => { throw new Error('bad data') }); useFetch(1000)
    expect(await prepareReversed('a.mp3', 'x')).toEqual({ ok: false, reason: 'decode' })
  })
  it('ответ сервера не ок или сеть упала — отказ «network»', async () => {
    useCtx(async () => fakeBuffer(10)); useFetch(0, {}, false)
    expect(await prepareReversed('a.mp3', 'x')).toEqual({ ok: false, reason: 'network' })
    _resetReverseCache()
    g.fetch = vi.fn(async () => { throw new TypeError('offline') })
    expect(await prepareReversed('b.mp3', 'x')).toEqual({ ok: false, reason: 'network' })
  })
  it('успех кешируется: второй вызов не декодирует заново', async () => {
    const dec = vi.fn(async () => fakeBuffer(10)); useCtx(dec); useFetch(1000)
    await prepareReversed('a.mp3', 'x'); await prepareReversed('a.mp3', 'x')
    expect(dec).toHaveBeenCalledTimes(1)
  })
  it('отказ в кеше не залипает: следующая попытка пробует снова', async () => {
    useCtx(async () => { throw new Error('x') }); useFetch(1000)
    await prepareReversed('a.mp3', 'x')
    await Promise.resolve()
    const dec = vi.fn(async () => fakeBuffer(10)); useCtx(dec)
    expect((await prepareReversed('a.mp3', 'x')).ok).toBe(true)
    expect(dec).toHaveBeenCalledTimes(1)
  })
})
