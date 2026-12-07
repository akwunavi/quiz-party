import { describe, it, expect } from 'vitest'
import { clampCenter, placeVertical } from '../floatPos'

describe('clampCenter: подсказка по середине кнопки, но внутри окна', () => {
  it('в середине экрана — ровно по центру кнопки', () => {
    expect(clampCenter(500, 200, 1000)).toBe(400)
  })
  it('у левого края — прижата с отступом', () => {
    expect(clampCenter(20, 200, 360)).toBe(8)
  })
  it('у правого края — прижата с отступом', () => {
    expect(clampCenter(350, 200, 360)).toBe(360 - 200 - 8)
  })
  it('шире окна — левый край, без отрицательных значений', () => {
    expect(clampCenter(100, 500, 360)).toBe(8)
  })
})

describe('placeVertical', () => {
  it('под кнопкой, если помещается', () => {
    expect(placeVertical(100, 140, 80, 800)).toBe(148)
  })
  it('над кнопкой, если снизу тесно', () => {
    expect(placeVertical(700, 740, 80, 800)).toBe(700 - 8 - 80)
  })
  it('не помещается нигде — там, где места больше, и не выше края окна', () => {
    expect(placeVertical(300, 340, 600, 700)).toBeGreaterThanOrEqual(8)
  })
})
