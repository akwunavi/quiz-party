// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { usePlayerTeam } from '../usePlayerTeam'
import type { Team } from '../../../types/quiz'

const io = vi.hoisted(() => ({ teams: vi.fn(), ping: vi.fn(), cloud: vi.fn() }))
vi.mock('../../../lib/gameActions', () => ({ heartbeat: io.ping }))
vi.mock('../../../lib/supabase', () => ({ supabase: { from: io.cloud } }))
vi.mock('../../../lib/transport', () => ({ room: { listTeams: io.teams } }))
vi.mock('../../../lib/transport/mode', () => ({ isLocalMode: () => true }))

const team = { id: 'a', game_id: 'g' } as Team
function Phone({ game }: { game?: string }) {
  const { team: saved, remember } = usePlayerTeam(game)
  return <button onClick={() => remember(team)}>{saved?.id ?? 'join'}</button>
}
beforeEach(() => {
  vi.useFakeTimers()
  vi.resetAllMocks()
  io.ping.mockResolvedValue(undefined)
  localStorage.clear()
  localStorage.setItem('qp-team', JSON.stringify(team))
  localStorage.setItem('qp-answer-queue', 'queued')
})
it('потеря сети сохраняет очередь, проверка повторяется локально, пульс прекращается при уходе', async () => {
  io.teams.mockRejectedValueOnce(Error()).mockResolvedValue([team])
  const view = mount()
  await view.render(<Phone game="g" />)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(io.teams).toHaveBeenCalledTimes(2)
  expect(io.cloud).not.toHaveBeenCalled()
  expect(localStorage.getItem('qp-answer-queue')).toBe('queued')
  await view.render(null)
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(io.ping).toHaveBeenCalledTimes(2)
})
it('поздний пустой ответ от старой игры не сбрасывает действующую команду', async () => {
  let finish!: () => void
  io.teams.mockImplementationOnce(() => new Promise(resolve => { finish = () => resolve([]) })).mockResolvedValue([team])
  const view = mount()
  await view.render(<Phone game="old" />)
  await view.render(<Phone game="g" />)
  await act(async () => { finish() })
  expect(view.el.textContent).toBe('a')
  expect(localStorage.getItem('qp-answer-queue')).toBe('queued')
})
it('при отказе хранилища регистрация остаётся в текущей вкладке', async () => {
  localStorage.clear()
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error() })
  const view = mount()
  await view.render(<Phone />)
  await act(async () => { view.el.querySelector('button')!.click() })
  expect(view.el.textContent).toBe('a')
})

it('отзыв телефона убирает черновики вкладки, временная ошибка их сохраняет', async () => {
  const key = 'qp-text-draft:test'
  sessionStorage.setItem(key, 'draft')
  io.teams.mockResolvedValue([team])
  io.ping.mockRejectedValueOnce(Error('offline')).mockRejectedValueOnce({ code: 'QT403' })
  const view = mount()
  await view.render(<Phone game="g" />)
  expect(sessionStorage.getItem(key)).toBe('draft')
  await act(async () => { await vi.advanceTimersByTimeAsync(5000) })
  expect(view.el.textContent).toBe('join')
  expect(sessionStorage.getItem(key)).toBeNull()
})
