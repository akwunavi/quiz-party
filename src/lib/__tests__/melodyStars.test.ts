import { describe, it, expect } from 'vitest'
import {
  normStarMult, clampStarCount, starsFor, starMultFor, starsOn, starPoints,
  ensureStars, setStars, starsLabel, drawStarOnClose, starVisible, starCountOf, starsCountNow,
} from '../melodyStars'
import { melodyKeys, melodyPoints } from '../melody'
import type { MelodyState } from '../../types/quiz'

const themes = [{ tracks: [0, 1, 2, 3] }, { tracks: [0, 1, 2, 3] }, { tracks: [0, 1, 2, 3] }]
const allKeys = melodyKeys(themes)             // 12 плиток
const base = { round: 2, game: 'g1', allKeys }
/** детерминированный «случайный» ряд для тестов */

describe('звёзды: настройки', () => {
  it('множитель — только 2 или 3, всё прочее — ×2', () => {
    expect(normStarMult(3)).toBe(3)
    expect(normStarMult('3')).toBe(3)
    for (const v of [2, 4, 0, undefined, null, 'x']) expect(normStarMult(v)).toBe(2)
  })
  it('число звёзд зажато в 0…число плиток, мусор — 0', () => {
    expect(clampStarCount(3, 12)).toBe(3)
    expect(clampStarCount(99, 12)).toBe(12)
    expect(clampStarCount(-2, 12)).toBe(0)
    expect(clampStarCount('abc', 12)).toBe(0)
    expect(clampStarCount(2.9, 12)).toBe(2)
    expect(clampStarCount(5, 0)).toBe(0)
  })
})

/** запись 10.88: набор выбран заранее, поля drawn нет */
const m: MelodyState = { stars: { round: 2, game: 'g1', mult: 3, keys: ['0-1', '2-3'] } }
describe('звёзды: привязка к раунду и игре', () => {
  it('свой раунд и игра — найдены', () => {
    expect(starsFor(m, 2, 'g1')?.mult).toBe(3)
    expect(starMultFor(m, 2, 'g1', '0-1')).toBe(3)
  })
  it('обычная плитка — ×1', () => { expect(starMultFor(m, 2, 'g1', '0-0')).toBe(1) })
  it('другой раунд или другая игра — звёзд нет (запись не прилипает)', () => {
    expect(starsFor(m, 3, 'g1')).toBeNull()
    expect(starsFor(m, 2, 'g2')).toBeNull()
    expect(starMultFor(m, 3, 'g1', '0-1')).toBe(1)
    expect(starMultFor(m, 2, 'g2', '0-1')).toBe(1)
  })
  it('нет ключа/записи — ×1', () => {
    expect(starMultFor(m, 2, 'g1', undefined)).toBe(1)
    expect(starMultFor({}, 2, 'g1', '0-1')).toBe(1)
  })
  it('starsOn: запись главнее настройки (в том числе пустая)', () => {
    expect(starsOn({}, 2, 'g1', 3)).toBe(true)
    expect(starsOn({}, 2, 'g1', 0)).toBe(false)
    expect(starsOn({ stars: { round: 2, game: 'g1', mult: 2, keys: [] } }, 2, 'g1', 3)).toBe(false)
    expect(starsOn(m, 2, 'g1', 0)).toBe(true)
    expect(starsOn(m, 5, 'g1', 0)).toBe(false)
  })
})

describe('звёзды: очки', () => {
  it('×2 и ×3 умножают весь выигрыш, включая ½ второй команды', () => {
    expect(starPoints(melodyPoints(3, true), 2)).toBe(4)
    expect(starPoints(melodyPoints(8, true), 2)).toBe(2)
    expect(starPoints(melodyPoints(3, true), 3)).toBe(6)
    expect(starPoints(melodyPoints(3, false), 2)).toBe(1)
    expect(starPoints(melodyPoints(3, false), 3)).toBe(1.5)
  })
  it('множитель 1 и мусор — очки без изменений', () => {
    expect(starPoints(2, 1)).toBe(2)
    expect(starPoints(2, 0)).toBe(2)
  })
})

describe('ensureStars: первичная запись идемпотентна (с 10.91 — только число и множитель)', () => {
  it('пишет счётчик с привязкой; набор пуст, пока ставки не закрыты', () => {
    const n = ensureStars({}, { ...base, count: 3, mult: 3 })!
    expect(n.stars).toMatchObject({ round: 2, game: 'g1', mult: 3, count: 3, keys: [], drawn: [] })
  })
  it('повтор на уже записанном состоянии — null, запись НЕ перетирается', () => {
    const first = ensureStars({}, { ...base, count: 3, mult: 2 })!
    for (let i = 0; i < 20; i++) expect(ensureStars(first, { ...base, count: 3, mult: 2 })).toBeNull()
    expect(ensureStars(first, { ...base, count: 5, mult: 3 })).toBeNull()
  })
  it('запись от другого раунда не мешает выбору для этого', () => {
    const old = { stars: { round: 1, game: 'g1', mult: 2 as const, keys: ['0-0'] } }
    expect(ensureStars(old, { ...base, count: 2, mult: 2 })!.stars!.round).toBe(2)
  })
  it('0 звёзд — писать нечего; больше плиток, чем есть, — все', () => {
    expect(ensureStars({}, { ...base, count: 0, mult: 2 })).toBeNull()
    expect(ensureStars({}, { ...base, count: 99, mult: 2 })!.stars!.count).toBe(12)
  })
  it('остальное состояние мешка не теряется', () => {
    const n = ensureStars({ played: ['0-0'], audio: { state: 'ready' } }, { ...base, count: 1, mult: 2 })!
    expect(n.played).toEqual(['0-0'])
    expect(n.audio).toEqual({ state: 'ready' })
  })
})

describe('setStars: только на свободной доске до первого трека', () => {
  it('идёт трек — нельзя; сыгран трек — нельзя', () => {
    expect(setStars({ stage: 'bidding', key: '0-0' }, { ...base, count: 2 })).toBeNull()
    expect(setStars({ played: ['0-0'], stage: 'done' }, { ...base, count: 2 })).toBeNull()
  })
  it('«+»/«−» меняют число; набор по-прежнему пуст', () => {
    const a = setStars({}, { ...base, count: 2, mult: 2 })!
    const b = setStars(a, { ...base, count: 3 })!
    expect(starCountOf(b.stars!)).toBe(3)
    expect(b.stars!.keys).toEqual([])
    expect(starCountOf(setStars(b, { ...base, count: 2 })!.stars!)).toBe(2)
  })
  it('0 пишет пустую запись — настройка раунда её не воскресит', () => {
    const a = setStars({}, { ...base, count: 2, mult: 2 })!
    const n = setStars(a, { ...base, count: 0 })!
    expect(starsOn(n, 2, 'g1', 5)).toBe(false)
  })
  it('смена множителя не трогает число', () => {
    const a = setStars({}, { ...base, count: 3, mult: 2 })!
    const b = setStars(a, { ...base, mult: 3 })!
    expect(b.stars!.count).toBe(3)
    expect(b.stars!.mult).toBe(3)
  })
  it('ничего не изменилось — null (повторный клик, CAS-повтор)', () => {
    const a = setStars({}, { ...base, count: 3, mult: 2 })!
    expect(setStars(a, { ...base, count: 3, mult: 2 })).toBeNull()
    expect(setStars({}, { ...base, count: 0 })).toBeNull()
  })
  it('не больше числа плиток; запись 10.88 пересобирается в новую', () => {
    expect(setStars({}, { ...base, count: 99, mult: 2 })!.stars!.count).toBe(12)
    const legacy = setStars(m, { ...base, count: 2, mult: 3 })!
    expect(legacy.stars).toMatchObject({ count: 2, keys: [], drawn: [] })
  })
})

/** детерминированный ряд «случайных» чисел (mulberry32) */
function rng(seed: number) {
  let st = seed >>> 0
  return () => {
    st = (st + 0x6D2B79F5) >>> 0
    let x = st
    x = Math.imul(x ^ (x >>> 15), x | 1)
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61)
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}
const track = (cur: MelodyState, key: string): MelodyState => ({ ...cur, key, stage: 'bids' })
/** прогон раунда: каждый трек — закрытие ставок (розыгрыш) и потом «сыгран» */
function playRound(count: number, rnd: () => number, skip: string[] = []): MelodyState {
  let cur: MelodyState = ensureStars({}, { ...base, count, mult: 2 })!
  const shuffled = [...allKeys].sort(() => rnd() - 0.5)
  const order = [...skip, ...shuffled.filter(k => !skip.includes(k))]   // пропущенные идут первыми
  for (const k of order) {
    cur = track(cur, k)
    if (!skip.includes(k)) {
      const st = drawStarOnClose(cur, { round: 2, game: 'g1', allKeys, rnd })
      if (st) cur = { ...cur, stars: st }
    }
    cur = { ...cur, stage: 'done', played: [...(cur.played ?? []), k] }
  }
  return cur
}

describe('drawStarOnClose: звезда разыгрывается при закрытии ставок', () => {
  it('за раунд выпадает ровно N — на 10 000 прогонах', () => {
    for (const n of [1, 3, 5, 12]) {
      for (let t = 0; t < 2500; t++) {
        const end = playRound(n, rng(t * 7 + n))
        expect(end.stars!.keys).toHaveLength(n)
        expect(new Set(end.stars!.keys).size).toBe(n)
        expect(end.stars!.drawn).toHaveLength(12)
      }
    }
  })
  it('частота выпадения каждой плитки ≈ N/T', () => {
    const hits: Record<string, number> = {}
    const runs = 6000
    for (let t = 0; t < runs; t++) for (const k of playRound(3, rng(t + 1)).stars!.keys) hits[k] = (hits[k] ?? 0) + 1
    for (const k of allKeys) expect(Math.abs((hits[k] ?? 0) / runs - 3 / 12)).toBeLessThan(0.04)
  })
  it('трек, закрытый ДО розыгрыша (пропуск на ставках), в пул не входит: остальные добирают все N', () => {
    for (let t = 0; t < 500; t++) {
      const end = playRound(3, rng(t + 11), ['0-0'])
      expect(end.stars!.keys).toHaveLength(3)
      expect(end.stars!.keys).not.toContain('0-0')
    }
  })
  it('нет шансов у уже закрытых: остаток = остаток треков (последний трек добирает всё)', () => {
    const cur: MelodyState = { key: '2-3', stage: 'bids', played: allKeys.filter(k => k !== '2-3'),
      stars: { round: 2, game: 'g1', mult: 2, count: 1, keys: [], drawn: allKeys.filter(k => k !== '2-3') } }
    expect(drawStarOnClose(cur, { round: 2, game: 'g1', allKeys, rnd: () => 0.999 })!.keys).toEqual(['2-3'])
  })
  it('идемпотентна: этот трек уже разыгран — null, повтор не бросает кубик заново', () => {
    const cur: MelodyState = { key: '0-0', stage: 'bids', stars: { round: 2, game: 'g1', mult: 2, count: 3, keys: [], drawn: ['0-0'] } }
    expect(drawStarOnClose(cur, { round: 2, game: 'g1', allKeys, rnd: () => 0 })).toBeNull()
  })
  it('звёзд нет / чужой раунд / старая запись 10.88 — null', () => {
    const o = { round: 2, game: 'g1', allKeys }
    expect(drawStarOnClose({ key: '0-0' }, o)).toBeNull()
    expect(drawStarOnClose({ key: '0-0', stars: { round: 9, game: 'g1', mult: 2, count: 2, keys: [], drawn: [] } }, o)).toBeNull()
    expect(drawStarOnClose({ key: '0-0', stars: { round: 2, game: 'g1', mult: 2, keys: ['1-1'] } }, o)).toBeNull()
  })
})

describe('starVisible: звезда видна только после закрытия ставок', () => {
  const stars = { round: 2, game: 'g1', mult: 2 as const, count: 2, keys: ['0-1'], drawn: ['0-1', '0-0'] }
  const at = (stage: MelodyState['stage'], extra: Partial<MelodyState> = {}): MelodyState =>
    ({ key: '0-1', stage, stars, ...extra })
  it('до закрытия ставок (рулетка, слушаем, приём) — нет', () => {
    for (const st of ['spinning', 'listen', 'bidding'] as const) expect(starVisible(at(st), 2, 'g1', '0-1')).toBe(false)
  })
  it('со стадии bids и дальше — да', () => {
    for (const st of ['bids', 'snippet', 'answering', 'passed', 'reveal'] as const) expect(starVisible(at(st), 2, 'g1', '0-1')).toBe(true)
  })
  it('на доске: выпавшая и сыгранная — видна; не выпавшая и чужая плитка — нет', () => {
    const board: MelodyState = { stage: 'idle', played: ['0-1', '0-0'], stars }
    expect(starVisible(board, 2, 'g1', '0-1')).toBe(true)
    expect(starVisible(board, 2, 'g1', '0-0')).toBe(false)
    expect(starVisible({ ...board, stage: 'idle', played: [] }, 2, 'g1', '0-1')).toBe(false)
  })
  it('запись 10.88 (без drawn): множитель как раньше, но звезда НЕ видна на доске до закрытия ставок (10.98); другой раунд — нет', () => {
    const legacy = { stars: { round: 2, game: 'g1', mult: 2 as const, keys: ['0-1'] } } as MelodyState
    expect(starMultFor(legacy, 2, 'g1', '0-1')).toBe(2)
    for (const st of [undefined, 'idle', 'done', 'spinning', 'listen', 'bidding'] as const) expect(starVisible({ ...legacy, stage: st, key: '0-1' }, 2, 'g1', '0-1')).toBe(false)
    for (const st of ['bids', 'snippet', 'answering', 'passed', 'reveal'] as const) expect(starVisible({ ...legacy, stage: st, key: '0-1' }, 2, 'g1', '0-1')).toBe(true)
    expect(starVisible({ ...legacy, stage: 'done', played: ['0-1'] }, 2, 'g1', '0-1')).toBe(true)
    expect(starVisible(m, 3, 'g1', '0-1')).toBe(false)
  })
  it('множитель считается только по выпавшим', () => {
    expect(starMultFor({ stars }, 2, 'g1', '0-1')).toBe(2)
    expect(starMultFor({ stars }, 2, 'g1', '0-0')).toBe(1)
  })
})

describe('подпись', () => {
  it('склоняет «плитка»', () => {
    const mk = (n: number) => starsLabel({ round: 0, game: '', mult: 2, keys: [], count: n, drawn: [] })
    expect(mk(1)).toBe('★ ×2 · 1 плитка')
    expect(mk(2)).toBe('★ ×2 · 2 плитки')
    expect(mk(5)).toBe('★ ×2 · 5 плиток')
    expect(mk(11)).toBe('★ ×2 · 11 плиток')
    expect(mk(12)).toBe('★ ×2 · 12 плиток')
  })
  it('запись 10.88 считает по набору', () => {
    expect(starsLabel({ round: 0, game: '', mult: 3, keys: ['a', 'b'] })).toBe('★ ×3 · 2 плитки')
  })
})

describe('10.98: «не могу установить число звёзд» — пульт', () => {
  const o = { round: 1, game: 'g', allKeys: ['0-0', '0-1', '0-2', '0-3'] }
  it('записи ещё нет, настройка даёт 3: счёт на пульте = 3, «−» пишет 2, «+» пишет 4', () => {
    expect(starsCountNow({}, 1, 'g', 3, 4)).toBe(3)
    expect(setStars({}, { ...o, count: 2, fallbackCount: 3 })?.stars).toMatchObject({ count: 2, drawn: [], keys: [] })
    expect(setStars({}, { ...o, count: 4, fallbackCount: 3 })?.stars?.count).toBe(4)
  })
  it('настройка даёт звёзды, ведущий жмёт «−» до 0: пишется пустая запись и звёзды выключены (раньше — null, «ничего не поменялось»)', () => {
    const w = setStars({}, { ...o, count: 0, fallbackCount: 1 })!
    expect(w.stars).toMatchObject({ count: 0, drawn: [] })
    expect(starsCountNow(w, 1, 'g', 1, 4)).toBe(0)
    expect(starsOn(w, 1, 'g', 1)).toBe(false)
  })
  it('то же число, что и в настройке, и нет записи — писать нечего', () => {
    expect(setStars({}, { ...o, count: 3, fallbackCount: 3, mult: 2, fallbackMult: 2 })).toBeNull()
    expect(setStars({}, { ...o, count: 0 })).toBeNull()
  })
  it('множитель при настройке со звёздами и без записи — пишется', () => {
    expect(setStars({}, { ...o, count: 3, fallbackCount: 3, mult: 3, fallbackMult: 2 })?.stars?.mult).toBe(3)
  })
  it('после «сброса плиток» (мешок пуст) и пустая запись drawn:[] — «+» работает с нуля', () => {
    const off = { stars: { round: 1, game: 'g', mult: 2 as const, count: 0, keys: [], drawn: [] } }
    expect(setStars(off, { ...o, count: starsCountNow(off, 1, 'g', 2, 4) + 1 })?.stars?.count).toBe(1)
  })
  it('чужой раунд: запись другого раунда не мешает', () => {
    const other = { stars: { round: 9, game: 'g', mult: 2 as const, count: 2, keys: [], drawn: [] } }
    expect(starsCountNow(other, 1, 'g', 3, 4)).toBe(3)
  })
  it('пока идёт трек или уже сыгран первый — число не меняется', () => {
    expect(setStars({ stage: 'bidding', key: '0-0' }, { ...o, count: 2 })).toBeNull()
    expect(setStars({ played: ['0-0'] }, { ...o, count: 2 })).toBeNull()
  })
})
