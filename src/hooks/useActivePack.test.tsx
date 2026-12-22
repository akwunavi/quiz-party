// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../components/__tests__/mount'
import { usePackLoad } from './useActivePack'
import type { GameState } from '../types/quiz'

const load = vi.hoisted(() => vi.fn())
vi.mock('../lib/packLoader', () => ({ loadPack: load }))
function Phone({ id }: { id: string }) {
  const { pack, error, retryNow } = usePackLoad({ game_id: id, pack_id: id } as GameState, 'player')
  return <button onClick={retryNow}>{pack?.id ?? error}</button>
}
it('первая загрузка без кеша, восстановление сети и отмена старого повтора', async () => {
  vi.useFakeTimers()
  const { render, el } = mount()
  load.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce({ id: 'a' })
  await render(<Phone id="a" />)
  expect(el.textContent).toContain('Повторяем')
  await act(async () => { window.dispatchEvent(new Event('online')) })
  expect(el.textContent).toBe('a')
  load.mockRejectedValueOnce(new Error('failed')).mockResolvedValueOnce({ id: 'b' })
  await render(<Phone id="b" />)
  await act(async () => { await vi.advanceTimersByTimeAsync(2100) })
  expect(el.textContent).toBe('b')
  load.mockRejectedValueOnce({ code: '42501' }).mockResolvedValueOnce({ id: 'c' })
  await render(<Phone id="c" />)
  expect(el.textContent).toContain('Нет доступа')
  await act(async () => { el.querySelector('button')!.click() })
  expect(el.textContent).toBe('c')
  expect(load).toHaveBeenCalledTimes(6)
})
