import { describe, it, expect } from 'vitest'
import {
  duelActiveTeam, duelAnswerRows, duelBid, duelCloseBids, duelMatchOf, duelNext, duelOf, duelOpenBids, duelPass, duelRowRef,
  duelSetOver, duelSetStart, duelSettingsOf, duelStartAnswer, duelTurnTeam, duelVerdict, newDuel,
} from '../duel'
import type { DuelState, MelodyState } from '../../types/quiz'

const scope = { round: 2, game: 'g1' }
const rng = () => 0.5
const mk = (teams: string[], start: Record<string, number> = {}, circles = 1) => newDuel(scope, teams, start, circles, rng)
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }

/** торг A 5 → B пас → итог: играет A */
function toListen(d: DuelState): DuelState {
  let s = ok(duelNext(d, rng))
  s = ok(duelOpenBids(s))
  const [a, b] = duelMatchOf(s)!.teams
  s = ok(duelBid(s, a, 5))
  return ok(duelPass(s, b))
}

describe('duelOf: привязка к раунду и игре', () => {
  const d = mk(['a', 'b'])
  it('свой раунд и игра — состояние', () => {
    expect(duelOf({ duel: d } as MelodyState, scope)).toBe(d)
  })
  it('чужой раунд, чужая игра, нет мешка или нет duel — null', () => {
    expect(duelOf({ duel: d } as MelodyState, { round: 3, game: 'g1' })).toBeNull()
    expect(duelOf({ duel: d } as MelodyState, { round: 2, game: 'g2' })).toBeNull()
    expect(duelOf({} as MelodyState, scope)).toBeNull()
    expect(duelOf(undefined, scope)).toBeNull()
  })
  it('запись без round/game (старая) — не своя', () => {
    expect(duelOf({ duel: { ...d, round: undefined, game: undefined } } as MelodyState, scope)).toBeNull()
  })
})

describe('матч пары: переходы', () => {
  it('новое состояние: idle, спланирован первый круг, начинает команда с меньшими баллами', () => {
    const d = mk(['a', 'b'], { a: 10, b: 3 })
    expect(d.stage).toBe('idle')
    expect(duelMatchOf(d)!.teams).toEqual(['b', 'a'])
  })
  it('идеальный путь: торг → слушает победитель → верно = 2 очка', () => {
    const l = toListen(mk(['a', 'b']))
    expect(l.stage).toBe('listen')
    expect(l.win).toEqual({ team: duelMatchOf(l)!.teams[0], sec: 5 })
    expect(duelActiveTeam(l)).toBe(l.win!.team)
    const a = ok(duelStartAnswer(l, 'T'))
    expect(a.stage).toBe('answering')
    const r = ok(duelVerdict(a, true))
    expect(r.stage).toBe('result')
    expect(r.pts[l.win!.team]).toBe(2)
    expect(r.done[0].res.find(x => x.team === l.win!.team)).toMatchObject({ pts: 2, correct: true })
    expect(r.done[0].res.find(x => x.team !== l.win!.team)).toMatchObject({ pts: 0, correct: null })
  })
  it('первая не угадала — вторая слушает с той же точки и получает 1 очко', () => {
    let l = toListen(mk(['a', 'b']))
    l = ok(duelSetStart(l, 37))
    const first = l.win!.team
    let s = ok(duelVerdict(ok(duelStartAnswer(l, 'T')), false))
    expect(s.stage).toBe('listen2')
    expect(s.startSec).toBe(37)
    expect(duelActiveTeam(s)).toBe(s.order![1])
    s = ok(duelVerdict(ok(duelStartAnswer(s, 'T2')), true))
    expect(s.stage).toBe('result')
    expect(s.pts[first]).toBe(0)
    expect(s.pts[s.order![1]]).toBe(1)
  })
  it('обе не угадали — 0:0, а неверный ответ ничего не отнимает', () => {
    const l = toListen(mk(['a', 'b']))
    let s = ok(duelVerdict(ok(duelStartAnswer(l, 'T')), false))
    s = ok(duelVerdict(ok(duelStartAnswer(s, 'T')), false))
    expect(s.stage).toBe('result')
    expect(Object.values(s.pts)).toEqual([0, 0])
  })
  it('точка старта выбирается один раз', () => {
    const l = ok(duelSetStart(toListen(mk(['a', 'b'])), 12))
    expect(duelSetStart(l, 30)).toBeNull()
    expect(duelSetStart(toListen(mk(['a', 'b'])), -1)).toBeNull()
  })
  it('«Пас» до первой ставки не принимается', () => {
    const s = ok(duelOpenBids(ok(duelNext(mk(['a', 'b']), rng))))
    expect(duelPass(s, duelTurnTeam(s)!)).toBeNull()
  })
})

describe('идемпотентность: повтор перехода возвращает null', () => {
  it('повторное открытие торга, повторная ставка, повторный вердикт', () => {
    const t = ok(duelNext(mk(['a', 'b']), rng))
    const bid = ok(duelOpenBids(t))
    expect(duelOpenBids(bid)).toBeNull()
    const [a, b] = duelMatchOf(bid)!.teams
    const l = ok(duelPass(ok(duelBid(bid, a, 4)), b))
    expect(duelBid(l, a, 3)).toBeNull()
    expect(duelPass(l, b)).toBeNull()
    const ans = ok(duelStartAnswer(l, 'T'))
    expect(duelStartAnswer(ans, 'T')).toBeNull()
    const res = ok(duelVerdict(ans, true))
    expect(duelVerdict(res, true)).toBeNull()
    expect(duelVerdict(res, false)).toBeNull()
    expect(duelNext(ok(duelNext(res, rng)), rng)).toBeNull()
  })
  it('вердикт чужой команде/ушедшему ходу не пишется («откуда жали»)', () => {
    const ans = ok(duelStartAnswer(toListen(mk(['a', 'b'])), 'T'))
    const other = ans.order![1]
    expect(duelVerdict(ans, true, other)).toBeNull()
    expect(duelVerdict(ans, true, ans.order![0])).not.toBeNull()
  })
  it('вердикт в стадии торга/прослушивания игнорируется', () => {
    const l = toListen(mk(['a', 'b']))
    expect(duelVerdict(l, true)).toBeNull()
    expect(duelVerdict(ok(duelOpenBids(ok(duelNext(mk(['a', 'b']), rng)))), true)).toBeNull()
  })
})

describe('тройка и круги', () => {
  it('тройка: победитель торга 2, продержавшаяся дольше 1, третья 0 и не играет', () => {
    let s = ok(duelOpenBids(ok(duelNext(mk(['a', 'b', 'c']), rng))))
    const [x, y, z] = duelMatchOf(s)!.teams
    s = ok(duelBid(s, x, 5)); s = ok(duelPass(s, y)); s = ok(duelPass(s, z))
    expect(s.order).toEqual([x, z, y])
    s = ok(duelVerdict(ok(duelStartAnswer(s, 'T')), false))
    s = ok(duelVerdict(ok(duelStartAnswer(s, 'T')), true))
    expect(s.pts).toEqual({ [x]: 0, [z]: 1, [y]: 0 })
    expect(s.done[0].res).toHaveLength(3)
    expect(s.done[0].res.find(r => r.team === y)).toMatchObject({ pts: 0, correct: null })
  })
  it('два круга при четырёх командах: после первого круга второй планируется по очкам раунда', () => {
    let d = mk(['a', 'b', 'c', 'd'], { a: 4, b: 3, c: 2, d: 1 }, 2)
    const played: string[][] = []
    for (let i = 0; i < 4; i++) {
      d = ok(duelNext(d, rng))
      expect(d.stage).toBe('topic')
      played.push([...duelMatchOf(d)!.teams].sort())
      d = ok(duelOpenBids(d))
      const [p, q] = duelMatchOf(d)!.teams
      d = ok(duelPass(ok(duelBid(d, p, 3)), q))
      // победитель торга всегда отвечает верно — значит выигрывают те, кто торговался первым в паре
      d = ok(duelVerdict(ok(duelStartAnswer(d, 'T')), true))
      expect(d.stage).toBe('result')
    }
    expect(d.schedule).toHaveLength(2)
    expect(played.slice(0, 2).sort()).toEqual([['a', 'b'], ['c', 'd']])
    // второй круг без повтора соперников
    expect(played.slice(2).map(p => p.join())).not.toContain(played[0].join())
    expect(played.slice(2).map(p => p.join())).not.toContain(played[1].join())
    d = ok(duelNext(d, rng))
    expect(d.stage).toBe('done')
    expect(d.done).toHaveLength(4)
    expect(duelNext(d, rng)).toBeNull()
  })
  it('сквозной номер трека растёт на матч', () => {
    let d = ok(duelNext(mk(['a', 'b', 'c', 'd'], {}, 1), rng))
    expect(d.track).toBe(0)
    d = ok(duelOpenBids(d))
    const [p, q] = duelMatchOf(d)!.teams
    d = ok(duelVerdict(ok(duelStartAnswer(ok(duelPass(ok(duelBid(d, p, 2)), q)), 'T')), true))
    expect(ok(duelNext(d, rng)).track).toBe(1)
  })
})

describe('строки для подсчёта и настройки', () => {
  it('duelAnswerRows: по строке на отвечавшую команду, ключ q-duel-<раунд>-<трек>', () => {
    const l = toListen(mk(['a', 'b']))
    const first = l.win!.team
    let s = ok(duelVerdict(ok(duelStartAnswer(l, 'T')), false))
    s = ok(duelVerdict(ok(duelStartAnswer(s, 'T')), true))
    const rows = duelAnswerRows(s, 2)
    expect(rows).toEqual([
      { question_ref: duelRowRef(2, 0), team: first, is_correct: false, stake: 0 },
      { question_ref: duelRowRef(2, 0), team: s.order![1], is_correct: true, stake: 1 },
    ])
  })
  it('duelSettingsOf: значения по умолчанию и зажим', () => {
    expect(duelSettingsOf(undefined)).toMatchObject({ secondListenSec: 10, maxBidSec: 10, circles: 1 })
    expect(duelSettingsOf({ secondListenSec: 999, circles: 0, maxBidSec: 'x' })).toMatchObject({ secondListenSec: 60, circles: 1, maxBidSec: 10 })
  })
  it('duelSettingsOf: время на ответ — по умолчанию и минимум 20 с (10.127)', () => {
    expect(duelSettingsOf(undefined).answerSec).toBe(20)
    expect(duelSettingsOf({ answerSec: 5 }).answerSec).toBe(20)
    expect(duelSettingsOf({ answerSec: 0 }).answerSec).toBe(20)
    expect(duelSettingsOf({ answerSec: 'x' }).answerSec).toBe(20)
    expect(duelSettingsOf({ answerSec: 45 }).answerSec).toBe(45)
    expect(duelSettingsOf({ answerSec: 29.6 }).answerSec).toBe(30)
    expect(duelSettingsOf({ answerSec: 99999 }).answerSec).toBe(300)
  })
})

describe('пульт (10.128): закрыть торг и настройки на игре', () => {
  const bidding = (teams: string[]) => ok(duelOpenBids(ok(duelNext(mk(teams, { a: 1, b: 2, c: 3 }), rng))))
  it('закрыть торг пары: после ставки второй пасует сам, играет держатель', () => {
    const s = bidding(['a', 'b'])
    const [x, y] = duelMatchOf(s)!.teams
    const c = ok(duelCloseBids(ok(duelBid(s, x, 7))))
    expect(c.stage).toBe('listen'); expect(c.win).toEqual({ team: x, sec: 7 }); expect(c.order).toEqual([x, y])
  })
  it('закрыть торг тройки: пасуют по очереди хода, порядок ответов — по пасам', () => {
    let s = bidding(['a', 'b', 'c'])
    const [x, y, z] = duelMatchOf(s)!.teams
    s = ok(duelBid(s, x, 9)); s = ok(duelBid(s, y, 5))
    const c = ok(duelCloseBids(s))
    expect(c.win).toEqual({ team: y, sec: 5 }); expect(c.order![0]).toBe(y)
    expect(c.order!.slice(1).sort()).toEqual([x, z].sort())
  })
  it('без ставок, не в торге и уже закрытый торг — null', () => {
    expect(duelCloseBids(bidding(['a', 'b']))).toBeNull()
    expect(duelCloseBids(mk(['a', 'b']))).toBeNull()
    expect(duelCloseBids(toListen(mk(['a', 'b'])))).toBeNull()
  })
  it('duelSetOver: на теме пишется (минимум 20 с, потолок 300), повтор того же — null, на торге — null', () => {
    const t = ok(duelNext(mk(['a', 'b']), rng))
    expect(ok(duelSetOver(t, { answerSec: 5 })).over).toEqual({ answerSec: 20 })
    expect(ok(duelSetOver(t, { answerSec: 999 })).over).toEqual({ answerSec: 300 })
    const s = ok(duelSetOver(t, { answerSec: 40, bidMode: 'phones' }))
    expect(duelSetOver(s, { answerSec: 40 })).toBeNull()
    expect(duelSetOver(s, { bidMode: 'phones' })).toBeNull()
    expect(ok(duelSetOver(s, { bidMode: 'voice' })).over).toEqual({ answerSec: 40, bidMode: 'voice' })
    expect(duelSetOver(ok(duelOpenBids(s)), { answerSec: 50 })).toBeNull()
  })
  it('настройки на игре сильнее настроек раунда и переживают следующий матч', () => {
    expect(duelSettingsOf({ answerSec: 25, bidMode: 'voice' }, { answerSec: 45, bidMode: 'phones' })).toMatchObject({ answerSec: 45, bidMode: 'phones' })
    expect(duelSettingsOf({ answerSec: 25 }, undefined).answerSec).toBe(25)
    expect(duelSettingsOf({ answerSec: 25 }, {}).answerSec).toBe(25)
    const t = ok(duelSetOver(ok(duelNext(mk(['a', 'b'], {}, 2), rng)), { answerSec: 35 }))
    let s = ok(duelOpenBids(t)); const [x, y] = duelMatchOf(s)!.teams
    s = ok(duelPass(ok(duelBid(s, x, 5)), y))
    s = ok(duelVerdict(ok(duelStartAnswer(ok(duelSetStart(s, 3)), 'T')), true))
    expect(ok(duelNext(s, rng)).over).toEqual({ answerSec: 35 })
  })
})

describe('duelSettingsOf: paper (этап 7)', () => {
  it('на бумаге торг всегда вслух — и из настроек раунда, и из переопределения на игре', async () => {
    const { duelSettingsOf } = await import('../duel')
    expect(duelSettingsOf({ bidMode: 'phones' }).bidMode).toBe('phones')
    expect(duelSettingsOf({ bidMode: 'phones' }, { bidMode: 'phones' }, true).bidMode).toBe('voice')
    expect(duelSettingsOf({}, undefined, true).bidMode).toBe('voice')
    expect(duelSettingsOf({ answerSec: 45 }, undefined, true).answerSec).toBe(45)
  })
})

describe('10.132: конец треков, аварийное завершение, отменённые ставки', () => {
  const mk = async () => {
    const m = await import('../duel')
    const rng = () => 0.5
    return { m, rng, d0: m.newDuel({ round: 1, game: 'g' }, ['a', 'b'], {}, 2, rng) }
  }
  it('duelNext: нет трека с таким номером → done (не зависание на отрывке)', async () => {
    const { m, rng, d0 } = await mk()
    expect(m.duelNext(d0, rng, 0)!.stage).toBe('done')                         // пустой раунд
    const t0 = m.duelNext(d0, rng, 1)!; expect(t0.stage).toBe('topic')         // один трек — первый матч есть
    const res = { ...t0, stage: 'result' as const }
    expect(m.duelNext(res, rng, 1)!.stage).toBe('done')                        // второго трека нет, хотя круг 2 есть
    expect(m.duelNext(res, rng, 2)!.stage).toBe('topic')
    expect(m.duelNext(res, rng)!.stage).toBe('topic')                          // без числа треков — как раньше
  })
  it('duelEnd: из любой стадии → done; повтор — null; очки сыгранного остаются', async () => {
    const { m, rng, d0 } = await mk()
    const l = { ...m.duelNext(d0, rng)!, stage: 'listen' as const, pts: { a: 2, b: 0 } }
    const e = m.duelEnd(l)!; expect(e.stage).toBe('done'); expect(e.pts).toEqual({ a: 2, b: 0 }); expect(e.deadline).toBeUndefined()
    expect(m.duelEnd(e)).toBeNull()
  })
  it('отменённая ставка с телефона не применяется повторно; новая (позже отмены) — применяется', async () => {
    const { m, rng, d0 } = await mk()
    let d = m.duelOpenBids(m.duelNext(d0, rng)!)!
    const [x] = m.duelMatchOf(d)!.teams
    d = m.duelFoldBids(d, [{ team_id: x, question_ref: m.duelBidRef(1, d.track), answer_text: '6', updated_at: '2026-01-01T10:00:00Z' }], 1)!
    expect(d.bids).toHaveLength(1)
    const u = m.duelUndoBid(d, '2026-01-01T10:00:05Z')!
    expect(u.voided).toHaveLength(1); expect(u.bids).toHaveLength(0)
    const stale = [{ team_id: x, question_ref: m.duelBidRef(1, d.track), answer_text: '6', updated_at: '2026-01-01T10:00:00Z' }]
    expect(m.duelFoldBids(u, stale, 1)).toBeNull()                              // устаревший опрос
    expect(m.duelFoldBids(u, [{ ...stale[0], updated_at: '2026-01-01T10:00:09Z' }], 1)!.bids).toHaveLength(1)   // команда поставила заново
    expect(m.duelFoldBids(u, [{ ...stale[0], answer_text: '5' }], 1)!.bids[0].sec).toBe(5)                      // другая ставка — не отменённая
  })
})
