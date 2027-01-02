// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../components/__tests__/mount'
import { deliveryState, enqueueAnswer, flush, forgetQueue, lastReceipt } from '../lib/answerQueue'
import * as clock from '../lib/serverClock'
import { useGameState } from './useGameState'

const room = vi.hoisted(() => ({ readSession: vi.fn(), submitAnswer: vi.fn(), playerSheet: vi.fn() }))
vi.mock('../lib/room', () => ({ getRoomId: () => '1' }))
vi.mock('../lib/transport', () => ({ room }))

function Player() {
  const { gameState } = useGameState(true)
  return <span>{gameState?.paused_at ? 'pause' : 'play'}</span>
}

const paused = {
  game_id: 'g', round_number: 1, phase: 'question', pause_ms: 0,
  paused_at: new Date(10000).toISOString(),
  melody: { key: '0-1', stage: 'bidding', deadline: new Date(11000).toISOString() },
}
const bid = { team_id: 't', game_id: 'g', round_number: 1, question_ref: 'q-mel-0-1-bid', answer_text: '4' }

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(10000)
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  vi.spyOn(clock, 'clockSynced').mockReturnValue(true)
  localStorage.clear()
  forgetQueue()
  room.readSession.mockReset()
  room.submitAnswer.mockReset().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(true)
  room.playerSheet.mockReset().mockResolvedValue({ rows: [] })
})

it.each([
  { wake: 'pageshow', pause: 5000, sent: false },
  { wake: 'visibilitychange', pause: 5000, sent: false },
  { wake: 'pageshow', pause: 9500, sent: true },
  { wake: 'timer', pause: 5000, sent: false },
  { wake: 'response', pause: 5000, sent: false },
])('после сна телефона ($wake, пауза $pause мс) повторяет ставку только при свежем открытом окне', async ({ wake, pause, sent }) => {
  const resumed = { ...paused, paused_at: null, pause_ms: pause,
    melody: { ...paused.melody, deadline: new Date(11000 + pause).toISOString() } }
  let finish = () => {}
  // Первый ответ включает учащённый опрос, он начинает второй запрос ещё до сна.
  room.readSession.mockResolvedValueOnce(paused)
    .mockImplementationOnce(() => new Promise(resolve => { finish = () => resolve(paused) }))
    .mockResolvedValue(resumed)
  const { render, el } = mount()
  await render(<Player />)
  expect(el.textContent).toBe('pause')
  expect(room.readSession).toHaveBeenCalledTimes(2)
  await act(async () => { await enqueueAnswer({ ...bid, expiresAt: 11000 }) })
  expect(room.submitAnswer).toHaveBeenCalledOnce()

  // Мобильная ОС остановила всю вкладку. События offline не было.
  vi.setSystemTime(20000)
  await act(async () => {
    if (wake === 'pageshow') window.dispatchEvent(new Event('pageshow'))
    if (wake === 'visibilitychange') document.dispatchEvent(new Event('visibilitychange'))
    if (wake !== 'response') await flush()
    finish()
  })
  expect(room.submitAnswer).toHaveBeenCalledOnce()
  expect(deliveryState('t', bid.question_ref)).toBe('pending')

  await act(async () => { await vi.advanceTimersByTimeAsync(1) })
  expect(el.textContent).toBe('play')
  expect(room.submitAnswer).toHaveBeenCalledTimes(sent ? 2 : 1)
  expect(deliveryState('t', bid.question_ref)).toBe(sent ? 'idle' : 'expired')
  if (sent) expect(lastReceipt('t', bid.question_ref)?.answer_text).toBe('4')
  else expect(room.playerSheet).toHaveBeenCalledOnce()
})

it.each([true, false])('после долгого обрыва и 503 отправляет только по свежей сессии, скрыт = %s', async hidden => {
  room.readSession.mockResolvedValueOnce(paused).mockRejectedValue(Error('offline'))
  const { render } = mount()
  await render(<Player />)
  await act(async () => {
    window.dispatchEvent(new Event('offline'))
    await enqueueAnswer({ ...bid, expiresAt: 11000 })
    await vi.advanceTimersByTimeAsync(6400)
  })
  // 4 сбоя после загрузки. Следующий плановый опрос ещё не наступил.
  expect(room.readSession).toHaveBeenCalledTimes(5)
  expect(room.submitAnswer).not.toHaveBeenCalled()
  room.submitAnswer.mockReset().mockResolvedValue(true)
  room.readSession.mockRejectedValueOnce(Error('503')).mockResolvedValue({
    ...paused, paused_at: null, pause_ms: 6400,
    melody: { ...paused.melody, deadline: new Date(17400).toISOString() },
  })
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(hidden)
  await act(async () => {
    window.dispatchEvent(new Event('online'))
    await vi.advanceTimersByTimeAsync(649)
  })
  expect(room.readSession).toHaveBeenCalledTimes(6)
  expect(room.submitAnswer).not.toHaveBeenCalled()
  await act(async () => { await vi.advanceTimersByTimeAsync(1) })
  expect(room.submitAnswer).toHaveBeenCalledOnce()
  expect(lastReceipt('t', bid.question_ref)?.answer_text).toBe('4')
})

it('даже без online после паузы и отказа первой сверки доставляет ответ в отведённое время', async () => {
  room.readSession.mockResolvedValueOnce(paused).mockRejectedValue(Error('offline'))
  const { render } = mount()
  await render(<Player />)
  await act(async () => {
    window.dispatchEvent(new Event('offline'))
    await enqueueAnswer({ ...bid, expiresAt: 25000 })
    await vi.advanceTimersByTimeAsync(6400)
  })
  expect(room.submitAnswer).not.toHaveBeenCalled()
  room.submitAnswer.mockReset().mockResolvedValue(true)
  room.readSession.mockRejectedValueOnce(Error('503')).mockResolvedValue({
    ...paused, paused_at: null, pause_ms: 6400,
    melody: { ...paused.melody, deadline: new Date(31400).toISOString() },
  })
  await act(async () => { await vi.advanceTimersByTimeAsync(8000) })
  expect(room.submitAnswer).toHaveBeenCalledOnce()
  expect(lastReceipt('t', bid.question_ref)?.answer_text).toBe('4')
})
