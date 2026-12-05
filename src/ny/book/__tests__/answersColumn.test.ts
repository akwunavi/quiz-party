import { describe, it, expect } from 'vitest'
import { answerCardHeight, bidCardHeight } from '../answersColumn'

describe('высота карточки команды в колонке «Ответы команд»', () => {
  it('чем больше строк, тем ниже карточка (не растёт с числом команд)', () => {
    let prev = Infinity
    for (let n = 0; n <= 24; n++) { const h = answerCardHeight(n); expect(h).toBeLessThanOrEqual(prev); prev = h }
  })
  it('при малом числе команд карточка крупнее прежних 62, при 7–8 — как была, при плотных — как была', () => {
    expect(answerCardHeight(4)).toBe(96)
    expect(answerCardHeight(6)).toBe(76)
    expect(answerCardHeight(8)).toBe(62)
    expect(answerCardHeight(10)).toBe(52)
    expect(answerCardHeight(13)).toBe(44)
  })
  it('шесть рядов с запасом на ответ в 3 строки помещаются в колонку (≈620u): сумма высот карточек + промежутки', () => {
    for (let n = 1; n <= 6; n++) expect(n * (answerCardHeight(n) + 6)).toBeLessThanOrEqual(520)
  })
})

describe('карточка команды в окне ставок мелодии', () => {
  it('до 4 команд — 50 (как было), 5–6 — 44, дальше 36; не растёт с числом команд', () => {
    expect([1, 4, 5, 6, 7, 12].map(bidCardHeight)).toEqual([50, 50, 44, 44, 36, 36])
  })
})
