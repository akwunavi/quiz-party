import { describe, expect, it } from 'vitest'
import { moveItem, nearestIndex } from '../mediaOrder'

describe('moveItem', () => {
  it('переносит вперёд и назад, остальные сдвигаются', () => {
    expect(moveItem(['a', 'b', 'c', 'd'], 1, 3)).toEqual(['a', 'c', 'd', 'b'])
    expect(moveItem(['a', 'b', 'c', 'd'], 3, 0)).toEqual(['d', 'a', 'b', 'c'])
  })
  it('то же место и выход за границы — без изменений, исходник не трогает', () => {
    const src = ['a', 'b', 'c']
    expect(moveItem(src, 1, 1)).toEqual(src)
    expect(moveItem(src, 0, 5)).toEqual(src)
    expect(moveItem(src, -1, 1)).toEqual(src)
    expect(moveItem(src, 0, 2)).not.toBe(src)
    expect(src).toEqual(['a', 'b', 'c'])
  })
})

describe('nearestIndex', () => {
  const col = [0, 1, 2].map(i => ({ left: 0, right: 100, top: i * 50, bottom: i * 50 + 40 }))
  it('точка внутри плитки и в промежутке между ними', () => {
    expect(nearestIndex(col, 50, 60)).toBe(1)
    expect(nearestIndex(col, 50, 94)).toBe(1) // зазор 90…100: ближе к плитке 1 (до 90) чем к 2 (от 100)
    expect(nearestIndex(col, 50, 96)).toBe(2)
  })
  it('далеко за краями — крайняя плитка; пусто — -1', () => {
    expect(nearestIndex(col, 50, -400)).toBe(0)
    expect(nearestIndex(col, 500, 900)).toBe(2)
    expect(nearestIndex([], 0, 0)).toBe(-1)
  })
})
