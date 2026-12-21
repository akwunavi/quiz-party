// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from './mount'
import { QuestionAutomation } from '../QuestionAutomation'
import type { GameState } from '../../types/quiz'
import { gotoQuestion, revealAnswer } from '../../lib/gameActions'

vi.mock('../../lib/gameActions', () => ({ gotoQuestion: vi.fn(async () => {}), revealAnswer: vi.fn(async () => {}) }))
vi.mock('../../lib/navGuard', () => ({ quietStale: vi.fn() }))
vi.mock('../../lib/serverClock', () => ({ serverNow: () => Date.now() }))
const initial = { game_id: 'g', round_number: 1, question_index: 2, phase: 'question', timer_started_at: new Date(0).toISOString() } as GameState
const tick = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })
it('отсчитывает от старта, при замене игры не отправляет команды из старой', async () => {
  vi.useFakeTimers().setSystemTime(0)
  const { render } = mount()
  const show = (state: GameState) => render(<QuestionAutomation state={state} seconds={3} reveal advance={2} />)
  await show(initial)
  await tick(2000)
  const next = { ...initial, game_id: 'next' }
  await show(next)
  await tick(1000)
  expect(revealAnswer).toHaveBeenCalledTimes(1)
  expect(revealAnswer).toHaveBeenCalledWith(next)
  await show({ ...next, reveal: true })
  await tick(1999)
  expect(gotoQuestion).not.toHaveBeenCalled()
  await tick(1)
  expect(gotoQuestion).toHaveBeenCalledTimes(1)
  expect(gotoQuestion).toHaveBeenCalledWith(3, next)
})
it('завершение показа снимает оба таймера', async () => {
  vi.clearAllMocks()
  vi.useFakeTimers().setSystemTime(0)
  const { render } = mount()
  await render(<QuestionAutomation state={initial} seconds={1} reveal advance={1} />)
  await render(null)
  await tick(4000)
  expect(gotoQuestion).not.toHaveBeenCalled()
  expect(revealAnswer).not.toHaveBeenCalled()
})
