import { afterEach, expect, it, vi } from 'vitest'
import { prepareGraphics } from '../projectorGraphics'
import { warmServiceWorker } from '../sw'

vi.mock('../../pages/HostScreen', () => ({}))
vi.mock('../../pages/AdminPage', () => ({}))
vi.mock('../projectorGraphics', () => ({ prepareGraphics: vi.fn() }))

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})

it.each([true, false])('офлайн-кеш не зависит от готовности 3D, заставка включена %s', async graphics => {
  const postMessage = vi.fn()
  const origin = 'https://quiz.test'
  const script = origin + '/assets/app.js'
  vi.stubGlobal('navigator', { serviceWorker: { ready: Promise.resolve({}), controller: { postMessage } } })
  vi.stubGlobal('window', { isSecureContext: true })
  vi.stubGlobal('location', { origin })
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue(
    [script, script, 'https://other.test/x'].map(name => ({ name } as PerformanceEntry)),
  )
  let release!: () => void
  vi.mocked(prepareGraphics).mockReturnValue(new Promise(resolve => { release = () => resolve(null) }))
  try {
    await warmServiceWorker(['/arena.webp'], graphics)
    expect(prepareGraphics).toHaveBeenCalledTimes(graphics ? 1 : 0)
    expect(postMessage).toHaveBeenCalledTimes(1)
    expect(postMessage).toHaveBeenCalledWith({ type: 'warm', urls: [script, origin + '/arena.webp'] })
  } finally {
    release()
  }
}, 2000)
