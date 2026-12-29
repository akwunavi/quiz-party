// @vitest-environment jsdom
import { act } from 'react'
import { expect, it, vi } from 'vitest'
import { mount } from '../components/__tests__/mount'
import { useLiveWindow } from './useLiveWindow'

function Form() {
  const phase = useLiveWindow(5000, 10000, 'bid')
  return <span>{phase}</span>
}

function setup(now: number) {
  vi.useFakeTimers()
  vi.setSystemTime(now)
  const mark = vi.fn()
  vi.stubGlobal('performance', { mark, getEntriesByName: () => [] })
  return { ...mount(), mark }
}

it('фиксирует открытие таймером один раз без данных команды', async () => {
  const { render, el, mark } = setup(4500)
  await render(<Form />)
  expect(el.textContent).toBe('waiting')
  await act(async () => { await vi.advanceTimersByTimeAsync(500) })
  expect(el.textContent).toBe('open')
  await act(async () => {
    window.dispatchEvent(new Event('pageshow'))
    await vi.advanceTimersByTimeAsync(5000)
  })
  expect(el.textContent).toBe('closed')
  expect(mark.mock.calls).toEqual([['qp.bid.wake', { detail: {
    end: 10000, sinceStartMs: 0, leftMs: 5000, synced: false, hidden: document.hidden,
  } }]])
})

it('если форма пришла уже открытой, не приписывает задержку таймеру', async () => {
  const { render, el, mark } = setup(5600)
  await render(<Form />)
  expect(el.textContent).toBe('open')
  expect(mark).not.toHaveBeenCalled()
})

it('недоступность измерений не мешает открытию', async () => {
  const { render, el, mark } = setup(4900)
  mark.mockImplementation(() => { throw Error('unavailable') })
  await render(<Form />)
  await act(async () => { await vi.advanceTimersByTimeAsync(100) })
  expect(el.textContent).toBe('open')
})
