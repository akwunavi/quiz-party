// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../components/__tests__/mount'
import type { GameState } from '../types/quiz'
import { PauseButton } from './GamePause'

const io = vi.hoisted(() => ({ readSession: vi.fn(), casSession: vi.fn(), id: vi.fn() }))
vi.mock('../lib/transport', () => ({ room: io }))
vi.mock('../lib/room', () => ({ getRoomId: io.id }))
vi.mock('../lib/sharedAudio', () => ({ stopShared: vi.fn() }))

const game = { id: 1, game_id: 'g', pack_id: 'p', state_rev: 7, round_number: 1,
  question_index: 3, phase: 'question', paused_at: null } as GameState
const paused = { ...game, state_rev: 8, paused_at: '2026-01-01T10:00:00Z' }

beforeEach(() => {
  vi.resetAllMocks()
  io.id.mockReturnValue('room')
  io.readSession.mockResolvedValue(game)
})

async function button(state: GameState = game) {
  const view = mount()
  await view.render(<PauseButton game={state} />)
  const control = view.el.querySelector('button')!
  const alert = () => view.el.querySelector('[role=alert]')
  const tap = () => act(async () => { control.click() })
  return { control, alert, tap }
}

it('двойное нажатие и конфликт после записи не меняют версию повторно', async () => {
  io.casSession.mockResolvedValue({ ok: false, current: paused })
  const { control, tap, alert } = await button()
  await act(async () => { control.click(); control.click() })
  await tap()
  expect(io.casSession).toHaveBeenCalledTimes(1)
  expect(io.casSession).toHaveBeenCalledWith('room', 7, { paused_at: expect.any(String) })
  expect(alert()).toBeNull()
  expect(control.disabled).toBe(true)
})

it('после потери подтверждения продолжения сверяется с комнатой без второй команды', async () => {
  io.readSession.mockResolvedValueOnce(paused).mockResolvedValueOnce({ ...game, state_rev: 9 })
  io.casSession.mockRejectedValue(Error('lost'))
  const { tap, alert } = await button(paused)
  await tap()
  expect(io.casSession).toHaveBeenCalledTimes(1)
  expect(io.casSession).toHaveBeenCalledWith('room', 8, { paused_at: null })
  expect(io.readSession).toHaveBeenCalledTimes(2)
  expect(alert()).toBeNull()
})

it('уже поставленную другим пультом паузу не переключает обратно', async () => {
  io.readSession.mockResolvedValue(paused)
  const { tap, alert } = await button()
  await tap()
  expect(io.casSession).not.toHaveBeenCalled()
  expect(alert()).toBeNull()
})

it.each([null, game, { ...paused, game_id: 'other' }, { ...paused, state_rev: 10 },
  { ...paused, question_index: 4 }, { ...paused, paused_at: null }])(
  'конфликт без подтверждения нужного перехода оставляет предупреждение %#', async current => {
    io.casSession.mockResolvedValue({ ok: false, current })
    const { control, tap, alert } = await button()
    await tap()
    expect(io.casSession).toHaveBeenCalledTimes(1)
    expect(alert()).not.toBeNull()
    expect(control.disabled).toBe(false)
  })

it('не отправляет команду при смене комнаты во время проверки', async () => {
  io.id.mockReturnValueOnce('room').mockReturnValue('another')
  const { tap, alert } = await button()
  await tap()
  expect(io.casSession).not.toHaveBeenCalled()
  expect(alert()).not.toBeNull()
})

it('разблокирует пульт при потере связи после подтверждения, проверяет перед повтором', async () => {
  vi.useFakeTimers()
  io.casSession.mockResolvedValue({ ok: true, stateRev: 8 })
  const { control, tap, alert } = await button()
  await tap()
  expect(control.disabled).toBe(true)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(control.disabled).toBe(false)
  expect(alert()).not.toBeNull()
  io.readSession.mockResolvedValue(paused)
  await tap()
  expect(io.casSession).toHaveBeenCalledTimes(1)
  expect(alert()).toBeNull()
})

it('если пропали и подтверждение, и контрольное чтение, не считает команду успешной', async () => {
  io.readSession.mockResolvedValueOnce(game).mockRejectedValueOnce(Error('offline'))
  io.casSession.mockRejectedValue(Error('lost'))
  const { tap, alert, control } = await button()
  await tap()
  expect(io.casSession).toHaveBeenCalledTimes(1)
  expect(io.readSession).toHaveBeenCalledTimes(2)
  expect(alert()).not.toBeNull()
  expect(control.disabled).toBe(false)
})

it('двойное нажатие «Продолжить игру» снимает паузу ровно один раз', async () => {
  io.readSession.mockResolvedValue(paused)
  io.casSession.mockResolvedValue({ ok: true, stateRev: 9 })
  const { control } = await button(paused)
  expect(control.textContent).toBe('Продолжить игру')
  await act(async () => { control.click(); control.click() })
  expect(io.casSession).toHaveBeenCalledTimes(1)
  expect(io.casSession).toHaveBeenCalledWith('room', 8, { paused_at: null })
  expect(control.disabled).toBe(true)
})

it('не отправляет команду старому серверу без поля paused_at', async () => {
  const { control, tap } = await button({ ...game, paused_at: undefined })
  expect(control.disabled).toBe(true)
  await tap()
  expect(io.readSession).not.toHaveBeenCalled()
  expect(io.casSession).not.toHaveBeenCalled()
})
