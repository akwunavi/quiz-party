import { describe, it, expect } from 'vitest'
import { roundTileInfo, roundCols, roundRows, tileCell, ruPlural, roundCounts, dropIndex, dropSide, swapChain, autoScrollStep, movedPastSlop, DRAG_HOLD_MS, type Box } from '../roundTile'
import type { LoadedPack, LoadedRound } from '../../../lib/roundMeta'

const pack = { settings: { answers_reveal: 'after_round' } } as unknown as LoadedPack
const rnd = (o: Partial<LoadedRound>): LoadedRound => ({ mechanic: 'standard', title_lines: ['А', 'Б'], timer_seconds: 30, settings: {}, off_scoreboard: false,
  answers_reveal: 'after_round', questions: [{ hidden: false }, { hidden: true }, {}], ...o } as unknown as LoadedRound)

describe('плитка раунда: колоночный порядок', () => {
  it('колонки по ширине, строки — потолок n/cols', () => {
    expect([360, 720, 721, 1279, 1280, 3840].map(roundCols)).toEqual([1, 1, 2, 2, 3, 3])
    expect(roundRows(15, 3)).toBe(5); expect(roundRows(10, 3)).toBe(4); expect(roundRows(0, 3)).toBe(1)
  })
  it('плитка i стоит в колонке floor(i/rows) и строке i%rows', () => {
    expect([0, 3, 4, 9].map(i => tileCell(i, 10, 3))).toEqual([{ col: 0, row: 0 }, { col: 0, row: 3 }, { col: 1, row: 0 }, { col: 2, row: 1 }])
  })
})
describe('плитка раунда: подписи', () => {
  it('склонения', () => { expect([1, 2, 5, 11, 21].map(n => ruPlural(n, 'тема', 'темы', 'тем'))).toEqual(['1 тема', '2 темы', '5 тем', '11 тем', '21 тема']) })
  it('вопросы считаются без скрытых; название — целиком', () => {
    const i = roundTileInfo(pack, rnd({}), 'Обычный')
    expect(i.title).toBe('А Б'); expect(i.meta.find(m => m.key === 'count')?.text).toBe('2 вопроса'); expect(i.chips).toEqual([])
  })
  it('мелодия: темы и треки, ключевые настройки', () => {
    const r = rnd({ mechanic: 'melody', questions: [], settings: { themes: [{ tracks: [1, 2] }, { tracks: [3] }], autoJudge: true, starCount: 2, starMult: 3, voidTies: true } as never })
    expect(roundCounts(r)).toMatchObject({ n: 3, themes: 2 })
    const i = roundTileInfo(pack, r, 'Угадай мелодию')
    expect(i.meta.map(m => m.text)).toContain('2 темы'); expect(i.meta.map(m => m.text)).toContain('3 трека')
    expect(i.chips.map(c => c.text)).toEqual(['автопроверка', '★ 2 × 3', 'гашение ставок'])
  })
  it('таймер и показ ответов — только если не по умолчанию; разогрев и проблемы', () => {
    const i = roundTileInfo(pack, rnd({ timer_seconds: 45, answers_reveal: 'after_question', off_scoreboard: true }), 'Обычный', 2)
    expect(i.chips.map(c => c.text)).toEqual(['разогрев', '⚠ проблем: 2', 'таймер 45 с', 'ответы сразу'])
    expect(roundTileInfo(pack, rnd({ mechanic: 'sprint', timer_seconds: 120 }), 'x').chips).toEqual([])
    expect(roundTileInfo(pack, rnd({ mechanic: 'anagram', answers_reveal: 'after_question' }), 'x').chips).toEqual([])
  })
})

describe('перетаскивание плиток: чистая математика (10.122)', () => {
  // сетка 2 колонки × 3 строки, колоночный порядок: 0,1,2 слева; 3,4,5 справа; плитка 100×40, зазор 10
  const boxes: Box[] = Array.from({ length: 6 }, (_, i) => {
    const c = Math.floor(i / 3), r = i % 3
    return { left: c * 110, top: r * 50, right: c * 110 + 100, bottom: r * 50 + 40 }
  })
  it('указатель над плиткой — её индекс, в том числе в другой колонке', () => {
    expect(dropIndex(boxes, 50, 20)).toBe(0)
    expect(dropIndex(boxes, 50, 120)).toBe(2)
    expect(dropIndex(boxes, 160, 20)).toBe(3)
    expect(dropIndex(boxes, 160, 120)).toBe(5)
  })
  it('в зазоре и за полем — ближайшая по центру', () => {
    expect(dropIndex(boxes, 105, 20)).toBe(0)    // зазор между колонками, ближе к левой
    expect(dropIndex(boxes, 108, 70)).toBe(4)    // зазор, ближе к правой (строка 2)
    expect(dropIndex(boxes, 500, 500)).toBe(5)
    expect(dropIndex(boxes, -50, -50)).toBe(0)
    expect(dropIndex([], 1, 1)).toBe(-1)
  })
  it('линия вставки: выше по порядку — перед целью, ниже — после, своя — нет', () => {
    expect(dropSide(4, 1)).toBe('before')
    expect(dropSide(1, 4)).toBe('after')
    expect(dropSide(2, 2)).toBeNull()
  })
  it('цепочка перестановок соседних: вниз, вверх, на месте', () => {
    expect(swapChain(0, 3)).toEqual([[0, 1], [1, 2], [2, 3]])
    expect(swapChain(4, 1)).toEqual([[4, 3], [3, 2], [2, 1]])
    expect(swapChain(2, 2)).toEqual([])
  })
  it('цепочка действительно переносит раунд: проигрыш по шагам даёт то же, что splice', () => {
    for (let n = 2; n <= 7; n++) for (let f = 0; f < n; f++) for (let t = 0; t < n; t++) {
      const a = Array.from({ length: n }, (_, i) => i)
      for (const [x, y] of swapChain(f, t)) [a[x], a[y]] = [a[y], a[x]]
      const b = Array.from({ length: n }, (_, i) => i); b.splice(t, 0, b.splice(f, 1)[0])
      expect(a).toEqual(b)
    }
  })
  it('автопрокрутка: в середине 0, у верхнего края вверх, у нижнего вниз, быстрее ближе к краю', () => {
    expect(autoScrollStep(400, 800)).toBe(0)
    expect(autoScrollStep(30, 800)).toBeLessThan(0)
    expect(autoScrollStep(770, 800)).toBeGreaterThan(0)
    expect(Math.abs(autoScrollStep(5, 800))).toBeGreaterThan(Math.abs(autoScrollStep(50, 800)))
    expect(autoScrollStep(-20, 800)).toBe(-18)    // за краем окна — потолок скорости
    expect(autoScrollStep(900, 800)).toBe(18)
  })
  it('сдвиг пальца: в пределах допуска — ещё нажатие', () => {
    expect(movedPastSlop(2, 2)).toBe(false)
    expect(movedPastSlop(6, 0)).toBe(false)
    expect(movedPastSlop(5, 5)).toBe(true)
    expect(DRAG_HOLD_MS).toBe(250)
  })
})
