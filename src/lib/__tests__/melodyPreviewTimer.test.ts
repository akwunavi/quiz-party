import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { SharedPlayback } from '../sharedAudio'
import { watchMelodyPreview } from '../melodyPreviewTimer'

beforeEach(() => { vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] }) })
afterEach(() => { vi.useRealTimers() })

function setup() {
  type Event = Parameters<SharedPlayback['on']>[0]
  const listeners = new Map<Event, () => void>()
  const advance = vi.fn()
  const isCurrent = vi.fn(() => true)
  const cancel = watchMelodyPreview({
    isCurrent,
    on(event, cb) {
      listeners.set(event, cb)
      return () => listeners.delete(event)
    },
  }, advance)
  return { emit: (event: Event) => listeners.get(event)?.(), listeners, advance, isCurrent, cancel }
}

it.each(['waiting', 'pause'] as const)('не засчитывает время %s и не повторяет начало', event => {
  const h = setup()
  vi.advanceTimersByTime(600)
  h.emit('playing')
  vi.advanceTimersByTime(300)
  h.emit(event)
  vi.advanceTimersByTime(450)
  h.emit(event)
  h.emit('playing')
  vi.advanceTimersByTime(300)
  h.emit('playing')
  vi.advanceTimersByTime(399)
  expect(h.advance).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(h.advance).toHaveBeenCalledTimes(1)
  expect(h.listeners.size).toBe(0)
  expect(vi.getTimerCount()).toBe(0)
})

it('несколько догрузок сохраняют суммарную секунду', () => {
  const h = setup()
  for (let i = 0; i < 3; i++) {
    h.emit('playing')
    vi.advanceTimersByTime(250)
    h.emit('waiting')
    vi.advanceTimersByTime(800)
  }
  h.emit('playing')
  vi.advanceTimersByTime(249)
  expect(h.advance).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(h.advance).toHaveBeenCalledTimes(1)
})

it('поздний запуск не обрезается на границе страховки', () => {
  const h = setup()
  vi.advanceTimersByTime(7800)
  h.emit('playing')
  vi.advanceTimersByTime(999)
  expect(h.advance).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(h.advance).toHaveBeenCalledTimes(1)
})

it.each([false, true])('страховка от зависания, был запуск — %s', started => {
  const h = setup()
  if (started) h.emit('playing')
  vi.advanceTimersByTime(200)
  h.emit('waiting')
  vi.advanceTimersByTime(7799)
  expect(h.advance).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(h.advance).toHaveBeenCalledTimes(1)
  expect(h.listeners.size).toBe(0)
})

it('отмена на паузе снимает подписки и игнорирует отложенное событие', () => {
  const h = setup()
  const late = h.listeners.get('playing')!
  h.emit('playing')
  h.emit('pause')
  h.cancel()
  late()
  expect(vi.getTimerCount()).toBe(0)
  expect(h.listeners.size).toBe(0)
  expect(h.advance).not.toHaveBeenCalled()
})

it('вытесненная операция не открывает торг', () => {
  const h = setup()
  h.emit('playing')
  h.isCurrent.mockReturnValue(false)
  vi.runAllTimers()
  expect(h.advance).not.toHaveBeenCalled()
})

it('окончание короткого файла даёт один переход', () => {
  const h = setup()
  h.emit('playing')
  h.emit('ended')
  vi.runAllTimers()
  expect(h.advance).toHaveBeenCalledTimes(1)
})
