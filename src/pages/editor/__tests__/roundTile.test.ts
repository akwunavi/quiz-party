import { describe, it, expect } from 'vitest'
import { roundTileInfo, roundCols, roundRows, tileCell, ruPlural, roundCounts } from '../roundTile'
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
