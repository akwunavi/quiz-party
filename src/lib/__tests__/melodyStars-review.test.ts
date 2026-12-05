// Ревью 10.88: «верно» из общего разбора на звёздной плитке; звёзды до первого трека; одна формула очков.
import { describe, it, expect } from 'vitest'
import { starStakeOnMark, withStarsOnStart, ensureStars } from '../melodyStars'
import { melodySpin, melodyPoints } from '../melody'
import { scoreMelody, melodyPointsFor } from '../scoring'
import type { MelodyState } from '../../types/quiz'

const stars = (mult: 2 | 3, keys: string[]): MelodyState => ({ stars: { round: 1, game: 'g', mult, keys } })
const mark = (ref: string, m: MelodyState, o: { stake?: number | null; bid?: number | null } = {}) =>
  starStakeOnMark({ ref, stake: o.stake ?? null, bidSeconds: o.bid ?? null, melody: m, round: 1, game: 'g' })

describe('starStakeOnMark: отметка «верно» из общего разбора', () => {
  it('звёздная плитка ×2, ставка 3 с → в stake 4; scoreMelody с этим stake даёт ×2, без него — ×1', () => {
    const m = stars(2, ['0-1'])
    const stake = mark('q-mel-0-1', m, { bid: 3 })
    expect(stake).toBe(4)
    expect(scoreMelody([{ questionIndex: 0, isCorrect: true, stake, bidSeconds: 3 }])).toBe(4)
    expect(scoreMelody([{ questionIndex: 0, isCorrect: true, stake: null, bidSeconds: 3 }])).toBe(2)   // то, что было до правки
  })
  it('×3 и ставка 8 с → 3', () => { expect(mark('q-mel-2-0', stars(3, ['2-0']), { bid: 8 })).toBe(3) })
  it('без ставки заявки (null) — как у scoreMelody: 1 балл × множитель', () => {
    expect(mark('q-mel-0-1', stars(2, ['0-1']))).toBe(2 * melodyPointsFor(null))
  })
  it('обычная плитка, чужой раунд/игра, не трек, строка заявки, уже есть stake — ничего не дописываем', () => {
    const m = stars(2, ['0-1'])
    expect(mark('q-mel-0-0', m, { bid: 3 })).toBeNull()
    expect(starStakeOnMark({ ref: 'q-mel-0-1', stake: null, bidSeconds: 3, melody: m, round: 2, game: 'g' })).toBeNull()
    expect(starStakeOnMark({ ref: 'q-mel-0-1', stake: null, bidSeconds: 3, melody: m, round: 1, game: 'other' })).toBeNull()
    expect(mark('q-abc', m)).toBeNull()
    expect(mark('q-mel-0-1-bid', m)).toBeNull()
    expect(mark('q-mel-0-1', m, { stake: 4 })).toBeNull()          // повтор не пересчитывает уже умноженное
  })
})

describe('withStarsOnStart: старт раньше первой записи звёзд', () => {
  const all = ['0-0', '0-1', '1-0', '1-1']
  const o = { round: 1, game: 'g', allKeys: all, count: 2, mult: 3 }
  it('дописывает звёзды в ту же запись, что и рулетку', () => {
    const cur: MelodyState = {}
    const next = withStarsOnStart(cur, melodySpin(cur, '0-0', 4, 5, 30), o)!
    expect(next.stage).toBe('spinning')
    expect(next.stars?.count).toBe(2)          // с 10.91 набор не выбирается заранее
    expect(next.stars?.keys).toEqual([])
    expect(next.stars?.mult).toBe(3)
  })
  it('уже записанные звёзды не трогает; null остаётся null; 0 звёзд — ничего', () => {
    const cur = stars(2, ['1-1'])
    const spun = melodySpin(cur, '0-0', 4, 5, 30)
    expect(withStarsOnStart({ ...cur, stars: { round: 1, game: 'g', mult: 2, keys: ['1-1'] } }, spun, o)!.stars).toEqual(cur.stars)
    expect(withStarsOnStart({}, null, o)).toBeNull()
    expect(withStarsOnStart({}, melodySpin({}, '0-0', 4, 5, 30), { ...o, count: 0 })!.stars).toBeUndefined()
  })
  it('повторный ensureStars после старта (хук) ничего не перетирает', () => {
    const next = withStarsOnStart({}, melodySpin({}, '0-0', 4, 5, 30), o)!
    expect(ensureStars(next, o)).toBeNull()
  })
})

describe('одна формула очков', () => {
  it('melodyPoints(bid, true) совпадает с melodyPointsFor для всех секунд 1…10', () => {
    for (let s = 1; s <= 10; s++) expect(melodyPoints(s, true)).toBe(melodyPointsFor(s))
  })
})

describe('teamAnswerCounts: служебные q-adjust-stk-* не считаются ответами', () => {
  it('маркеры штрафа пропускаются, заявки не требуют оценки', async () => {
    const { teamAnswerCounts } = await import('../stakesPenalty')
    const rows = [
      { team_id: 't', question_ref: 'q-1', is_correct: true },
      { team_id: 't', question_ref: 'q-2', is_correct: null },
      { team_id: 't', question_ref: 'q-mel-0-0-bid', is_correct: null },
      { team_id: 't', question_ref: 'q-adjust-stk-1', is_correct: null },
      { team_id: 't', question_ref: 'q-adjust-stkoff-1', is_correct: true },
      { team_id: 'x', question_ref: 'q-3', is_correct: null },
    ]
    expect(teamAnswerCounts(rows, 't')).toEqual({ total: 3, graded: 1, pending: 1 })
  })
})
