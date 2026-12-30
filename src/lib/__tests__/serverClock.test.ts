// Серверные часы: оценка поправки по замерам (src/lib/serverClock.ts, миграция 0016).
import { describe, it, expect, vi } from 'vitest'
import { estimateOffset, serverNow, clockOffsetMs } from '../serverClock'

describe('estimateOffset', () => {
  it('сервер впереди на минуту, задержка симметрична — поправка +60 с', () => {
    // запрос ушёл в t0=1000, вернулся в t1=1100: сервер ответил в «середине» = 1050 по нашим часам
    expect(estimateOffset([{ t0: 1000, t1: 1100, server: 1050 + 60_000 }])).toBe(60_000)
  })
  it('наши часы впереди — поправка отрицательная', () => {
    expect(estimateOffset([{ t0: 5000, t1: 5040, server: 5020 - 90_000 }])).toBe(-90_000)
  })
  it('из нескольких замеров берётся с наименьшей задержкой (самый точный)', () => {
    const off = estimateOffset([
      { t0: 0, t1: 900, server: 450 + 5000 },    // медленный, «шумный»
      { t0: 2000, t1: 2020, server: 2010 + 1000 }, // быстрый
    ])
    expect(off).toBe(1000)
  })
  it('нет годных замеров — null (останемся на своих часах)', () => {
    expect(estimateOffset([])).toBeNull()
    expect(estimateOffset([{ t0: 10, t1: 5, server: 7 }])).toBeNull()
    expect(estimateOffset([{ t0: 1, t1: 2, server: NaN }])).toBeNull()
  })
})

describe('serverNow', () => {
  it('без синхронизации равен Date.now() (поправка 0)', () => {
    expect(clockOffsetMs()).toBe(0)
    expect(Math.abs(serverNow() - Date.now())).toBeLessThan(50)
  })
})

it('после обрыва связи часы синхронизируются до пятиминутного тика даже при ошибке первого запроса', async () => {
  vi.useFakeTimers()
  vi.setSystemTime(100000)
  const target = new EventTarget()
  const changed = vi.fn()
  target.addEventListener('qp-clock-sync', changed)
  vi.stubGlobal('window', target)
  vi.stubGlobal('document', new EventTarget())
  const measure = vi.fn()
    .mockRejectedValueOnce(Error('offline'))
    .mockRejectedValueOnce(Error('503'))
    .mockImplementation(async () => Date.now() - 2500)
  vi.doMock('../transport', () => ({ room: { serverNow: measure } }))
  try {
    vi.resetModules()
    const { startServerClock, clockOffsetMs, clockSynced } = await import('../serverClock')
    startServerClock()
    startServerClock()
    await vi.dynamicImportSettled()
    expect(measure).toHaveBeenCalledOnce()
    expect(clockSynced()).toBe(false)
    target.dispatchEvent(new Event('online'))
    target.dispatchEvent(new Event('online'))
    await vi.advanceTimersByTimeAsync(0)
    await vi.dynamicImportSettled()
    expect(measure).toHaveBeenCalledTimes(2)
    expect(clockSynced()).toBe(false)
    await vi.advanceTimersByTimeAsync(1500)
    await vi.dynamicImportSettled()
    expect(clockSynced()).toBe(true)
    expect(clockOffsetMs()).toBe(-2500)
    expect(changed).toHaveBeenCalledOnce()
  } finally {
    vi.doUnmock('../transport')
    vi.unstubAllGlobals()
    vi.useRealTimers()
    vi.resetModules()
  }
})
