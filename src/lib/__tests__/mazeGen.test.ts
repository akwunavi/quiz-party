import { describe, it, expect } from 'vitest'
import { rng } from '../anagram'
import { buildMaze, forkOf, mazeDoors, mazeSignature, profileSignature, visibleDoorCells, MAZE_FOG, MAZE_W, type Maze } from '../mazeGen'

const ck = (c: { x: number; y: number }) => `${c.x},${c.y}`

function reachable(m: Maze): number {
  const seen = new Set<string>([ck(m.start)])
  const q = [m.start]
  for (let i = 0; i < q.length; i++) {
    const c = q[i]
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = c.x + dx, y = c.y + dy
      if (x < 0 || y < 0 || x >= m.w || y >= m.h || !m.open[y * m.w + x] || seen.has(`${x},${y}`)) continue
      seen.add(`${x},${y}`); q.push({ x, y })
    }
  }
  return seen.size
}

describe('генератор лабиринта', () => {
  it('1000 сидов × N ∈ {3,10,30} × 2–8 команд: одинаковая сложность, валидная геометрия', () => {
    const r = rng(12345)
    for (let it = 0; it < 1000; it++) {
      const seed = Math.floor(r() * 4294967296)
      const n = [3, 10, 30][it % 3]
      const teams = 2 + (it % 7)
      const want = profileSignature(seed, n)
      for (let t = 0; t < teams; t++) {
        const ts = Math.floor(r() * 4294967296)
        const m = buildMaze(seed, ts, n)
        const sig = mazeSignature(m)
        expect(sig).toEqual(want)                                   // по СЕТКЕ (BFS), не по профилю
        expect(sig.shortest).toBe(m.forks[n - 1].idx + (m.spine.length - 1 - m.forks[n - 1].idx))
        expect(m.forks).toHaveLength(n)
        expect(reachable(m)).toBe(m.open.filter(Boolean).length)    // связность: нет оторванных клеток
        expect(m.w).toBe(MAZE_W)
        // сумма отрезков хребта = кратчайший путь
        let sum = m.forks[0].idx
        for (let i = 1; i < n; i++) sum += m.forks[i].idx - m.forks[i - 1].idx
        expect(sum + (m.spine.length - 1 - m.forks[n - 1].idx)).toBe(sig.shortest)
        m.forks.forEach((f, i) => {
          expect([2, 3]).toContain(f.doors.length)
          expect(f.doors.map(d => d.digit).sort()).toEqual(Array.from({ length: f.doors.length }, (_, k) => k + 1))
          expect(f.doors.filter(d => d.kind === 'forward')).toHaveLength(1)
          for (const d of f.doors) {
            expect(d.cells.length).toBeGreaterThan(MAZE_FOG)        // конец тупика / следующая развилка вне тумана
            if (d.kind === 'dead') expect(d.cells.length).toBeLessThanOrEqual(3)
          }
          expect(forkOf(m, i)).toBe(f)
          expect(visibleDoorCells(f)).toHaveLength(f.doors.length * MAZE_FOG)
          expect(f.doors.map(d => ({ digit: d.digit, kind: d.kind }))).toEqual(mazeDoors(seed, ts, i).map(d => ({ digit: d.digit, kind: d.kind })))
        })
      }
    }
  }, 120_000)

  it('mazeSignature ловит испорченную сетку (замкнутая стена / лишняя клетка)', () => {
    const m = buildMaze(5, 6, 10)
    const want = profileSignature(5, 10)
    const cut = { ...m, open: [...m.open] }
    const mid = m.spine[Math.floor(m.spine.length / 2)]
    cut.open[mid.y * m.w + mid.x] = false
    expect(mazeSignature(cut)).not.toEqual(want)
    const extra = { ...m, open: [...m.open] }
    const f = m.forks[2]
    const side = f.doors.find(d => d.kind === 'dead')!.cells[0]
    extra.open[side.y * m.w + side.x + 1] = true            // сосед кармана — тупик «склеился» со стеной
    expect(mazeSignature(extra)).not.toEqual(want)
  })

  it('детерминизм: те же сиды — тот же лабиринт; другая команда — другие цифры/геометрия', () => {
    expect(buildMaze(7, 99, 10)).toEqual(buildMaze(7, 99, 10))
    let diff = 0
    for (let ts = 1; ts < 40; ts++) if (JSON.stringify(buildMaze(7, ts, 10).forks) !== JSON.stringify(buildMaze(7, 1000 + ts, 10).forks)) diff++
    expect(diff).toBeGreaterThan(30)
  })

  it('стабильность префикса: N=10 и N=14 совпадают на развилках 0…9', () => {
    const r = rng(777)
    for (let it = 0; it < 300; it++) {
      const seed = Math.floor(r() * 4294967296), ts = Math.floor(r() * 4294967296)
      const a = buildMaze(seed, ts, 10), b = buildMaze(seed, ts, 14)
      for (let i = 0; i < 10; i++) {
        const fa = a.forks[i], fb = b.forks[i]
        expect(fa.cell).toEqual(fb.cell); expect(fa.idx).toBe(fb.idx)
        expect(fa.doors.map(d => [d.digit, d.dir, d.kind])).toEqual(fb.doors.map(d => [d.digit, d.dir, d.kind]))
        for (let k = 0; k < fa.doors.length; k++) {
          // у последней развилки N=10 «вперёд» кончается выходом, у N=14 — следующей развилкой: общая только видимая часть
          const n = fa.doors[k].kind === 'dead' || i < 9 ? Infinity : MAZE_FOG
          expect(fa.doors[k].cells.slice(0, n)).toEqual(fb.doors[k].cells.slice(0, n))
        }
      }
      expect(a.spine.slice(0, a.forks[9].idx + 1)).toEqual(b.spine.slice(0, a.forks[9].idx + 1))
    }
  })
})
