// «Книга», доска мелодии: сколько рядов обложек (10.102)
import { describe, it, expect } from 'vitest'
import { coverRows, coversPerRow } from '../book/BookMelody'

describe('обложки доски «Книги»', () => {
  it('до 5 тем — один ряд, от 6 — два', () => {
    expect([1, 2, 3, 4, 5].map(coverRows)).toEqual([1, 1, 1, 1, 1])
    expect([6, 7, 8, 9, 10].map(coverRows)).toEqual([2, 2, 2, 2, 2])
  })
  it('в ряду: 3–5 по числу тем, 6 — 3+3, 7 — 4 в первом (остальные во втором)', () => {
    expect([3, 4, 5].map(coversPerRow)).toEqual([3, 4, 5])
    expect(coversPerRow(6)).toBe(3)
    expect(coversPerRow(7)).toBe(4)
    expect(coversPerRow(8)).toBe(4)
  })
  it('на 6 темах два ряда по три и ни одна не остаётся одна', () => {
    const n = 6, k = coversPerRow(n)
    expect([k, n - k]).toEqual([3, 3])
  })
})
