import { expect, it, vi } from 'vitest'
import { deck, podiumScale, steps, theatrePodium, theatreSelect } from '../theatreBoards'
import { lanes, scales, laneHeight, trackTop } from '../theatreLayout'
import { buildTheatre } from '../theatre'
import { raceFor, stateAt } from '../../engine'
import { buildCameraTrack, worldX, DOG_ENVELOPE, LANE_RULES } from '../camera'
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

it('камера и параллакс вычисляются из кадра, включая паузу и повторный вход', () => {
  const a = show(328, 42)
  const finish = a.race.dogs[a.race.places[0]].crossing
  const start = a.at(8).frame, mid = a.at(30).frame
  expect(mid.x - start.x).toBeGreaterThan(22 * 70)
  expect(mid.far).toBeGreaterThan(start.far)
  expect(mid.far).toBeLessThan(mid.bridge)
  expect(mid.bridge).toBeLessThan(mid.x)
  expect(start.far).toBeGreaterThanOrEqual(0)
  const paused = a.at(finish - 4)
  expect(a.at(finish).frame.far + 1920).toBeLessThanOrEqual(3100)
  expect(a.at(finish).frame.bridge).toBeGreaterThan(paused.frame.bridge)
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

function canvas() {
  const labels: string[] = [], lights: number[] = [], angles: number[] = []
  let depth = 0
  const context = new Proxy({
    globalAlpha: 1,
    save() { depth++ }, restore() { depth-- },
    rotate(a: number) { angles.push(a) },
    fillRect(x: number, y: number, w: number) { if (y === 354 && w === 46) lights.push(x) },
    fillText(value: string) { labels.push(value) },
    measureText() { return { width: 65 } },
    createImageData(w: number, h: number) { return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) } },
    getImageData() { return { width: 768, height: 512, data: new Uint8ClampedArray(768 * 512 * 4) } },
    createLinearGradient() { return { addColorStop() {} } },
    createRadialGradient() { return { addColorStop() {} } },
  }, {
    get: (target, key) => Reflect.get(target, key) ?? (() => {}),
  }) as unknown as CanvasRenderingContext2D
  return { context, labels, lights, angles, depth: () => depth }
}

it('все специальные позы помещаются на пяти неподвижных дорожках', () => {
  lanes.forEach((y, i) => {
    const top = trackTop + i * laneHeight
    if (i) {
      const prev = lanes[i - 1] + DOG_ENVELOPE.down[i - 1] * scales[i - 1]
      expect(y - DOG_ENVELOPE.up[i] * scales[i] - prev).toBeGreaterThanOrEqual(LANE_RULES.minGap)
    }
    // Полоса в track.jpg занимает [край − 1, край + 3), оставляем по пикселю с обеих сторон.
    expect(y - DOG_ENVELOPE.up[i] * scales[i]).toBeGreaterThanOrEqual(top + 4)
    expect(y + (DOG_ENVELOPE.down[i] + 1) * scales[i]).toBeLessThanOrEqual(top + laneHeight - 2)
  })
  const { context, labels, lights, depth } = canvas()
  const set = buildTheatre(null, null, null)
  for (const [x, progress] of [[0, 0], [3000, .45], [5600, 1]]) {
    lights.length = 0
    set.draw(context, theatreFrame(x, [progress]), progress * 42, [])
    expect(lights).toEqual(Array.from({ length: 12 }, (_, i) => 57 + 160 * i))
    expect(labels.includes('ФИНИШ')).toBe(progress === 1)
    expect(depth()).toBe(0)
  }
  set.destroy()
})

it('болельщики реагируют по часам гонки, перемотка воспроизводит жесты, холсты освобождаются', () => {
  const { context, angles, depth } = canvas()
  const sheets: { width: number; height: number }[] = []
  vi.stubGlobal('document', {
    createElement() {
      const sheet = { width: 0, height: 0, getContext: () => context }
      sheets.push(sheet)
      return sheet
    },
  })
  try {
    const set = buildTheatre(null, { naturalWidth: 768, naturalHeight: 512 } as HTMLImageElement, null)
    const at = (t: number) => {
      angles.length = 0
      set.draw(context, theatreFrame(5600, [1]), t, [], 41)
      return angles.slice()
    }
    const finish = at(41)
    expect(finish.length).toBeGreaterThan(5)
    expect(at(41.38)).not.toEqual(finish)
    expect(at(41)).toEqual(finish)
    expect(depth()).toBe(0)
    set.destroy()
    expect(sheets.length).toBeGreaterThan(1)
    expect(sheets.every(s => !s.width && !s.height)).toBe(true)
  } finally { vi.unstubAllGlobals() }
})

const names = ['Фрэнк', 'Зефир', 'Рокки', 'Пупс', 'Луна']
it('на выборе и подготовке сохраняются пять анимаций, имена пакета, счётчики и статус', () => {
  const { context, labels } = canvas(), dog = vi.fn()
  theatreSelect(context, null, { names, counts: [0, 0, 13, 1, 0], dog, closed: true,
    status: { title: 'Подготовка', sub: 'Загрузка звука' } }, 1, 1)
  expect(dog.mock.calls.map(args => args[0])).toEqual([0, 1, 2, 3, 4])
  expect(labels).toEqual(expect.arrayContaining([...names, '13', 'Подготовка', 'Загрузка звука']))
  expect(labels.filter(s => s === 'ВЫБРАН')).toHaveLength(2)
})

it('на пьедестале призёры раскрываются от третьего к первому. Плоскость вмещает опору всех пяти собак', () => {
  // Границы лап относительно stableAnchor в ячейках 227×283 по трём клипам выбора.
  expect(deck.width / 2 - 20).toBeGreaterThan(111 * podiumScale)
  expect(deck.back).toBeGreaterThan(65 * podiumScale)
  expect(deck.front).toBeGreaterThan(5 * podiumScale)
  expect(steps.map(s => s.place)).toEqual([1, 0, 2])
  const { context, labels, depth } = canvas()
  for (let winner = 0; winner < 5; winner++) {
    const places = names.map((_, i) => (winner + i) % 5)
    for (let shown = 0; shown <= 3; shown++) {
      const dog = vi.fn()
      theatrePodium(context, null, { places, names, shown, dog, teamsByDog: names.map(() => []),
        scores: [{ team: 'Команда', dog: winner + 1, points: 5 }] }, shown * 1.3)
      expect(dog).toHaveBeenCalledTimes(shown)
      for (const s of steps.filter(s => s.place >= 3 - shown)) {
        expect(dog).toHaveBeenCalledWith(places[s.place], s.x, s.y, podiumScale)
      }
    }
  }
  expect(labels).toEqual(expect.arrayContaining(['Команда', '+5']))
  expect(depth()).toBe(0)
})
