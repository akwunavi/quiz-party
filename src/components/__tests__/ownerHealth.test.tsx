// @vitest-environment jsdom
import { act } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { mount } from './mount'
import { OwnerHealth } from '../OwnerHealth'
import { parseReport, warnings, type Report } from '../../lib/ownerHealth'

afterEach(() => { vi.unstubAllEnvs() })
const getSession = vi.hoisted(() => vi.fn())
vi.mock('../../lib/supabase', () => ({ supabase: { auth: { getSession } } }))
const tick = 1800000000
const normal: Report = { schema: 1, at: tick, dump: tick - 500, media: tick - 250, check: tick - 180,
  disk: 52, migration: '0028', remote: 'disabled', replica: null, backup: 'ok' }

function prepare(role: boolean, report: unknown = normal) {
  vi.stubEnv('VITE_SUPABASE_URL', 'https://example.invalid')
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'example')
  getSession.mockResolvedValue({ data: { session: { user: { id: 'alice' }, access_token: 'fixture' } } })
  const fetcher = vi.fn(async (url: string) => {
    const data = url.endsWith('is_owner') ? role : url.endsWith('quiz-health/v1') ? report : []
    return { ok: true, status: 200, json: async () => data }
  })
  vi.stubGlobal('fetch', fetcher)
  return fetcher
}

it('does not trust stale roles or send the token to another session', async () => {
  const { render, el } = mount()
  const query = prepare(false)
  await render(<OwnerHealth ownerId="bob" />)
  expect(query).not.toHaveBeenCalled()
  await render(<OwnerHealth ownerId="alice" />)
  expect(query).toHaveBeenCalledTimes(1)
  expect(el.textContent).toBe('')
})

it('remains local with no status calls in a local game', async () => {
  const { render, el } = mount()
  const query = prepare(true)
  const flag = document.createElement('meta')
  flag.name = 'qp-local'
  document.head.append(flag)
  try {
    await render(<OwnerHealth ownerId="alice" />)
    expect(query).not.toHaveBeenCalled()
    expect(el.textContent).toBe('')
  } finally { flag.remove() }
})

it('warns while collapsed and resets after a successful refresh', async () => {
  const { render, el } = mount()
  const fixture = { ...normal, backup: 'failed' }
  prepare(true, fixture)
  await render(<OwnerHealth ownerId="alice" />)
  expect(el.querySelector('[role=alert]')?.textContent).toContain('Ошибка резервного')
  expect(el.textContent).not.toContain('0028')
  await act(async () => { el.querySelector('button')!.click() })
  expect(el.textContent).toContain('0028')
  expect(el.textContent).toContain('52%')
  fixture.backup = 'ok'
  await act(async () => { el.querySelector<HTMLButtonElement>('.qp-health-footer button')!.click() })
  expect(el.querySelector('[role=alert]')).toBeNull()
})

it('keeps API reachability separate from server telemetry and clears stale data on timeout', async () => {
  vi.useFakeTimers()
  const { render, el } = mount()
  prepare(true, null)
  await render(<OwnerHealth ownerId="alice" />)
  await act(async () => { el.querySelector('button')!.click() })
  expect(el.textContent).toContain('Доступна')
  expect(el.textContent).toContain('Нет данных')
  getSession.mockReturnValue(new Promise(() => {}))
  await act(async () => { el.querySelector<HTMLButtonElement>('.qp-health-footer button')!.click() })
  await act(async () => { vi.advanceTimersByTime(8100) })
  expect(el.textContent).not.toContain('Доступна')
  expect(el.textContent).toContain('Не удалось проверить')
})

it('rejects invalid reports and detects delayed backups', () => {
  expect(parseReport({ ...normal, disk: 105 })).toBeNull()
  expect(parseReport({ ...normal, migration: '29' })).toBeNull()
  expect(parseReport({ ...normal, replica: tick + 20 })).toBeNull()
  expect(warnings(normal)).toEqual([])
  expect(warnings({ ...normal, dump: null })).toContain('Не найдена копия БД')
  expect(warnings({ ...normal, backup: 'unknown', check: null, media: tick-15000 }))
    .toContain('Проверка копии не подтверждена')
  expect(warnings({ ...normal, disk: 0, remote: 'failed', dump: tick - 100000 })).toHaveLength(3)
})
