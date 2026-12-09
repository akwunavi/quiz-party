import { describe, it, expect } from 'vitest'
import { allowedBids, canBid, canPass, duelBidTurn, duelOutcome, placeBid, placePass } from '../duelAuction'
import type { DuelBid } from '../../types/quiz'

const b = (team: string, sec: number | null): DuelBid => ({ team, sec })
const AB = ['A', 'B']
const ABC = ['A', 'B', 'C']

describe('торг дуэли: таблица', () => {
  it('начинает teams[0]', () => {
    expect(duelBidTurn(AB, [])).toBe('A')
    expect(duelBidTurn(ABC, [])).toBe('A')
  })
  it('«Пас» до первой ставки нельзя', () => {
    expect(canPass(AB, [], 'A')).toBe(false)
    expect(placePass(AB, [], 'A')).toBeNull()
  })
  it('после первой ставки второй может спасовать — играет первая с её секундами', () => {
    const bids = placeBid(AB, [], 'A', 7)!
    const after = placePass(AB, bids, 'B')!
    expect(duelOutcome(AB, after)).toEqual({ winner: 'A', sec: 7, order: ['A', 'B'] })
  })
  it('ставка строго меньше предыдущей, равная и большая отвергаются', () => {
    const bids = [b('A', 5)]
    expect(canBid(AB, bids, 'B', 5)).toBe(false)
    expect(canBid(AB, bids, 'B', 6)).toBe(false)
    expect(canBid(AB, bids, 'B', 4)).toBe(true)
  })
  it('диапазон 1…10, только целые', () => {
    expect(canBid(AB, [], 'A', 0)).toBe(false)
    expect(canBid(AB, [], 'A', 11)).toBe(false)
    expect(canBid(AB, [], 'A', 2.5)).toBe(false)
    expect(canBid(AB, [], 'A', NaN)).toBe(false)
    expect(canBid(AB, [], 'A', 10)).toBe(true)
    expect(canBid(AB, [], 'A', 1)).toBe(true)
  })
  it('не в свой ход нельзя', () => {
    expect(canBid(AB, [], 'B', 5)).toBe(false)
    expect(canPass(AB, [b('A', 5)], 'A')).toBe(false)
  })
  it('сразу «1 с» — торг окончен без второй команды', () => {
    const bids = placeBid(AB, [], 'A', 1)!
    expect(duelOutcome(AB, bids)).toEqual({ winner: 'A', sec: 1, order: ['A', 'B'] })
    expect(duelBidTurn(AB, bids)).toBeNull()
  })
  it('торг в паре: 10, 6, 3, потом пас — выигрывает последний назвавший', () => {
    let bids: DuelBid[] = []
    bids = placeBid(AB, bids, 'A', 10)!
    bids = placeBid(AB, bids, 'B', 6)!
    bids = placeBid(AB, bids, 'A', 3)!
    bids = placePass(AB, bids, 'B')!
    expect(duelOutcome(AB, bids)).toEqual({ winner: 'A', sec: 3, order: ['A', 'B'] })
  })
  it('повтор после итога отвергается (идемпотентность)', () => {
    const done = placePass(AB, [b('A', 5)], 'B')!
    expect(placeBid(AB, done, 'A', 2)).toBeNull()
    expect(placePass(AB, done, 'A')).toBeNull()
    expect(placePass(AB, done, 'B')).toBeNull()
  })
  it('тройка: 5, пас, пас — выигрывает первая, продержавшаяся дольше — та, что спасовала позже', () => {
    let bids = placeBid(ABC, [], 'A', 5)!
    bids = placePass(ABC, bids, 'B')!
    bids = placePass(ABC, bids, 'C')!
    expect(duelOutcome(ABC, bids)).toEqual({ winner: 'A', sec: 5, order: ['A', 'C', 'B'] })
  })
  it('тройка: пасовавший выбывает из круга, ход идёт дальше', () => {
    let bids = placeBid(ABC, [], 'A', 8)!
    bids = placePass(ABC, bids, 'B')!
    expect(duelBidTurn(ABC, bids)).toBe('C')
    bids = placeBid(ABC, bids, 'C', 4)!
    expect(duelBidTurn(ABC, bids)).toBe('A')      // B пропущена
    bids = placePass(ABC, bids, 'A')!
    expect(duelOutcome(ABC, bids)).toEqual({ winner: 'C', sec: 4, order: ['C', 'A', 'B'] })
  })
  it('тройка: торг до 1 с — ещё не спасовавшие выше спасовавших; ставившие ниже — выше', () => {
    let bids = placeBid(ABC, [], 'A', 5)!
    bids = placePass(ABC, bids, 'B')!
    bids = placeBid(ABC, bids, 'C', 1)!
    // A ещё в торге (ставка 5), B спасовала раньше — A сильнее B
    expect(duelOutcome(ABC, bids)).toEqual({ winner: 'C', sec: 1, order: ['C', 'A', 'B'] })
  })
  it('тройка: 1 с с первого хода — не ходившие идут в порядке торга', () => {
    const bids = placeBid(ABC, [], 'A', 1)!
    expect(duelOutcome(ABC, bids)!.order).toEqual(['A', 'B', 'C'])
  })
  it('allowedBids: от 10 вниз, после ставки — строго ниже', () => {
    expect(allowedBids([])).toEqual([10, 9, 8, 7, 6, 5, 4, 3, 2, 1])
    expect(allowedBids([b('A', 3)])).toEqual([2, 1])
    expect(allowedBids([b('A', 1)])).toEqual([])
  })
  it('максимум из настроек', () => {
    expect(canBid(AB, [], 'A', 8, 6)).toBe(false)
    expect(canBid(AB, [], 'A', 6, 6)).toBe(true)
  })
})

// ── Независимая реализация «по словам правил» (не вызывает duelAuction) ──────
interface Oracle { seats: string[]; low: number | null; holder: string | null; left: string[]; acts: Record<string, number[]>; turn: string | null; end: boolean }
function oracleStart(seats: string[]): Oracle {
  return { seats, low: null, holder: null, left: [], acts: Object.fromEntries(seats.map(s => [s, []])), turn: seats[0], end: false }
}
function oracleNext(o: Oracle, from: string) {
  const i = o.seats.indexOf(from)
  for (let k = 1; k <= o.seats.length; k++) {
    const c = o.seats[(i + k) % o.seats.length]
    if (!o.left.includes(c)) return c
  }
  return from
}
function oracleBid(o: Oracle, team: string, sec: number): boolean {
  if (o.end || o.turn !== team || !(sec >= 1 && sec <= 10) || sec !== Math.floor(sec)) return false
  if (o.low !== null && sec >= o.low) return false
  o.low = sec; o.holder = team; o.acts[team].push(sec)
  if (sec === 1 || o.seats.length - o.left.length === 1) { o.end = true; o.turn = null } else o.turn = oracleNext(o, team)
  return true
}
function oraclePass(o: Oracle, team: string): boolean {
  if (o.end || o.turn !== team || o.low === null) return false
  o.left.push(team)
  if (o.seats.length - o.left.length === 1) { o.end = true; o.turn = null } else o.turn = oracleNext(o, team)
  return true
}
function oracleOrder(o: Oracle): string[] {
  const rest = o.seats.filter(s => s !== o.holder)
  const stillBid = rest.filter(s => !o.left.includes(s) && o.acts[s].length > 0).sort((a, c) => o.acts[a][o.acts[a].length - 1] - o.acts[c][o.acts[c].length - 1])
  const stillQuiet = rest.filter(s => !o.left.includes(s) && o.acts[s].length === 0)
  const gone = [...o.left].reverse().filter(s => s !== o.holder)
  return [o.holder!, ...stillBid, ...stillQuiet, ...gone]
}

function lcg(seed: number) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296) }

describe('торг дуэли: 1000 случайных торгов против независимой реализации', () => {
  it('допустимость каждого хода, итог, победитель, секунды и очередь совпадают', () => {
    const rnd = lcg(20261207)
    for (let game = 0; game < 1000; game++) {
      const n = rnd() < 0.5 ? 2 : 3
      const teams = ['A', 'B', 'C'].slice(0, n)
      const o = oracleStart(teams)
      let bids: DuelBid[] = []
      for (let step = 0; step < 60 && !o.end; step++) {
        // случайное действие случайной команды — в том числе заведомо недопустимое
        const team = rnd() < 0.7 && o.turn ? o.turn : teams[Math.floor(rnd() * n)]
        const isPass = rnd() < 0.3
        const sec = Math.floor(rnd() * 13) - 1 + (rnd() < 0.1 ? 0.5 : 0)
        if (isPass) {
          const legal = oraclePass(o, team)
          const next = placePass(teams, bids, team)
          expect(next !== null, `pass ${team} игра ${game}`).toBe(legal)
          if (next) bids = next
        } else {
          const legal = oracleBid(o, team, sec)
          const next = placeBid(teams, bids, team, sec)
          expect(next !== null, `bid ${team} ${sec} игра ${game}`).toBe(legal)
          if (next) bids = next
        }
        expect(duelBidTurn(teams, bids)).toBe(o.turn)
      }
      const out = duelOutcome(teams, bids)
      if (!o.end) { expect(out).toBeNull(); continue }
      expect(out).toEqual({ winner: o.holder, sec: o.low, order: oracleOrder(o) })
      expect(out!.order).toHaveLength(n)
      expect(new Set(out!.order).size).toBe(n)
    }
  })
})
