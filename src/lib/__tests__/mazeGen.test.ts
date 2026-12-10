import { describe, it, expect } from 'vitest'
import { rng } from '../anagram'
import { buildMaze, forkOf, mazeDoors, mazeSignature, profileSignature, visibleDoorCells, MAZE_FOG, MAZE_W, MAZE_H, type Dir, type Maze } from '../mazeGen'

const ck = (c: { x: number; y: number }) => `${c.x},${c.y}`
const DV: Record<Dir, [number, number]> = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] }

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
  it('1000 пар сидов × N ∈ {3,10,30}: одинаковая сложность, валидная геометрия и статистика формы карты', () => {
    const r = rng(12345)
    let fallback = 0, total = 0
    const quad: Record<string, number> = {}
    let quadN = 0
    let cornerHit = 0, cornerN = 0, randomBase = 0
    let farHit = 0, farN = 0, farBase = 0
    const digit: Record<number, number[]> = { 2: [0, 0], 3: [0, 0, 0] }
    const fdir: Record<string, number> = { N: 0, S: 0, E: 0, W: 0 }
    let deadN = 0, deadBent = 0, twigs = 0, uTurns = 0, mazesN = 0
    for (let it = 0; it < 1000; it++) {
      const seed = Math.floor(r() * 4294967296), ts = Math.floor(r() * 4294967296)
      for (const n of [3, 10, 30]) {
        const want = profileSignature(seed, n)
        const m = buildMaze(seed, ts, n)
        total++
        if (m.fallback) { fallback++; continue }
        const sig = mazeSignature(m)
        expect(sig).toEqual(want)                                   // по СЕТКЕ (BFS), не по профилю
        expect(m.forks).toHaveLength(n)
        expect(reachable(m)).toBe(m.open.filter(Boolean).length)    // связность: нет оторванных клеток
        expect(m.w).toBe(MAZE_W); expect(m.h).toBe(MAZE_H)
        expect(m.spine.length - 1).toBe(sig.shortest)               // хребет и есть кратчайший путь
        m.forks.forEach((f, i) => {
          expect([2, 3]).toContain(f.doors.length)
          expect(f.doors.map(d => d.digit).sort()).toEqual(Array.from({ length: f.doors.length }, (_, k) => k + 1))
          expect(f.doors.filter(d => d.kind === 'forward')).toHaveLength(1)
          for (const d of f.doors) {
            expect(d.cells.length).toBeGreaterThan(MAZE_FOG)        // конец тупика / следующая развилка вне тумана
            if (d.kind === 'dead') {
              expect(d.cells.length).toBeGreaterThanOrEqual(3)
              expect(d.cells.length).toBeLessThanOrEqual(4)
              for (const e of d.extra ?? []) expect(d.cells.some(c => ck(c) === ck(e))).toBe(false)
            }
          }
          expect(forkOf(m, i)).toBe(f)
          expect(visibleDoorCells(f)).toHaveLength(f.doors.length * MAZE_FOG)
          expect(f.doors.map(d => ({ digit: d.digit, kind: d.kind }))).toEqual(mazeDoors(seed, ts, i).map(d => ({ digit: d.digit, kind: d.kind })))
        })
        if (n === 3) continue
        // ── статистика формы (N = 10 и 30) ──
        mazesN++
        const sx = Math.sign(m.exit.x - m.start.x), sy = Math.sign(m.exit.y - m.start.y)
        if (sx && sy) { quad[`${sx},${sy}`] = (quad[`${sx},${sy}`] ?? 0) + 1; quadN++ }
        const corner = { x: m.start.x < MAZE_W / 2 ? MAZE_W : 0, y: m.start.y < MAZE_H / 2 ? MAZE_H : 0 }
        const guess = (f: Maze['forks'][number], tx: number, ty: number) => {
          let best = -Infinity, bd = f.doors[0]
          for (const d of f.doors) { const sc = DV[d.dir][0] * (tx - f.cell.x) + DV[d.dir][1] * (ty - f.cell.y); if (sc > best) { best = sc; bd = d } }
          return bd.kind === 'forward'
        }
        m.forks.forEach((f, i) => {
          const k = f.doors.length
          cornerN++; randomBase += 1 / k
          if (guess(f, corner.x, corner.y)) cornerHit++
          if (m.forks.length - i > 8) { farN++; farBase += 1 / k; if (guess(f, m.exit.x, m.exit.y)) farHit++ }
          const fw = f.doors.find(d => d.kind === 'forward')!
          digit[k][fw.digit - 1]++
          fdir[fw.dir]++
          for (const d of f.doors) if (d.kind === 'dead') {
            deadN++
            if (d.cells.some((c, j) => j > 0 && (c.x !== d.cells[0].x && c.y !== d.cells[0].y))) deadBent++
            if (d.extra?.length) twigs++
          }
        })
        // U-образная петля: два одинаковых поворота подряд на коротком участке (≤ 6 клеток между ними)
        const turns: { at: number; s: number }[] = []
        for (let j = 2; j < m.spine.length; j++) {
          const a = m.spine[j - 2], b = m.spine[j - 1], c = m.spine[j]
          const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x)
          if (cross !== 0) turns.push({ at: j, s: Math.sign(cross) })
        }
        if (turns.some((t, j) => j > 0 && t.s === turns[j - 1].s && t.at - turns[j - 1].at <= 6)) uTurns++
      }
    }
    expect(fallback / total).toBeLessThan(0.05)                       // запасная раскладка — редкость
    // выход не липнет к одному углу: ни одна четверть (от старта) не берёт больше ~40%
    for (const q of Object.values(quad)) expect(q / quadN).toBeLessThanOrEqual(0.4)
    expect(Object.keys(quad)).toHaveLength(4)
    // «двигайся к дальнему углу» и «иди в сторону выхода» не лучше случайного выбора (±10%)
    expect(Math.abs(cornerHit / cornerN - randomBase / cornerN)).toBeLessThanOrEqual(0.1)
    expect(Math.abs(farHit / farN - farBase / farN)).toBeLessThanOrEqual(0.1)
    // верная дверь равновероятна: цифра и сторона света
    for (const k of [2, 3]) { const tot = digit[k].reduce((a, b) => a + b, 0); for (const c of digit[k]) expect(Math.abs(c / tot - 1 / k)).toBeLessThanOrEqual(0.05) }
    const fTot = Object.values(fdir).reduce((a, b) => a + b, 0)
    for (const c of Object.values(fdir)) expect(Math.abs(c / fTot - 0.25)).toBeLessThanOrEqual(0.06)
    // форма: тупики изгибаются (не прямые карманы), бывают боковые отростки, у большинства карт есть U-образные петли
    expect(deadBent / deadN).toBeGreaterThan(0.3)
    expect(twigs / deadN).toBeGreaterThan(0.1)
    expect(uTurns / mazesN).toBeGreaterThan(0.8)
  }, 400_000)

  it('mazeSignature ловит испорченную сетку (разрыв, склейка тупика с путём)', () => {
    const m = buildMaze(5, 6, 10)
    const want = profileSignature(5, 10)
    const cut = { ...m, open: [...m.open] }
    const mid = m.spine[Math.floor(m.spine.length / 2)]
    cut.open[mid.y * m.w + mid.x] = false
    expect(mazeSignature(cut)).not.toEqual(want)
    // любая закрытая клетка с двумя открытыми соседями — перемычка; её открытие не оставляет сигнатуру прежней
    let tried = 0
    for (let y = 1; y < m.h - 1 && tried < 40; y++) for (let x = 1; x < m.w - 1 && tried < 40; x++) {
      if (m.open[y * m.w + x]) continue
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => m.open[(y + dy) * m.w + x + dx]).length
      if (nb < 2) continue
      tried++
      const extra = { ...m, open: [...m.open] }
      extra.open[y * m.w + x] = true
      expect(mazeSignature(extra)).not.toEqual(want)
    }
    expect(tried).toBeGreaterThan(5)
  })

  it('детерминизм: те же сиды — тот же лабиринт; другая команда — другая карта', () => {
    expect(buildMaze(7, 99, 10)).toEqual(buildMaze(7, 99, 10))
    let diff = 0
    for (let ts = 1; ts < 20; ts++) if (JSON.stringify(buildMaze(7, ts, 10).spine) !== JSON.stringify(buildMaze(7, 1000 + ts, 10).spine)) diff++
    expect(diff).toBe(19)
    // у разных команд один профиль, но разные карты и разные места старта/выхода
    const a = buildMaze(7, 1, 10), b = buildMaze(7, 2, 10)
    expect(mazeSignature(a)).toEqual(mazeSignature(b))
    expect(a.exit).not.toEqual(b.exit)
  }, 60_000)

  it('стабильность префикса: N=10 и N=14 совпадают на развилках 0…9 (карта строится один раз, N только обрезает)', () => {
    const r = rng(777)
    for (let it = 0; it < 120; it++) {
      const seed = Math.floor(r() * 4294967296), ts = Math.floor(r() * 4294967296)
      const a = buildMaze(seed, ts, 10), b = buildMaze(seed, ts, 14)
      if (a.fallback || b.fallback) continue
      for (let i = 0; i < 10; i++) {
        const fa = a.forks[i], fb = b.forks[i]
        expect(fa.cell).toEqual(fb.cell); expect(fa.idx).toBe(fb.idx)
        expect(fa.doors.map(d => [d.digit, d.dir, d.kind])).toEqual(fb.doors.map(d => [d.digit, d.dir, d.kind]))
        for (let k = 0; k < fa.doors.length; k++) {
          // у последней развилки N=10 «вперёд» кончается выходом, у N=14 — следующей развилкой: общая только видимая часть
          const n = fa.doors[k].kind === 'dead' || i < 9 ? Infinity : MAZE_FOG
          expect(fa.doors[k].cells.slice(0, n)).toEqual(fb.doors[k].cells.slice(0, n))
          expect(fa.doors[k].extra).toEqual(fb.doors[k].extra)
        }
      }
      expect(a.spine.slice(0, a.forks[9].idx + 1)).toEqual(b.spine.slice(0, a.forks[9].idx + 1))
      expect(a.start).toEqual(b.start)
    }
  }, 120_000)

  it('N=30 для 8 команд собирается быстро (кэш по сидам: повтор почти бесплатен)', () => {
    const t0 = Date.now()
    for (let t = 0; t < 8; t++) buildMaze(321, 5000 + t, 30)
    const first = Date.now() - t0
    const t1 = Date.now()
    for (let t = 0; t < 8; t++) buildMaze(321, 5000 + t, 30)
    expect(first).toBeLessThan(10_000)
    expect(Date.now() - t1).toBeLessThan(first + 1)
    expect(Date.now() - t1).toBeLessThan(1500)
  }, 30_000)
})
