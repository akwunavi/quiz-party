// @vitest-environment jsdom
import { act } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { mount } from '../../components/__tests__/mount'
import type { LoadedPack } from '../../lib/packLoader'
import { checkPackOfflineStatus, downloadPackForOffline, requestPersistentStorage, type PreloadProgress } from '../../lib/packPreload'
import { warmServiceWorker } from '../../lib/sw'
import { usePackOffline } from '../usePackOffline'

vi.mock('../../lib/packPreload', () => ({
  checkPackOfflineStatus: vi.fn(), downloadPackForOffline: vi.fn(), requestPersistentStorage: vi.fn(),
}))
vi.mock('../../lib/sw', () => ({ warmServiceWorker: vi.fn() }))

const first = { id: 'one', theme: 'classic', rounds: [{ mechanic: 'race', settings: {} }], settings: { show_intro: true } } as unknown as LoadedPack
const next = { ...first, id: 'two', theme: 'theatre' } as LoadedPack
const done: PreloadProgress = { total: 4, done: 4, failed: [], running: false, bytes: 42 }

function pending<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>(r => { resolve = r })
  return { promise, resolve }
}

async function setup() {
  const view = mount()
  let state!: ReturnType<typeof usePackOffline>
  function Panel({ pack }: { pack: LoadedPack | null }) {
    state = usePackOffline(pack)
    return null
  }
  const select = (p: LoadedPack | null) => view.render(<Panel pack={p} />)
  await select(first)
  return { select, read: () => state }
}

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(requestPersistentStorage).mockResolvedValue('granted')
  vi.mocked(checkPackOfflineStatus).mockResolvedValue({ have: 1, total: 3 })
  vi.mocked(downloadPackForOffline).mockResolvedValue(done)
})

it('после смены пакета ни прогресс, ни готовность предыдущего не заменяют состояние нового', async () => {
  const old = pending<PreloadProgress>()
  let report!: (p: PreloadProgress) => void
  vi.mocked(downloadPackForOffline).mockImplementationOnce((_pack, emit) => {
    report = emit
    emit({ ...done, done: 1, running: true })
    return old.promise
  })
  const { read, select } = await setup()
  await act(async () => { void read().start() })
  expect(read().running).toBe(true)
  await select({ ...first })
  expect(checkPackOfflineStatus).toHaveBeenCalledTimes(1)
  expect(read().running).toBe(true)
  await select(next)
  await act(async () => { report(done); old.resolve(done) })
  expect(read().progress).toBeNull()
  expect(read().status).toEqual({ have: 1, total: 3 })
  await act(async () => { await read().start() })
  const arena = import.meta.env.BASE_URL + 'arena/'
  expect(warmServiceWorker).toHaveBeenNthCalledWith(1, [arena + 'night-stadium.webp', arena + 'butterfly.webp'], true)
  expect(warmServiceWorker).toHaveBeenNthCalledWith(2, [
    arena + 'theatre/city.jpg', arena + 'theatre/spectators.png', arena + 'theatre/track.jpg', arena + 'butterfly.webp',
  ], false)
  expect(read().status).toEqual({ have: 4, total: 4 })
})

it('два нажатия до разрешения браузера и повторный выбор того же пакета не запускают старую загрузку', async () => {
  const wait = pending<'granted'>()
  vi.mocked(requestPersistentStorage).mockReturnValueOnce(wait.promise)
  const { read, select } = await setup()
  await act(async () => { void read().start(); void read().start() })
  expect(requestPersistentStorage).toHaveBeenCalledTimes(1)
  await select(null)
  await select(first)
  await act(async () => { wait.resolve('granted') })
  expect(downloadPackForOffline).not.toHaveBeenCalled()
  expect(warmServiceWorker).not.toHaveBeenCalled()
  await act(async () => { await read().start() })
  expect(downloadPackForOffline).toHaveBeenCalledTimes(1)
})

it('запоздавшая проверка кеша не отменяет результат скачивания', async () => {
  const old = pending<{ have: number; total: number }>()
  vi.mocked(checkPackOfflineStatus).mockReturnValueOnce(old.promise)
  const { read } = await setup()
  await act(async () => { await read().start() })
  await act(async () => { old.resolve({ have: 0, total: 4 }) })
  expect(read().status).toEqual({ have: 4, total: 4 })
})

it('возврат в ещё загружаемый пакет показывает текущий прогресс и итог, без второго скачивания', async () => {
  const wait = pending<PreloadProgress>()
  vi.mocked(downloadPackForOffline).mockImplementationOnce(async (_pack, emit) => {
    emit({ ...done, done: 2, running: true })
    const result = await wait.promise
    emit(result)
    return result
  })
  const { read, select } = await setup()
  await act(async () => { void read().start() })
  await select(next)
  expect(read().progress).toBeNull()
  await select(first)
  expect(read().progress?.done).toBe(2)
  expect(read().running).toBe(true)
  await act(async () => { void read().start(); wait.resolve(done) })
  expect(downloadPackForOffline).toHaveBeenCalledTimes(1)
  expect(read().running).toBe(false)
  expect(read().status).toEqual({ have: 4, total: 4 })
})
