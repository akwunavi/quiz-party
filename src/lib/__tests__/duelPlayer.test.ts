// ═══ «Дуэль мелодий»: решения экрана ТЕЛЕФОНА (10.129) ═══
import { describe, it, expect } from 'vitest'
import type { DuelState } from '../../types/quiz'
import {
  duelBid, duelFoldBids, duelMatchOf, duelNext, duelOpenBids, duelPass, duelSetStart, duelStartAnswer, duelVerdict, newDuel,
} from '../duel'
import {
  DUEL_DRAFT_LS, duelAnswerPending, duelAutoSubmit, duelBidProblem, duelBidRow, duelBidRowValid, duelBidSubmitted, duelDraftKey, duelMyAnswer,
  duelMyBidText, duelPhoneGrid, duelPlayerResult, duelPlayerScreen, readDuelDraft, writeDuelDraft, type DuelPlayerInput,
} from '../duelPlayer'

const scope = { round: 3, game: 'g' }
const rng = () => 0.5
const ok = <T,>(v: T | null): T => { expect(v).not.toBeNull(); return v as T }
const topic = (teams = ['a', 'b']) => ok(duelNext(newDuel(scope, teams, {}, 1, rng), rng))
const bidding = (teams = ['a', 'b']) => ok(duelOpenBids(topic(teams)))
const listening = () => {                       // a: 4 с, b: пас → играет a (order [a, b])
  const d = bidding(); const [x, y] = duelMatchOf(d)!.teams
  return ok(duelPass(ok(duelBid(d, x, 4)), y))
}
const answering2 = () => ok(duelStartAnswer(ok(duelVerdict(answering(), false)), '2030-01-01T00:00:40Z'))
const answering = () => ok(duelStartAnswer(ok(duelSetStart(listening(), 2)), '2030-01-01T00:00:20Z'))
const base = (d: DuelState | null, team: string, over: Partial<DuelPlayerInput> = {}): DuelPlayerInput =>
  ({ d, team, phones: false, bidSubmitted: false, answerSent: false, left: 12, ...over })
const kind = (i: DuelPlayerInput) => duelPlayerScreen(i).kind

describe('экран телефона по стадиям', () => {
  it('нет состояния/idle — ожидание, done — итог', () => {
    expect(kind(base(null, 'a'))).toBe('wait')
    expect(kind(base(newDuel(scope, ['a', 'b'], {}, 1, rng), 'a'))).toBe('wait')
    expect(kind(base({ ...topic(), stage: 'done' }, 'a'))).toBe('done')
  })
  it('не моя пара — «spect» на любой стадии матча, моя — свои экраны', () => {
    const d = topic(['a', 'b', 'c', 'd'])                       // первый круг 4+: две пары, играет первая
    const m = duelMatchOf(d)!.teams; const other = ['a', 'b', 'c', 'd'].find(t => !m.includes(t))!
    expect(kind(base(d, other))).toBe('spect')
    expect(kind(base(d, m[0]))).toBe('topic')
    expect(kind(base(ok(duelOpenBids(d)), other))).toBe('spect')
    const l = ok(duelPass(ok(duelBid(ok(duelOpenBids(d)), m[0], 3)), m[1]))
    expect(kind(base(l, other))).toBe('spect')
  })
  it('торг вслух — только «ваш ход» без кнопок, с телефонов — сетка / принято / ход соперника', () => {
    const d = bidding(); const [x, y] = duelMatchOf(d)!.teams
    expect(kind(base(d, x))).toBe('bid_voice')
    expect(kind(base(d, y))).toBe('bid_voice')
    expect(kind(base(d, x, { phones: true }))).toBe('bid_turn')
    expect(kind(base(d, y, { phones: true }))).toBe('bid_wait')
    expect(kind(base(d, x, { phones: true, bidSubmitted: true }))).toBe('bid_sent')
    const after = ok(duelBid(d, x, 7))                                       // ставка свёрнута, ход y
    expect(kind(base(after, x, { phones: true }))).toBe('bid_sent')           // у x есть ставка — «принята»
    expect(kind(base(after, y, { phones: true }))).toBe('bid_turn')
  })
  it('отрывок: «listen» у обеих команд пары, цвет — у играющей', () => {
    const d = listening(); const [x, y] = d.order!
    expect(duelPlayerScreen(base(d, x))).toMatchObject({ kind: 'listen', actor: x, mine: true })
    expect(duelPlayerScreen(base(d, y))).toMatchObject({ kind: 'listen', actor: x })
  })
  it('ответ: у отвечающей — поле, потом «принят»/«время вышло»; у соперника — ожидание', () => {
    const d = answering(); const [x, y] = d.order!
    expect(kind(base(d, x))).toBe('answer')
    expect(kind(base(d, x, { answerSent: true }))).toBe('answer_sent')
    expect(kind(base(d, x, { left: 0 }))).toBe('answer_late')
    expect(kind(base(d, x, { left: 0, answerSent: true }))).toBe('answer_sent')   // набранное ушло на нуле — «принят», не «вышло»
    expect(kind(base(d, y))).toBe('answer_wait')
  })
  it('первая не угадала: вторая слушает/отвечает, первая видит «не угадали»', () => {
    const miss = ok(duelVerdict(answering(), false)); const [x, y] = miss.order!
    expect(miss.stage).toBe('listen2')
    expect(kind(base(miss, x))).toBe('missed')
    expect(kind(base(miss, y))).toBe('listen')
    const a2 = ok(duelStartAnswer(miss, '2030-01-01T00:00:40Z'))
    expect(kind(base(a2, x))).toBe('missed')
    expect(kind(base(a2, y))).toBe('answer')
  })
  it('тройка: третья команда в матче, но не играет — слушает и ждёт как соперница', () => {
    const d = bidding(['a', 'b', 'c']); const t = duelMatchOf(d)!.teams
    const l = ok(duelPass(ok(duelPass(ok(duelBid(d, t[0], 5)), t[1])), t[2]))
    expect(l.stage).toBe('listen')
    const third = l.order![2]
    expect(kind(base(l, third))).toBe('listen')
    const a = ok(duelStartAnswer(ok(duelSetStart(l, 1)), '2030-01-01T00:00:20Z'))
    expect(kind(base(a, third))).toBe('answer_wait')
    const a2 = ok(duelStartAnswer(ok(duelVerdict(a, false)), '2030-01-01T00:00:40Z'))
    expect(kind(base(ok(duelVerdict(a2, true)), third))).toBe('result')
  })
  it('разбор: «result» у своей пары', () => {
    const r = ok(duelVerdict(answering(), true))
    expect(kind(base(r, r.order![0]))).toBe('result')
    expect(kind(base(r, r.order![1]))).toBe('result')
  })
})

describe('ставка с телефона', () => {
  it('сетка 10…1: недоступные — не ниже последней ставки', () => {
    const d = bidding(); const [x] = duelMatchOf(d)!.teams
    expect(duelPhoneGrid(d).every(g => g.allowed)).toBe(true)
    const g = duelPhoneGrid(ok(duelBid(d, x, 6)))
    expect(g.map(c => c.sec)).toEqual([10, 9, 8, 7, 6, 5, 4, 3, 2, 1])
    expect(g.filter(c => c.allowed).map(c => c.sec)).toEqual([5, 4, 3, 2, 1])
  })
  it('подсказка вместо мёртвой кнопки: ничего не выбрано / пас до ставки / ставка не ниже / можно', () => {
    const d = bidding(); const [x] = duelMatchOf(d)!.teams
    expect(duelBidProblem(d, null)).toMatch(/Выберите/)
    expect(duelBidProblem(d, 'pass')).toMatch(/Пас до первой ставки нельзя/)
    expect(duelBidProblem(d, 10)).toBeNull()
    const d2 = ok(duelBid(d, x, 6))
    expect(duelBidProblem(d2, 6)).toMatch(/меньше 6/)
    expect(duelBidProblem(d2, 9)).toMatch(/меньше 6/)
    expect(duelBidProblem(d2, 3)).toBeNull()
    expect(duelBidProblem(d2, 'pass')).toBeNull()
  })
  it('строка ставки — тот же формат, что сворачивает проектор (`duelFoldBids`), ключа stake нет', () => {
    const d = bidding(); const [x, y] = duelMatchOf(d)!.teams
    const ids = { game: 'g', round: 3, track: d.track }
    const r1 = duelBidRow({ ...ids, team: x }, 7)
    expect(r1).toEqual({ team_id: x, game_id: 'g', question_ref: 'q-duel-3-0-bid', round_number: 3, answer_text: '7' })
    expect('stake' in r1).toBe(false)
    const folded = ok(duelFoldBids(d, [{ team_id: x, question_ref: r1.question_ref, answer_text: r1.answer_text }], 3))
    expect(folded.bids).toEqual([{ team: x, sec: 7 }])
    const pass = duelBidRow({ ...ids, team: y }, 'pass')
    expect(pass.answer_text).toBe('pass')
    expect(ok(duelFoldBids(folded, [{ team_id: y, question_ref: pass.question_ref, answer_text: pass.answer_text }], 3)).stage).toBe('listen')
  })
  it('«уже отправлено»: годная строка / очередь / недавняя локальная отправка на том же числе ставок', () => {
    const d = bidding(); const [x] = duelMatchOf(d)!.teams
    const o = { d, team: x, rowText: null as string | null, pending: false, localLen: null as number | null, localAt: 0, nowMs: 1000 }
    expect(duelBidSubmitted(o)).toBe(false)
    expect(duelBidSubmitted({ ...o, rowText: '5' })).toBe(true)
    expect(duelBidSubmitted({ ...o, rowText: 'pass' })).toBe(false)         // пас до первой ставки негоден
    expect(duelBidSubmitted({ ...o, pending: true })).toBe(true)
    expect(duelBidSubmitted({ ...o, localLen: 0, localAt: 500 })).toBe(true)
    expect(duelBidSubmitted({ ...o, localLen: 0, localAt: 500, nowMs: 20_000 })).toBe(false)   // не доехало — снова живые кнопки
    expect(duelBidSubmitted({ ...o, localLen: 1, localAt: 500 })).toBe(false)                  // ход ушёл назад (отмена) — другой ход
    expect(duelBidSubmitted({ ...o, team: 'нет-такой', rowText: '5' })).toBe(false)             // не её ход
  })
  it('старая строка своей прошлой ставки на новом ходе не считается «отправленной»', () => {
    let d = bidding(); const [x, y] = duelMatchOf(d)!.teams
    d = ok(duelBid(ok(duelBid(d, x, 8)), y, 5))
    expect(duelBidRowValid(d, x, '8')).toBe(false)         // 8 не ниже 5
    expect(duelBidRowValid(d, x, '4')).toBe(true)
    expect(duelBidRowValid(d, x, 'pass')).toBe(true)
    expect(duelBidRowValid(d, x, '')).toBe(false)
    expect(duelBidRowValid(d, x, 'abc')).toBe(false)
  })
  it('чужие и пустые строки: свой текст ответа и ставки берётся только по команде и треку', () => {
    const rows = [
      { team_id: 'a', question_ref: 'q-duel-3-0', answer_text: ' Три коня ' },
      { team_id: 'b', question_ref: 'q-duel-3-0', answer_text: 'чужой' },
      { team_id: 'a', question_ref: 'q-duel-3-0-bid', answer_text: '4' },
    ]
    expect(duelMyAnswer(rows, 'a', 3, 0)).toBe('Три коня')
    expect(duelMyAnswer(rows, 'a', 3, 1)).toBeNull()
    expect(duelMyBidText(rows, 'a', 3, 0)).toBe('4')
    expect(duelMyBidText(rows, 'b', 3, 0)).toBeNull()
  })
})

describe('время ответа и отправка', () => {
  it('на нуле уходит набранное (непустое), один раз; до нуля и после отправки — ничего', () => {
    expect(duelAutoSubmit('  Три коня ', 0, false)).toBe('Три коня')
    expect(duelAutoSubmit('Три коня', 5, false)).toBeNull()
    expect(duelAutoSubmit('Три коня', 0, true)).toBeNull()
    expect(duelAutoSubmit('   ', 0, false)).toBeNull()
  })
  it('строка ответа: `q-duel-<раунд>-<трек>`, без is_correct и stake', () => {
    const r = duelAnswerPending({ team: 'a', game: 'g', round: 3, track: 2 }, 'Ответ')
    expect(r).toEqual({ team_id: 'a', game_id: 'g', question_ref: 'q-duel-3-2', round_number: 3, answer_text: 'Ответ' })
  })
  it('таймер по серверному дедлайну: остаток не зависит от момента нажатия', async () => {
    const { answerLeft } = await import('../duelView')
    const dl = '2030-01-01T00:00:20Z'
    const t0 = Date.parse(dl) - 20_000
    expect(answerLeft(dl, t0, 20).left).toBe(20)
    expect(answerLeft(dl, t0 + 12_300, 20).left).toBe(8)
    expect(answerLeft(dl, t0 + 25_000, 20).left).toBe(0)
  })
})

describe('итог матча на телефоне', () => {
  it('победитель — «ok» и очки, проигравшая — «bad», не игравшая — «none»', () => {
    const win = ok(duelVerdict(answering(), true)); const [x, y] = win.order!
    expect(duelPlayerResult(win, x)).toMatchObject({ mine: 'ok', pts: 2, winner: x, winPts: 2 })
    expect(duelPlayerResult(win, y)).toMatchObject({ mine: 'none', winner: x, winPts: 2 })
    const second = ok(duelVerdict(answering2(), true))
    expect(duelPlayerResult(second, second.order![1])).toMatchObject({ mine: 'ok', pts: 1 })
    expect(duelPlayerResult(second, second.order![0])).toMatchObject({ mine: 'bad', winner: second.order![1], winPts: 1 })
    const none = ok(duelVerdict(answering2(), false))
    expect(duelPlayerResult(none, none.order![0])).toMatchObject({ mine: 'bad', winner: null, winPts: 0 })
  })
})

describe('черновик ответа: ключ внутри значения', () => {
  const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } }
  it('читается только под своим ключом: следующий трек/раунд/игра/команда пустые', () => {
    const s = mem()
    const k0 = duelDraftKey('g', 3, 0, 'a')
    writeDuelDraft(k0, 'Три коня', s)
    expect(readDuelDraft(k0, s)).toBe('Три коня')
    expect(readDuelDraft(duelDraftKey('g', 3, 1, 'a'), s)).toBe('')
    expect(readDuelDraft(duelDraftKey('g', 4, 0, 'a'), s)).toBe('')
    expect(readDuelDraft(duelDraftKey('g2', 3, 0, 'a'), s)).toBe('')
    expect(readDuelDraft(duelDraftKey('g', 3, 0, 'b'), s)).toBe('')
  })
  it('мусор в хранилище не роняет; ключ хранилища стирается общей очисткой `qp-answers-`', () => {
    const s = { getItem: () => '{не json', setItem: () => { throw new Error('quota') } }
    expect(readDuelDraft('k', s)).toBe('')
    expect(() => writeDuelDraft('k', 'x', s)).not.toThrow()
    expect(DUEL_DRAFT_LS.startsWith('qp-answers-')).toBe(true)
  })
})

describe('10.132: отмена ставки ведущим оживляет кнопки', () => {
  it('после отмены локальная отправка и «погашенная» строка больше не считаются отправленными', async () => {
    const m = await import('../duel'); const p = await import('../duelPlayer')
    const rng = () => 0.5
    const d = m.duelOpenBids(m.duelNext(m.newDuel({ round: 1, game: 'g' }, ['a', 'b'], {}, 1, rng), rng)!)!
    const turn = m.duelTurnTeam(d)!
    const sent = { d, team: turn, rowText: '6', pending: false, localLen: 0, localAt: 1000, nowMs: 2000, localVoid: 0 }
    expect(p.duelBidSubmitted(sent)).toBe(true)                                        // ушла, ход ещё не свёрнут
    const undone = { ...d, voided: [{ track: d.track, team: turn, text: '6', at: 'z' }] }
    expect(p.duelBidSubmitted({ ...sent, d: undone })).toBe(false)                       // отменена: строка погашена, локальная отметка устарела
    expect(p.duelBidSubmitted({ ...sent, d: undone, rowText: null })).toBe(false)
    expect(p.duelBidSubmitted({ ...sent, d: undone, localVoid: 1, localLen: 0, rowText: null })).toBe(true)   // а новая отправка ПОСЛЕ отмены — снова «ушла»
  })
})
