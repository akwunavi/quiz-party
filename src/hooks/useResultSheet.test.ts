import { expect, it } from 'vitest'
import { resultSheet } from './useResultSheet'

it.each([[1, 1], [4, 6], [12, 6], [13, 7], [24, 10], [48, 16], [25, 13]])(
  'разбивка %i команд × %i раундов показывает каждую ячейку один раз', (rows, cols) => {
    const first = resultSheet(rows, cols, 0)
    const cells: number[] = []
    for (let p = 0; p < first.count; p++) {
      const s = resultSheet(rows, cols, p)
      expect(s.rowEnd - s.rowStart).toBeLessThanOrEqual(12)
      expect(s.colEnd - s.colStart).toBeLessThanOrEqual(6)
      for (let i = s.rowStart; i < s.rowEnd; i++) {
        for (let j = s.colStart; j < s.colEnd; j++) cells.push(i * cols + j)
      }
    }
    expect(cells.sort((a, b) => a - b)).toEqual(Array.from({ length: rows * cols }, (_, i) => i))
    expect(resultSheet(rows, cols, first.count)).toEqual(first)
  },
)

it('пустая таблица не запускает смену страниц', () => {
  expect(resultSheet(0, 0, 0)).toEqual({ count: 1, page: 0, rowStart: 0, rowEnd: 0, colStart: 0, colEnd: 0 })
})

it('Книга показывает до десяти раундов сразу и не теряет столбцы на следующих листах', () => {
  for (const cols of [7, 8, 9, 10]) {
    expect(resultSheet(5, cols, 0, 10)).toMatchObject({ count: 1, colStart: 0, colEnd: cols })
  }
  expect(resultSheet(13, 10, 1, 10)).toMatchObject({ count: 2, colStart: 0, colEnd: 10, rowEnd: 13 })
  expect(resultSheet(5, 11, 1, 10)).toMatchObject({ count: 2, colStart: 5, colEnd: 11 })
})
