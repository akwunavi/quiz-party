import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { SharedPlayback } from '../sharedAudio'
import { watchSnippet } from '../snippetTimer'

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('window', globalThis)
  vi.stubGlobal('performance', { now: () => Date.now() })
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

function clip(seconds = 5, result: SharedPlayback['result'] = Promise.resolve({ ok: true })) {
  const progress = vi.fn()
  const fail = vi.fn()
  const clock = { position: undefined as number | undefined, current: true, ended: false }
  const stop = vi.fn(), detach = vi.fn(), start = vi.fn(), done = vi.fn()
  // currentTime — позиция в файле. Во время загрузки она остаётся на нуле.
  let startedAt: number | undefined
  let playing!: () => void
  const playback: SharedPlayback = {
    el: {
      get currentTime() { return clock.position ?? (startedAt == null ? 0 : (Date.now() - startedAt) / 1000) },
      get ended() { return clock.ended },
    } as HTMLAudioElement, result, isCurrent: () => clock.current,
    on(event, cb) {
      expect(event).toBe('playing')
      playing = () => {
        startedAt ??= Date.now()
        cb()
      }
      return detach
    },
    stop,
  }
  const cancel = watchSnippet(playback, seconds, start, done, fail, progress)
  // Сохранённый вызов имитирует событие, уже попавшее в очередь.
  return { clock, progress, fail, stop, detach, start, done, playing, cancel }
}

it('считает от первого playing, даже если загрузка дольше отрывка', () => {
  // При подстановке Unix-времени в currentTime последние 50 мс округлялись до 51.
  vi.setSystemTime(new Date('2026-12-21T10:46:40.002Z'))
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

it('пауза не съедает остаток, повторное playing не начинает отрывок заново', () => {
  const c = clip(4)
  c.clock.position = 12
  c.playing()
  c.clock.position = 13
  vi.advanceTimersByTime(4300)
  expect(c.done).not.toHaveBeenCalled()
  expect(c.progress).toHaveBeenCalled()
  c.playing()
  c.clock.position = 16
  vi.advanceTimersByTime(150)
  expect(c.start).toHaveBeenCalledTimes(1)
  expect(c.done).toHaveBeenCalledTimes(1)
  expect(c.fail).not.toHaveBeenCalled()
})

it('при остановке файла запас ограничен, старый таймер не открывает ответ', () => {
  const c = clip(2)
  c.clock.position = 3
  const until = Date.now() + 2000
  c.playing()
  vi.advanceTimersByTime(7999)
  expect(c.fail).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(c.fail).toHaveBeenCalledWith('interrupted', until)
  c.playing()
  expect(c.done).not.toHaveBeenCalled()
  expect(vi.getTimerCount()).toBe(0)
})

it('уже начавшийся файл отсчитывается от фактической точки старта', async () => {
  const c = clip(2, Promise.resolve({ ok: true, startAt: 5 }))
  c.clock.position = 5.3
  c.playing()
  c.clock.position = 7
  await vi.advanceTimersByTimeAsync(150)
  expect(c.done).toHaveBeenCalledTimes(1)
})

it.each(['ended', 'replaced', 'invalid'])('недоигранный отрывок — %s', reason => {
  const c = clip(8)
  c.clock.position = 2
  c.playing()
  c.clock.ended = reason === 'ended'
  c.clock.current = reason !== 'replaced'
  c.clock.position = reason === 'invalid' ? NaN : reason === 'replaced' ? 100 : 3
  vi.advanceTimersByTime(200)
  expect(c.fail).toHaveBeenCalledTimes(1)
  expect(c.done).not.toHaveBeenCalled()
})
