import { describe, expect, it } from 'vitest'
import type { LoadedRound } from '../roundMeta'
import { breakSeconds, COUNTING_SECONDS, intermissionSecondsLeft } from '../intermission'

describe('Часы перерыва и подсчёта', () => {
  it('используют настройку раунда или десять минут по умолчанию', () => {
    expect(breakSeconds({ settings: {} } as unknown as LoadedRound)).toBe(600)
    expect(breakSeconds({ settings: { break_after_minutes: 2 } } as unknown as LoadedRound)).toBe(120)
  })

  it('округляют одинаково на границе полусекунды', () => {
    expect([499, 500, 501].map(intermissionSecondsLeft)).toEqual([0, 1, 1])
  })

  it('после долгого отсутствия показывают ноль', () => {
    expect(COUNTING_SECONDS).toBe(300)
    expect(intermissionSecondsLeft(COUNTING_SECONDS * 1000 - 3600000)).toBe(0)
  })
})
