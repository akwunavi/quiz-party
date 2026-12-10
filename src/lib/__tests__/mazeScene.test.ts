import { describe, it, expect } from 'vitest'
import {
  MAZE_GEO, BEACON_CS, mazeProject, mazeBeaconLayout, mazeCamera, mazeFitScale, rasterRegion, rasterCellPx,
} from '../mazeScene'
import { buildMaze, MAZE_W, MAZE_H } from '../mazeGen'

describe('mazeProject: проекция стола на сцену (та же, что у браузера: perspective + rotateX)', () => {
  const head = { x: 10.5, y: 20.5 }
  it('голова стоит в якоре наклона', () => {
    const p = mazeProject(head, head)
    expect(p.x).toBeCloseTo(MAZE_GEO.ax, 9); expect(p.y).toBeCloseTo(MAZE_GEO.ay, 9)
  })
  it('вперёд (вверх по карте) — выше на экране и мельче; назад — ниже и крупнее', () => {
    const ahead = mazeProject({ x: 10.5 + 3, y: 20.5 - 6 }, head), behind = mazeProject({ x: 10.5 + 3, y: 20.5 + 6 }, head)
    const flat = (dy: number) => MAZE_GEO.ay + dy * MAZE_GEO.cell * Math.cos((MAZE_GEO.tiltDeg * Math.PI) / 180)
    expect(ahead.y).toBeLessThan(MAZE_GEO.ay); expect(behind.y).toBeGreaterThan(MAZE_GEO.ay)
    // горизонтальный сдвиг на 3 клетки: вверху меньше, внизу больше, чем на уровне головы
    const dxAhead = ahead.x - MAZE_GEO.ax, dxBehind = behind.x - MAZE_GEO.ax, dxLevel = mazeProject({ x: 13.5, y: 20.5 }, head).x - MAZE_GEO.ax
    expect(dxAhead).toBeLessThan(dxLevel); expect(dxBehind).toBeGreaterThan(dxLevel)
    // перспектива вблизи якоря почти не искажает вертикаль: между плоской раскладкой и проекцией — не более 40%
    expect(Math.abs(ahead.y - flat(-6))).toBeLessThan(Math.abs(flat(-6) - MAZE_GEO.ay) * 0.4)
  })
  it('стол плоский (показ карты целиком): чистый масштаб, перспективы нет', () => {
    const p = mazeProject({ x: 15.5, y: 25.5 }, head, 0.5, 0)
    expect(p.x).toBeCloseTo(MAZE_GEO.ax + 5 * MAZE_GEO.cell * 0.5, 9)
    expect(p.y).toBeCloseTo(MAZE_GEO.ay + 5 * MAZE_GEO.cell * 0.5, 9)
  })
  it('монотонна по вертикали: чем дальше вперёд, тем выше (маяки не «переворачиваются»)', () => {
    let prev = Infinity
    for (let dy = -12; dy <= 12; dy += 2) { const y = mazeProject({ x: head.x, y: head.y + dy }, head).y; expect(y).toBeGreaterThan(-1e9); if (dy > -12) expect(y).toBeGreaterThan(prev); prev = y }
  })
})

describe('mazeBeaconLayout: монеты не налезают', () => {
  const cs = BEACON_CS
  it('далеко друг от друга — ножки стандартные', () => {
    const r = mazeBeaconLayout([{ digit: 1, x: 40, y: 30 }, { digit: 2, x: 60, y: 30 }], cs)
    expect(r.every(x => x.lift === 0)).toBe(true)
  })
  it('рядом по горизонтали и по вертикали — верхняя поднимается, нижняя держит стандартную', () => {
    const r = mazeBeaconLayout([{ digit: 1, x: 50, y: 30 }, { digit: 2, x: 50, y: 28 }], cs)
    expect(r.find(x => x.digit === 1)!.lift).toBe(0)
    const up = r.find(x => x.digit === 2)!.lift
    expect(up).toBeGreaterThan(0)
    // после подъёма центры монет разведены не меньше чем на 1,25 диаметра
    expect((30 - 0) - (28 - up)).toBeGreaterThanOrEqual(cs * 1.25 - 1e-9)
  })
  it('три двери в кучке — каждая следующая выше предыдущей на диаметр с запасом', () => {
    const r = mazeBeaconLayout([{ digit: 1, x: 50, y: 30 }, { digit: 2, x: 52, y: 29 }, { digit: 3, x: 48, y: 28.5 }], cs)
    const top = (d: number, y: number) => y - r.find(x => x.digit === d)!.lift
    const ys = [top(1, 30), top(2, 29), top(3, 28.5)].sort((a, b) => b - a)
    expect(ys[0] - ys[1]).toBeGreaterThanOrEqual(cs * 1.25 - 1e-9); expect(ys[1] - ys[2]).toBeGreaterThanOrEqual(cs * 1.25 - 1e-9)
  })
  it('порядок входа не важен', () => {
    const a = mazeBeaconLayout([{ digit: 1, x: 50, y: 30 }, { digit: 2, x: 50, y: 28 }], cs)
    const b = mazeBeaconLayout([{ digit: 2, x: 50, y: 28 }, { digit: 1, x: 50, y: 30 }], cs)
    expect(a.find(x => x.digit === 2)!.lift).toBeCloseTo(b.find(x => x.digit === 2)!.lift, 9)
  })
})

describe('камера и растр', () => {
  const m = buildMaze(7, 11, 10)
  it('область растра — рамка карты с полями внутри холста', () => {
    const r = rasterRegion(m)
    expect(r.rx0).toBeGreaterThanOrEqual(0); expect(r.ry0).toBeGreaterThanOrEqual(0)
    expect(r.rx0 + r.rw).toBeLessThanOrEqual(MAZE_W); expect(r.ry0 + r.rh).toBeLessThanOrEqual(MAZE_H)
    expect(r.rx0).toBeLessThanOrEqual(m.bbox.x0); expect(r.rx0 + r.rw - 1).toBeGreaterThanOrEqual(m.bbox.x1)
    expect(r.ry0).toBeLessThanOrEqual(m.bbox.y0); expect(r.ry0 + r.rh - 1).toBeGreaterThanOrEqual(m.bbox.y1)
  })
  it('растр: ширина ≤ 2560, высота ≤ 1440, клетка 12…64 px', () => {
    for (const [w, h] of [[22, 19], [60, 40], [100, 56], [130, 120]]) {
      const cp = rasterCellPx(w, h)
      expect(cp).toBeGreaterThanOrEqual(12); expect(cp).toBeLessThanOrEqual(64)
      if (cp > 12) { expect(w * cp).toBeLessThanOrEqual(2560); expect(h * cp).toBeLessThanOrEqual(1440) }
    }
  })
  it('показ карты целиком: плоский стол, вся область в 88×50 единиц сцены; игра — масштаб 1, голова в якоре', () => {
    const r = rasterRegion(m)
    const pv = mazeCamera(r, m.start, 'preview')
    expect(pv.tilt).toBe(0); expect(pv.k).toBeCloseTo(mazeFitScale(r), 9)
    expect(r.rw * MAZE_GEO.cell * pv.k).toBeLessThanOrEqual(88 + 1e-9); expect(r.rh * MAZE_GEO.cell * pv.k).toBeLessThanOrEqual(50 + 1e-9)
    const play = mazeCamera(r, m.forks[0].cell, 'play')
    expect(play.k).toBe(1); expect(play.tilt).toBe(MAZE_GEO.tiltDeg)
    expect(play.px).toBeCloseTo((m.forks[0].cell.x + 0.5 - r.rx0) * MAZE_GEO.cell, 9)
  })
  it('проекция клетки головы через камеру игры = якорь (слой сдвинут ровно на неё)', () => {
    const f = m.forks[0].cell
    const p = mazeProject({ x: f.x + 0.5, y: f.y + 0.5 }, { x: f.x + 0.5, y: f.y + 0.5 })
    expect(p.x).toBeCloseTo(MAZE_GEO.ax, 9); expect(p.y).toBeCloseTo(MAZE_GEO.ay, 9)
  })
})
