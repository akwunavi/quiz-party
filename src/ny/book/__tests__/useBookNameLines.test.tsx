// @vitest-environment jsdom
import { useRef } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../../../components/__tests__/mount'
import { useBookNameLines } from '../useBookNameLines'

function Row({ selector }: { selector: '.bkr-line' | '.bkf-row' }) {
  const ref = useRef<HTMLSpanElement>(null)
  useBookNameLines(ref, 'Команда', selector)
  return <div className={selector.slice(1)}><span ref={ref} style={{ lineHeight: '20px' }}>Команда</span></div>
}

it.each(['.bkr-line', '.bkf-row'] as const)('%s · перенос имени и возврат в одну строку', async selector => {
  let resize!: () => void
  const disconnect = vi.fn()
  vi.stubGlobal('ResizeObserver', class {
    constructor(update: () => void) { resize = update }
    observe() {}
    disconnect = disconnect
  })
  const { el, render } = mount()
  await render(<Row selector={selector} />)
  const line = el.querySelector(selector)!
  let height = 40
  Object.defineProperty(line.firstElementChild, 'offsetHeight', { get: () => height })
  resize()
  expect(line.hasAttribute('data-two')).toBe(true)
  height = 20
  resize()
  expect(line.hasAttribute('data-two')).toBe(false)
  await render(null)
  expect(disconnect).toHaveBeenCalledOnce()
})
