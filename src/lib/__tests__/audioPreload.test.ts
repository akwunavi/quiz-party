// ═══ preloadAudio: прогрев кеша без ожидания результата ═══
// (HANDOFF.md §3bw, коммит A 9.59)
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

vi.mock('../packCache', () => ({ readMedia: vi.fn().mockResolvedValue(null) }))

let resolvers: Array<(b: Blob) => void> = []
let rejecters: Array<(e: Error) => void> = []
const fetchMediaBlob = vi.fn((_path: string) => new Promise<Blob>((res, rej) => {
  resolvers.push(res); rejecters.push(rej)
}))
vi.mock('../media', () => ({ fetchMediaBlob: (path: string) => fetchMediaBlob(path) }))

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

beforeEach(() => {
  resolvers = []; rejecters = []
  fetchMediaBlob.mockClear()
  vi.spyOn(URL, 'createObjectURL').mockImplementation(() => 'blob:x-' + Math.random())
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
  vi.resetModules()
})

describe('preloadAudio', () => {
  it('два подряд вызова на один URL → fetchMediaBlob вызван ровно один раз', async () => {
    const { preloadAudio } = await import('../audioSource')
    preloadAudio('track.mp3')
    preloadAudio('track.mp3')
    await Promise.resolve(); await Promise.resolve()
    expect(fetchMediaBlob).toHaveBeenCalledTimes(1)
    resolvers[0]?.(new Blob())
    await Promise.resolve(); await Promise.resolve()
  })

  it('отклонённый fetch внутри preloadAudio не роняет процесс/не даёт unhandled rejection', async () => {
    const { preloadAudio } = await import('../audioSource')
    const onUnhandled = vi.fn()
    process.on('unhandledRejection', onUnhandled)
    preloadAudio('bad.mp3')
    await Promise.resolve(); await Promise.resolve()
    rejecters[0]?.(new Error('boom'))
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve()
    process.off('unhandledRejection', onUnhandled)
    expect(onUnhandled).not.toHaveBeenCalled()
  })

  it('на blob:-URL — no-op, fetchMediaBlob не вызывается', async () => {
    const { preloadAudio } = await import('../audioSource')
    preloadAudio('blob:already-local')
    await Promise.resolve(); await Promise.resolve()
    expect(fetchMediaBlob).not.toHaveBeenCalled()
  })

  it('вытеснение сверх MAX_CACHED_BLOBS не отзывает blob, стоящий в src живого элемента', async () => {
    let blobCounter = 0
    const revoke = vi.fn()
    vi.mocked(URL.createObjectURL).mockImplementation(() => 'blob:x-' + blobCounter++)
    vi.mocked(URL.revokeObjectURL).mockImplementation(revoke)
    class MiniAudio { src = '' }
    vi.stubGlobal('Audio', MiniAudio)

    const { preloadAudio, createAudio } = await import('../audioSource')
    const live = createAudio() as unknown as { src: string }

    const firstBlobUrl = 'blob:x-0'
    for (let i = 0; i < 42; i++) {
      preloadAudio(`track${i}.mp3`)
      await Promise.resolve(); await Promise.resolve()
      resolvers[i]?.(new Blob())
      await Promise.resolve(); await Promise.resolve()
      // "проиграть" первый трек на живом элементе СРАЗУ после его скачивания —
      // защита должна действовать на всех дальнейших вытеснениях, не только
      // на первом же.
      if (i === 0) live.src = firstBlobUrl
    }

    expect(revoke).not.toHaveBeenCalledWith(firstBlobUrl)
  })
  it('запрет автозапуска (NotAllowedError) не выбрасывает скачанный трек из памяти', async () => {
    const revoke = vi.fn()
    vi.mocked(URL.createObjectURL).mockReturnValue('blob:t1')
    vi.mocked(URL.revokeObjectURL).mockImplementation(revoke)
    const { preloadAudio, playAudio } = await import('../audioSource')
    preloadAudio('t1.mp3')
    await Promise.resolve(); await Promise.resolve()
    resolvers[0](new Blob())
    await Promise.resolve(); await Promise.resolve()

    const denied = Object.assign(new Error('denied'), { name: 'NotAllowedError' })
    const el = { src: '', play: vi.fn().mockRejectedValue(denied) } as unknown as HTMLAudioElement
    const r = await playAudio(el, 't1.mp3')
    expect(r.ok).toBe(false)
    expect(revoke).not.toHaveBeenCalled()
    // после клика тот же трек снова берётся из памяти, без сети
    const el2 = { src: '', play: vi.fn().mockResolvedValue(undefined) } as unknown as HTMLAudioElement
    expect(await playAudio(el2, 't1.mp3')).toMatchObject({ ok: true })
    expect(el2.src).toBe('blob:t1')
    expect(fetchMediaBlob).toHaveBeenCalledTimes(1)
  })
})
