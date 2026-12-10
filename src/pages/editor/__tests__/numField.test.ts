import { describe, it, expect } from 'vitest'
import { parseNumDraft, stepNumDraft } from '../NumField'

describe('NumField: разбор черновика и шаги (10.98)', () => {
  it('«2» в поле, где было «0» или пусто — 2, а не отрицательное', () => {
    expect(parseNumDraft('2', 0, 99)).toBe(2)
    expect(parseNumDraft('02', 0, 99)).toBe(2)
    expect(parseNumDraft('0', 0, 99)).toBe(0)
  })
  it('зажим: отрицательное → min, больше max → max, запятая и дробь', () => {
    expect(parseNumDraft('-1', 0, 9)).toBe(0)
    expect(parseNumDraft('50', 0, 9)).toBe(9)
    expect(parseNumDraft('2,6', 0, 9)).toBe(3)
  })
  it('пусто/мусор — null (вернуть прежнее)', () => {
    expect(parseNumDraft('', 0)).toBeNull()
    expect(parseNumDraft('abc', 0)).toBeNull()
  })
  it('стрелка вниз от нуля не уходит ниже min; ноль не считается «пусто»', () => {
    expect(stepNumDraft('0', 5, -1, 1, 0, 9)).toBe(0)
    expect(stepNumDraft('0', 5, 1, 1, 0, 9)).toBe(1)
    expect(stepNumDraft('', 5, -1, 1, 0, 9)).toBe(4)
    expect(stepNumDraft('9', 5, 1, 10, 0, 9)).toBe(9)
  })
  it('шаг 0,5 («Лабиринт»): округляет до половинки, по умолчанию — до целого, как раньше', () => {
    expect(parseNumDraft('2,3', 0, 50, 0.5)).toBe(2.5)
    expect(parseNumDraft('2.2', 0, 50, 0.5)).toBe(2)
    expect(parseNumDraft('99', 0, 50, 0.5)).toBe(50)
    expect(parseNumDraft('2,6', 0, 9)).toBe(3)
    expect(stepNumDraft('2', 2, 1, 0.5, 0, 50)).toBe(2.5)
  })
})
