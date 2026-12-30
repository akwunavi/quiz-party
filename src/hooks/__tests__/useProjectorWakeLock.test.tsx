// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../components/__tests__/mount'
import { useProjectorWakeLock } from '../useProjectorWakeLock'

class ScreenLock extends EventTarget {
  released = false
  release = vi.fn(async () => this.revoke())
  revoke() {
    this.released = true
    this.dispatchEvent(new Event('release'))
  }
}

function Screen({ phase = 'lobby', game = 'game', pack = 'pack', paused = false }) {
  return useProjectorWakeLock('room', {
    game_id: game, pack_id: pack, phase,
    paused_at: paused ? '2026-01-02T03:04:05Z' : null,
  })
}

const request = vi.fn(async (_kind: string) => new ScreenLock())
let visible = true
function visibility(show: boolean) {
  visible = show
  document.dispatchEvent(new Event('visibilitychange'))
}

beforeEach(() => {
  visible = true
  vi.useFakeTimers()
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visible ? 'visible' : 'hidden')
  request.mockReset().mockImplementation(async () => new ScreenLock())
  const wakeLock = Object.getOwnPropertyDescriptor(navigator, 'wakeLock')
  Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request } })
  const title = document.title
  document.title = 'Quiz Party'
  return () => {
    if (wakeLock) Object.defineProperty(navigator, 'wakeLock', wakeLock)
    else Reflect.deleteProperty(navigator, 'wakeLock')
    document.title = title
  }
})

it('holds one lock from pack selection through questions, pauses and breaks, releases on finale or exit', async () => {
  const { render } = mount()
  const first = new ScreenLock()
  const next = new ScreenLock()
  request.mockResolvedValueOnce(first).mockResolvedValueOnce(next)
  await render(<Screen pack="" />)
  expect(request).not.toHaveBeenCalled()
  await render(<Screen />)
  await render(<Screen phase="question" />)
  await render(<Screen phase="question" paused />)
  await render(<Screen phase="break" />)
  expect(request).toHaveBeenCalledOnce()
  expect(request).toHaveBeenCalledWith('screen')
  expect(first.release).not.toHaveBeenCalled()
  await render(<Screen phase="finale" />)
  expect(first.release).toHaveBeenCalledOnce()
  await render(<Screen game="next" />)
  await render(null)
  expect(next.release).toHaveBeenCalledOnce()
  await act(async () => {
    visibility(true)
    window.dispatchEvent(new Event('pageshow'))
    await vi.advanceTimersByTimeAsync(60_000)
  })
  expect(request).toHaveBeenCalledTimes(2)
})

it('only acquires for a visible page, including a return from the back-forward cache', async () => {
  const { render } = mount()
  const first = new ScreenLock()
  const second = new ScreenLock()
  request.mockResolvedValueOnce(first).mockResolvedValueOnce(second)
  visible = false
  await render(<Screen />)
  expect(request).not.toHaveBeenCalled()
  await act(async () => { visibility(true); visibility(true) })
  expect(request).toHaveBeenCalledOnce()
  await act(async () => { visibility(false) })
  expect(first.release).toHaveBeenCalledOnce()
  await act(async () => { visibility(true) })
  await act(async () => {
    window.dispatchEvent(new Event('pagehide'))
    visibility(true)
  })
  expect(second.release).toHaveBeenCalledOnce()
  expect(request).toHaveBeenCalledTimes(2)
  await act(async () => { window.dispatchEvent(new Event('pageshow')) })
  expect(request).toHaveBeenCalledTimes(3)
})

it('releases a stale pending request without disturbing the new lock', async () => {
  const { render } = mount()
  const stale = new ScreenLock()
  const active = new ScreenLock()
  let resolve!: (value: ScreenLock) => void
  request.mockImplementationOnce(() => new Promise<ScreenLock>(done => { resolve = done }))
    .mockResolvedValueOnce(active)
  await render(<Screen />)
  await act(async () => { visibility(false); visibility(true) })
  await act(async () => { resolve(stale) })
  expect(stale.release).toHaveBeenCalledOnce()
  expect(active.release).not.toHaveBeenCalled()
  await render(null)
  expect(active.release).toHaveBeenCalledOnce()
})

it('bounds retries on a device which grants then revokes and clears timers on cleanup', async () => {
  const { render } = mount()
  const locks = [new ScreenLock(), new ScreenLock(), new ScreenLock()]
  for (const lock of locks) request.mockResolvedValueOnce(lock)
  await render(<Screen phase="question" />)
  for (const lock of locks) await act(async () => {
    lock.revoke()
    await vi.advanceTimersByTimeAsync(60_000)
  })
  expect(request).toHaveBeenCalledTimes(3)
  expect(document.title).toContain('Возможен сон')
  expect(document.querySelector('[role="status"]')).toBeNull()
  await act(async () => { window.dispatchEvent(new Event('pointerup')) })
  expect(request).toHaveBeenCalledTimes(4)
  expect(document.title).toBe('Quiz Party')
  request.mockRejectedValueOnce(new Error('low power'))
  await render(<Screen game="another" />)
  await render(null)
  await act(async () => { await vi.advanceTimersByTimeAsync(60_000) })
  expect(request).toHaveBeenCalledTimes(5)
  expect(document.title).toBe('Quiz Party')
})

it('does not reprompt on denial and retries from the lobby control', async () => {
  const { render } = mount()
  request.mockRejectedValueOnce(new DOMException('Denied', 'NotAllowedError'))
  await render(<Screen />)
  expect(document.title).toContain('Возможен сон')
  await act(async () => { await vi.advanceTimersByTimeAsync(60_000) })
  expect(request).toHaveBeenCalledOnce()
  await act(async () => { document.querySelector<HTMLButtonElement>('[role="status"] button')!.click() })
  expect(request).toHaveBeenCalledTimes(2)
  expect(document.querySelector('[role="status"]')).toBeNull()
  expect(document.title).toBe('Quiz Party')
})

it('keeps unsupported browsers usable and restores the original tab title', async () => {
  const { render } = mount()
  Reflect.deleteProperty(navigator, 'wakeLock')
  await render(<Screen />)
  expect(document.querySelector('[role="status"]')?.textContent).toContain('настройки сна')
  expect(document.title).toContain('Возможен сон')
  await render(<Screen phase="question" />)
  expect(document.querySelector('[role="status"]')).toBeNull()
  await render(null)
  expect(document.title).toBe('Quiz Party')
  expect(request).not.toHaveBeenCalled()
})
