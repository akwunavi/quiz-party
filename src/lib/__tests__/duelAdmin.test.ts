// ═══ «Дуэль мелодий»: решения пульта (10.128) ═══
import { describe, it, expect } from 'vitest'
import type { Answer, DuelState } from '../../types/quiz'
import { duelBid, duelMatchOf, duelNext, duelOpenBids, duelPass, duelSetStart, duelStartAnswer, duelVerdict, newDuel } from '../duel'
import {
  DUEL_STEPS, duelAnswerRow, duelAnswerTime, duelBidChoices, duelBidControls, duelHasMore, duelNeedsHeal, duelLastBid, duelMain, duelOverrideTeams, duelStep,
} from '../duelAdmin'

const scope = { round: 3, game: 'g' }
const rng = () => 0.5
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }
const topic = (teams = ['a', 'b'], circles = 1) => ok(duelNext(newDuel(scope, teams, {}, circles, rng), rng))
const row = (team: string, over: Partial<Answer> = {}, track = 0): Answer => ({
  id: `r-${team}`, team_id: team, game_id: 'g', question_ref: `q-duel-3-${track}`, round_number: 3, answer_text: 'ответ', stake: null,
  is_correct: null, updated_at: 't', ...over,
})
function answering(): DuelState {
  let d = ok(duelOpenBids(topic())); const [x, y] = duelMatchOf(d)!.teams
  d = ok(duelPass(ok(duelBid(d, x, 4)), y))
  return ok(duelStartAnswer(ok(duelSetStart(d, 2)), '2030-01-01T00:00:10Z'))
}

describe('лента стадий', () => {
  it('пять сегментов, фаза по стадии (как ph() в макете)', () => {
    expect(DUEL_STEPS).toHaveLength(5)
    const m = (stage: DuelState['stage']) => duelStep({ stage })
    expect([m('idle'), m('topic'), m('bidding'), m('listen'), m('listen2'), m('answering'), m('answering2'), m('result'), m('done')])
      .toEqual([0, 0, 1, 2, 2, 3, 3, 4, 4])
  })
})

describe('главная кнопка', () => {
  it('по стадиям: старт → к торгу → закрыть торг → играет → ждём ответ → следующая пара / к итогам → завершить', () => {
    const idle = newDuel(scope, ['a', 'b'], {}, 2, rng)
    expect(duelMain(idle, 0, 10).kind).toBe('start')
    const t = topic(['a', 'b'], 2); expect(duelMain(t, 0, 10).kind).toBe('to_bids')
    let b = ok(duelOpenBids(t)); const [x, y] = duelMatchOf(b)!.teams
    b = ok(duelBid(b, x, 6))
    expect(duelMain(b, 0, 10)).toMatchObject({ kind: 'close_bids', live: false, team: x, sec: 6 })
    const l = ok(duelPass(b, y))
    expect(duelMain(l, 0, 10)).toMatchObject({ kind: 'playing', live: true, team: x, sec: 6 })
    const a = ok(duelStartAnswer(ok(duelSetStart(l, 1)), 'T'))
    expect(duelMain(a, 14, 10)).toMatchObject({ kind: 'waiting', live: true, team: x, sec: 14 })
    const miss = ok(duelVerdict(a, false))
    expect(duelMain(miss, 0, 12)).toMatchObject({ kind: 'playing', team: y, sec: 12 })
    const res = ok(duelVerdict(a, true))
    expect(duelMain(res, 0, 10).kind).toBe('next')               // circles = 2: круг ещё один
  })
  it('«следующая пара» только пока есть матчи; в конце — «к итогам», потом «завершить»', () => {
    const one = topic(['a', 'b'], 1)
    let b = ok(duelOpenBids(one)); const [x, y] = duelMatchOf(b)!.teams
    b = ok(duelPass(ok(duelBid(b, x, 4)), y))
    const res = ok(duelVerdict(ok(duelStartAnswer(ok(duelSetStart(b, 1)), 'T')), true))
    expect(duelHasMore(res)).toBe(false); expect(duelMain(res, 0, 10).kind).toBe('to_final')
    const two = { ...res, circles: 2 }
    expect(duelHasMore(two)).toBe(true); expect(duelMain(two, 0, 10).kind).toBe('next')
    expect(duelMain({ ...res, stage: 'done' }, 0, 10).kind).toBe('finish')
    // четыре команды: два матча в круге
    const four = ok(duelNext(newDuel(scope, ['a', 'b', 'c', 'd'], { a: 1, b: 2, c: 3, d: 4 }, 1, rng), rng))
    expect(duelHasMore({ ...four, stage: 'result' })).toBe(true)
    expect(duelHasMore({ ...four, stage: 'result', match: 1 })).toBe(false)
  })
})

describe('сетка ставок', () => {
  it('10…1, пока ставок нет — всё доступно; после ставки — только строго ниже', () => {
    expect(duelBidChoices({ bids: [] }).map(c => c.sec)).toEqual([10, 9, 8, 7, 6, 5, 4, 3, 2, 1])
    expect(duelBidChoices({ bids: [] }).every(c => c.allowed)).toBe(true)
    const c = duelBidChoices({ bids: [{ team: 'a', sec: 7 }] })
    expect(c.filter(x => x.allowed).map(x => x.sec)).toEqual([6, 5, 4, 3, 2, 1])
    expect(c.find(x => x.sec === 7)!.allowed).toBe(false); expect(c.find(x => x.sec === 10)!.allowed).toBe(false)
  })
  it('верхняя граница торга — из настроек раунда', () => {
    expect(duelBidChoices({ bids: [] }, 6).map(c => c.sec)).toEqual([6, 5, 4, 3, 2, 1])
  })
  it('пас нельзя до первой ставки; отмена — только когда есть что отменять; ход — по кругу', () => {
    const b0 = ok(duelOpenBids(topic())); const [x, y] = duelMatchOf(b0)!.teams
    expect(duelBidControls(b0)).toEqual({ team: x, canPass: false, canUndo: false })
    const b1 = ok(duelBid(b0, x, 5))
    expect(duelBidControls(b1)).toEqual({ team: y, canPass: true, canUndo: true })
    expect(duelLastBid(b1.bids)).toBe(5); expect(duelLastBid([])).toBeNull()
  })
  it('в тройке ходит третья после двух ставок', () => {
    let b = ok(duelOpenBids(topic(['a', 'b', 'c']))); const [x, y, z] = duelMatchOf(b)!.teams
    b = ok(duelBid(ok(duelBid(b, x, 8)), y, 6))
    expect(duelBidControls(b).team).toBe(z)
  })
})

describe('«всё-таки верно»', () => {
  it('вторая слушает: кнопка только у первой, и только если у неё ответ с вердиктом «неверно»', () => {
    const d = ok(duelVerdict(answering(), false)); const first = d.order![0]
    expect(duelOverrideTeams(d, [row(first, { is_correct: false })], 3)).toEqual([first])
    expect(duelOverrideTeams(d, [row(first, { is_correct: null })], 3)).toEqual([first])    // строка пришла ПОЗЖЕ хода (10.132) — вердикта в ней нет, а «всё-таки верно» нужно
    expect(duelOverrideTeams(d, [row(first, { is_correct: false, answer_text: '  ' })], 3)).toEqual([])   // ответа не было (пас по времени)
    expect(duelOverrideTeams(d, [], 3)).toEqual([])
    expect(duelOverrideTeams(d, [row(first, { is_correct: false }, 5)], 3)).toEqual([])      // строка другого трека
  })
  it('разбор: никто не взял очко — обе; очко у второй — кнопок нет (решение 5)', () => {
    const first = answering(); const [x, y] = first.order!
    const none = ok(duelVerdict(ok(duelVerdict(first, false)).stage === 'listen2'
      ? ok(duelStartAnswer(ok(duelVerdict(first, false)), 'T')) : first, false))
    expect(none.stage).toBe('result')
    const rows = [row(x, { is_correct: false }), row(y, { is_correct: false })]
    expect(duelOverrideTeams(none, rows, 3).sort()).toEqual([x, y].sort())
    const secondWon = ok(duelVerdict(ok(duelStartAnswer(ok(duelVerdict(first, false)), 'T')), true))
    expect(duelOverrideTeams(secondWon, rows, 3)).toEqual([])
    expect(duelOverrideTeams(first, rows, 3)).toEqual([])                                     // идёт ответ первой — это обычный ✓
  })
  it('paper: строки ответа нет (ответ вслух) — кнопка у каждой, у кого очка ещё нет', () => {
    const d = ok(duelVerdict(answering(), false)); const first = d.order![0]
    expect(duelOverrideTeams(d, [], 3, true)).toEqual([first])                                // вторая слушает — только первая
    expect(duelOverrideTeams(d, [], 3)).toEqual([])                                           // онлайн без строки — по-прежнему нет
    expect(duelOverrideTeams(d, [row(first, { is_correct: true })], 3, true)).toEqual([])
    const f = answering(); const [x, y] = f.order!
    const none = ok(duelVerdict(ok(duelStartAnswer(ok(duelVerdict(f, false)), 'T')), false))
    expect(duelOverrideTeams(none, [], 3, true).sort()).toEqual([x, y].sort())
    const secondWon = ok(duelVerdict(ok(duelStartAnswer(ok(duelVerdict(f, false)), 'T')), true))
    expect(duelOverrideTeams(secondWon, [], 3, true)).toEqual([])                             // решение 5
    expect(duelOverrideTeams(f, [], 3, true)).toEqual([])                                     // идёт ответ первой — обычный ✓
  })
  it('строка ответа команды ищется по раунду/треку', () => {
    expect(duelAnswerRow([row('a')], 3, 0, 'a')?.id).toBe('r-a')
    expect(duelAnswerRow([row('a')], 3, 1, 'a')).toBeUndefined()
    expect(duelAnswerRow([row('a')], 3, 0, null)).toBeUndefined()
  })
})

describe('время ответа', () => {
  const dl = '2030-01-01T00:00:30Z'            // дедлайн; ответ на 20 с → отрывок кончился в 00:00:10
  it('от конца отрывка до серверного accepted_at', () => {
    expect(duelAnswerTime({ accepted_at: '2030-01-01T00:00:16.200Z' }, dl, 20)).toBe(6.2)
  })
  it('нет данных, ответ до отрывка или слишком поздно — null', () => {
    expect(duelAnswerTime(undefined, dl, 20)).toBeNull()
    expect(duelAnswerTime({ accepted_at: undefined }, dl, 20)).toBeNull()
    expect(duelAnswerTime({ accepted_at: '2030-01-01T00:00:05Z' }, dl, 20)).toBeNull()
    expect(duelAnswerTime({ accepted_at: '2030-01-01T00:01:30Z' }, dl, 20)).toBeNull()
    expect(duelAnswerTime({ accepted_at: '2030-01-01T00:00:16Z' }, undefined, 20)).toBeNull()
  })
})

describe('починка вердикта (duelNeedsHeal)', () => {
  it('вердикт в состоянии есть, а в строке ответа нет → нужна; строка оценена или промах без строки → нет', () => {
    const d = ok(duelVerdict(answering(), true)); const first = d.order![0]
    const gs = { round_number: 3, game_id: 'g', melody: { duel: d } } as never
    expect(duelNeedsHeal(gs, [row(first)])).toBe(true)                      // строка без оценки
    expect(duelNeedsHeal(gs, [])).toBe(true)                                // ответ вслух: строки нет, а очко взято
    expect(duelNeedsHeal(gs, [row(first, { is_correct: true })])).toBe(false)
    const miss = ok(duelVerdict(ok(duelStartAnswer(ok(duelVerdict(answering(), false)), 'T')), false))
    expect(duelNeedsHeal({ round_number: 3, game_id: 'g', melody: { duel: miss } } as never, [])).toBe(false)
    expect(duelNeedsHeal({ round_number: 4, game_id: 'g', melody: { duel: d } } as never, [row(first)])).toBe(false)   // чужой раунд
  })
})

describe('треки раунда кончились (10.132)', () => {
  it('duelHasMore/duelMain: без следующего трека — «К итогам», а не «Следующая пара»', () => {
    const d = ok(duelVerdict(ok(duelStartAnswer(ok(duelVerdict(answering(), false)), 'T')), true))
    expect(d.stage).toBe('result')
    expect(duelHasMore({ ...d, circles: 3 })).toBe(true)
    expect(duelHasMore({ ...d, circles: 3 }, d.track + 1)).toBe(false)
    expect(duelMain({ ...d, circles: 3 }, 0, 10, d.track + 1).kind).toBe('to_final')
    expect(duelMain({ ...d, circles: 3 }, 0, 10, d.track + 2).kind).toBe('next')
  })
})
