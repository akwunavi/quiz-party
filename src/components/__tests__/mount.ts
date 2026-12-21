import { act, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, vi } from 'vitest'

export function mount() {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const el = document.createElement('div')
  document.body.append(el)
  const root = createRoot(el)
  afterCleanup.push(() => {
    act(() => root.unmount())
    el.remove()
  })
  return { el, render: async (node: ReactNode) => {
    await act(async () => { root.render(node) })
  } }
}

const afterCleanup: Array<() => void> = []
afterEach(() => {
  while (afterCleanup.length) afterCleanup.pop()?.()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
