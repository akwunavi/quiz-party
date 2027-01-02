// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { forgetQueue } from '../../../lib/answerQueue'
import type { LoadedRound } from '../../../lib/packLoader'
import type { GameState, Team } from '../../../types/quiz'
import { AnagramPlayer } from '../AnagramPlayer'

const io = vi.hoisted(() => ({ playerSheet: vi.fn(), submitAnswer: vi.fn() }))
vi.mock('../../../lib/transport', () => ({ room: io }))
vi.mock('../PlayerHeader', () => ({ PlayerHeader: () => null }))
vi.mock('../Waiting', () => ({ Waiting: () => null }))

const game = { game_id: 'g', round_number: 1, question_index: 0, phase: 'question',
  timer_started_at: new Date(19000).toISOString() } as GameState
const round = { timer_seconds: 30, settings: { maxEdits: 0 }, questions: [{
  id: 'one', question_text: '', answer: { mode: 'anagram', phrase: 'МА-1МА', order: [1, 2, 3, 0] },
}] } as unknown as LoadedRound
const row = { team_id: 't', game_id: 'g', round_number: 1, question_ref: 'q-one', answer_text: 'АМ-1МА' }
const board = (id = 't') =>
  <AnagramPlayer team={{ id } as Team} round={round} roundLabel="1" gameState={game} />

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(20000)
  localStorage.clear()
  sessionStorage.clear()
  forgetQueue()
  io.playerSheet.mockReset().mockResolvedValue({ rows: [row], counts: [] })
  io.submitAnswer.mockReset().mockResolvedValue(true)
})

it('после переноса собирает ответ команды с повторяющимися буквами и знаками, без повторной записи и лишней попытки', async () => {
  const { render, el } = mount()
  await render(board())
  expect(io.playerSheet).toHaveBeenCalledWith('g', 1, 't', false)
  expect(el.querySelector('.pl-an-words')?.textContent).toBe('АМ-1МА')
  expect(el.querySelectorAll('.pl-an-tile:disabled')).toHaveLength(4)
  expect(el.querySelectorAll('.qp-checks[data-state="saved"] path')).toHaveLength(2)
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-erase')!.click() })
  const tiles = el.querySelectorAll<HTMLButtonElement>('.pl-an-tile')
  for (const n of [1, 0, 3, 2]) await act(async () => { tiles[n].click() })
  expect(el.querySelector('.pl-an-words')?.textContent).toBe('МА-1МА')
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  expect(io.submitAnswer).not.toHaveBeenCalled()
  expect(el.querySelector('.qp-checks')).toBeNull()
})

it('другая команда на этом же телефоне не получает чужой ответ и не опрашивает пустую ведомость повторно', async () => {
  const { render, el } = mount()
  await render(board())
  await render(null)
  await render(board('other'))
  expect(el.querySelectorAll('.pl-an-cell.filled, .qp-checks')).toHaveLength(0)
  expect(io.playerSheet).toHaveBeenCalledTimes(2)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(io.playerSheet).toHaveBeenCalledTimes(2)
})

it('запоздавшая ведомость не затирает начатую сборку, до сверки первая отправка без правок заблокирована', async () => {
  const { render, el } = mount()
  let finish = () => {}
  io.playerSheet.mockImplementationOnce(() => new Promise(resolve => {
    finish = () => resolve({ rows: [row], counts: [] })
  }))
  await render(board())
  await act(async () => { el.querySelectorAll<HTMLButtonElement>('.pl-an-tile')[1].click() })
  expect(el.querySelector<HTMLButtonElement>('.pl-send')!.disabled).toBe(true)
  await act(async () => { finish() })
  expect(el.querySelectorAll('.pl-an-cell.filled')).toHaveLength(1)
  expect(el.querySelector('.pl-an-cell.filled')?.textContent).toBe('М')
  expect(el.querySelector('.qp-checks')).toBeNull()
  expect(io.submitAnswer).not.toHaveBeenCalled()
})

async function missedAnagram() {
  const view = mount()
  io.playerSheet.mockResolvedValue({ rows: [], counts: [] })
  io.submitAnswer.mockResolvedValueOnce(false)
  await view.render(board())
  const tiles = view.el.querySelectorAll<HTMLButtonElement>('.pl-an-tile')
  for (const n of [1, 0, 3, 2]) await act(async () => { tiles[n].click() })
  await act(async () => { view.el.querySelector<HTMLButtonElement>('.pl-send')!.click() })
  const retry = () => view.el.querySelector<HTMLButtonElement>('.pl-retry')
  expect(retry()).not.toBeNull()
  return { ...view, retry }
}

it('повтор после неудачной сверки разрешён без правок и не меняет счётчик', async () => {
  const { el, retry } = await missedAnagram()
  await act(async () => { retry()!.click() })
  expect(io.submitAnswer.mock.calls.map(([r]) => r.answer_text)).toEqual(['МА-1МА', 'МА-1МА'])
  expect(el.querySelector('.pl-sent')?.textContent).toContain('0/0')
  expect(el.querySelector('.qp-checks')?.getAttribute('data-state')).toBe('saved')
  expect(retry()).toBeNull()
})

it('повтор в Скрэмбле недоступен для новой доски', async () => {
  const { el, retry } = await missedAnagram()
  await act(async () => { el.querySelector<HTMLButtonElement>('.pl-an-cell.filled')!.click() })
  expect(retry()).toBeNull()
  expect(io.submitAnswer).toHaveBeenCalledOnce()
})

it('при нажатии между тиками Скрэмбл повторно проверяет срок отправки', async () => {
  const { retry } = await missedAnagram()
  vi.setSystemTime(49000)
  await act(async () => { retry()!.click() })
  expect(io.submitAnswer).toHaveBeenCalledOnce()
  await act(async () => { await vi.advanceTimersByTimeAsync(500) })
  expect(retry()).toBeNull()
})
