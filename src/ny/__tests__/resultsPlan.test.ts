import { describe, expect, it } from 'vitest'
import type { RankRow } from '../../lib/ranking'
import { deltaView, finalPlan, fmtPts, interimPlan, listPlan, pointsWord, resultsSize } from '../book/resultsPlan'

const row = (id: string, place: number, total = 0): RankRow =>
  ({ team: { id, name: id, color: '#fff', icon: null } as RankRow['team'], total, place, shared: false })
const rowsOf = (places: number[]) => places.map((p, i) => row(`t${i}`, p))

describe('resultsPlan: формат чисел', () => {
  it('плавающий хвост не попадает на экран, целые без «.0»', () => {
    expect(fmtPts(0.1 + 0.2)).toBe('0.3')
    expect(fmtPts(43.5)).toBe('43.5')
    expect(fmtPts(10)).toBe('10')
    expect(fmtPts(-0)).toBe('0')
    expect(fmtPts(NaN)).toBe('0')
  })
  it('прирост: плюс, настоящий минус, ноль; нет данных — нет метки', () => {
    expect(deltaView(15)).toEqual({ text: '+15', kind: 'up' })
    expect(deltaView(-2.5)).toEqual({ text: '−2.5', kind: 'dn' })
    expect(deltaView(0)).toEqual({ text: '0', kind: 'zero' })
    expect(deltaView(0.001)).toEqual({ text: '0', kind: 'zero' })
    expect(deltaView(null)).toBeNull()
    expect(deltaView(undefined)).toBeNull()
  })
  it('«очко / очка / очков»', () => {
    expect([1, 2, 4, 5, 11, 12, 14, 21, 22, 25, 100, 101].map(pointsWord))
      .toEqual(['очко', 'очка', 'очка', 'очков', 'очков', 'очков', 'очков', 'очко', 'очка', 'очков', 'очков', 'очко'])
    expect(pointsWord(15.5)).toBe('очка')
    expect(pointsWord(0)).toBe('очков')
  })
})

describe('resultsPlan: промежуточные', () => {
  it('топ-3 на пьедестале (серебро — лидер — бронза), остальные в списке', () => {
    const p = interimPlan(rowsOf([1, 2, 3, 4, 5, 6]))
    expect(p.podiumOrder.map(r => r.place)).toEqual([2, 1, 3])
    expect(p.rest.map(r => r.place)).toEqual([4, 5, 6])
    expect(p.list).toEqual({ cols: 2, perCol: 2 })
  })
  it('ничья: одинаковое место = одинаковая медаль, порядок рейтинга не меняется', () => {
    const p = interimPlan(rowsOf([1, 1, 2, 3, 3]))
    expect(p.podium.map(r => r.place)).toEqual([1, 1, 2])
    expect(p.podiumOrder.map(r => r.team.id)).toEqual(['t1', 't0', 't2'])
    expect(p.rest.map(r => r.place)).toEqual([3, 3])
  })
  it('0, 1, 2 команды не ломают', () => {
    expect(interimPlan([]).podiumOrder).toEqual([])
    expect(interimPlan([]).rest).toEqual([])
    expect(interimPlan(rowsOf([1])).podiumOrder.map(r => r.place)).toEqual([1])
    expect(interimPlan(rowsOf([1, 2])).podiumOrder.map(r => r.place)).toEqual([2, 1])
  })
  it('размер по числу команд, список всегда в две колонки', () => {
    expect([0, 5, 6, 10, 11, 24].map(resultsSize)).toEqual(['l', 'l', 'm', 'm', 's', 's'])
    expect(listPlan(1)).toEqual({ cols: 2, perCol: 1 })
    expect(listPlan(21)).toEqual({ cols: 2, perCol: 11 })
  })
})

describe('resultsPlan: финал', () => {
  it('победитель — на ленте, 2–3 места — строками, остальные — списком; каждая команда ровно в одном месте', () => {
    const rows = rowsOf([1, 2, 3, 4, 5, 6, 7])
    const p = finalPlan(rows)
    expect(p.champs.map(r => r.place)).toEqual([1])
    expect(p.medals.map(r => r.place)).toEqual([2, 3])
    expect(p.rest.map(r => r.place)).toEqual([4, 5, 6, 7])
    expect(p.champs.length + p.medals.length + p.rest.length).toBe(rows.length)
  })
  it('ничья на первом месте: лент не больше двух, остальные уходят в список', () => {
    const p = finalPlan(rowsOf([1, 1, 1, 2, 3]))
    expect(p.champs).toHaveLength(2)
    expect(p.medals.map(r => r.place)).toEqual([2, 3])
    expect(p.rest.map(r => r.place)).toEqual([1])
  })
  it('много вторых мест: строк с медалью не больше четырёх', () => {
    const p = finalPlan(rowsOf([1, 2, 2, 2, 2, 2, 2]))
    expect(p.medals).toHaveLength(4)
    expect(p.rest).toHaveLength(2)
  })
  it('пустой список и одна команда', () => {
    expect(finalPlan([])).toMatchObject({ champs: [], medals: [], rest: [] })
    expect(finalPlan(rowsOf([1])).champs).toHaveLength(1)
  })
})
