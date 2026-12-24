// @vitest-environment jsdom
import { act } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { deliveryState, forgetQueue, syncQueueClock } from '../../../lib/answerQueue'
import { syncPlayerClock } from '../../../lib/playerClock'
import type { LoadedRound } from '../../../lib/packLoader'
import type { GameState, Team } from '../../../types/quiz'
import { AnagramPlayer } from '../AnagramPlayer'

const io = vi.hoisted(() => ({ submitAnswer: vi.fn(), playerSheet: vi.fn() }))
vi.mock('../../../lib/transport', () => ({ room: io }))
vi.mock('../../../lib/serverClock', () => ({
  serverNow: () => Date.now(), serverIso: () => new Date().toISOString(), clockSynced: () => true,
}))

const start = Date.parse('2026-01-01T10:00:00Z')
const game = { game_id: 'g', round_number: 1, question_index: 0, timer_started_at: new Date(start).toISOString() } as GameState
const team = { id: 't', name: 'Орлы' } as Team
const round = { id: 'r', timer_seconds: 10, settings: {}, mechanic: 'anagram',
  questions: [{ id: 'one', question_text: 'Город', answer: { mode: 'anagram', phrase: 'РИМ', order: [0, 1, 2] } }],
} as LoadedRound

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(start + 9000)
  localStorage.clear()
  forgetQueue()
  io.submitAnswer.mockReset().mockResolvedValue(true)
  io.playerSheet.mockReset().mockResolvedValue({ rows: [] })
  syncQueueClock('g', 1, 0)
})

afterEach(() => {
  syncPlayerClock()
  syncQueueClock()
})

async function fill() {
  const view = mount()
  await view.render(<AnagramPlayer team={team} gameState={game} round={round} roundLabel="1" />)
  for (const button of view.el.querySelectorAll<HTMLButtonElement>('.pl-an-tile')) {
    await act(async () => button.click())
  }
  return () => act(async () => view.el.querySelector<HTMLButtonElement>('.pl-send')!.click())
}

it('Скрэмбл проверяет время нажатия между обновлениями экрана', async () => {
  const send = await fill()
  vi.setSystemTime(start + 10000)
  await send()
  expect(io.submitAnswer).not.toHaveBeenCalled()
  expect(deliveryState('t', 'q-one')).toBe('idle')
})

it.each([999, 1000])('Скрэмбл после паузы и обрыва связи, прошло ещё %i мс', async elapsed => {
  const send = await fill()
  syncPlayerClock(new Date(start + 9000).toISOString())
  vi.setSystemTime(start + 39000)
  io.submitAnswer.mockRejectedValueOnce(Error('offline'))
  await send()
  expect(deliveryState('t', 'q-one')).toBe('pending')
  vi.setSystemTime(start + 39000 + elapsed)
  syncPlayerClock()
  await act(async () => syncQueueClock('g', 1, 30000))
  expect(io.submitAnswer).toHaveBeenCalledTimes(elapsed < 1000 ? 2 : 1)
  expect(deliveryState('t', 'q-one')).toBe(elapsed < 1000 ? 'idle' : 'expired')
})
