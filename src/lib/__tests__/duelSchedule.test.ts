import { describe, it, expect } from 'vitest'
import { biddingOrder, duelTrackCount, metPairs, planCircle, rankByScore } from '../duelSchedule'
import type { DuelMatch } from '../../types/quiz'

const noRng = () => 0.5
const teamsOf = (c: DuelMatch[]) => c.map(m => [...m.teams].sort())

describe('расписание дуэлей', () => {
  it('rankByScore: по убыванию баллов, ничья — как во входе', () => {
    expect(rankByScore(['a', 'b', 'c'], { a: 3, b: 5, c: 3 })).toEqual(['b', 'a', 'c'])
  })
  it('порядок торга: наименьшие баллы начинают', () => {
    expect(biddingOrder(['a', 'b'], { a: 9, b: 2 }, noRng)).toEqual(['b', 'a'])
    expect(biddingOrder(['a', 'b', 'c'], { a: 9, b: 2, c: 5 }, noRng)).toEqual(['b', 'c', 'a'])
  })
  it('ничья на старте — решает жребий (rng), и обе стороны возможны', () => {
    const first = (r: number) => biddingOrder(['a', 'b'], { a: 1, b: 1 }, () => r)[0]
    expect(new Set([first(0), first(0.99)])).toEqual(new Set(['a', 'b']))
  })
  it('две команды — одна пара, три — одна тройка', () => {
    expect(planCircle(['a', 'b'], [], {}, noRng)).toHaveLength(1)
    const t = planCircle(['a', 'b', 'c'], [], {}, noRng)
    expect(t).toHaveLength(1)
    expect(t[0].teams).toHaveLength(3)
  })
  it('одна команда или пусто — матчей нет', () => {
    expect(planCircle(['a'], [], {}, noRng)).toEqual([])
    expect(planCircle([], [], {}, noRng)).toEqual([])
  })
  it('4 команды, первый круг: 1–2 и 3–4 по баллам на начало раунда', () => {
    const start = { a: 10, b: 8, c: 5, d: 1 }
    const c1 = planCircle(rankByScore(['d', 'c', 'b', 'a'], start), [], start, noRng)
    expect(teamsOf(c1)).toEqual([['a', 'b'], ['c', 'd']])
  })
  it('4 команды, второй круг: победитель с победителем, проигравший с проигравшим', () => {
    const start = { a: 10, b: 8, c: 5, d: 1 }
    const c1 = planCircle(rankByScore(['a', 'b', 'c', 'd'], start), [], start, noRng)
    // побеждают b (в паре с a) и d (в паре с c)
    const pts = { a: 0, b: 2, c: 0, d: 2 }
    const c2 = planCircle(rankByScore(['a', 'b', 'c', 'd'], pts), [c1], start, noRng)
    expect(teamsOf(c2).sort()).toEqual([['a', 'c'], ['b', 'd']])
  })
  it('без повтора соперника, если можно (6 команд, второй круг)', () => {
    const start = { a: 6, b: 5, c: 4, d: 3, e: 2, f: 1 }
    const c1 = planCircle(['a', 'b', 'c', 'd', 'e', 'f'], [], start, noRng)
    const pts = { a: 2, b: 0, c: 2, d: 0, e: 2, f: 0 }
    const c2 = planCircle(rankByScore(['a', 'b', 'c', 'd', 'e', 'f'], pts), [c1], start, noRng)
    const met = metPairs([c1])
    for (const m of c2) expect(met.has([...m.teams].sort().join('|'))).toBe(false)
    expect(c2).toHaveLength(3)
  })
  it('повтор допускается, когда иначе нельзя (4 команды, третий круг)', () => {
    const start = { a: 4, b: 3, c: 2, d: 1 }
    const c1 = planCircle(['a', 'b', 'c', 'd'], [], start, noRng)
    const c2 = planCircle(['a', 'c', 'b', 'd'], [c1], start, noRng)
    const c3 = planCircle(['a', 'b', 'c', 'd'], [c1, c2], start, noRng)
    expect(c3).toHaveLength(2)
    expect(new Set(c3.flatMap(m => m.teams)).size).toBe(4)
  })
  it('пять команд: пара + тройка слабейших, каждая команда ровно в одном матче', () => {
    const c = planCircle(['a', 'b', 'c', 'd', 'e'], [], {}, noRng)
    expect(c.map(m => m.teams.length).sort()).toEqual([2, 3])
    expect(c.flatMap(m => m.teams).sort()).toEqual(['a', 'b', 'c', 'd', 'e'])
    expect(c.find(m => m.teams.length === 3)!.teams.sort()).toEqual(['c', 'd', 'e'])
  })
  it('любое число команд 2…12: каждая играет ровно раз за круг, в матче 2–3 команды', () => {
    for (let n = 2; n <= 12; n++) {
      const teams = Array.from({ length: n }, (_, i) => `t${i}`)
      const c = planCircle(teams, [], {}, noRng)
      expect(c.flatMap(m => m.teams).sort()).toEqual([...teams].sort())
      for (const m of c) expect([2, 3]).toContain(m.teams.length)
    }
  })
  it('duelTrackCount', () => {
    expect(duelTrackCount(2, 1)).toBe(1)
    expect(duelTrackCount(3, 2)).toBe(2)
    expect(duelTrackCount(4, 3)).toBe(6)
    expect(duelTrackCount(5, 1)).toBe(2)
    expect(duelTrackCount(1, 3)).toBe(0)
  })
})

describe('10.132: много команд не вешают перебор', () => {
  it('16 команд с историей встреч — расписание строится быстро, каждая в одной паре, повторов нет, если их можно избежать', () => {
    const ids = Array.from({ length: 16 }, (_, i) => 't' + String(i).padStart(2, '0'))
    const first = planCircle(ids, [], {}, () => 0.5)
    const t0 = Date.now()
    const second = planCircle(ids, [first], {}, () => 0.5)
    expect(Date.now() - t0).toBeLessThan(500)
    const flat = second.flatMap(m => m.teams); expect(new Set(flat).size).toBe(16); expect(second).toHaveLength(8)
    const met = metPairs([first])
    expect(second.filter(m => met.has([...m.teams].sort().join('|'))).length).toBe(0)
  })
})
