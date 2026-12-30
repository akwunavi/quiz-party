// @vitest-environment jsdom
import { act, type ReactNode } from 'react'
import { expect, it, vi } from 'vitest'
import { App } from './App'
import { mount } from './components/__tests__/mount'
import { getRoomId } from './lib/room'

vi.mock('./pages/HostGate', () => ({
  HostGate: ({ children }: { children: ReactNode }) => <section data-gate>{children}</section>,
}))
vi.mock('./pages/HostScreen', () => ({ HostScreen: () => 'host' }))
vi.mock('./pages/AdminPage', () => ({ AdminPage: () => 'admin' }))
vi.mock('./pages/PlayerPage', () => ({ PlayerPage: () => 'player' }))
vi.mock('./pages/editor/EditorApp', () => ({ EditorApp: () => 'editor' }))
vi.mock('./pages/LocalPage', () => ({ LocalPage: () => 'local' }))

async function openAt(hash: string) {
  history.replaceState(null, '', '/quiz-party/' + hash)
  const idle = vi.fn(() => 1)
  vi.stubGlobal('requestIdleCallback', idle)
  const { el, render } = mount()
  await render(<App />)
  await act(async () => { await vi.dynamicImportSettled() })
  return { el, idle }
}

it.each([
  ['', 'host', true],
  ['#/?room=hall', 'host', true],
  ['#/admin?room=hall&hide=1&dev=1', 'admin', true],
  ['#/player?room=hall&pack=quiz', 'player', false],
  ['#/editor', 'editor', false],
  ['#/local', 'local', false],
] as const)('прямая ссылка «%s» открывает %s', async (hash, screen, gated) => {
  const { el, idle } = await openAt(hash)
  expect(el.textContent).toBe(screen)
  expect(!!el.querySelector('[data-gate]')).toBe(gated)
  expect(location.hash).toBe(hash)
  if (screen === 'player') expect(idle).not.toHaveBeenCalled()
})

async function navigate(change: () => void) {
  await act(async () => {
    const changed = new Promise<void>(resolve => {
      window.addEventListener('hashchange', () => resolve(), { once: true })
    })
    change()
    await changed
  })
  await act(async () => { await vi.dynamicImportSettled() })
}

it('смена комнаты, переход на пульт и Назад сохраняют маршрут и параметры QR', async () => {
  const { el, idle } = await openAt('#/player?room=a&pack=q')
  await navigate(() => { location.hash = '#/player?room=b&pack=q' })
  expect(getRoomId()).toBe('b')
  expect(el.textContent).toBe('player')
  expect(idle).not.toHaveBeenCalled()
  await navigate(() => { location.hash = '#/admin?room=c&hide=1' })
  expect(el.querySelector('[data-gate]')?.textContent).toBe('admin')
  expect(getRoomId()).toBe('c')
  expect(idle).toHaveBeenCalled()
  await navigate(() => history.back())
  expect(el.textContent).toBe('player')
  expect(el.querySelector('[data-gate]')).toBeNull()
  expect(location.hash).toBe('#/player?room=b&pack=q')
  expect(getRoomId()).toBe('b')
})
