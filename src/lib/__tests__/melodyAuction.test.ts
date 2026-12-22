// Ставки «Угадай мелодию» 10·8·6·4·2: топ-ставка, гашение одинаковых, скорость (10.91)
import { describe, it, expect } from 'vitest'
import {
  MELODY_BIDS, TOP_BIDS, TOP_FLOOR, normalizeBid, topLimitAuto, resolveTopLimit, topFor, topSpentBefore, topLeft,
  topButtonState, withTopOnStart, setTopLimit, melodyAuction, applyAuction, effSec, isTopBid, rulesMentionTop, rulesMentionVoid, type BidRow, type AuctionCtx,
} from '../melodyAuction'
import { melodyStakeOnMark } from '../melodyAuction'
import { melodyPointsFor } from '../scoring'
import { melodyPoints, melodyOrderFromBids, melodyBidSec, melodyPlaySnippetIfFresh, melodySpin, melodyPick, melodySpinSeed } from '../melody'
import type { MelodyState } from '../../types/quiz'

const OPEN = '2026-12-06T20:00:00.000Z'
const at = (ms: number) => new Date(Date.parse(OPEN) + ms).toISOString()
const bid = (team: string, sec: unknown, ms = 1000, accepted = true): BidRow => ({
  team_id: team, answer_text: String(sec), updated_at: at(ms + 5000), ...(accepted ? { accepted_at: at(ms) } : {}),
})
const run = (bids: BidRow[], teams: string[], o: { n?: number; void?: boolean; spent?: Record<string, number> } = {}) =>
  melodyAuction({ bids, teamIds: teams, key: '0-0', openAt: OPEN, spentBefore: o.spent ?? {}, n: o.n ?? 0, voidTies: o.void ?? true })

describe('набор ставок и нормализация', () => {
  it('кнопки 10·8·6·4·2, топ — 2 и 4, потолок топа 6', () => {
    expect([...MELODY_BIDS]).toEqual([10, 8, 6, 4, 2])
    expect([...TOP_BIDS]).toEqual([2, 4])
    expect(TOP_FLOOR).toBe(6)
    expect([2, 4, 6, 8, 10].map(isTopBid)).toEqual([true, true, false, false, false])
  })
  it('вне набора — вверх: 3→4, 5→6, 7→8, 9→10, <2→2, >10→10', () => {
    const cases: [unknown, number | null][] = [[3, 4], [5, 6], [7, 8], [9, 10], [1, 2], [0.5, 2], [11, 10], [99, 10], [2.5, 4], ['7', 8],
      ['3,5', 4], [2, 2], [4, 4], [6, 6], [8, 8], [10, 10]]
    for (const [v, want] of cases) expect(normalizeBid(v), String(v)).toBe(want)
  })
  it('мусор, ноль, пустое, отрицательное — «ставки нет»', () => {
    for (const v of ['', 'abc', 0, '0', -3, NaN, null, undefined, Infinity, '  ']) expect(normalizeBid(v), String(v)).toBeNull()
  })
})

describe('лимит топ-ставок: таблица «авто»', () => {
  it('15 треков: 3 команды → 5, 4 → 4, 5 → 3, 6 → 3', () => {
    expect([3, 4, 5, 6].map(t => topLimitAuto(15, t))).toEqual([5, 4, 3, 3])
  })
  it('25 треков: 3 → 9, 4 → 7, 5 → 5, 6 → 5', () => {
    expect([3, 4, 5, 6].map(t => topLimitAuto(25, t))).toEqual([9, 7, 5, 5])
  })
  it('не меньше 1, мусор не роняет', () => {
    expect(topLimitAuto(1, 10)).toBe(1)
    expect(topLimitAuto(0, 3)).toBe(1)
    expect(topLimitAuto(10, 0)).toBe(1)
  })
  it('resolveTopLimit: авто / число / выкл (старые пакеты)', () => {
    expect(resolveTopLimit('auto', 15, 4)).toBe(4)
    expect(resolveTopLimit(3, 15, 4)).toBe(3)
    expect(resolveTopLimit(2.9, 15, 4)).toBe(2)
    for (const v of [undefined, 0, -1, 'x', null, NaN]) expect(resolveTopLimit(v, 15, 4)).toBe(0)
  })
})

describe('счётчик топ-ставок', () => {
  const top = { round: 1, game: 'g', n: 2, spent: { a: ['0-0', '0-1'], b: ['0-2'] } }
  it('topFor — только этот раунд и игра', () => {
    expect(topFor({ top }, 1, 'g')).toBe(top)
    expect(topFor({ top }, 2, 'g')).toBeNull()
    expect(topFor({ top }, 1, 'h')).toBeNull()
    expect(topFor({}, 1, 'g')).toBeNull()
  })
  it('текущий трек в потраченное «до» не входит — ставку на нём можно менять', () => {
    expect(topSpentBefore(top, 'a', '0-5')).toBe(2)
    expect(topSpentBefore(top, 'a', '0-1')).toBe(1)
    expect(topSpentBefore(top, 'z', '0-1')).toBe(0)
    expect(topLeft(top, 'a', '0-5')).toBe(0)
    expect(topLeft(top, 'a', '0-1')).toBe(1)
    expect(topLeft(top, 'b', '0-5')).toBe(1)
    expect(topLeft(null, 'b', '0-5')).toBe(0)
  })
  it('состояние кнопки: не топ — off; лимит выкл — off; есть — free; кончились — spent', () => {
    expect(topButtonState(top, 'a', '0-5', 6)).toBe('off')
    expect(topButtonState(top, 'a', '0-5', 2)).toBe('spent')
    expect(topButtonState(top, 'a', '0-5', 4)).toBe('spent')
    expect(topButtonState(top, 'b', '0-5', 4)).toBe('free')
    expect(topButtonState(null, 'b', '0-5', 4)).toBe('off')
    expect(topButtonState({ ...top, n: 0 }, 'b', '0-5', 4)).toBe('off')
    expect(topButtonState(top, 'a', '0-1', 2)).toBe('free')   // на своём же треке слот возвращается
  })
  it('withTopOnStart: пишет счётчик вместе со стартом один раз', () => {
    const o = { round: 1, game: 'g', limit: 3 }
    const cur: MelodyState = {}
    const next = withTopOnStart(cur, melodySpin(cur, '0-0', 4, 5, 30), o)!
    expect(next.top).toEqual({ round: 1, game: 'g', n: 3, spent: {} })
    const again = withTopOnStart(next, melodySpin(next, '0-1', 4, 5, 30), { ...o, limit: 9 })!
    expect(again.top).toEqual(next.top)                                   // уже есть — не перетираем
    expect(withTopOnStart(cur, null, o)).toBeNull()
    expect(withTopOnStart(cur, melodyPick(cur, '0-0', 30), { ...o, limit: 0 })!.top).toBeUndefined()   // выкл — не пишем
  })
  it('setTopLimit: только на свободной доске, повтор — null, spent сохраняется', () => {
    const o = { round: 1, game: 'g' }
    expect(setTopLimit({ stage: 'bidding', key: '0-0' }, { ...o, n: 2 })).toBeNull()
    const a = setTopLimit({}, { ...o, n: 2 })!
    expect(a.top).toEqual({ round: 1, game: 'g', n: 2, spent: {} })
    expect(setTopLimit(a, { ...o, n: 2 })).toBeNull()
    const b = setTopLimit({ top: { ...top, n: 2 }, stage: 'done' }, { ...o, n: 0 })!
    expect(b.top).toMatchObject({ n: 0, spent: top.spent })
    expect(setTopLimit({}, { ...o, n: 0 })).toBeNull()
    expect(setTopLimit({}, { ...o, n: 0, fallbackN: 3 })!.top!.n).toBe(0)   // настройка «авто=3», ведущий выключил
    expect(setTopLimit({}, { ...o, n: 3, fallbackN: 3 })).toBeNull()
  })
})

describe('разбор ставок: примеры ведущего', () => {
  const T = ['A', 'B', 'C', 'D', 'E', 'F']
  it('пять двоек и одна четвёрка: играет четвёрка, затем самая ранняя двойка', () => {
    const bids = [bid('A', 2, 3000), bid('B', 2, 1500), bid('C', 2, 2500), bid('D', 4, 9000), bid('E', 2, 2000), bid('F', 2, 4000)]
    const r = run(bids, T)
    expect(r.order).toEqual(['D', 'B', 'E', 'C', 'A', 'F'])
    expect(r.lot.void.sort()).toEqual(['A', 'B', 'C', 'E', 'F'])
    expect(r.lot.noUnique).toBeUndefined()
  })
  it('A2 B2 C4 D4 E6 → играет E6, дальше по величине и скорости', () => {
    const bids = [bid('A', 2, 100), bid('B', 2, 50), bid('C', 4, 10), bid('D', 4, 20), bid('E', 6, 9000)]
    expect(run(bids, ['A', 'B', 'C', 'D', 'E']).order).toEqual(['E', 'B', 'A', 'C', 'D'])
  })
  it('A2 B6 C6: единственная несовпавшая — A; B и C погашены', () => {
    const r = run([bid('A', 2, 500), bid('B', 6, 100), bid('C', 6, 200)], ['A', 'B', 'C'])
    expect(r.order).toEqual(['A', 'B', 'C'])
    expect(r.lot.void).toEqual(['B', 'C'])
  })
  it('несовпавшая — не самая маленькая: берётся самая малая ИЗ несовпавших', () => {
    const r = run([bid('A', 2, 1), bid('B', 2, 2), bid('C', 8, 3), bid('D', 10, 4)], ['A', 'B', 'C', 'D'])
    expect(r.order).toEqual(['C', 'A', 'B', 'D'])
  })
  it('все равны: несовпавшей нет — флаг, первой играет самая ранняя', () => {
    const r = run([bid('A', 6, 300), bid('B', 6, 100), bid('C', 6, 200)], ['A', 'B', 'C'])
    expect(r.lot.noUnique).toBe(true)
    expect(r.order).toEqual(['B', 'C', 'A'])
  })
  it('две пары равных: нет уникальной — первой самая малая из самых ранних', () => {
    const r = run([bid('A', 4, 300), bid('B', 4, 100), bid('C', 8, 50), bid('D', 8, 60)], ['A', 'B', 'C', 'D'])
    expect(r.lot.noUnique).toBe(true)
    expect(r.order).toEqual(['B', 'A', 'C', 'D'])
  })
  it('одна ставка — она и играет, не «без несовпавших»', () => {
    const r = run([bid('B', 10)], ['A', 'B'])
    expect(r.order).toEqual(['B', 'A'])
    expect(r.lot.noUnique).toBeUndefined()
    expect(r.lot.void).toEqual([])
  })
  it('без ставок — порядок команд как есть; команды без ставки — в конец', () => {
    expect(run([], ['A', 'B', 'C']).order).toEqual(['A', 'B', 'C'])
    expect(run([bid('C', 8), bid('B', 6)], ['A', 'B', 'C', 'D']).order).toEqual(['B', 'C', 'A', 'D'])
  })
  it('гашение выключено: просто по величине и скорости', () => {
    const r = run([bid('A', 2, 300), bid('B', 2, 100), bid('C', 4, 50)], ['A', 'B', 'C'], { void: false })
    expect(r.order).toEqual(['B', 'A', 'C'])
    expect(r.lot.void).toEqual([])
    expect(r.lot.noUnique).toBeUndefined()
  })
})

describe('топ-ставки внутри разбора', () => {
  const T = ['A', 'B', 'C']
  it('лимит исчерпан: 2 засчитывается как 6, это отмечено; топ не тратится', () => {
    const r = run([bid('A', 2, 100), bid('B', 6, 200)], T, { n: 2, spent: { A: 2 }, void: false })
    expect(r.lot.eff).toEqual({ A: 6, B: 6 })
    expect(r.lot.raw).toEqual({ A: 2, B: 6 })
    expect(r.lot.capped).toEqual(['A'])
    expect(r.spentTeams).toEqual([])
    expect(r.order).toEqual(['A', 'B', 'C'])        // оба 6, A поставила раньше
  })
  it('урезанная 6 совпадает с честной 6 и гасится вместе с ней', () => {
    const r = run([bid('A', 4, 100), bid('B', 6, 200), bid('C', 10, 300)], T, { n: 1, spent: { A: 1 } })
    expect(r.lot.void.sort()).toEqual(['A', 'B'])
    expect(r.order).toEqual(['C', 'A', 'B'])
  })
  it('лимит есть — топ тратится; 2 и 4 одним счётчиком', () => {
    const r = run([bid('A', 2), bid('B', 4), bid('C', 6)], T, { n: 3, spent: { A: 2, B: 0 } })
    expect(r.spentTeams.sort()).toEqual(['A', 'B'])
    expect(r.lot.capped).toEqual([])
  })
  it('лимит выключен (n=0): 2 остаётся 2, ничего не тратится', () => {
    const r = run([bid('A', 2)], T, { n: 0, spent: { A: 99 } })
    expect(r.lot.eff.A).toBe(2)
    expect(r.spentTeams).toEqual([])
  })
  it('округление вверх учитывается до лимита: 3 → 4 тоже топ-ставка', () => {
    const r = run([bid('A', 3)], T, { n: 1 })
    expect(r.lot.raw.A).toBe(4)
    expect(r.spentTeams).toEqual(['A'])
  })
})

describe('скорость постановки', () => {
  it('accepted_at главнее updated_at', () => {
    const a: BidRow = { team_id: 'A', answer_text: '6', updated_at: at(1), accepted_at: at(9000) }
    const b: BidRow = { team_id: 'B', answer_text: '6', updated_at: at(9999), accepted_at: at(3000) }
    expect(run([a, b], ['A', 'B'], { void: false }).order).toEqual(['B', 'A'])
  })
  it('без accepted_at (миграции нет) — по updated_at', () => {
    const a: BidRow = { team_id: 'A', answer_text: '6', updated_at: at(9000) }
    const b: BidRow = { team_id: 'B', answer_text: '6', updated_at: at(3000) }
    expect(run([a, b], ['A', 'B'], { void: false }).order).toEqual(['B', 'A'])
  })
  it('заготовки до начала приёма приравнены к началу — ничья решается хешем, а не «кто заготовил»', () => {
    const early = (t: string): BidRow => ({ team_id: t, answer_text: '6', updated_at: at(-60_000), accepted_at: at(-50_000) })
    const r1 = run([early('A'), early('B')], ['A', 'B'], { void: false })
    const r2 = run([early('B'), early('A')], ['A', 'B'], { void: false })
    expect(r1.order).toEqual(r2.order)
    const first = melodySpinSeed('0-0|A') < melodySpinSeed('0-0|B') ? 'A' : 'B'
    expect(r1.order[0]).toBe(first)
  })
  it('поставившая ровно в начале против поставившей позже — первая раньше', () => {
    const r = run([bid('A', 6, 5000), bid('B', 6, 0)], ['A', 'B'], { void: false })
    expect(r.order).toEqual(['B', 'A'])
  })
  it('ничья по времени: порядок не зависит от порядка строк и стабилен', () => {
    const rows = ['A', 'B', 'C', 'D'].map(t => bid(t, 8, 777))
    const base = run(rows, ['A', 'B', 'C', 'D'], { void: false }).order
    for (let i = 0; i < 24; i++) {
      const shuffled = [...rows].sort(() => Math.random() - 0.5)
      expect(run(shuffled, ['A', 'B', 'C', 'D'], { void: false }).order).toEqual(base)
    }
  })
  it('смена ставки — новая постановка: берётся момент последней смены', () => {
    // A поставила 6 рано, потом сменила на 8 (accepted_at сдвинулся); B ставит 8 между ними
    const r = run([bid('A', 8, 9000), bid('B', 8, 4000)], ['A', 'B'], { void: false })
    expect(r.order).toEqual(['B', 'A'])
  })
  it('строка чужой команды игнорируется; дубликаты строк команды — берётся последняя', () => {
    const r = run([bid('X', 2, 1), bid('A', 10, 100), bid('A', 6, 900)], ['A', 'B'], { void: false })
    expect(r.lot.eff).toEqual({ A: 6 })
  })
})

// ───────────── без правил: порядок как раньше ─────────────
function rnd(seed: number) {
  let st = seed >>> 0
  return () => {
    st = (st + 0x6D2B79F5) >>> 0
    let x = st
    x = Math.imul(x ^ (x >>> 15), x | 1)
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61)
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

describe('правила выключены — как раньше', () => {
  const ctxOff = (bids: BidRow[], teamIds: string[]): AuctionCtx => ({
    bids, teamIds, round: 1, game: 'g', topN: 0, voidTies: false, bidSec: 10, allKeys: ['0-0'],
  })
  it('1000 сценариев: applyAuction без правил даёт ровно melodyOrderFromBids, лота и счётчика нет', () => {
    for (let s = 0; s < 1000; s++) {
      const r = rnd(s + 1)
      const teams = Array.from({ length: 2 + Math.floor(r() * 6) }, (_, i) => `t${i}`)
      const bids: BidRow[] = teams.filter(() => r() < 0.8).map(t => ({
        team_id: t, answer_text: String([2, 3, 4, 5, 6, 7, 8, 9, 10][Math.floor(r() * 9)]),
        updated_at: new Date(Date.parse(OPEN) + Math.floor(r() * 6) * 1000).toISOString(),
      }))
      const cur: MelodyState = { key: '0-0', stage: 'bidding', deadline: at(0) }
      const out = applyAuction(cur, ctxOff(bids, teams), 'close')!
      expect(out.order).toEqual(melodyOrderFromBids(bids, teams))
      expect(out.lot).toBeUndefined()
      expect(out.top).toBeUndefined()
      expect(out.stage).toBe('bids')
    }
  })
  it('секунды без лота — сырые, как раньше (старые ставки 3/5/7/9 не округляются)', () => {
    const cur: MelodyState = { key: '0-0', stage: 'bids', order: ['A'], turn: 0 }
    expect(melodyBidSec([{ team_id: 'A', answer_text: '7' }], cur)).toBe(7)
    expect(effSec(cur, [{ team_id: 'A', answer_text: '3' }], 'A')).toBe(3)
  })
})

// ───────────── независимая реализация «по словам правил» ─────────────
type Row = { team: string; value: number | string | null; ms: number; hasAccepted: boolean }
/** Эталон: пишется по тексту правил, не по коду melodyAuction. Выбор «лучшего» — повторным поиском минимума, а не sort. */
function reference(rows: Row[], teams: string[], n: number, voidTies: boolean, spent: Record<string, number>, key: string) {
  type P = { team: string; value: number; at: number; tie: number }
  const people: P[] = []
  for (const t of teams) {
    const row = rows.find(r => r.team === t)
    if (!row || row.value === null) continue
    const num = Number(row.value)
    if (!Number.isFinite(num) || num <= 0) continue
    let v = 2
    while (v < num && v < 10) v += 2                   // ближайшее чётное не меньше введённого, но не больше 10
    if ((v === 2 || v === 4) && n > 0 && (spent[t] ?? 0) >= n) v = 6   // топ-ставки кончились
    people.push({ team: t, value: v, at: Math.max(row.ms, 0), tie: melodySpinSeed(`${key}|${t}`) })
  }
  const before = (x: P, y: P) => x.value !== y.value ? x.value < y.value
    : x.at !== y.at ? x.at < y.at : x.tie !== y.tie ? x.tie < y.tie : x.team < y.team
  const takeBest = (pool: P[]) => { let b = pool[0]; for (const p of pool) if (before(p, b)) b = p; return b }
  const alone = people.filter(p => people.filter(q => q.value === p.value).length === 1)
  const queue: string[] = []
  const rest = [...people]
  if (voidTies && alone.length > 0) {
    const first = takeBest(alone)
    queue.push(first.team)
    rest.splice(rest.indexOf(first), 1)
  }
  while (rest.length) { const b = takeBest(rest); queue.push(b.team); rest.splice(rest.indexOf(b), 1) }
  for (const t of teams) if (!queue.includes(t)) queue.push(t)
  const spentNow = people.filter(p => {
    const row = rows.find(r => r.team === p.team)!
    let v = 2; const num = Number(row.value)
    while (v < num && v < 10) v += 2
    return n > 0 && (v === 2 || v === 4) && (spent[p.team] ?? 0) < n
  }).map(p => p.team)
  return { queue, eff: Object.fromEntries(people.map(p => [p.team, p.value])), spentNow }
}

describe('1000 случайных раундов против независимой реализации', () => {
  it('очередь, засчитанные секунды и потраченные топ-ставки совпадают', () => {
    const values: (number | string)[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 2.5, '4', 'x', '', 0]
    for (let s = 0; s < 1000; s++) {
      const r = rnd(s * 31 + 7)
      const teams = Array.from({ length: 2 + Math.floor(r() * 7) }, (_, i) => `team-${i}`)
      const n = [0, 0, 1, 2, 3][Math.floor(r() * 5)]
      const voidTies = r() < 0.7
      const spent = Object.fromEntries(teams.map(t => [t, Math.floor(r() * 4)]))
      const key = `${Math.floor(r() * 3)}-${Math.floor(r() * 5)}`
      const rows: Row[] = teams.filter(() => r() < 0.85).map(t => ({
        team: t, value: values[Math.floor(r() * values.length)],
        // часть ставок «до начала приёма», часть в одну и ту же миллисекунду
        ms: r() < 0.2 ? -Math.floor(r() * 5000) : Math.floor(r() * 4) * 500, hasAccepted: r() < 0.6,
      }))
      const bids: BidRow[] = rows.map(x => ({
        team_id: x.team, answer_text: String(x.value),
        // с accepted_at — оно главное, а updated_at нарочно врёт; без — идёт updated_at
        updated_at: x.hasAccepted ? at(x.ms + 40_000) : at(x.ms),
        ...(x.hasAccepted ? { accepted_at: at(x.ms) } : {}),
      }))
      const got = melodyAuction({ bids, teamIds: teams, key, openAt: OPEN, spentBefore: spent, n, voidTies })
      const want = reference(rows.map(x => ({ ...x, ms: Math.max(x.ms, 0) })), teams, n, voidTies, spent, key)
      expect(got.order, `сценарий ${s}`).toEqual(want.queue)
      expect(got.lot.eff, `сценарий ${s}`).toEqual(want.eff)
      expect(got.spentTeams.slice().sort(), `сценарий ${s}`).toEqual(want.spentNow.slice().sort())
    }
  })
})

// ───────────── applyAuction: запись состояния ─────────────
describe('applyAuction: закрытие приёма и пересборка', () => {
  const teams = ['A', 'B', 'C']
  const ctx = (bids: BidRow[], over: Partial<AuctionCtx> = {}): AuctionCtx => ({
    bids, teamIds: teams, round: 1, game: 'g', topN: 2, voidTies: true, bidSec: 10, allKeys: ['0-0', '0-1', '1-0'], ...over,
  })
  const bidding: MelodyState = { key: '0-0', stage: 'bidding', deadline: at(10_000), top: { round: 1, game: 'g', n: 2, spent: { A: ['0-9'] } } }

  it('граница из сессии сохраняется при изменении настройки времени', () => {
    const cur = { ...bidding, bidOpensAt: OPEN }
    const out = applyAuction(cur, ctx([bid('A', 2)], { bidSec: 20 }), 'close')!
    expect(out.lot?.openAt).toBe(OPEN)
  })

  it('закрытие: стадия bids, очередь, лот с openAt = deadline − bidSec, топ потрачен', () => {
    const out = applyAuction(bidding, ctx([bid('A', 2, 1000), bid('B', 6, 1500), bid('C', 6, 2000)]), 'close')!
    expect(out.stage).toBe('bids')
    expect(out.turn).toBe(0)
    expect(out.deadline).toBeUndefined()
    expect(out.order).toEqual(['A', 'B', 'C'])
    expect(out.lot).toMatchObject({ key: '0-0', openAt: OPEN, void: ['B', 'C'] })
    expect(out.top!.spent).toEqual({ A: ['0-9', '0-0'] })
  })
  it('повтор закрытия на уже закрытом — null (идемпотентно)', () => {
    const c = ctx([bid('A', 2, 1000)])
    const once = applyAuction(bidding, c, 'close')!
    expect(applyAuction(once, c, 'close')).toBeNull()
  })
  it('пересборка без изменений — null; повтор на своём же результате — null', () => {
    const c = ctx([bid('A', 2, 1000), bid('B', 6, 1500)])
    const once = applyAuction(bidding, c, 'close')!
    expect(applyAuction(once, c, 'rebuild')).toBeNull()
    // после круга через базу ключи объектов могут перестроиться — результат тот же
    const viaDb = JSON.parse(JSON.stringify(once, (_k, v) => (v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).reverse()) : v))) as MelodyState
    expect(applyAuction(viaDb, c, 'rebuild')).toBeNull()
  })
  it('опоздавшая ставка меняет очередь; топ→6 возвращает слот; 2↔4 слот не двоит', () => {
    const closed = applyAuction(bidding, ctx([bid('A', 2, 1000), bid('B', 8, 1500)]), 'close')!
    expect(closed.top!.spent.A).toEqual(['0-9', '0-0'])
    // A передумала на 4 — тот же слот
    const to4 = applyAuction(closed, ctx([bid('A', 4, 2000), bid('B', 8, 1500)]), 'rebuild')!
    expect(to4.top!.spent.A).toEqual(['0-9', '0-0'])
    // потом на 6 — слот вернулся
    const to6 = applyAuction(to4, ctx([bid('A', 6, 3000), bid('B', 8, 1500)]), 'rebuild')!
    expect(to6.top!.spent.A).toEqual(['0-9'])
    // C опоздала со ставкой 2 — выходит вперёд
    const late = applyAuction(to6, ctx([bid('A', 6, 3000), bid('B', 8, 1500), bid('C', 2, 4000)]), 'rebuild')!
    expect(late.order?.[0]).toBe('C')
  })
  it('сверх лимита: ставка 2 → 6, помечена, слот не тратится', () => {
    const cur: MelodyState = { ...bidding, top: { round: 1, game: 'g', n: 1, spent: { A: ['0-9'] } } }
    const out = applyAuction(cur, ctx([bid('A', 2, 1000)], { topN: 1 }), 'close')!
    expect(out.lot!.eff.A).toBe(6)
    expect(out.lot!.capped).toEqual(['A'])
    expect(out.top!.spent.A).toEqual(['0-9'])
  })
  it('счётчика ещё нет — берётся лимит из настройки и записывается', () => {
    const cur: MelodyState = { key: '0-0', stage: 'bidding', deadline: at(10_000) }
    const out = applyAuction(cur, ctx([bid('A', 4)], { topN: 3 }), 'close')!
    expect(out.top).toEqual({ round: 1, game: 'g', n: 3, spent: { A: ['0-0'] } })
  })
  it('не та стадия — null; нет ключа — null', () => {
    expect(applyAuction({ key: '0-0', stage: 'listen' }, ctx([]), 'close')).toBeNull()
    expect(applyAuction({ key: '0-0', stage: 'bidding' }, ctx([]), 'rebuild')).toBeNull()
    expect(applyAuction({ stage: 'bidding' }, ctx([]), 'close')).toBeNull()
  })
  it('звезда разыгрывается при закрытии один раз', () => {
    const cur: MelodyState = { ...bidding, stars: { round: 1, game: 'g', mult: 2, count: 3, keys: [], drawn: [] } }
    const out = applyAuction(cur, ctx([bid('A', 6)], { rnd: () => 0 }), 'close')!
    expect(out.stars!.drawn).toEqual(['0-0'])
    expect(out.stars!.keys).toEqual(['0-0'])
    const re = applyAuction(out, ctx([bid('A', 6), bid('B', 8)], { rnd: () => 0 }), 'rebuild')
    expect(re!.stars).toEqual(out.stars)                           // не бросает кубик заново
  })
  it('секунды из лота: не зависят от устаревших локальных ставок', () => {
    const out = applyAuction(bidding, ctx([bid('A', 2, 1000), bid('B', 6, 1500)], { topN: 1 }), 'close')!
    expect(melodyBidSec([], out)).toBe(2)                                // лидер A, локальных ставок нет вовсе
    expect(melodyBidSec([{ team_id: 'A', answer_text: '10' }], out)).toBe(2)
    expect(melodyPlaySnippetIfFresh(out, [])!.snippetSec).toBe(2)
    expect(effSec(out, [{ team_id: 'B', answer_text: '99' }], 'B')).toBe(6)
  })
  it('урезанная ставка играет как 6', () => {
    const cur: MelodyState = { ...bidding, top: { round: 1, game: 'g', n: 1, spent: { A: ['0-9'] } } }
    const out = applyAuction(cur, ctx([bid('A', 2, 1000)], { topN: 1 }), 'close')!
    expect(melodyBidSec([], out)).toBe(6)
  })
  it('новый трек чистит лот', () => {
    const closed = applyAuction(bidding, ctx([bid('A', 6)]), 'close')!
    expect(melodySpin(closed, '0-1', 3, 5, 30).lot).toBeUndefined()
    expect(melodyPick(closed, '0-1', 30).lot).toBeUndefined()
  })
})

describe('melodyStakeOnMark: «верно» из общего разбора', () => {
  const lot = { key: '0-1', openAt: OPEN, eff: { A: 6, B: 2 }, raw: { A: 2, B: 2 }, capped: ['A'], void: [] as string[] }
  const mel = (over: Partial<MelodyState> = {}): MelodyState => ({ key: '0-1', stage: 'bids', order: ['B', 'A'], turn: 0, lot, ...over })
  const mark = (team: string, m: MelodyState, o: { stake?: number | null; bid?: number | null; ref?: string } = {}) =>
    melodyStakeOnMark({ ref: o.ref ?? 'q-mel-0-1', teamId: team, stake: o.stake ?? null, bidSeconds: o.bid ?? null, melody: m, round: 1, game: 'g' })
  it('перезаписывает stake: 0 от passMelody', () => { expect(mark('B', mel(), { stake: 0 })).toBe(2) })
  it('stake > 0 не трогает', () => { expect(mark('B', mel(), { stake: 2 })).toBeNull() })
  it('вторая команда — ½; урезанная топ-ставка (6 с) — 1 балл', () => {
    expect(mark('A', mel({ order: ['A', 'B'] }))).toBe(1)                 // первая, но 2→6: 1 балл
    expect(mark('A', mel(), { bid: 2 })).toBe(0.5)                         // вторая в очереди — ½ (секунды из лота не важны)
  })
  it('звёздная плитка умножает; выпавшая — только из keys', () => {
    const st = { stars: { round: 1, game: 'g', mult: 2 as const, count: 1, keys: ['0-1'], drawn: ['0-1'] } }
    expect(mark('B', mel(st))).toBe(4)
    expect(mark('A', mel({ ...st, order: ['B', 'A'] }))).toBe(1)           // ½ × 2
  })
  it('нет лота — по сырой ставке из заявки, как раньше (3 с → 2 балла, 8 с → 1)', () => {
    expect(mark('B', mel({ lot: undefined, order: undefined }), { bid: 3 })).toBe(2)
    expect(mark('B', mel({ lot: undefined, order: undefined }), { bid: 8 })).toBe(1)
  })
  it('не трек и не заявка — null', () => {
    expect(mark('B', mel(), { ref: 'q-abc' })).toBeNull()
    expect(mark('B', mel(), { ref: 'q-mel-0-1-bid' })).toBeNull()
  })
})

describe('10.97: ревью — «авто» без команд, итог ставок переживает смену трека, одна формула очков', () => {
  it('«авто» пока команд нет — 0 (лимит не пишется), а не 1 на весь раунд', () => {
    expect(resolveTopLimit('auto', 12, 0)).toBe(0)
    expect(resolveTopLimit('auto', 12, 4)).toBe(3)
    expect(withTopOnStart({}, { key: '0-0' }, { round: 1, game: 'g', limit: resolveTopLimit('auto', 12, 0) })).toEqual({ key: '0-0' })
  })
  it('applyAuction пишет res[ключ]; на следующем треке «верно» из разбора считает вторую команду ½, а не как первую', () => {
    const cl = applyAuction({ key: '0-0', stage: 'bidding', deadline: at(10_000) },
      { bids: [bid('A', 4, 1000), bid('B', 8, 1500)], teamIds: ['A', 'B'], round: 1, game: 'g', topN: 0, voidTies: false, bidSec: 10, allKeys: ['0-0', '0-1'] }, 'close')!
    expect(cl.res?.['0-0']).toEqual({ order: ['A', 'B'], eff: { A: 4, B: 8 } })
    const moved = melodyPick(cl, '0-1', 30)!                              // трек сменился: order/lot очищены, res остался
    expect(moved.order).toBeUndefined()
    const mark = (team: string) => melodyStakeOnMark({ ref: 'q-mel-0-0', teamId: team, stake: null, bidSeconds: null, melody: moved, round: 1, game: 'g' })
    expect(mark('A')).toBe(2)       // первая, 4 с
    expect(mark('B')).toBe(0.5)     // вторая — ½, а не 1
  })
  it('пересборка не теряет res других треков', () => {
    const cur: MelodyState = { key: '0-1', stage: 'bids', order: ['A'], res: { '0-0': { order: ['A', 'B'], eff: { A: 4, B: 8 } } } }
    const out = applyAuction(cur, { bids: [bid('A', 6, 1000)], teamIds: ['A', 'B'], round: 1, game: 'g', topN: 0, voidTies: false, bidSec: 10, allKeys: ['0-0', '0-1'] }, 'rebuild')!
    expect(out.res?.['0-0']).toBeDefined()
    expect(out.res?.['0-1']).toBeDefined()
  })
  it('melodyPoints и melodyPointsFor — одна формула на всех секундах, включая 0 и «нет ставки»', () => {
    for (const s of [0, 1, 2, 5, 6, 10]) expect(melodyPoints(s, true)).toBe(melodyPointsFor(s))
    expect(melodyPoints(0, true)).toBe(1)
    expect(melodyPoints(4, false)).toBe(0.5)
  })
  it('проверка «в правилах есть» — одна на редактор и валидацию', () => {
    expect(rulesMentionTop(['Топ-ставки: не больше 2'])).toBe(true)
    expect(rulesMentionTop(['Ставки 2 и 4 сек считаются особо'])).toBe(true)
    expect(rulesMentionTop(['Просто правила'])).toBe(false)
    expect(rulesMentionVoid(['Одинаковые ставки гасятся'])).toBe(true)
    expect(rulesMentionVoid([])).toBe(false)
  })
});

describe('раздельные лимиты «2 с» и «4 с» (10.100)', () => {
  const ids = ['a', 'b']
  const split = (bids: BidRow[], o: { n2: number; n4: number; s2?: Record<string, number>; s4?: Record<string, number> }) =>
    melodyAuction({ bids, teamIds: ids, key: '0-0', openAt: OPEN, spentBefore: {}, n: 0, n2: o.n2, n4: o.n4,
      spentBefore2: o.s2 ?? {}, spentBefore4: o.s4 ?? {}, voidTies: false })
  it('авто: 4 с — ⌈треков÷команд÷2⌉, 2 с — ⌈треков÷команд÷4⌉, не меньше 1; команд нет — 0', async () => {
    const { topLimitAutoFor, resolveTopLimits } = await import('../melodyAuction')
    expect(topLimitAutoFor(4, 12, 3)).toBe(2)
    expect(topLimitAutoFor(2, 12, 3)).toBe(1)
    expect(topLimitAutoFor(2, 1, 5)).toBe(1)
    expect(resolveTopLimits({ topLimit2: 'auto', topLimit4: 'auto' }, 12, 0)).toEqual({ n2: 0, n4: 0 })
    expect(resolveTopLimits({ topLimit2: 'auto', topLimit4: 'auto' }, 12, 3)).toEqual({ n2: 1, n4: 2 })
  })
  it('старое `topLimit` — на оба значения; раздельное главнее', async () => {
    const { resolveTopLimits } = await import('../melodyAuction')
    expect(resolveTopLimits({ topLimit: 3 }, 9, 3)).toEqual({ n2: 3, n4: 3 })
    expect(resolveTopLimits({ topLimit: 3, topLimit2: 1 }, 9, 3)).toEqual({ n2: 1, n4: 3 })
    expect(resolveTopLimits({ topLimit4: 0, topLimit2: 2 }, 9, 3)).toEqual({ n2: 2, n4: 0 })
  })
  it('кнопка: у «2» остаток кончился, у «4» ещё есть, 6/8/10 всегда доступны', () => {
    const top = { n: 2, n2: 1, n4: 2, spent: {}, spent2: { a: ['0-1'] }, spent4: { a: ['0-1'] } }
    expect(topButtonState(top, 'a', '0-0', 2)).toBe('spent')
    expect(topButtonState(top, 'a', '0-0', 4)).toBe('free')
    for (const v of [6, 8, 10]) expect(topButtonState(top, 'a', '0-0', v)).toBe('off')
    expect(topButtonState(top, 'b', '0-0', 2)).toBe('free')
  })
  it('лимит значения 0 при включённом правиле — значение запрещено (10.103); оба 0 — правило выкл', () => {
    const top = { n: 2, n2: 0, n4: 2, spent: {}, spent2: {}, spent4: {} }
    expect(topButtonState(top, 'a', '0-0', 2)).toBe('spent')
    expect(topButtonState(top, 'a', '0-0', 4)).toBe('free')
    expect(topButtonState({ n: 0, n2: 0, n4: 0, spent: {} }, 'a', '0-0', 2)).toBe('off')
    const r = split([bid('a', 2, 1000), bid('b', 4, 2000)], { n2: 0, n4: 2 })
    expect(r.lot.eff).toEqual({ a: 6, b: 4 }); expect(r.lot.capped).toEqual(['a'])
    const off = split([bid('a', 2, 1000)], { n2: 0, n4: 0 })
    expect(off.lot.eff).toEqual({ a: 2 }); expect(off.lot.capped).toEqual([])
  })
  it('currentTopLimits: запись главнее настройки, «авто» без команд = 0', async () => {
    const { currentTopLimits } = await import('../melodyAuction')
    const m = { top: { round: 1, game: 'g', n: 3, n2: 1, n4: 3, spent: {} } } as unknown as MelodyState
    expect(currentTopLimits(m, 1, 'g', { topLimit: 5 }, 12, 4)).toEqual({ n2: 1, n4: 3 })
    expect(currentTopLimits({} as MelodyState, 1, 'g', { topLimit: 5 }, 12, 4)).toEqual({ n2: 5, n4: 5 })
    expect(currentTopLimits({} as MelodyState, 1, 'g', { topLimit2: 'auto', topLimit4: 'auto' }, 12, 0)).toEqual({ n2: 0, n4: 0 })
  })
  it('сверх лимита одного значения засчитывается как 6, другое значение не задето', () => {
    const r = split([bid('a', 2, 1000), bid('b', 4, 2000)], { n2: 1, n4: 1, s2: { a: 1 } })
    expect(r.lot.eff).toEqual({ a: 6, b: 4 })
    expect(r.lot.capped).toEqual(['a'])
    expect(r.spentBy).toEqual({ 2: [], 4: ['b'] })
  })
  it('счёт считается по значениям отдельно', () => {
    const r = split([bid('a', 2, 1000), bid('b', 4, 2000)], { n2: 2, n4: 2 })
    expect(r.spentBy).toEqual({ 2: ['a'], 4: ['b'] })
  })
  it('старый вызов (без раздельных) ведёт себя как раньше', () => {
    const r = run([bid('a', 2, 1000)], ids, { n: 1, spent: { a: 1 } })
    expect(r.lot.eff.a).toBe(6)
  })
  it('setTopLimit: раздельная запись; повтор — null; второе значение сохраняется', () => {
    const idle = { stage: 'idle' } as unknown as MelodyState
    const a = setTopLimit(idle, { round: 1, game: 'g', n2: 1, fallback2: 0, fallback4: 3 })
    expect(a?.top).toMatchObject({ n2: 1, n4: 3 })
    expect(setTopLimit(a!, { round: 1, game: 'g', n2: 1 })).toBeNull()
    const b = setTopLimit(a!, { round: 1, game: 'g', n4: 0 })
    expect(b?.top).toMatchObject({ n2: 1, n4: 0 })
  })
  it('запись 10.91 посреди раунда (общий счёт) учитывается в обоих значениях', () => {
    const top = { n: 2, n2: 2, n4: 2, spent: { a: ['0-1', '0-2'] } }
    expect(topButtonState(top, 'a', '0-0', 2)).toBe('spent')
    expect(topButtonState(top, 'a', '0-0', 4)).toBe('spent')
  })
})
