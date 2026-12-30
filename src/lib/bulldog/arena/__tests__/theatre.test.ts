import { expect, it, vi } from 'vitest'
import { buildTheatre } from '../theatre'
import { raceFor, stateAt } from '../../engine'
import { buildCameraTrack, worldX } from '../camera'
import { theatreFrame, theatreX } from '../theatreMotion'

function show(seed: number, duration: number) {
  const race = raceFor(seed, duration)
  const camera = buildCameraTrack(race, 0, race.end)
  return {
    race,
    at(t: number) {
      const progress = race.dogs.map(d => stateAt(d, t).progress)
      const frame = theatreFrame(camera.at(t).x, progress)
      return { frame, xs: progress.map(p => theatreX(p, frame)) }
    },
  }
}

it('параллакс и раскрытие сцены вычисляются из кадра, включая паузу и повторный вход', () => {
  const a = show(328, 42)
  const finish = a.race.dogs[a.race.places[0]].crossing
  const start = a.at(8).frame, mid = a.at(30).frame
  expect(mid.x - start.x).toBeGreaterThan(22 * 70)
  expect(mid.far).toBeGreaterThan(start.far)
  expect(mid.far).toBeLessThan(mid.roofs)
  expect(mid.roofs).toBeLessThan(mid.bridge)
  expect(mid.bridge).toBeLessThan(mid.x)
  expect(start.opening).toBe(0)
  const paused = a.at(finish - 4)
  expect(paused.frame.opening).toBeGreaterThan(0)
  expect(paused.frame.opening).toBeLessThan(1)
  expect(a.at(finish).frame.opening).toBe(1)
  expect(a.at(finish - 4)).toEqual(paused)
  expect(show(328, 42).at(finish - 4)).toEqual(paused)
})

it('пять дорожек в кадре, отставшие не обрезаны, финиш совпадает с пересечением носом', () => {
  for (const [seed, duration] of [[1, 20], [328, 42], [39, 120]]) {
    const { race, at } = show(seed, duration)
    let left = Infinity, right = -Infinity, previous = 0, reverse = 0
    for (let t = 0; t < race.end; t += .05) {
      const { frame, xs } = at(t)
      left = Math.min(left, ...xs)
      right = Math.max(right, ...xs)
      reverse = Math.max(reverse, previous - frame.x)
      previous = frame.x
    }
    expect(left).toBeGreaterThan(420)
    expect(right).toBeLessThan(1730)
    expect(reverse).toBeLessThan(.01)
    for (const dog of race.dogs) for (const offset of [-18, 0, 29]) {
      const gap = (dt: number) => {
        const t = dog.crossing + dt, frame = at(t).frame
        const tip = theatreX(stateAt(dog, t).progress, frame, offset) + offset
        return tip - (worldX(1) - frame.x)
      }
      expect(gap(-.01)).toBeLessThan(0)
      expect(gap(0)).toBeCloseTo(0, 2)
      expect(gap(.01)).toBeGreaterThan(0)
    }
  }
})

it('при пропаже декораций рисует город, разделяет задник над финишем и освобождает слои', () => {
  const sheets: { width: number; height: number }[] = []
  const labels: string[] = []
  let clips = 0, depth = 0
  const context = new Proxy({
    save() { depth++ }, restore() { depth-- }, clip() { clips++ },
    fillText(value: string) { labels.push(value) },
    measureText() { return { width: 65 } },
    createLinearGradient() { return { addColorStop() {} } },
    createRadialGradient() { return { addColorStop() {} } },
  }, {
    get: (target, key) => Reflect.get(target, key) ?? (() => {}),
  }) as unknown as CanvasRenderingContext2D
  vi.stubGlobal('document', {
    createElement() {
      const canvas = { width: 0, height: 0, getContext: () => context }
      sheets.push(canvas)
      return canvas
    },
  })
  try {
    const set = buildTheatre(null, null, null)
    set.draw(context, theatreFrame(0, [0]), 0, [])
    expect(labels).not.toContain('ФИНИШ')
    expect(sheets.length).toBeGreaterThan(0)
    set.draw(context, theatreFrame(5000, [.91]), 41, [])
    expect(labels).toContain('ФИНИШ')
    expect(clips).toBe(2)
    expect(depth).toBe(0)
    set.destroy()
    expect(sheets.every(s => !s.width && !s.height)).toBe(true)
  } finally { vi.unstubAllGlobals() }
})
