// ═══ «Лабиринт»: генератор (10.133, переделка геометрии 10.134, HANDOFF §3he). Чистая функция сидов: без сети, часов и Math.random ═══
// Лабиринт НЕ хранится в состоянии — его выводят из сидов, поэтому проектор, пульт, телефон и перезагруженная вкладка
// получают один и тот же. Случайность — только mulberry32 (`anagram.rng`), сиды выбираются один раз при севе.
//
// Устройство. ПРОФИЛЬ (из общего `seed`, одинаков у всех команд): для развилки i — число дорог k ∈ {2,3}, длина отрезка хребта
// до неё (в клетках), длины тупиков. Профиль развилки зависит только от (seed, i), поэтому смена N посреди раунда меняет лишь
// хвост («стабильность префикса»). ГЕОМЕТРИЯ (из `teamSeed`, у каждой команды своя КАРТА при одном профиле): хребет —
// самонепересекающаяся дорога по холсту MAZE_W×MAZE_H, растущая от старта (он в центральной части холста) случайными
// поворотами во все стороны; на развилке верная дорога уходит в ПРОИЗВОЛЬНУЮ из сторон (прямо/влево/вправо), остальные стороны
// занимают извилистые тупики (длина по профилю, могут изгибаться и давать боковой отросток — он в `extra`, не «развилка выбора»).
// Правило «не касаться»: новая клетка открывается, только если из её соседей по сторонам открыта лишь предыдущая — коридоры
// никогда не слипаются сами. Строится последовательно развилка за развилкой: развилка i зависит только от (сидов, i, уже
// построенного), поэтому префикс не зависит от N; неудачная развилка перебрасывается локально (до TRIES раз), и только если не
// вышло — вся попытка с другим геометрическим сидом; после MAX_ATTEMPTS — запасная «прямая с гребёнкой» (`fallback: true`,
// некрасивая, но валидная; доля измеряется тестом). Проверка — `mazeSignature` по готовой сетке (BFS), а не по профилю.
import { hashStr, rng } from './anagram'

/** Холст (клетки): 16:9 с запасом под N=30, клетка на панели 1920 около 30 px. Координаты клеток от N не зависят. */
export const MAZE_W = 100
export const MAZE_H = 56
/** Сколько клеток каждой дороги видно от развилки (остальное — туман). */
export const MAZE_FOG = 1
const R = 6
const AREA = (2 * R + 1) ** 2
const CLEAR = 9      // до края холста вперёд от развилки — не меньше (иначе хребет упрётся в стену)
const EDGE = 2        // поля холста: у самого края клетки не открываем
const CAPACITY = 160   // сколько клеток должно оставаться достижимо впереди (иначе развилка заводит хребет в тупик-карман)
const MARGIN_F = 6     // развилки не ближе стольких клеток к краю холста
const NEAR_MAX = 3     // сколько чужих клеток допустимо в окне 5×5 вокруг будущей развилки
const BIG = 6
const SEG_CANDIDATES = 6
const TRIES = 12
const MAX_ATTEMPTS = 8

export interface Cell { x: number; y: number }
export type Dir = 'N' | 'S' | 'E' | 'W'
/** `extra` — боковой отросток тупика (не меняет сигнатуру: глубина тупика = длина `cells`); раскрывается вместе с тупиком. */
export interface MazeDoor { digit: number; dir: Dir; kind: 'forward' | 'dead'; cells: Cell[]; extra?: Cell[] }
export interface MazeFork { cell: Cell; /** номер клетки на хребте */ idx: number; doors: MazeDoor[] }
export interface Maze {
  w: number; h: number
  /** плоский массив y*w+x: клетка проходима */
  open: boolean[]
  start: Cell; exit: Cell
  forks: MazeFork[]
  spine: Cell[]
  /** рамка занятых клеток (включительно) — экран может приблизить вид к ней */
  bbox: { x0: number; y0: number; x1: number; y1: number }
  /** запасная «прямая» раскладка (редкая) */
  fallback?: true
}
export interface MazeSignature { shortest: number; forks: number[]; deadLens: number[][] }

// ── профиль ─────────────────────────────────────────────
interface ForkProfile { k: number; seg: number; dead: number[] }

export function forkProfile(seed: number, i: number): ForkProfile {
  const r = rng(hashStr(`${seed >>> 0}|f|${i}`))
  const k = r() < 0.55 ? 2 : 3
  const seg = 4 + Math.floor(r() * 4)
  const dead = Array.from({ length: k - 1 }, () => 3 + Math.floor(r() * 2))
  return { k, seg, dead }
}
const exitSeg = (seed: number) => 4 + Math.floor(rng(hashStr(`${seed >>> 0}|exit`))() * 4)

/** Индексы хребта для развилок 0…n−1 и выхода (общие у всех команд). */
export function spineIndexes(seed: number, n: number): { forks: number[]; exit: number } {
  const forks: number[] = []
  let s = 0
  for (let i = 0; i < n; i++) { s += forkProfile(seed, i).seg; forks.push(s) }
  return { forks, exit: s + exitSeg(seed) }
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

// ── геометрия ───────────────────────────────────────────
const DIRS: Dir[] = ['N', 'E', 'S', 'W']
const DV: Record<Dir, Cell> = { N: { x: 0, y: -1 }, E: { x: 1, y: 0 }, S: { x: 0, y: 1 }, W: { x: -1, y: 0 } }
const OPP: Record<Dir, Dir> = { N: 'S', S: 'N', E: 'W', W: 'E' }
const step = (c: Cell, d: Dir): Cell => ({ x: c.x + DV[d].x, y: c.y + DV[d].y })
const dirTo = (a: Cell, b: Cell): Dir => (b.y < a.y ? 'N' : b.y > a.y ? 'S' : b.x > a.x ? 'E' : 'W')

class Grid {
  occ = new Uint8Array(MAZE_W * MAZE_H)
  inside(c: Cell) { return c.x >= EDGE && c.y >= EDGE && c.x < MAZE_W - EDGE && c.y < MAZE_H - EDGE }
  isOpen(c: Cell) { return this.inside(c) && this.occ[c.y * MAZE_W + c.x] === 1 }
  set(c: Cell, v: 0 | 1) { this.occ[c.y * MAZE_W + c.x] = v }
  /** клетку можно открыть, продолжая коридор из `from`: она свободна, и других открытых соседей по сторонам нет */
  canOpen(c: Cell, from: Cell) {
    if (!this.inside(c) || this.isOpen(c)) return false
    for (const d of DIRS) {
      const n = step(c, d)
      if (n.x === from.x && n.y === from.y) continue
      if (this.isOpen(n)) return false
    }
    return true
  }
  /** «ёмкость» впереди: сколько клеток, куда ещё можно продолжить коридор, достижимо из `from` (до `cap`) — ловит самозамкнутые карманы */
  capacity(from: Cell, cap: number) {
    const seen = new Set<number>([from.y * MAZE_W + from.x])
    const q: Cell[] = [from]
    let n = 0
    for (let h = 0; h < q.length && n < cap; h++) {
      for (const d of DIRS) {
        const c = step(q[h], d)
        const k = c.y * MAZE_W + c.x
        if (seen.has(k) || !this.canOpen(c, q[h])) continue
        seen.add(k); q.push(c)
        if (c.x >= MARGIN_F && c.y >= MARGIN_F && c.x < MAZE_W - MARGIN_F && c.y < MAZE_H - MARGIN_F) n++      // считаем только клетки, где ещё может стоять развилка
      }
    }
    return n
  }
  /** сколько свободных клеток в окне (2R+1)² — «простор» для выбора поворота */
  room(c: Cell, rad = R) {
    let n = 0
    for (let dy = -rad; dy <= rad; dy++) for (let dx = -rad; dx <= rad; dx++) {
      const p = { x: c.x + dx, y: c.y + dy }
      if (this.inside(p) && !this.isOpen(p)) n++
    }
    return n
  }
}

/** Коридор из `len` клеток от `from`: первая клетка — в направлении `first` (или любом, кроме назад), дальше случайные повороты. */
function carve(g: Grid, r: () => number, from: Cell, back: Dir | null, first: Dir | null, len: number, straightEnd = false, lead = 0): Cell[] | null {
  const out: Cell[] = []
  let budget = 400
  const go = (cur: Cell, prev: Dir | null, run: number): boolean => {
    if (out.length === len) return true
    if (--budget < 0) return false
    const opts: { d: Dir; w: number }[] = []
    const cand: Dir[] = out.length === 0 && first ? [first] : DIRS.filter(d => d !== (prev ? OPP[prev] : back))
    for (const d of cand) {
      const n = step(cur, d)
      if (out.length < lead && prev !== null && d !== prev) continue   // первые `lead` клеток — прямо (arm выходит из развилки без изгиба)
      if (straightEnd && out.length >= len - 2 && prev !== d) continue      // к развилке подходим по прямой: внутренний угол поворота закрыл бы ей стороны
      if (!g.canOpen(n, cur)) continue
      const straight = prev === d || (prev === null && back !== null && d === OPP[back])
      const base = straight ? (run < 2 ? 2.2 : run < 4 ? 1.1 : 0.45) : 1
      opts.push({ d, w: base * (0.1 + g.room(n) / AREA) ** 2 * (0.6 + r()) })
    }
    opts.sort((a, b) => b.w - a.w)
    for (const o of opts) {
      const n = step(cur, o.d)
      g.set(n, 1); out.push(n)
      if (go(n, o.d, o.d === prev ? run + 1 : 1)) return true
      out.pop(); g.set(n, 0)
    }
    return false
  }
  const prev0 = back ? OPP[back] : null
  return go(from, prev0, 2) ? out : null
}

interface Built { spine: Cell[]; forks: MazeFork[]; cells: Cell[] }

function pick<T>(r: () => number, a: T[]): T { return a[Math.floor(r() * a.length)] }

interface Frame {
  i: number; t: number
  cells: Cell[]            // всё, что открыто этой развилкой (для отката): отрезок хребта, FF, тупики, отростки
  seg: Cell[]; ff: Cell; fork: MazeFork | null
  head: Cell; back: Dir
  extra: Cell[]
}

/** Отрезок хребта в `len` клеток от `head`: из нескольких вариантов — тот, чей конец (будущая развилка) в самом просторном месте,
 *  не ближе 3 клеток к чужим коридорам и к краю холста. В сетке НЕ остаётся (клетки не заняты). null — подходящего нет. */
function pickSeg(g: Grid, r: () => number, head: Cell, back: Dir | null, len: number): Cell[] | null {
  let seg: Cell[] | null = null, bestRoom = -1
  for (let q = 0; q < SEG_CANDIDATES; q++) {
    const c = carve(g, r, head, back, null, len, true)
    if (!c) continue
    for (const x of c) g.set(x, 0)
    const Fc = c[c.length - 1]
    let near = 0
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const p = { x: Fc.x + dx, y: Fc.y + dy }
      if (g.isOpen(p) && Math.max(Math.abs(p.x - head.x), Math.abs(p.y - head.y)) > 1) near++
    }
    if (near > NEAR_MAX) continue
    if (Fc.x < MARGIN_F || Fc.y < MARGIN_F || Fc.x >= MAZE_W - MARGIN_F || Fc.y >= MAZE_H - MARGIN_F) continue
    const sc = g.room(Fc, BIG) * (0.8 + 0.4 * r())
    if (sc > bestRoom) { bestRoom = sc; seg = c }
  }
  return seg
}

/** Одна попытка `t` построить развилку i из состояния «голова `head`, назад `back`»: отрезок хребта, перекрёсток, тупики. Сетка при неудаче не меняется. */
function tryFork(g: Grid, seed: number, teamSeed: number, geo: number, i: number, t: number, head: Cell, back: Dir | null): Frame | null {
  const prof = forkProfile(seed, i)
  const len = prof.seg - (i > 0 ? 1 : 0)
  const r = rng(hashStr(`${geo >>> 0}|w|${i}|${t}`))
  const placed: Cell[] = []
  let held: Cell[] = []
  const release = () => { for (const p of held) g.set(p, 0); held = [] }
  const fail = (): null => { release(); for (const c of placed.reverse()) g.set(c, 0); return null }
  const seg = pickSeg(g, r, head, back, len)
  if (!seg) return null
  for (const x of seg) g.set(x, 1)
  placed.push(...seg)
  const F = seg[seg.length - 1]
  const prev = seg.length > 1 ? seg[seg.length - 2] : head
  const pd = dirTo(prev, F)
  const free = DIRS.filter(d => d !== OPP[pd] && g.canOpen(step(F, d), F))
  if (free.length < prof.k) return fail()
  const sides = free.map(d => ({ d, w: (0.1 + g.room(step(F, d)) / AREA) ** 2 * (0.6 + r()) })).sort((a, b) => b.w - a.w).slice(0, prof.k).map(x => x.d)
  for (let a = sides.length - 1; a > 0; a--) { const b = Math.floor(r() * (a + 1)); [sides[a], sides[b]] = [sides[b], sides[a]] }
  // верная дорога — любая из сторон (равновероятно), лишь бы впереди было место до края холста
  const clear = (d: Dir) => { let k = 0, c = F; while (k < CLEAR && g.inside(step(c, d))) { c = step(c, d); k++ } return k >= CLEAR }
  const fi0 = sides.findIndex(clear)
  if (fi0 < 0) return fail()
  ;[sides[0], sides[fi0]] = [sides[fi0], sides[0]]
  const fwd = sides[0]
  const FF = step(F, fwd)
  g.set(FF, 1); placed.push(FF)
  // «ворота»: на время ветвления тупиков полоса 3×2 за FF занята, чтобы тупик не заперел собственную дорогу вперёд
  const a1 = step(FF, fwd), a2 = step(a1, fwd)
  const side = fwd === 'N' || fwd === 'S' ? [{ x: -1, y: 0 }, { x: 1, y: 0 }] : [{ x: 0, y: -1 }, { x: 0, y: 1 }]
  for (const c of [a1, a2]) for (const p of [c, ...side.map(v => ({ x: c.x + v.x, y: c.y + v.y }))]) if (g.inside(p) && !g.isOpen(p)) { g.set(p, 1); held.push(p) }
  const dead: { dir: Dir; cells: Cell[]; extra?: Cell[] }[] = []
  for (let j = 0; j < prof.k - 1; j++) {
    const dir = sides[j + 1]
    const L = prof.dead[j]
    const cells = carve(g, r, F, null, dir, L, false, 2)
    if (!cells) return fail()
    placed.push(...cells)
    const rec: { dir: Dir; cells: Cell[]; extra?: Cell[] } = { dir, cells }
    // боковой отросток от клетки ≥1 (вне тумана); глубина тупика остаётся равной L
    if (r() < 0.4) {
      const at = 1 + Math.floor(r() * (L - 1))
      const m = 1 + Math.floor(r() * 2)
      if (at + 1 + m <= L) {
        const c0 = cells[at - 1], c1 = cells[at], c2 = at + 1 < L ? cells[at + 1] : null
        const outd = DIRS.filter(d => d !== dirTo(c1, c0) && (!c2 || d !== dirTo(c1, c2)))
        const tw = carve(g, r, c1, null, pick(r, outd), m)
        if (tw) { placed.push(...tw); rec.extra = tw }
      }
    }
    dead.push(rec)
  }
  release()
  // дорога вперёд не должна упираться в собственные стены: следующий отрезок (по профилю развилки i+1, он есть при любом N —
  // префикс стабилен) должен находиться сразу
  const ahead = pickSeg(g, rng(hashStr(`${geo >>> 0}|la|${i}|${t}`)), FF, OPP[fwd], forkProfile(seed, i + 1).seg - 1)
  if (!ahead) return fail()
  if (g.capacity(FF, CAPACITY) < CAPACITY) return fail()
  const doors: MazeDoor[] = mazeDoors(seed, teamSeed, i).map(d => d.kind === 'forward'
    ? { digit: d.digit, dir: fwd, kind: 'forward' as const, cells: [] }
    : { digit: d.digit, dir: dead[d.dead!].dir, kind: 'dead' as const, cells: dead[d.dead!].cells, ...(dead[d.dead!].extra ? { extra: dead[d.dead!].extra } : {}) })
  return {
    i, t, cells: placed, seg, ff: FF, head, back: back as Dir,
    fork: { cell: F, idx: 0, doors }, extra: dead.flatMap(d => [...d.cells, ...(d.extra ?? [])]),
  }
}

/** Карта команды для геометрического сида `geo`; null — не удалось (редко). Поиск в глубину по развилкам: перебор по номеру
 *  попытки `t` детерминирован, так что результат — первый по порядку удачный, а развилки 0…N−1 совпадают при любом N ≥ их числа,
 *  пока откат не заходит назад (при таком откате префикс может смениться — редко, доля измеряется тестом). */
function grow(seed: number, teamSeed: number, n: number, geo: number): Built | null {
  const g = new Grid()
  const r0 = rng(hashStr(`${geo >>> 0}|start`))
  const start = { x: Math.floor(MAZE_W * (0.3 + 0.4 * r0())), y: Math.floor(MAZE_H * (0.3 + 0.4 * r0())) }
  g.set(start, 1)
  const stack: Frame[] = []        // n развилок + (в конце) кадр выхода
  let t0 = 0
  let budget = 40 * n + 200
  while (stack.length <= n) {
    const i = stack.length
    const head = i === 0 ? start : stack[i - 1].ff
    const back = i === 0 ? null : OPP[dirTo(stack[i - 1].fork!.cell, head)]
    let fr: Frame | null = null
    if (i < n) {
      for (let t = t0; t < t0 + TRIES && !fr; t++) {
        if (--budget < 0) return null
        fr = tryFork(g, seed, teamSeed, geo, i, t, head, back)
      }
    } else {
      for (let t = t0; t < t0 + TRIES && !fr; t++) {
        if (--budget < 0) return null
        const cells = carve(g, rng(hashStr(`${geo >>> 0}|x|${t}`)), head, back, null, exitSeg(seed) - 1)
        if (cells) fr = { i, t, cells, seg: cells, ff: cells[cells.length - 1], head, back: back as Dir, fork: null, extra: [] }
      }
    }
    if (fr) { stack.push(fr); t0 = 0; continue }
    const top = stack.pop()
    if (!top) return null
    for (const c of top.cells) g.set(c, 0)
    t0 = top.t + 1
  }
  const exitFrame = stack.pop()!
  const spine: Cell[] = [start]
  const forks: MazeFork[] = []
  const extraCells: Cell[] = []
  for (const fr of stack) {
    spine.push(...fr.seg, fr.ff)
    fr.fork!.idx = spine.length - 2
    forks.push(fr.fork!)
    extraCells.push(...fr.extra)
  }
  spine.push(...exitFrame.seg)
  // «вперёд»: клетки хребта до следующей развилки (у последней — до выхода)
  forks.forEach((f, i) => {
    f.doors.find(x => x.kind === 'forward')!.cells = spine.slice(f.idx + 1, i + 1 < n ? forks[i + 1].idx : spine.length - 1)
  })
  return { spine, forks, cells: [...spine, ...extraCells] }
}

function finish(b: Built, w: number, h: number, fallback?: true): Maze {
  const open = new Array<boolean>(w * h).fill(false)
  let x0 = w, y0 = h, x1 = 0, y1 = 0
  for (const c of b.cells) {
    open[c.y * w + c.x] = true
    if (c.x < x0) x0 = c.x; if (c.x > x1) x1 = c.x
    if (c.y < y0) y0 = c.y; if (c.y > y1) y1 = c.y
  }
  return { w, h, open, start: b.spine[0], exit: b.spine[b.spine.length - 1], forks: b.forks, spine: b.spine, bbox: { x0, y0, x1, y1 }, ...(fallback ? { fallback } : {}) }
}

/** Запасная раскладка: прямая хребта с вертикальными карманами (3–5 клеток) — работает для любого профиля. */
function straight(seed: number, teamSeed: number, n: number): Maze {
  const ix = spineIndexes(seed, n)
  const Y = 5
  const spine = Array.from({ length: ix.exit + 1 }, (_, x) => ({ x, y: Y }))
  const cells: Cell[] = [...spine]
  const forks: MazeFork[] = []
  for (let i = 0; i < n; i++) {
    const prof = forkProfile(seed, i)
    const s = ix.forks[i]
    const sides: Dir[] = prof.k === 2 ? [i % 2 === 0 ? 'N' : 'S'] : ['N', 'S']
    const doors: MazeDoor[] = mazeDoors(seed, teamSeed, i).map(d => {
      if (d.kind === 'forward') return { digit: d.digit, dir: 'E' as const, kind: 'forward' as const, cells: spine.slice(s + 1, i + 1 < n ? ix.forks[i + 1] : ix.exit) }
      const dir = sides[d.dead!]
      const sign = dir === 'N' ? -1 : 1
      const dc = Array.from({ length: prof.dead[d.dead!] }, (_, c) => ({ x: s, y: Y + sign * (c + 1) }))
      cells.push(...dc)
      return { digit: d.digit, dir, kind: 'dead' as const, cells: dc }
    })
    forks.push({ cell: spine[s], idx: s, doors })
  }
  return finish({ spine, forks, cells }, ix.exit + 1, 2 * Y + 1, true)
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

/** Глубина тупика (клеток от развилки до самого дальнего конца; боковые отростки не длиннее основного коридора не меняют её).
 *  −1 — тупик замкнулся сам на себя или коснулся пути (испорченная сетка). */
function deadDepthOf(m: Maze, root: Cell, from: Cell, pathKeys: Set<number>): number {
  const key = (c: Cell) => c.y * m.w + c.x
  const seen = new Set<number>([key(from), key(root)])
  let bad = false
  const dfs = (c: Cell, parent: Cell): number => {
    let best = 0
    for (const nb of neighbours(m, c)) {
      if (bad) return 0
      if (key(nb) === key(parent)) continue
      if (pathKeys.has(key(nb)) || seen.has(key(nb))) { bad = true; return 0 }
      seen.add(key(nb))
      best = Math.max(best, dfs(nb, c))
    }
    return best + 1
  }
  const d = dfs(root, from)
  return bad ? -1 : d
}

/** Сигнатура по СЕТКЕ: кратчайший путь (BFS) от старта до выхода, число дорог у каждой развилки на пути и длины тупиков.
 *  Тупик с боковым отростком — по самой длинной ветке; замкнувшийся/слипшийся с путём — −1. Нет пути — shortest −1. */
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
  const pathKeys = new Set(path.map(key))
  const forks: number[] = []
  const deadLens: number[][] = []
  for (let p = 1; p < path.length - 1; p++) {
    const nbs = neighbours(m, path[p])
    if (nbs.length < 3) continue
    forks.push(nbs.length - 1)
    const lens: number[] = []
    for (const nb of nbs) {
      if (key(nb) === key(path[p - 1]) || key(nb) === key(path[p + 1])) continue
      lens.push(deadDepthOf(m, nb, path[p], pathKeys))
    }
    deadLens.push(lens.sort((a, b) => a - b))
  }
  return { shortest: d, forks, deadLens }
}


const sameSig = (a: MazeSignature, b: MazeSignature) => JSON.stringify(a) === JSON.stringify(b)

/** Карта строится ОДИН раз на MAX_N развилок (по сидам, от `n` не зависит), а лабиринт на `n` развилок — её обрезка: так
 *  префикс при смене N совпадает по построению, а не «как повезёт с перебором». Кэш — по (seed, teamSeed). */
const MAX_N = 30
const fullCache = new Map<string, Built | null>()

function fullMap(seed: number, teamSeed: number, n: number): Built | null {
  const nFull = Math.max(MAX_N, n)
  const key = `${seed >>> 0}|${teamSeed >>> 0}|${nFull}`
  if (fullCache.has(key)) return fullCache.get(key)!
  const want = profileSignature(seed, nFull)
  let res: Built | null = null
  for (let a = 0; a < MAX_ATTEMPTS && !res; a++) {
    const geo = a === 0 ? teamSeed : hashStr(`${teamSeed >>> 0}|retry|${a}`)
    const b = grow(seed, teamSeed, nFull, geo)
    if (b && sameSig(mazeSignature(finish(b, MAZE_W, MAZE_H)), want)) res = b
  }
  if (fullCache.size >= 48) fullCache.delete(fullCache.keys().next().value!)
  fullCache.set(key, res)
  return res
}

/** Обрезка полной карты до `n` развилок: выход — через exitSeg клеток после развилки n−1 по тому же хребту; тупики развилок ≥ n
 *  и всё лишнее не берём (развилка n на хребте становится обычной клеткой коридора). */
function cutMap(full: Built, seed: number, n: number): Built {
  const forks = full.forks.slice(0, n)
  const exitIdx = full.forks[n - 1].idx + exitSeg(seed)
  const spine = full.spine.slice(0, exitIdx + 1)
  const last = forks[n - 1]
  const fwd = last.doors.map(d => d.kind === 'forward' ? { ...d, cells: spine.slice(last.idx + 1, exitIdx) } : d)
  forks[n - 1] = { ...last, doors: fwd }
  const extra = forks.flatMap(f => f.doors.filter(d => d.kind === 'dead').flatMap(d => [...d.cells, ...(d.extra ?? [])]))
  return { spine, forks, cells: [...spine, ...extra] }
}

/** Лабиринт команды на `n` развилок. Всегда валидный: сверка с профилем по сетке; до MAX_ATTEMPTS геометрических сидов, затем прямая. */
export function buildMaze(seed: number, teamSeed: number, n: number): Maze {
  const full = fullMap(seed, teamSeed, n)
  if (full) {
    const m = finish(cutMap(full, seed, n), MAZE_W, MAZE_H)
    if (sameSig(mazeSignature(m), profileSignature(seed, n))) return m
  }
  return straight(seed, teamSeed, n)
}

/** Развилка i лабиринта (undefined — вне пути). */
export const forkOf = (m: Maze, i: number): MazeFork | undefined => m.forks[i]

/** Клетки, видимые от развилки: первые MAZE_FOG клеток каждой дороги. */
export const visibleDoorCells = (f: MazeFork): Cell[] => f.doors.flatMap(d => d.cells.slice(0, MAZE_FOG))
