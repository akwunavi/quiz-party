// «Наоборот»: запуск звука. Вопрос могли перелистнуть, пока файл готовился; неудача = тишина, не оригинал.
import { describe, it, expect, vi, beforeEach } from 'vitest'

let playImpl: () => Promise<void> = () => Promise.resolve()
const created: { src: string; paused: boolean; play: ReturnType<typeof vi.fn>; pause: ReturnType<typeof vi.fn> }[] = []
vi.mock('../audioSource', () => ({
  createAudio: () => {
    const a = { src: '', paused: true, play: vi.fn(() => playImpl()), pause: vi.fn(function (this: { paused: boolean }) { this.paused = true }) }
    created.push(a); return a
  },
}))
vi.mock('../reverseAudio', () => ({ prepareReversed: vi.fn() }))

import { playReversedQuestionAudio, type ReverseOutcome } from '../reversePlay'
import type { ReversedResult } from '../reverseAudio'

const run = (prepare: () => Promise<ReversedResult>, cancelled = () => false, waitMs?: number) => {
  const reports: ReverseOutcome[] = []
  const audios: unknown[] = []
  const p = playReversedQuestionAudio({
    path: 'a.mp3', src: 'orig-url', isCancelled: cancelled, onAudio: a => audios.push(a),
    report: r => reports.push(r), prepare, waitMs,
  })
  return { p, reports, audios }
}

beforeEach(() => { created.length = 0 })

describe('playReversedQuestionAudio', () => {
  it('успех: играет развёрнутую копию и сообщает «ок»', async () => {
    const { p, reports, audios } = run(async () => ({ ok: true, url: 'blob:rev' }))
    await p
    expect(created).toHaveLength(1)
    expect(created[0].src).toBe('blob:rev')
    expect(created[0].play).toHaveBeenCalled()
    expect(audios).toHaveLength(1)
    expect(reports).toEqual([{ state: 'ok' }])
  })
  it('отказ: ТИШИНА — элемент не создаётся, оригинал не играет, ведущему уходит причина', async () => {
    const { p, reports } = run(async () => ({ ok: false, reason: 'too_big' }))
    await p
    expect(created).toHaveLength(0)
    expect(reports).toEqual([{ state: 'failed', reason: 'too_big' }])
  })
  it('вопрос сменили, пока готовилось, — ничего не играет и ничего не пишется', async () => {
    let cancelled = false
    const { p, reports } = run(async () => { cancelled = true; return { ok: true, url: 'blob:rev' } }, () => cancelled)
    await p
    expect(created).toHaveLength(0)
    expect(reports).toEqual([])
  })
  it('отмена ПОСЛЕ вызова play(), но до его старта: когда play стартует — элемент глушится', async () => {
    let cancelled = false, startPlay!: () => void
    playImpl = () => new Promise<void>(res => { startPlay = res })
    const { p } = run(async () => ({ ok: true, url: 'blob:rev' }), () => cancelled)
    await p
    expect(created[0].pause).not.toHaveBeenCalled()
    cancelled = true                      // перелистнули вопрос, пока play() ещё не стартовал
    startPlay()
    await Promise.resolve(); await Promise.resolve()
    expect(created[0].pause).toHaveBeenCalled()
    expect(created[0].src).toBe('')
    playImpl = () => Promise.resolve()
  })
  it('play() отклонён (AbortError/запрет автозапуска) — тихо: без исключения и без запасного пути на оригинал', async () => {
    playImpl = () => Promise.reject(new DOMException('прервали', 'AbortError'))
    const { p, reports } = run(async () => ({ ok: true, url: 'blob:rev' }))
    await expect(p).resolves.toBeUndefined()
    await Promise.resolve(); await Promise.resolve()
    expect(created).toHaveLength(1)
    expect(created.every(a => a.src === 'blob:rev')).toBe(true)
    expect(reports).toEqual([{ state: 'ok' }])
    playImpl = () => Promise.resolve()
  })
  it('подготовка зависла — по таймауту отказ, звук позже не включается', async () => {
    vi.useFakeTimers()
    const never = new Promise<ReversedResult>(() => {})
    const { p, reports } = run(() => never, () => false, 50)
    await vi.advanceTimersByTimeAsync(60)
    await p
    expect(reports).toEqual([{ state: 'failed', reason: 'network' }])
    expect(created).toHaveLength(0)
    vi.useRealTimers()
  })
})
