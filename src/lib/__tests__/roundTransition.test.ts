import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { retryRoundTransition } from '../roundTransition'
import type { BagResult } from '../sessionBag'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

const written: BagResult = { status: 'written', next: {} }
const conflict: BagResult = { status: 'conflict' }
const skipped: BagResult = { status: 'skipped' }

it('повтор после ошибки и конфликта читает новый снимок при каждой записи', async () => {
  let rev = 1
  const calls: number[] = []
  retryRoundTransition(async () => {
    calls.push(rev)
    if (rev === 1) throw new Error('offline')
    return rev === 2 ? conflict : written
  })
  expect(calls).toEqual([1])
  rev++
  await vi.advanceTimersByTimeAsync(1999)
  expect(calls).toEqual([1])
  await vi.advanceTimersByTimeAsync(1)
  rev++
  await vi.runAllTimersAsync()
  expect(calls).toEqual([1, 2, 3])
})

it.each([[30, 2000], [10, 1500]])('одна запись и до %i повторов с интервалом %i мс', async (retries, retryMs) => {
  const write = vi.fn(async () => conflict)
  const start = Date.now()
  retryRoundTransition(write, { retries, retryMs })
  await vi.runAllTimersAsync()
  expect(write).toHaveBeenCalledTimes(retries + 1)
  expect(Date.now() - start).toBe(retries * retryMs)
  expect(vi.getTimerCount()).toBe(0)
})

it('по умолчанию пропущенный переход не повторяется', async () => {
  const write = vi.fn(async () => skipped)
  retryRoundTransition(write)
  await vi.runAllTimersAsync()
  expect(write).toHaveBeenCalledTimes(1)
})

it('повтор пропущенного перехода прекращается после смены хода', async () => {
  let current = true
  const write = vi.fn(async () => skipped)
  retryRoundTransition(write, { afterMs: 200, retrySkippedMs: () => current ? 1000 : undefined })
  await vi.advanceTimersByTimeAsync(199)
  expect(write).not.toHaveBeenCalled()
  await vi.advanceTimersByTimeAsync(1000)
  expect(write).toHaveBeenCalledTimes(1)
  current = false
  await vi.advanceTimersByTimeAsync(1)
  expect(write).toHaveBeenCalledTimes(2)
  expect(vi.getTimerCount()).toBe(0)
})

it('при уходе с экрана до истечения срока ничего не пишет', async () => {
  const write = vi.fn(async () => written)
  const cancel = retryRoundTransition(write, { afterMs: -50 })
  cancel()
  await vi.runAllTimersAsync()
  expect(write).not.toHaveBeenCalled()
})

it('запоздалый конфликт после отмены не оставляет таймер', async () => {
  let complete!: (result: BagResult) => void
  const cancel = retryRoundTransition(() => new Promise(resolve => { complete = resolve }))
  cancel()
  complete(conflict)
  await Promise.resolve()
  expect(vi.getTimerCount()).toBe(0)
})

it('отмена очищает оба независимых повтора начала и конца отрывка', async () => {
  const write = vi.fn(async () => conflict)
  const start = retryRoundTransition(write, { retries: 10, retryMs: 1500 })
  const finish = retryRoundTransition(write)
  await vi.advanceTimersByTimeAsync(10)
  expect(vi.getTimerCount()).toBe(2)
  start()
  finish()
  expect(vi.getTimerCount()).toBe(0)
  expect(write).toHaveBeenCalledTimes(2)
})
