// ═══ «Лабиринт»: генератор (10.133, HANDOFF §3he). Чистая функция сидов: без сети, часов и Math.random ═══
// Лабиринт НЕ хранится в состоянии — его выводят из сидов, поэтому проектор, пульт, телефон и перезагруженная вкладка
// получают один и тот же. Случайность — только mulberry32 (`anagram.rng`), сиды выбираются один раз при севе.
//
// Устройство. ПРОФИЛЬ (из общего `seed`, одинаков у всех команд): для развилки i — число дорог k ∈ {2,3}, длина отрезка хребта
// до неё, длины тупиков. Профиль развилки зависит только от (seed, i), поэтому смена N посреди раунда меняет лишь хвост
// («стабильность префикса»). ГЕОМЕТРИЯ (из `teamSeed`): зеркало по горизонтали, с какой стороны карман-тупик, цифры дверей.
// Хребет — змейка по сетке шириной 20: ряд (20 клеток) → вертикальный переход (7 клеток) → ряд обратно. Развилки стоят
// в рядах (клетки 2…17 ряда), тупики — вертикальные карманы 2–3 клетки вверх/вниз между рядами (ряды через 8 строк, карманы
// не касаются друг друга). Положение развилок на хребте не зависит от команды → кратчайший путь и число развилок одни и те же.
// Проверка — `mazeSignature` по готовой сетке (BFS), а не по профилю; расхождение → перебор с другим геометрическим сидом,
// затем каноническая раскладка. Функция ВСЕГДА возвращает лабиринт.
import { hashStr, rng } from './anagram'

export const MAZE_W = 20
/** Сколько клеток каждой дороги видно от развилки (остальное — туман). */
export const MAZE_FOG = 1
export const MAZE_ROW = 20          // клеток хребта в ряду
const CONNECTOR = 7                 // клеток вертикального перехода
const PERIOD = MAZE_ROW + CONNECTOR
const ROW_GAP = 8
const TOP = 3                       // отступ сверху под верхние карманы
const FORK_LO = 2
const FORK_HI = 17

export interface Cell { x: number; y: number }
export type Dir = 'N' | 'S' | 'E' | 'W'
export interface MazeDoor { digit: number; dir: Dir; kind: 'forward' | 'dead'; cells: Cell[] }
export interface MazeFork { cell: Cell; /** номер клетки на хребте */ idx: number; doors: MazeDoor[] }
export interface Maze {
  w: number; h: number
  /** плоский массив y*w+x: клетка проходима */
  open: boolean[]
  start: Cell; exit: Cell
  forks: MazeFork[]
  spine: Cell[]
}
export interface MazeSignature { shortest: number; forks: number[]; deadLens: number[][] }

// ── профиль ─────────────────────────────────────────────
interface ForkProfile { k: number; seg: number; dead: number[] }

export function forkProfile(seed: number, i: number): ForkProfile {
  const r = rng(hashStr(`${seed >>> 0}|f|${i}`))
  const k = r() < 0.55 ? 2 : 3
  const seg = 4 + Math.floor(r() * 4)
  const dead = Array.from({ length: k - 1 }, () => 2 + Math.floor(r() * 2))
  return { k, seg, dead }
}
const exitSeg = (seed: number) => 4 + Math.floor(rng(hashStr(`${seed >>> 0}|exit`))() * 4)

/** Ближайший индекс хребта не меньше s, лежащий в «зоне развилок» ряда (клетки 2…17). */
function nextValid(s: number): number {
  const t = s % PERIOD
  if (t >= FORK_LO && t <= FORK_HI) return s
  return t < FORK_LO ? s + (FORK_LO - t) : s + (PERIOD - t) + FORK_LO
}

/** Индексы хребта для развилок 0…n−1 и выхода (общие у всех команд). */
export function spineIndexes(seed: number, n: number): { forks: number[]; exit: number } {
  const forks: number[] = []
  let s = 0
  for (let i = 0; i < n; i++) { s = nextValid(s + forkProfile(seed, i).seg); forks.push(s) }
  return { forks, exit: s + exitSeg(seed) }
}

function spinePos(s: number): Cell {
  const r = Math.floor(s / PERIOD), t = s % PERIOD
  const y0 = TOP + ROW_GAP * r
  if (t < MAZE_ROW) return { x: r % 2 === 0 ? t : MAZE_ROW - 1 - t, y: y0 }
  return { x: r % 2 === 0 ? MAZE_ROW - 1 : 0, y: y0 + (t - MAZE_ROW + 1) }
}

export function profileSignature(seed: number, n: number): MazeSignature {
  const ix = spineIndexes(seed, n)
  const ps = Array.from({ length: n }, (_, i) => forkProfile(seed, i))
  return { shortest: ix.exit, forks: ps.map(p => p.k), deadLens: ps.map(p => [...p.dead].sort((a, b) => a - b)) }
}

// ── команда ─────────────────────────────────────────────
/** Цифры дверей развилки: от сида КОМАНДЫ, не зависит от геометрии, N и запасных раскладок. `dead` — номер тупика по профилю. */
export function mazeDoors(seed: number, teamSeed: number, i: number): { digit: number; kind: 'forward' | 'dead'; dead?: number }[] {
  const { k } = forkProfile(seed, i)
  const r = rng(hashStr(`${teamSeed >>> 0}|d|${i}`))
  const digits = Array.from({ length: k }, (_, j) => j + 1)
  for (let a = k - 1; a > 0; a--) {
    const b = Math.min(a, Math.floor(r() * (a + 1)));
    [digits[a], digits[b]] = [digits[b], digits[a]]
  }
  const out = digits.map((digit, j) => (j === 0 ? { digit, kind: 'forward' as const } : { digit, kind: 'dead' as const, dead: j - 1 }))
  return out.sort((a, b) => a.digit - b.digit)
}

interface Geo { mirror: boolean; side: (i: number, k: number) => ('N' | 'S')[] }

function geoOf(geoSeed: number): Geo {
  return {
    mirror: rng(hashStr(`${geoSeed >>> 0}|m`))() < 0.5,
    side: (i, k) => {
      const r = rng(hashStr(`${geoSeed >>> 0}|g|${i}`))()
      return k === 2 ? [r < 0.5 ? 'N' : 'S'] : r < 0.5 ? ['N', 'S'] : ['S', 'N']
    },
  }
}
const CANON: Geo = { mirror: false, side: (i, k) => (k === 2 ? [i % 2 === 0 ? 'N' : 'S'] : ['N', 'S']) }

function layout(seed: number, teamSeed: number, n: number, geo: Geo): Maze {
  const ix = spineIndexes(seed, n)
  const mx = (x: number) => (geo.mirror ? MAZE_W - 1 - x : x)
  const spine: Cell[] = Array.from({ length: ix.exit + 1 }, (_, s) => { const p = spinePos(s); return { x: mx(p.x), y: p.y } })
  const forks: MazeFork[] = []
  let maxY = 0
  const cellsOpen: Cell[] = [...spine]
  for (let i = 0; i < n; i++) {
    const prof = forkProfile(seed, i)
    const s = ix.forks[i]
    const cell = spine[s]
    const next = spine[s + 1]
    const fwdDir: Dir = next.y !== cell.y ? 'S' : next.x > cell.x ? 'E' : 'W'
    const sides = geo.side(i, prof.k)
    const doors: MazeDoor[] = mazeDoors(seed, teamSeed, i).map(d => {
      if (d.kind === 'forward') return { digit: d.digit, dir: fwdDir, kind: 'forward' as const, cells: spine.slice(s + 1, i + 1 < n ? ix.forks[i + 1] : ix.exit) }
      const dir = sides[d.dead!]
      const sign = dir === 'N' ? -1 : 1
      const cells = Array.from({ length: prof.dead[d.dead!] }, (_, c) => ({ x: cell.x, y: cell.y + sign * (c + 1) }))
      cellsOpen.push(...cells)
      return { digit: d.digit, dir, kind: 'dead' as const, cells }
    })
    forks.push({ cell, idx: s, doors })
  }
  for (const c of cellsOpen) if (c.y > maxY) maxY = c.y
  const h = maxY + 1
  const open = new Array<boolean>(MAZE_W * h).fill(false)
  for (const c of cellsOpen) open[c.y * MAZE_W + c.x] = true
  return { w: MAZE_W, h, open, start: spine[0], exit: spine[ix.exit], forks, spine }
}

// ── независимая проверка по готовой сетке ─────────────────
function neighbours(m: Maze, c: Cell): Cell[] {
  const out: Cell[] = []
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const x = c.x + dx, y = c.y + dy
    if (x >= 0 && y >= 0 && x < m.w && y < m.h && m.open[y * m.w + x]) out.push({ x, y })
  }
  return out
}

/** Сигнатура по СЕТКЕ: кратчайший путь (BFS) от старта до выхода, число дорог у каждой развилки на пути и длины тупиков.
 *  Если тупик ветвится (сетка испорчена), его длина — −1. Нет пути — shortest −1. */
export function mazeSignature(m: Maze): MazeSignature {
  const key = (c: Cell) => c.y * m.w + c.x
  const prev = new Map<number, Cell | null>([[key(m.start), null]])
  const dist = new Map<number, number>([[key(m.start), 0]])
  const q: Cell[] = [m.start]
  for (let h = 0; h < q.length; h++) {
    const c = q[h]
    for (const nb of neighbours(m, c)) {
      if (prev.has(key(nb))) continue
      prev.set(key(nb), c); dist.set(key(nb), dist.get(key(c))! + 1); q.push(nb)
    }
  }
  const d = dist.get(key(m.exit))
  if (d == null) return { shortest: -1, forks: [], deadLens: [] }
  const path: Cell[] = []
  for (let c: Cell | null = m.exit; c; c = prev.get(key(c)) ?? null) path.push(c)
  path.reverse()
  const forks: number[] = []
  const deadLens: number[][] = []
  for (let p = 1; p < path.length - 1; p++) {
    const nbs = neighbours(m, path[p])
    if (nbs.length < 3) continue
    forks.push(nbs.length - 1)
    const lens: number[] = []
    for (const nb of nbs) {
      if (key(nb) === key(path[p - 1]) || key(nb) === key(path[p + 1])) continue
      let len = 1, before = path[p], cur = nb
      for (;;) {
        const nx = neighbours(m, cur).filter(c => key(c) !== key(before))
        if (nx.length === 0) break
        if (nx.length > 1) { len = -1; break }
        before = cur; cur = nx[0]; len++
      }
      lens.push(len)
    }
    deadLens.push(lens.sort((a, b) => a - b))
  }
  return { shortest: d, forks, deadLens }
}

const sameSig = (a: MazeSignature, b: MazeSignature) => JSON.stringify(a) === JSON.stringify(b)

/** Лабиринт команды на `n` развилок. Всегда валидный: сверка с профилем по сетке, до 4 попыток другой геометрии, затем каноническая. */
export function buildMaze(seed: number, teamSeed: number, n: number): Maze {
  const want = profileSignature(seed, n)
  let last: Maze | null = null
  for (let a = 0; a < 4; a++) {
    const geoSeed = a === 0 ? teamSeed : hashStr(`${teamSeed >>> 0}|retry|${a}`)
    last = layout(seed, teamSeed, n, geoOf(geoSeed))
    if (sameSig(mazeSignature(last), want)) return last
  }
  return layout(seed, teamSeed, n, CANON)
}

/** Развилка i лабиринта (undefined — вне пути). */
export const forkOf = (m: Maze, i: number): MazeFork | undefined => m.forks[i]

/** Клетки, видимые от развилки: первые MAZE_FOG клеток каждой дороги. */
export const visibleDoorCells = (f: MazeFork): Cell[] => f.doors.flatMap(d => d.cells.slice(0, MAZE_FOG))
