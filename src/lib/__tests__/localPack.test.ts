import { afterEach, expect, it, vi } from 'vitest'
import { loadPack, listPacks } from '../packLoader'
import { getRoomId } from '../room'

vi.mock('../supabase', () => ({ supabase: { from: () => { throw new Error('запрос в облако') } } }))
vi.mock('../transport/mode', () => ({ isLocalMode: () => true }))
vi.mock('../transport/localPin', () => ({ localPinHeaders: () => ({ 'X-QP-PIN': '123456' }) }))

afterEach(() => { vi.unstubAllGlobals() })

it('локальная ссылка без room открывает единственную сессию сервера', () => {
  vi.stubGlobal('window', { location: { hash: '#/player' } })
  expect(getRoomId()).toBe('local')
})

it('пакет и список читаются локально, игрок не получает кеш ведущего', async () => {
  const snapshot = { id: 'p1', name: 'Тест', rounds: [] }
  const fetcher = vi.fn(async (url: string) => {
    if (url === '/api/pack') return Response.json([{ id: 'p1' }])
    if (url === '/api/pack/p1?role=host') return Response.json({ ...snapshot, private: true })
    if (url === '/api/pack/p1?role=player') return Response.json(snapshot)
    throw new Error(url)
  })
  vi.stubGlobal('fetch', fetcher)
  expect(await listPacks()).toEqual([{ id: 'p1' }])
  expect(await loadPack('p1')).toHaveProperty('private', true)
  expect(await loadPack('p1', false, false, true)).toEqual(snapshot)
  expect(fetcher).toHaveBeenCalledTimes(3)
})

it('нет пакета на сервере — не подставляет старый локальный кеш', async () => {
  const getItem = vi.fn(() => JSON.stringify({ id: 'p1', rounds: [] }))
  vi.stubGlobal('localStorage', { getItem })
  vi.stubGlobal('fetch', async () => Response.json({ error: 'нет пакета' }, { status: 404 }))
  await expect(loadPack('p1', false, false, true)).rejects.toThrow('нет пакета')
  expect(getItem).not.toHaveBeenCalled()
})
