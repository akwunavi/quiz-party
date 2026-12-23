import { afterEach, describe, expect, it, vi } from 'vitest'
import { BID_LEAD_MS, bidSchedule, windowState } from '../liveWindow'
import { revealDeadline, revealSwitchAt } from '../reveal'
import { createPollLoop } from '../pollLoop'
import { melodyPick, melodySpin } from '../melody'

describe('Общие границы приёма на телефонах', () => {
  it('полный интервал ставки начинается одновременно при разных задержках', () => {
    const { bidOpensAt, deadline } = bidSchedule(10000, 13, false)
    const start = Date.parse(bidOpensAt!)
    const end = Date.parse(deadline)
    expect(start).toBe(10000 + BID_LEAD_MS)
    expect(end - start).toBe(13000)
    for (const delay of [1, 1807, 2100, 3200, 4800]) {
      expect(windowState(10000 + delay, start, end)).toBe('waiting')
    }
    expect(windowState(start, start, end)).toBe('open')
    expect(windowState(end - 1, start, end)).toBe('open')
    expect(windowState(end, start, end)).toBe('closed')
    expect(windowState(end + 6000, start, end)).toBe('closed')
  })
  it('бумага не ждёт телефоны, прежняя сессия без границ доступна', () => {
    const schedule = bidSchedule(10000, 5, true)
    expect(schedule.bidOpensAt).toBeUndefined()
    expect(Date.parse(schedule.deadline)).toBe(15000)
    expect(windowState(30000, 0, 0)).toBe('open')
  })
  it('новый выбор трека сбрасывает предыдущую границу', () => {
    const old = bidSchedule(1000, 10, false)
    expect(melodyPick(old, '1-1', 60).bidOpensAt).toBeUndefined()
    expect(melodySpin(old, '1-1', 3, 5, 60).bidOpensAt).toBeUndefined()
  })
  it('после нуля форма уже закрыта, доставка ещё возможна', () => {
    const phase = { phase: 3 as const, phaseSec: 10, startedAt: new Date(500).toISOString() }
    const end = revealDeadline(phase)
    expect(windowState(10499, 0, end)).toBe('open')
    expect(windowState(10500, 0, end)).toBe('closed')
    expect(revealSwitchAt(phase)).toBe(13500)
  })
})

describe('Возврат в комнату', () => {
  afterEach(() => { vi.useRealTimers() })
  it('возврат во время запроса и перед тиком не создаёт параллельных циклов', async () => {
    vi.useFakeTimers()
    const fetch = vi.fn(async () => 1)
    const loop = createPollLoop(fetch, () => {}, { intervalMs: 2000 })
    await Promise.all([loop.poll(), loop.poll()])
    await vi.advanceTimersByTimeAsync(1999)
    await loop.poll()
    await vi.advanceTimersByTimeAsync(2000)
    expect(fetch).toHaveBeenCalledTimes(3)
    expect(vi.getTimerCount()).toBe(1)
    loop.stop()
    expect(vi.getTimerCount()).toBe(0)
  })
})
