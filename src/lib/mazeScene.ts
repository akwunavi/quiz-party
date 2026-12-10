// ═══ «Лабиринт»: геометрия сцены проектора без DOM (10.136, HANDOFF §3he, этап 3) ═══
// Карта лежит на «столе»: плоский слой наклонён вокруг горизонтальной оси (`rotateX`), камера «за головой» — слой сдвинут так, что клетка
// головы стоит в якоре наклона. Цифры дверей (маяки) — обычные HTML-элементы НАД картой, они не наклонены, поэтому их положение считается
// здесь той же проекцией, что делает браузер (`perspective` + `rotateX`): тест сверяет формулу с точками, замер в стенде — с настоящим DOM.
// Все длины — в «единицах сцены»: 1 = 1% ширины сцены (`cqw`), высота сцены 56,25.
import type { Maze } from './mazeGen'

export interface Pt { x: number; y: number }

export const MAZE_GEO = {
  /** наклон стола, градусов */
  tiltDeg: 50,
  /** `perspective` родителя */
  persp: 70,
  /** якорь наклона (сюда ставится клетка головы) */
  ax: 50, ay: 27.5,
  /** `perspective-origin` */
  ox: 50, oy: 11,
  /** сторона клетки на столе при масштабе 1 */
  cell: 4.4,
  stageH: 56.25,
} as const
export type MazeGeo = typeof MAZE_GEO

/** Куда на сцене попадает точка карты `p` (в клетках, центр клетки = x+.5), если голова `head` стоит в якоре, масштаб `k`, наклон `tilt` (градусы). */
export function mazeProject(p: Pt, head: Pt, k = 1, tilt: number = MAZE_GEO.tiltDeg, g: MazeGeo = MAZE_GEO): Pt {
  const X = (p.x - head.x) * g.cell * k
  const Y = (p.y - head.y) * g.cell * k
  const a = (tilt * Math.PI) / 180
  const z = Y * Math.sin(a)
  const f = g.persp / Math.max(1, g.persp - z)
  return { x: g.ox + (g.ax + X - g.ox) * f, y: g.oy + (g.ay + Y * Math.cos(a) - g.oy) * f }
}

/** Область карты, которая растрируется: рамка занятых клеток + поля. */
export interface RasterRegion { rx0: number; ry0: number; rw: number; rh: number }
const PAD = 3
export function rasterRegion(m: Pick<Maze, 'w' | 'h' | 'bbox'>): RasterRegion {
  const rx0 = Math.max(0, m.bbox.x0 - PAD), ry0 = Math.max(0, m.bbox.y0 - PAD)
  const rx1 = Math.min(m.w - 1, m.bbox.x1 + PAD), ry1 = Math.min(m.h - 1, m.bbox.y1 + PAD)
  return { rx0, ry0, rw: rx1 - rx0 + 1, rh: ry1 - ry0 + 1 }
}
/** Пикселей растра на клетку: ширина растра не больше 2560, высота — 1440 (план, раздел 6); у маленьких карт клетка плотнее (до 64 px). */
export const rasterCellPx = (rw: number, rh = 0): number =>
  Math.max(12, Math.min(64, Math.floor(2560 / Math.max(1, rw)), rh > 0 ? Math.floor(1440 / rh) : 64))

/** Масштаб «вся карта на экран» (показ перед первым ходом): область помещается в 88×50 единиц сцены. */
export function mazeFitScale(r: Pick<RasterRegion, 'rw' | 'rh'>, g: MazeGeo = MAZE_GEO): number {
  return Math.min(1, 88 / (r.rw * g.cell), 50 / (r.rh * g.cell))
}

export interface MazeCam {
  /** точка головы (или центра) в системе слоя-карты, единицы сцены при масштабе 1 */
  px: number; py: number
  k: number
  tilt: number
}
/** Камера: `head` — клетка (целые координаты). Показ целиком — центр области, масштаб «вписать», стол плоский. */
export function mazeCamera(r: RasterRegion, head: Pt, mode: 'play' | 'preview', g: MazeGeo = MAZE_GEO): MazeCam {
  if (mode === 'preview') return { px: (r.rw / 2) * g.cell, py: (r.rh / 2) * g.cell, k: mazeFitScale(r, g), tilt: 0 }
  return { px: (head.x + 0.5 - r.rx0) * g.cell, py: (head.y + 0.5 - r.ry0) * g.cell, k: 1, tilt: g.tiltDeg }
}

export interface BeaconIn { digit: number; x: number; y: number }
export interface BeaconOut { digit: number; /** на сколько единиц удлинить ножку, чтобы монеты не налезали */ lift: number }
/** Монеты рядом по горизонтали не должны налезать друг на друга по вертикали: нижняя держит стандартную ножку, верхняя поднимается
 *  (макет: «нижняя дверь держит стандартную высоту, верхняя поднимается так, чтобы монеты не наезжали»). `cs` — диаметр монеты. */
export function mazeBeaconLayout(pts: BeaconIn[], cs: number): BeaconOut[] {
  const sorted = [...pts].sort((a, b) => b.y - a.y)
  const lift = new Map<number, number>()
  for (let i = 0; i < sorted.length; i++) {
    let need = 0
    for (let j = 0; j < i; j++) {
      const dx = Math.abs(sorted[j].x - sorted[i].x)
      if (dx >= cs * 1.3) continue
      const top = sorted[j].y - (lift.get(sorted[j].digit) ?? 0)   // где сейчас монета нижней (её «земля» минус подъём)
      const dy = top - sorted[i].y
      need = Math.max(need, cs * 1.25 - dy)
    }
    lift.set(sorted[i].digit, Math.max(0, need))
  }
  return pts.map(p => ({ digit: p.digit, lift: lift.get(p.digit) ?? 0 }))
}

/** Монета-цифра над дверью: диаметр и высота ножки по умолчанию (единицы сцены) — те же числа в CSS (`58-maze-round.css`). */
export const BEACON_CS = 4.4
export const BEACON_STEM = 2.4
