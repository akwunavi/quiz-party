import { afterEach, expect, it, vi } from 'vitest'
import type { GameState } from '../../types/quiz'
import { createRoundConfirmation, roundSnapshot } from '../roundRemote'

const base: GameState = {
  id: 1, game_id: 'g1', pack_id: 'p1', phase: 'question', round_number: 1,
  question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [],
  updated_at: 't0', melody: {}, state_rev: 5,
}

afterEach(() => { vi.restoreAllMocks() })

it('поздний ответ на предыдущую команду не откатывает пульт', () => {
  const latest = { ...base, state_rev: 7 }
  const old = { ...base, state_rev: 6 }
  expect(roundSnapshot(roundSnapshot(base, latest), old)).toBe(latest)
  expect(roundSnapshot(roundSnapshot(base, old), latest)).toBe(latest)
  const poll = { ...latest }
  expect(roundSnapshot(poll, latest)).toBe(poll)
})

it('нет свежего номера версии — доверяем опросу', () => {
  const legacy = { ...base, state_rev: undefined }
  expect(roundSnapshot(base, null)).toBe(base)
  expect(roundSnapshot(base, legacy)).toBe(base)
  expect(roundSnapshot(legacy, base)).toBe(base)
})

it.each<Partial<GameState>>([
  { game_id: 'g2' }, { pack_id: 'p2' }, { round_number: 2 }, { phase: 'show_answers' },
])('другой экран не наследует данные и подтверждения — %o', change => {
  const other = { ...base, ...change, state_rev: 9 }
  expect(roundSnapshot(base, other)).toBe(base)
  const guard = createRoundConfirmation()
  expect(guard.confirm(base, 'end')).toBe(false)
  expect(guard.confirm(other, 'end')).toBe(false)
})

it('подтверждение одноразовое, граница 6 секунд включена', () => {
  const time = vi.spyOn(performance, 'now').mockReturnValue(0)
  const guard = createRoundConfirmation()
  expect(guard.confirm(base, 'end')).toBe(false)
  time.mockReturnValue(6000)
  expect(guard.confirm(base, 'end')).toBe(true)
  expect(guard.confirm(base, 'end')).toBe(false)
  time.mockReturnValue(12001)
  expect(guard.confirm(base, 'end')).toBe(false)
})

it('при смене хода, команды или действия запрос подтверждения начинается заново', () => {
  const guard = createRoundConfirmation()
  for (const key of ['end', 'grade-1-a', 'grade-2-a', 'grade-2-b', 'end']) {
    expect(guard.confirm(base, key)).toBe(false)
  }
  guard.reset()
  expect(guard.confirm(base, 'end')).toBe(false)
  expect(guard.confirm(base, 'end')).toBe(true)
})
