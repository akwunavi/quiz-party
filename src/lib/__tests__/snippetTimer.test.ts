import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { SharedPlayback } from '../sharedAudio'
import { watchSnippet } from '../snippetTimer'

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('window', globalThis)
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

function clip(seconds = 5, result: SharedPlayback['result'] = Promise.resolve({ ok: true })) {
  const fail = vi.fn()
  const stop = vi.fn(), detach = vi.fn(), start = vi.fn(), done = vi.fn()
  let playing!: () => void
  const playback: SharedPlayback = {
    el: {} as HTMLAudioElement, result, isCurrent: () => true,
    on(event, cb) {
      expect(event).toBe('playing')
      playing = cb
      return detach
    },
    stop,
  }
  const cancel = watchSnippet(playback, seconds, start, done, fail)
  // Сохранённый вызов имитирует событие, уже попавшее в очередь.
  return { fail, stop, detach, start, done, playing, cancel }
}

it('считает от первого playing, даже если загрузка дольше отрывка', () => {
  const c = clip()
  vi.advanceTimersByTime(12000)
  expect(c.start).not.toHaveBeenCalled()
  c.playing()
  expect(c.start).toHaveBeenCalledWith(Date.now() + 5000)
  vi.advanceTimersByTime(2000)
  c.playing()
  vi.advanceTimersByTime(2999)
  expect(c.done).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(c.start).toHaveBeenCalledTimes(1)
  expect(c.done).toHaveBeenCalledTimes(1)
  expect(c.stop.mock.invocationCallOrder[0]).toBeLessThan(c.done.mock.invocationCallOrder[0])
  c.cancel()
  expect(c.stop).toHaveBeenCalledTimes(1)
  expect(c.detach).toHaveBeenCalledTimes(1)
  expect(vi.getTimerCount()).toBe(0)
})

it('без playing сообщает об истечении ожидания через длительность плюс 8 с', () => {
  const c = clip(2)
  vi.advanceTimersByTime(9999)
  expect(c.done).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(c.stop).toHaveBeenCalledTimes(1)
  c.playing()
  vi.runAllTimers()
  expect(c.start).not.toHaveBeenCalled()
  expect(c.done).not.toHaveBeenCalled()
  expect(c.fail).toHaveBeenCalledWith('timeout')
})

it.each([true, false])('отмена без перехода к ответу, звук запущен — %s', started => {
  const c = clip()
  if (started) c.playing()
  c.cancel()
  c.playing()
  vi.runAllTimers()
  expect(c.start).toHaveBeenCalledTimes(started ? 1 : 0)
  expect(c.done).not.toHaveBeenCalled()
  expect(c.detach).toHaveBeenCalledTimes(1)
  expect(c.stop).toHaveBeenCalledTimes(1)
})

it('отмена старого таймера не останавливает следующее воспроизведение', () => {
  const a = clip(1), b = clip(3)
  a.playing()
  b.playing()
  a.cancel()
  vi.advanceTimersByTime(1000)
  expect(b.stop).not.toHaveBeenCalled()
  vi.advanceTimersByTime(2000)
  expect(a.done).not.toHaveBeenCalled()
  expect(b.done).toHaveBeenCalledTimes(1)
})

it.each([true, false])('нет файла, отмена — %s', cancelled => {
  const start = vi.fn(), done = vi.fn()
  const fail = vi.fn()
  const cancel = watchSnippet(null, 30, start, done, fail)
  expect(done).not.toHaveBeenCalled()
  if (cancelled) cancel()
  vi.advanceTimersByTime(1)
  expect(fail).toHaveBeenCalledTimes(cancelled ? 0 : 1)
  if (!cancelled) expect(fail).toHaveBeenCalledWith('missing')
  expect(done).not.toHaveBeenCalled()
  expect(start).not.toHaveBeenCalled()
})

it.each([
  ['браузер не разрешил звук — кликните по экрану', 'blocked'],
  ['ошибка декодирования', 'failed'],
])('отказ %s не открывает ответ', async (reason, status) => {
  const c = clip(3, Promise.resolve({ ok: false, reason }))
  await vi.runAllTimersAsync()
  c.playing()
  expect(c.fail).toHaveBeenCalledWith(status)
  expect(c.fail).toHaveBeenCalledTimes(1)
  expect(c.done).not.toHaveBeenCalled()
  expect(c.start).not.toHaveBeenCalled()
})

it('поздний отказ после отмены не меняет попытку', async () => {
  const c = clip(3, Promise.reject(new Error('offline')))
  c.cancel()
  await vi.runAllTimersAsync()
  expect(c.fail).not.toHaveBeenCalled()
  expect(c.done).not.toHaveBeenCalled()
})
