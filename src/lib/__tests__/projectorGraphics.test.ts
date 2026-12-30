import { afterEach, expect, it, vi } from 'vitest'
import { needsProjectorGraphics } from '../projectorGraphics'

afterEach(() => {
  vi.useRealTimers()
  vi.doUnmock('../cinematicThree')
  vi.resetModules()
})

it.each([
  ['classic', false, false, false],
  ['classic', true, false, true],
  ['ny_book', false, true, true],
  ['theatre', true, true, false],
  ['enchanted_forest', false, true, false],
  ['enchanted_forest', true, false, true],
  ['new_year', true, true, true],
] as const)('пакет %s, интро %s, финал %s, подготовка WebGL %s', (theme, intro, finale, needed) => {
  expect(needsProjectorGraphics(theme, intro, finale)).toBe(needed)
})

it('одна подготовка на пакет, две сцены используют уже загруженный код', async () => {
  const renderer = vi.fn()
  const load = vi.fn(() => ({ WebGLRenderer: renderer }))
  vi.doMock('../cinematicThree', load)
  const { prepareGraphics, sceneGraphics } = await import('../projectorGraphics')
  const warm = prepareGraphics()
  expect(prepareGraphics()).toBe(warm)
  expect((await sceneGraphics())?.WebGLRenderer).toBe(renderer)
  expect((await sceneGraphics())?.WebGLRenderer).toBe(renderer)
  expect(load).toHaveBeenCalledOnce()
  expect(renderer).not.toHaveBeenCalled()
})

it('при обрыве связи до старта сцены доступен запасной вариант', async () => {
  vi.doMock('../cinematicThree', () => { throw Error('offline') })
  const { sceneGraphics } = await import('../projectorGraphics')
  expect(await sceneGraphics()).toBeNull()
})

it('долгое чтение не задерживает игру и доступно следующей сцене', async () => {
  vi.useFakeTimers()
  let release!: () => void
  const ready = new Promise<void>(resolve => { release = resolve })
  vi.doMock('../cinematicThree', async () => { await ready; return { WebGLRenderer: vi.fn() } })
  const { sceneGraphics } = await import('../projectorGraphics')
  const result = sceneGraphics()
  await vi.advanceTimersByTimeAsync(3000)
  expect(await result).toBeNull()
  release()
  expect(await sceneGraphics()).toBeTruthy()
})
