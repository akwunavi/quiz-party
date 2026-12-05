import { describe, it, expect } from 'vitest'
import {
  normStarMult, clampStarCount, pickStarKeys, starsFor, starMultFor, starsOn, starPoints,
  ensureStars, redrawStars, setStars, starsLabel,
} from '../melodyStars'
import { melodyKeys, melodyPoints } from '../melody'
import type { MelodyState } from '../../types/quiz'

const themes = [{ tracks: [0, 1, 2, 3] }, { tracks: [0, 1, 2, 3] }, { tracks: [0, 1, 2, 3] }]
const allKeys = melodyKeys(themes)             // 12 плиток
const base = { round: 2, game: 'g1', allKeys }
/** детерминированный «случайный» ряд для тестов */
const seq = (...v: number[]) => { let i = 0; return () => v[i++ % v.length] }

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

describe('звёзды: случайный выбор', () => {
  it('ровно N разных плиток, порядок как на доске', () => {
    for (let t = 0; t < 200; t++) {
      const keys = pickStarKeys(allKeys, 4)
      expect(keys).toHaveLength(4)
      expect(new Set(keys).size).toBe(4)
      expect(keys.every(k => allKeys.includes(k))).toBe(true)
      expect(keys).toEqual(allKeys.filter(k => keys.includes(k)))
    }
  })
  it('0 звёзд — пусто; больше плиток, чем есть, — все', () => {
    expect(pickStarKeys(allKeys, 0)).toEqual([])
    expect(pickStarKeys(allKeys, 50)).toEqual(allKeys)
  })
  it('любая плитка может стать звёздной (нет перекоса)', () => {
    const seen = new Set<string>()
    for (let t = 0; t < 600; t++) pickStarKeys(allKeys, 1).forEach(k => seen.add(k))
    expect(seen.size).toBe(allKeys.length)
  })
  it('rnd подменяется — результат воспроизводим', () => {
    expect(pickStarKeys(allKeys, 3, seq(0, 0, 0))).toEqual(pickStarKeys(allKeys, 3, seq(0, 0, 0)))
  })
})

describe('звёзды: привязка к раунду и игре', () => {
  const m: MelodyState = { stars: { round: 2, game: 'g1', mult: 3, keys: ['0-1', '2-3'] } }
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

describe('ensureStars: первичный выбор идемпотентен', () => {
  it('пишет N звёзд с привязкой', () => {
    const n = ensureStars({}, { ...base, count: 3, mult: 3 })!
    expect(n.stars).toMatchObject({ round: 2, game: 'g1', mult: 3 })
    expect(n.stars!.keys).toHaveLength(3)
  })
  it('повтор на уже записанном состоянии — null, набор НЕ перетирается', () => {
    const first = ensureStars({}, { ...base, count: 3, mult: 2 })!
    for (let i = 0; i < 20; i++) expect(ensureStars(first, { ...base, count: 3, mult: 2 })).toBeNull()
    expect(ensureStars(first, { ...base, count: 5, mult: 3 })).toBeNull()
  })
  it('запись от другого раунда не мешает выбору для этого', () => {
    const old = { stars: { round: 1, game: 'g1', mult: 2 as const, keys: ['0-0'] } }
    const n = ensureStars(old, { ...base, count: 2, mult: 2 })!
    expect(n.stars!.round).toBe(2)
  })
  it('0 звёзд — писать нечего', () => {
    expect(ensureStars({}, { ...base, count: 0, mult: 2 })).toBeNull()
  })
  it('остальное состояние мешка не теряется', () => {
    const n = ensureStars({ played: ['0-0'], audio: { state: 'ready' } }, { ...base, count: 1, mult: 2 })!
    expect(n.played).toEqual(['0-0'])
    expect(n.audio).toEqual({ state: 'ready' })
  })
})

describe('redrawStars / setStars: только на свободной доске до первого трека', () => {
  it('идёт трек — нельзя', () => {
    expect(redrawStars({ stage: 'bidding', key: '0-0' }, { ...base, count: 2, mult: 2 })).toBeNull()
    expect(setStars({ stage: 'bidding', key: '0-0' }, { ...base, count: 2 })).toBeNull()
  })
  it('уже сыгран трек — нельзя (звёзды не переезжают посреди раунда)', () => {
    expect(redrawStars({ played: ['0-0'], stage: 'done' }, { ...base, count: 2, mult: 2 })).toBeNull()
    expect(setStars({ played: ['0-0'], stage: 'done' }, { ...base, count: 2 })).toBeNull()
  })
  it('redraw: 0 пишет пустой набор — настройка раунда его не воскресит', () => {
    const n = redrawStars({}, { ...base, count: 0, mult: 2 })!
    expect(n.stars!.keys).toEqual([])
    expect(starsOn(n, 2, 'g1', 5)).toBe(false)
  })
  it('setStars: «+» сохраняет выбранные и добавляет новую', () => {
    const a = setStars({}, { ...base, count: 2, mult: 2 })!
    const b = setStars(a, { ...base, count: 3 })!
    expect(b.stars!.keys).toHaveLength(3)
    for (const k of a.stars!.keys) expect(b.stars!.keys).toContain(k)
  })
  it('setStars: «−» убирает одну из выбранных', () => {
    const a = setStars({}, { ...base, count: 3, mult: 2 })!
    const b = setStars(a, { ...base, count: 2 })!
    expect(b.stars!.keys).toHaveLength(2)
    for (const k of b.stars!.keys) expect(a.stars!.keys).toContain(k)
  })
  it('setStars: смена множителя не трогает набор', () => {
    const a = setStars({}, { ...base, count: 3, mult: 2 })!
    const b = setStars(a, { ...base, mult: 3 })!
    expect(b.stars!.keys).toEqual(a.stars!.keys)
    expect(b.stars!.mult).toBe(3)
  })
  it('setStars: ничего не изменилось — null (повторный клик, CAS-повтор)', () => {
    const a = setStars({}, { ...base, count: 3, mult: 2 })!
    expect(setStars(a, { ...base, count: 3, mult: 2 })).toBeNull()
    expect(setStars({}, { ...base, count: 0 })).toBeNull()
  })
  it('setStars: не больше числа плиток', () => {
    const a = setStars({}, { ...base, count: 99, mult: 2 })!
    expect(a.stars!.keys).toEqual(allKeys)
  })
})

describe('подпись', () => {
  it('склоняет «плитка»', () => {
    const mk = (n: number) => starsLabel({ round: 0, game: '', mult: 2, keys: allKeys.slice(0, n) })
    expect(mk(1)).toBe('★ ×2 · 1 плитка')
    expect(mk(2)).toBe('★ ×2 · 2 плитки')
    expect(mk(5)).toBe('★ ×2 · 5 плиток')
    expect(mk(11)).toBe('★ ×2 · 11 плиток')
    expect(mk(12)).toBe('★ ×2 · 12 плиток')
  })
})
