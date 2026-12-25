import { afterEach, expect, it, vi } from 'vitest'
import { resetAppCache } from '../resetAppCache'

function setup() {
  const href = 'https://example.test/quiz-party/#/admin?room=1'
  const scope = new URL(import.meta.env.BASE_URL, href).href
  const unregister = vi.fn().mockResolvedValue(true)
  const other = vi.fn()
  const remove = vi.fn().mockResolvedValue(true)
  const request = vi.fn().mockResolvedValue(new Response('', { headers: { 'Content-Type': 'text/html; charset=UTF-8' } }))
  vi.stubGlobal('fetch', request)
  vi.stubGlobal('location', { href })
  vi.stubGlobal('navigator', { serviceWorker: {
    getRegistrations: async () => [{ scope, unregister }, { scope: scope + 'other/', unregister: other }],
  } })
  vi.stubGlobal('window', { caches: { keys: async () => ['qp-10.198', 'qp-bd-123', 'other'], delete: remove } })
  return { scope, request, unregister, other, remove }
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

it('проверяет сервер и очищает только приложение', async () => {
  const { scope, request, unregister, other, remove } = setup()
  await resetAppCache()
  expect(request).toHaveBeenCalledWith(scope, expect.objectContaining({ method: 'HEAD', cache: 'no-store' }))
  expect(unregister).toHaveBeenCalledOnce()
  expect(other).not.toHaveBeenCalled()
  expect(remove.mock.calls).toEqual([['qp-10.198'], ['qp-bd-123']])
})

it.each([new Response(null, { status: 503 }), new Response('wrong content')])(
  'при ошибке сервера или подмене типа страницы сохраняет кеш %#', async response => {
    const { request, unregister, remove } = setup()
    request.mockResolvedValueOnce(response)
    await expect(resetAppCache()).rejects.toThrow(/Кеш сохранён/)
    expect(unregister).not.toHaveBeenCalled()
    expect(remove).not.toHaveBeenCalled()
  },
)

it('отменяет зависшую проверку связи без очистки', async () => {
  vi.useFakeTimers()
  const { request, unregister, remove } = setup()
  request.mockImplementationOnce((_, { signal }) => new Promise((_, reject) => {
    signal.addEventListener('abort', () => reject(new Error('timeout')))
  }))
  const check = expect(resetAppCache()).rejects.toThrow(/Кеш сохранён/)
  await vi.advanceTimersByTimeAsync(8000)
  await check
  expect(unregister).not.toHaveBeenCalled()
  expect(remove).not.toHaveBeenCalled()
})

it('при отказе браузера не продолжает удаление', async () => {
  const { unregister, remove } = setup()
  unregister.mockRejectedValueOnce(new Error('denied'))
  await expect(resetAppCache()).rejects.toThrow(/оставлена открытой/)
  expect(remove).not.toHaveBeenCalled()
})
