import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { startRecapClock } from '../recapClock'

function track() {
  return Object.assign(new EventTarget(), { currentTime: 0, paused: false, ended: false, error: null }) as HTMLAudioElement
}

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

it('без записи выдерживает время слайда', () => {
  const next = vi.fn()
  startRecapClock(1700, null, next)
  vi.advanceTimersByTime(1699)
  expect(next).not.toHaveBeenCalled()
  vi.advanceTimersByTime(1)
  expect(next).toHaveBeenCalledTimes(1)
})

it('длинную озвучку не обрывает, окончание продвигает только один раз', () => {
  const voice = track()
  const next = vi.fn()
  startRecapClock(1000, voice, next)
  voice.currentTime = 0.9
  vi.advanceTimersByTime(1000)
  voice.currentTime = 3.9
  vi.advanceTimersByTime(3000)
  expect(next).not.toHaveBeenCalled()
  voice.dispatchEvent(new Event('ended'))
  voice.dispatchEvent(new Event('ended'))
  vi.advanceTimersByTime(5000)
  expect(next).toHaveBeenCalledTimes(1)
})

it('короткая озвучка по-прежнему завершает слайд досрочно', () => {
  const voice = track()
  const next = vi.fn()
  startRecapClock(5000, voice, next)
  voice.dispatchEvent(new Event('ended'))
  expect(next).toHaveBeenCalledTimes(1)
})

it('при остановке позиции не ждёт бесконечно', () => {
  const voice = track()
  const next = vi.fn()
  startRecapClock(1000, voice, next)
  voice.currentTime = 0.5
  vi.advanceTimersByTime(4000)
  expect(next).toHaveBeenCalledTimes(1)
})

it('при ручном уходе игнорирует запоздалый ended и таймер', () => {
  const voice = track()
  const next = vi.fn()
  const cancel = startRecapClock(1000, voice, next)
  cancel()
  voice.dispatchEvent(new Event('ended'))
  vi.advanceTimersByTime(5000)
  expect(next).not.toHaveBeenCalled()
})
