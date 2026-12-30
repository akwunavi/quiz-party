// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../components/__tests__/mount'
import { updateMelodyBag } from '../lib/sessionBag'
import type { GameState } from '../types/quiz'
import { useGameState } from './useGameState'
import { useTeams } from './useTeams'

const route = vi.hoisted(() => ({ room: 'a' as string | null }))
const api = vi.hoisted(() => ({
  readSession: vi.fn(), listTeams: vi.fn(), casSession: vi.fn(), patchSession: vi.fn(),
}))
vi.mock('../lib/room', () => ({ getRoomId: () => route.room }))
vi.mock('../lib/transport', () => ({ room: api }))

function session(id: string | number, game: string) {
  // Supabase отдаёт UUID, локальный сервер — число 1.
  return { id, game_id: game, phase: 'lobby', round_number: 0, state_rev: 7 } as GameState
}
const first = session('a', 'one')
const second = session('b', 'two')
const one = { id: 'alice', game_id: 'one' }
const two = { id: 'bob', game_id: 'two' }
function Room() {
  const { gameState, roomId, loading } = useGameState()
  const teams = useTeams(gameState?.game_id ?? null)
  return <span>{roomId ?? '-'}:{loading ? 'loading' : 'ready'}:{gameState?.game_id}:{teams.map(t => t.id)}</span>
}

async function change(room: string | null) {
  await act(async () => {
    route.room = room
    window.dispatchEvent(new Event('hashchange'))
  })
}

beforeEach(() => {
  vi.useFakeTimers()
  route.room = 'a'
  api.readSession.mockReset().mockResolvedValueOnce(first)
  api.listTeams.mockReset().mockResolvedValue([one, two])
  api.casSession.mockReset().mockResolvedValue({ ok: true })
  api.patchSession.mockReset()
})

it('при смене комнаты скрывает старый пульт до первого ответа и не принимает запоздалый опрос', async () => {
  let late = () => {}
  let ready = () => {}
  api.readSession.mockImplementationOnce(() => new Promise(resolve => { late = () => resolve(first) }))
    .mockImplementationOnce(() => new Promise(resolve => { ready = () => resolve(second) }))
  const { el, render } = mount()
  await render(<Room />)
  expect(el.textContent).toBe('a:ready:one:alice')
  await act(async () => { await vi.advanceTimersByTimeAsync(2000) })
  await change('b')
  expect(api.readSession).toHaveBeenLastCalledWith('b')
  expect(el.textContent).toBe('b:loading::')
  await act(async () => { late() })
  expect(el.textContent).toBe('b:loading::')
  await act(async () => { ready() })
  expect(el.textContent).toBe('b:ready:two:bob')
  await change(null)
  expect(el.textContent).toBe('-:ready::')
})

it('при смене игры в той же комнате не возвращает предыдущие команды, пока список загружается', async () => {
  let finish = () => {}
  api.readSession.mockResolvedValue(session('a', 'two'))
  api.listTeams.mockImplementation((game: string) => game === 'one'
    ? Promise.resolve([one])
    : new Promise(resolve => { finish = () => resolve([one, two]) }))
  const { el, render } = mount()
  await render(<Room />)
  expect(el.textContent).toBe('a:ready:one:alice')
  await act(async () => { await vi.advanceTimersByTimeAsync(2000) })
  expect(api.listTeams).toHaveBeenLastCalledWith('two')
  expect(el.textContent).toBe('a:ready:two:')
  await act(async () => { finish() })
  expect(el.textContent).toBe('a:ready:two:bob')
})

it('сбой связи и смена флага без смены комнаты сохраняют пульт и команды', async () => {
  api.readSession.mockRejectedValue(new Error('offline'))
  api.listTeams.mockResolvedValueOnce([one]).mockRejectedValue(new Error('offline'))
  const { el, render } = mount()
  await render(<Room />)
  await change('a')
  await act(async () => { await vi.advanceTimersByTimeAsync(2000) })
  expect(api.readSession).toHaveBeenCalledTimes(2)
  expect(el.textContent).toBe('a:ready:one:alice')
})

it('предпросмотр с пустой игрой не запрашивает команды и не меняет сессию', async () => {
  function Preview() {
    return <span>{useTeams('').length}</span>
  }
  const { el, render } = mount()
  await render(<Preview />)
  expect(el.textContent).toBe('0')
  expect(api.listTeams).not.toHaveBeenCalled()
  expect((await updateMelodyBag(session(1, ''), () => ({}))).status).toBe('skipped')
  expect(api.readSession).not.toHaveBeenCalled()
  expect(api.casSession).not.toHaveBeenCalled()
})

it('запоздалое действие с другой комнаты не отправляется даже с той же ревизией', async () => {
  route.room = 'b'
  const edit = vi.fn(() => ({ key: '0-0' }))
  expect((await updateMelodyBag(first, edit)).status).toBe('skipped')
  expect(edit).not.toHaveBeenCalled()
  expect(api.casSession).not.toHaveBeenCalled()
  expect((await updateMelodyBag(second, edit)).status).toBe('written')
  expect(api.casSession).toHaveBeenCalledWith('b', 7, { melody: { key: '0-0' } })
  expect(api.readSession).not.toHaveBeenCalled()
})

it('проигранная CAS не переносит команду в новую игру и не повторяется после смены комнаты', async () => {
  api.casSession.mockResolvedValueOnce({ ok: false, current: session('a', 'two') })
  expect((await updateMelodyBag(first, () => ({}))).status).toBe('skipped')
  api.casSession.mockImplementationOnce(async () => {
    route.room = 'b'
    return { ok: false, current: first }
  })
  expect((await updateMelodyBag(first, () => ({}))).status).toBe('skipped')
  expect(api.casSession).toHaveBeenCalledTimes(2)
})

it('поддерживает локальную сессию с числовым id без дополнительного чтения', async () => {
  route.room = 'local'
  expect((await updateMelodyBag(session(1, 'one'), () => ({}))).status).toBe('written')
  expect(api.readSession).not.toHaveBeenCalled()
  expect(api.casSession).toHaveBeenCalledWith('local', 7, { melody: {} })
})

it('без CAS проверяет комнату повторно после чтения', async () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  api.readSession.mockReset().mockImplementationOnce(async () => {
    route.room = 'b'
    return first
  })
  const stale = { ...first, state_rev: undefined }
  expect((await updateMelodyBag(stale, () => ({}))).status).toBe('skipped')
  expect(api.patchSession).not.toHaveBeenCalled()
  expect(api.casSession).not.toHaveBeenCalled()
})
