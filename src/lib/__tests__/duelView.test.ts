// ═══ «Дуэль мелодий»: модель экрана проектора (10.127, этап 3) ═══
// Ожидания — словами макета: циферблат горит по числу секунд, у думающей команды «?», у второй попытки первая — «не угадала»,
// в разборе победитель с очками, проигравшая приглушена, а очки «в полёте» не прибавлены к счёту до приземления монеты.
import { describe, it, expect } from 'vitest'
import type { DuelState } from '../../types/quiz'
import { duelBid, duelNext, duelOpenBids, duelPass, duelSetStart, duelStartAnswer, duelVerdict, newDuel } from '../duel'
import { answerLeft, duelAnswerText, duelView } from '../duelView'

const A = 'a', B = 'b', C = 'c'
const rng = () => 0.5
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }
const scope = { round: 1, game: 'g' }

function bidding(teams = [A, B], scores: Record<string, number> = { a: 5, b: 9, c: 7 }): DuelState {
  return ok(duelOpenBids(ok(duelNext(newDuel(scope, teams, scores, 1, rng), rng))))
}
function played(): DuelState {            // первая играет 4 с
  let d = bidding()
  const [x, y] = d.schedule[0][0].teams
  d = ok(duelBid(d, x, 4)); d = ok(duelPass(d, y)); return ok(duelSetStart(d, 7))
}

describe('duelView: фазы', () => {
  it('idle/topic: циферблат без отрывка, команды первой пары, ставок нет', () => {
    const idle = newDuel(scope, [A, B], {}, 1, rng)
    const v = duelView(idle)
    expect(v.phase).toBe('idle'); expect(v.lit).toBe(0); expect(v.hand).toBeNull(); expect(v.num).toBeNull()
    expect(v.teams.map(t => t.id).sort()).toEqual([A, B])
    expect(duelView(ok(duelNext(idle, rng))).phase).toBe('topic')
  })
  it('торг: горит наименьшая ставка, ход у думающей — «?», прошлая ставка зачёркнута', () => {
    let d = bidding()
    const [x, y] = d.schedule[0][0].teams
    expect(duelView(d).lit).toBe(10)                     // без ставок — вся шкала (верхняя граница торга)
    expect(duelView(d).teams.find(t => t.thinking)!.id).toBe(x)
    d = ok(duelBid(d, x, 7)); d = ok(duelBid(d, y, 5)); d = ok(duelBid(d, x, 3))
    const v = duelView(d)
    expect([v.phase, v.lit, v.hand, v.num, v.holder]).toEqual(['bidding', 3, 3, 3, x])
    const tx = v.teams.find(t => t.id === x)!, ty = v.teams.find(t => t.id === y)!
    expect([tx.bid, tx.was, tx.thinking]).toEqual([3, null, false])
    expect([ty.bid, ty.was, ty.thinking]).toEqual([5, 5, true])         // y ходит: её прошлая ставка 5 — рядом с «? с» зачёркнутая; у ходившей x — нет
    expect(duelView(ok(duelBid(bidding(), x, 7)), undefined).teams.find(t => t.id === y)!.thinking).toBe(true)
  })
  it('«пас» — отдельный признак команды, ставки нет', () => {
    let d = bidding(); const [x, y] = d.schedule[0][0].teams
    d = ok(duelBid(d, x, 6)); d = ok(duelPass(d, y))
    const v = duelView(d)                                  // торг закончен: играет x на 6
    expect(v.teams.find(t => t.id === y)).toMatchObject({ passed: true, bid: null })
    expect([v.phase, v.lit, v.playSec, v.actor]).toEqual(['play', 6, 6, x])
  })
  it('вторая команда: отрывок secondListenSec с той же точки, у первой уже «не угадала»', () => {
    const a = ok(duelStartAnswer(played(), 'T'))
    const first = a.order![0]
    const l2 = ok(duelVerdict(a, false))
    const v = duelView(l2, { secondListenSec: 10, maxBidSec: 10 })
    expect([v.phase, v.second, v.playSec, v.lit]).toEqual(['play', true, 10, 10])
    expect(v.teams.find(t => t.id === first)!.res).toBe('bad')
    expect(v.actor).toBe(a.order![1])
    const ans2 = duelView(ok(duelStartAnswer(l2, 'T2')))
    expect([ans2.phase, ans2.second, ans2.actor]).toEqual(['answer', true, a.order![1]])
  })
  it('ответ: циферблат без долей (кольцо времени), число секунд приходит из таймера, не из состояния', () => {
    const v = duelView(ok(duelStartAnswer(played(), 'T')))
    expect([v.phase, v.num, v.playSec]).toEqual(['answer', null, null])
  })
})

describe('duelView: разбор', () => {
  const resultOf = (correct: boolean, second = false) => {
    let d = ok(duelStartAnswer(played(), 'T'))
    if (second) { d = ok(duelStartAnswer(ok(duelVerdict(d, false)), 'T2')) }
    return ok(duelVerdict(d, correct))
  }
  it('первая верно: победитель, 2 очка, проигравшая приглушена', () => {
    const d = resultOf(true); const v = duelView(d)
    const w = d.order![0], l = d.order![1]
    expect([v.phase, v.winner, v.winPts]).toEqual(['result', w, 2])
    expect(v.teams.find(t => t.id === w)).toMatchObject({ res: 'ok', gain: 2, dim: false })
    expect(v.teams.find(t => t.id === l)).toMatchObject({ dim: true })
  })
  it('вторая верно — 1 очко; первая «не угадала»', () => {
    const d = resultOf(true, true); const v = duelView(d)
    expect([v.winner, v.winPts]).toEqual([d.order![1], 1])
    expect(v.teams.find(t => t.id === d.order![0])!.res).toBe('bad')
  })
  it('никто не угадал: победителя нет, обе «не угадала», приглушённых нет', () => {
    const v = duelView(resultOf(false, true))
    expect(v.winner).toBeNull(); expect(v.teams.map(t => t.res)).toEqual(['bad', 'bad']); expect(v.teams.some(t => t.dim)).toBe(false)
  })
  it('счёт: баллы на начало раунда + очки дуэлей; «в полёте» — без очков текущего матча', () => {
    const d = resultOf(true); const w = d.order![0]
    const base = d.startScores[w]
    expect(duelView(d).teams.find(t => t.id === w)!.pts).toBe(base + 2)
    expect(duelView(d, undefined, true).teams.find(t => t.id === w)!.pts).toBe(base)
    expect(duelView(d, undefined, true).teams.find(t => t.id !== w)!.pts).toBe(d.startScores[d.order![1]])
  })
  it('пока матч не закончен, `pending` на счёт не влияет', () => {
    const d = bidding(); const a = duelView(d, undefined, true), b = duelView(d)
    expect(a.teams.map(t => t.pts)).toEqual(b.teams.map(t => t.pts))
  })
})

describe('duelView: тройка и настройки', () => {
  it('тройка: три команды, ходит одна', () => {
    const d = bidding([A, B, C], { a: 1, b: 2, c: 3 })
    const v = duelView(d)
    expect(v.teams).toHaveLength(3); expect(v.teams.filter(t => t.thinking)).toHaveLength(1)
  })
  it('число долей = верхняя граница торга; отрывок второй не выходит за шкалу', () => {
    expect(duelView(bidding(), { maxBidSec: 6 }).segs).toBe(6)
    expect(duelView(bidding(), { maxBidSec: 6 }).lit).toBe(6)
    const l2 = ok(duelVerdict(ok(duelStartAnswer(played(), 'T')), false))
    expect(duelView(l2, { maxBidSec: 6, secondListenSec: 10 }).lit).toBe(6)
  })
})

describe('answerLeft / duelAnswerText', () => {
  const dl = new Date(100_000).toISOString()
  it('секунды округляются вверх, доля остатка; после дедлайна — 0; нет дедлайна — 0', () => {
    expect(answerLeft(dl, 100_000 - 20_000, 20)).toEqual({ left: 20, frac: 1 })
    expect(answerLeft(dl, 100_000 - 4_100, 20)).toMatchObject({ left: 5 })
    expect(answerLeft(dl, 100_000 - 5_000, 20).frac).toBeCloseTo(0.25)
    expect(answerLeft(dl, 100_001, 20)).toEqual({ left: 0, frac: 0 })
    expect(answerLeft(undefined, 1, 20)).toEqual({ left: 0, frac: 0 })
    expect(answerLeft(dl, 0, 20).frac).toBe(1)           // давно до начала — не больше 1
  })
  it('ответ на показ: display (строка/список), иначе correct; без accept', () => {
    expect(duelAnswerText({ mode: 'free_text', display: 'Три белых коня', correct: 'x' })).toBe('Три белых коня')
    expect(duelAnswerText({ mode: 'free_text', display: ['А', 'Б'], correct: 'x' })).toBe('А / Б')
    expect(duelAnswerText({ mode: 'free_text', display: '', correct: ' Земфира ' })).toBe('Земфира')
    expect(duelAnswerText(undefined)).toBe('')
  })
})

