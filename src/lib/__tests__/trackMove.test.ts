import { describe, it, expect } from 'vitest'
import { reorder, moveTrack, nudgeTrack, moveTrackToTheme, swapTiles, nudgeTile } from '../trackMove'

const tr = (a: string, extra: object = {}) => ({ audio: a, correct: a.toUpperCase(), ...extra })
const themes = () => [
  { name: 'A', tracks: [tr('a1'), tr('a2'), tr('a3')] },
  { name: 'B', tracks: [tr('b1', { note: 'x' }), tr('b2')] },
  { name: 'C', tracks: [] as ReturnType<typeof tr>[] },
]
const names = (t: ReturnType<typeof themes>) => t.map(x => x.tracks.map(y => y.audio).join(','))

describe('перенос треков мелодии', () => {
  it('reorder: вперёд, назад, за границы', () => {
    expect(reorder([1, 2, 3, 4], 0, 2)).toEqual([2, 3, 1, 4])
    expect(reorder([1, 2, 3, 4], 3, 0)).toEqual([4, 1, 2, 3])
    expect(reorder([1, 2, 3], 0, 99)).toEqual([2, 3, 1])
    expect(reorder([1, 2, 3], 9, 0)).toEqual([1, 2, 3])
  })
  it('внутри темы: на место трека ниже и выше', () => {
    expect(names(moveTrack(themes(), { ti: 0, i: 0 }, { ti: 0, i: 2 }))).toEqual(['a2,a3,a1', 'b1,b2', ''])
    expect(names(moveTrack(themes(), { ti: 0, i: 2 }, { ti: 0, i: 0 }))).toEqual(['a3,a1,a2', 'b1,b2', ''])
  })
  it('между темами: запись трека целиком (все поля), в середину и в пустую тему', () => {
    const out = moveTrack(themes(), { ti: 1, i: 0 }, { ti: 0, i: 1 })
    expect(names(out)).toEqual(['a1,b1,a2,a3', 'b2', ''])
    expect(out[0].tracks[1]).toEqual({ audio: 'b1', correct: 'B1', note: 'x' })
    expect(names(moveTrack(themes(), { ti: 0, i: 1 }, { ti: 2, i: 0 }))).toEqual(['a1,a3', 'b1,b2', 'a2'])
  })
  it('те же координаты и мусорные — ничего не меняется; всего треков столько же', () => {
    expect(moveTrack(themes(), { ti: 0, i: 1 }, { ti: 0, i: 1 })).toEqual(themes())
    expect(moveTrack(themes(), { ti: 7, i: 0 }, { ti: 0, i: 0 })).toEqual(themes())
    const n = (t: ReturnType<typeof themes>) => t.reduce((s, x) => s + x.tracks.length, 0)
    for (let k = 0; k < 200; k++) {
      const t = themes(); const f = { ti: k % 2, i: k % 2 === 0 ? k % 3 : k % 2 }, to = { ti: k % 3, i: k % 4 }
      expect(n(moveTrack(t, f, to))).toBe(5)
    }
  })
  it('↑↓: внутри темы, через границу тем, на краю — без изменений', () => {
    expect(names(nudgeTrack(themes(), { ti: 0, i: 1 }, -1))).toEqual(['a2,a1,a3', 'b1,b2', ''])
    expect(names(nudgeTrack(themes(), { ti: 0, i: 2 }, 1))).toEqual(['a1,a2', 'a3,b1,b2', ''])
    expect(names(nudgeTrack(themes(), { ti: 1, i: 0 }, -1))).toEqual(['a1,a2,a3,b1', 'b2', ''])
    expect(nudgeTrack(themes(), { ti: 0, i: 0 }, -1)).toEqual(themes())
    expect(names(nudgeTrack(themes(), { ti: 1, i: 1 }, 1))).toEqual(['a1,a2,a3', 'b1', 'b2'])
  })
  it('«в тему…»: в конец выбранной темы', () => {
    expect(names(moveTrackToTheme(themes(), { ti: 0, i: 0 }, 1))).toEqual(['a2,a3', 'b1,b2,a1', ''])
    expect(moveTrackToTheme(themes(), { ti: 0, i: 0 }, 0)).toEqual(themes())
  })
})

describe('перенос плиток «Своей игры»', () => {
  const jt = () => [
    { name: 'A', tiles: [{ value: 1, audio: 'a1', correct: 'A1' }, { value: 2, audio: 'a2', correct: 'A2' }] },
    { name: 'B', tiles: [{ value: 1, audio: 'b1', correct: 'B1' }, { value: 2, audio: 'b2', correct: 'B2' }] },
  ]
  it('обмен: содержимое меняется, цена остаётся за слотом', () => {
    const out = swapTiles(jt(), { ti: 0, i: 0 }, { ti: 1, i: 1 })
    expect(out[0].tiles[0]).toEqual({ value: 1, audio: 'b2', correct: 'B2' })
    expect(out[1].tiles[1]).toEqual({ value: 2, audio: 'a1', correct: 'A1' })
    expect(out[0].tiles[1].audio).toBe('a2')
  })
  it('↑↓ в теме и через границу; тот же слот — без изменений', () => {
    expect(nudgeTile(jt(), { ti: 0, i: 0 }, 1)[0].tiles.map(t => t.audio)).toEqual(['a2', 'a1'])
    expect(nudgeTile(jt(), { ti: 0, i: 1 }, 1)[1].tiles[0].audio).toBe('a2')
    expect(nudgeTile(jt(), { ti: 1, i: 0 }, -1)[0].tiles[1].audio).toBe('b1')
    expect(nudgeTile(jt(), { ti: 0, i: 0 }, -1)).toEqual(jt())
    expect(swapTiles(jt(), { ti: 0, i: 0 }, { ti: 0, i: 0 })).toEqual(jt())
  })
})
