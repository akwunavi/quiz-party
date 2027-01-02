import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GameState } from '../../types/quiz'
import type { LoadedPack, LoadedRound } from '../roundMeta'

const room = vi.hoisted(() => ({
  readSession: vi.fn(), casSession: vi.fn(), patchSession: vi.fn(), setPackStatus: vi.fn(),
}))
vi.mock('../room', () => ({ getRoomId: () => 'test' }))
vi.mock('../transport', () => ({ room }))
vi.mock('../stakesPenaltyActions', () => ({
  stakesPenaltyPossible: () => false, stakesBeforeNav: async () => {},
}))
vi.mock('../packLoader', () => ({ loadPack: async () => ({ rounds: [] }) }))
vi.mock('../transport/mode', () => ({ isLocalMode: () => true }))
import { afterLastQuestion, backFromAnswerTime, backFromReview, backToTitle, introDone, interactiveRound, routes } from '../hostNavigation'
import { StaleNavError, forwardFrom, navMatches, screenFrom } from '../navGuard'
import { resetGame, revealAnswer, selectPackAndStart } from '../gameActions'
import { isQuizCache } from '../resetQuizCache'
import { afterRoundPlan } from '../afterRound'

const view: GameState = {
  id: 1, game_id: 'one', pack_id: 'a', phase: 'question', round_number: 1, question_index: 0,
  state_rev: 11, pause_ms: 0, timer_started_at: '2026-01-01T10:00:00Z', reveal: false,
  updated_at: '', completed_rounds: [],
}

beforeEach(() => {
  vi.clearAllMocks()
  room.readSession.mockResolvedValue(view)
  room.casSession.mockResolvedValue({ ok: true, stateRev: 12 })
})

describe('Экран, с которого ведущий дал команду', () => {
  it.each([
    { game_id: 'second' }, { pack_id: 'other' }, { round_number: 2 },
    { question_index: 1 }, { phase: 'scoreboard' }, { phase: 'finale' },
    { paused_at: '2026-01-01T10:00:01Z' }, { pause_ms: 5000 }, { reveal: true },
    { timer_started_at: '2026-01-01T10:00:02Z' }, { state_rev: 12 },
  ])('не уходит на заставку после изменения %o', async change => {
    room.readSession.mockResolvedValue({ ...view, ...change })
    await expect(backToTitle(view)).rejects.toBeInstanceOf(StaleNavError)
    expect(room.patchSession).not.toHaveBeenCalled()
    expect(room.casSession).not.toHaveBeenCalled()
  })

  it('только один пульт прерывает раунд, повтор не перезапускает заставку', async () => {
    room.casSession.mockResolvedValueOnce({ ok: false, current: { ...view, phase: 'round_intro', state_rev: 12 } })
    await backToTitle(view)
    expect(room.casSession).toHaveBeenCalledTimes(1)
    expect(room.casSession).toHaveBeenCalledWith('test', 11, { phase: 'round_intro' })
    expect(room.patchSession).not.toHaveBeenCalled()
  })

  it('другой пульт успел начать ход между проверкой и записью', async () => {
    room.casSession.mockResolvedValueOnce({ ok: false, current: { ...view, state_rev: 12 } })
    await expect(backToTitle(view)).rejects.toBeInstanceOf(StaleNavError)
    expect(room.casSession).toHaveBeenCalledTimes(1)
  })

  it('позднее интро и показ ответа с прошлого отсчёта ничего не меняют', async () => {
    await expect(introDone({} as LoadedPack, { ...view, phase: 'intro' })).rejects.toBeInstanceOf(StaleNavError)
    await expect(revealAnswer(screenFrom({ ...view, timer_started_at: null }))).rejects.toBeInstanceOf(StaleNavError)
    expect(room.casSession).not.toHaveBeenCalled()
  })

  it('новая игра и первый выбор пакета сверяют исходную комнату', async () => {
    const from = screenFrom({ ...view, phase: 'lobby', pack_id: null })
    await expect(selectPackAndStart('b', from)).rejects.toBeInstanceOf(StaleNavError)
    await expect(resetGame('one', from)).rejects.toBeInstanceOf(StaleNavError)
    expect(room.setPackStatus).not.toHaveBeenCalled()
    expect(room.casSession).not.toHaveBeenCalled()
    expect(room.patchSession).not.toHaveBeenCalled()
  })

  it('при повторе слайдов оба экрана возвращаются из сбора ответов к повтору', async () => {
    const round = { answers_reveal: 'after_round', settings: { recap_before_answers: true } } as unknown as LoadedRound
    await afterLastQuestion(round, view).run()
    const collect = { ...view, phase: 'answer_time' }
    room.readSession.mockResolvedValue(collect)
    await backFromAnswerTime(round, collect).run()
    expect(room.casSession.mock.calls.map(args => args[2])).toEqual([{phase:'recap'}, {phase:'recap'}])
  })

  it('только при разборе последней темы включается обычный маршрут', () => {
    const r = { mechanic: 'wager' } as LoadedRound
    expect(interactiveRound(r, 'question')).toBe(true)
    expect(interactiveRound(r, 'show_answers')).toBe(false)
    expect(Object.keys(routes)).toHaveLength(18)
  })

  it('первый автозапуск не блокирует переход, повтор отсчёта и пауза блокируют', () => {
    const waiting = { ...view, timer_started_at: null }
    expect(navMatches(view, forwardFrom(waiting))).toBe(true)
    expect(navMatches(view, screenFrom(waiting))).toBe(false)
    expect(navMatches({ ...view, pause_ms: 10 }, forwardFrom(waiting))).toBe(false)
    expect(navMatches({ ...view, timer_started_at: '2026-01-01T10:01:00Z' }, forwardFrom(view))).toBe(false)
  })

  it('возврат из разбора не возобновляет приём в спринте и не показывает выбывшие темы', async () => {
    const review = { ...view, phase: 'show_answers', timer_started_at: null, reveal: true }
    room.readSession.mockResolvedValue(review)
    expect(backFromReview({ answers_reveal: 'after_question' } as LoadedRound, review)).toBeNull()
    expect(backFromReview({ mechanic: 'sprint' } as LoadedRound, review)).toBeNull()
    await backFromReview({ mechanic: 'wager' } as LoadedRound, review)!.run()
    expect(room.casSession).toHaveBeenCalledWith('test', 11, {
      phase: 'question', question_index: 0, timer_started_at: null, reveal: false,
    })
  })

  it.each(['four_pics', 'jeopardy'])('не завершает новый ход %s со старого пульта', async mechanic => {
    const round = { mechanic, settings: { show_scoreboard_after: true } }
    const pack = { rounds: [round, round] } as unknown as LoadedPack
    room.readSession.mockResolvedValue({ ...view, state_rev: 12 })
    await expect(afterRoundPlan(pack, view).run()).rejects.toBeInstanceOf(StaleNavError)
    expect(room.casSession).not.toHaveBeenCalled()
  })

  it('не уходит с разбора, если вторая вкладка снова скрыла ответ', async () => {
    const round = { mechanic: 'standard', settings: { show_scoreboard_after: true } }
    const pack = { rounds: [round, round] } as unknown as LoadedPack
    const review = { ...view, phase: 'show_answers', reveal: true }
    room.readSession.mockResolvedValue({ ...review, reveal: false })
    await expect(afterRoundPlan(pack, review).run()).rejects.toBeInstanceOf(StaleNavError)
    expect(room.casSession).not.toHaveBeenCalled()
  })

  it('аварийный сброс оставляет соседние приложения в покое', () => {
    expect(['qp-10.198.4','qp-10.91','qp-bd-123456abcdef','qp-export','second-app'].filter(isQuizCache))
      .toEqual(['qp-10.198.4','qp-10.91','qp-bd-123456abcdef'])
  })
})
