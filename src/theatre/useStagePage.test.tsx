// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../components/__tests__/mount'
import { useStagePage } from './useStagePage'
import { useBoardPage } from './boards/Board'
import { usePage } from './special/Common'

function Stage({ count }: { count: number }) {
  const stage = useStagePage(count, 5)
  const board = useBoardPage(count, 5)
  const special = usePage(count, 5)
  return <>{board.start},{stage.start},{special.start}</>
}

it('сохраняет интервалы разных сцен при обновлении строк и останавливается на одной странице', async () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
  const { el, render } = mount()
  const tick = (ms: number) => act(() => { vi.advanceTimersByTime(ms) })
  await render(<Stage count={0} />)
  expect(vi.getTimerCount()).toBe(0)
  await render(<Stage count={12} />)
  tick(4500)
  await render(<Stage count={13} />)
  tick(100)
  expect(el.textContent).toBe('5,0,0')
  tick(1400)
  expect(el.textContent).toBe('5,5,0')
  tick(1000)
  expect(el.textContent).toBe('5,5,5')
  tick(2200)
  expect(el.textContent).toBe('10,5,5')
  await render(<Stage count={6} />)
  expect(el.textContent).toBe('0,5,5')
  await render(<Stage count={1} />)
  expect(el.textContent).toBe('0,0,0')
  expect(vi.getTimerCount()).toBe(0)
  await render(<Stage count={20} />)
  expect(vi.getTimerCount()).toBe(3)
  await render(null)
  expect(vi.getTimerCount()).toBe(0)
})
