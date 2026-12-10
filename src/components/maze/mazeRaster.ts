// ═══ «Лабиринт»: растр стен и туман (10.136, план §6) ═══
// Стены со свечением рисуются в canvas ОДИН раз на (сид, сид команды, длина пути, цвет) и кэшируются (не больше 4 штук); туман — маска из
// размытых «пятен» вокруг видимых клеток, перерисовывается только при смене видимого набора. Маска в четверть разрешения: апскейл
// сам даёт мягкий край, а клеток в ней в разы меньше. Камера и наклон — transform на слое-обёртке, сюда не заходят.
import type { Maze } from '../../lib/mazeGen'
import { rasterCellPx, rasterRegion, type RasterRegion } from '../../lib/mazeScene'

export interface WallsRaster { canvas: HTMLCanvasElement; region: RasterRegion; cp: number; open: number[] }

const cache = new Map<string, WallsRaster>()

export function wallsFor(maze: Maze, key: string, color: string): WallsRaster {
  const k = `${key}|${color}`
  const hit = cache.get(k)
  if (hit) { cache.delete(k); cache.set(k, hit); return hit }
  const built = buildWalls(maze, color)
  cache.set(k, built)
  while (cache.size > 4) cache.delete(cache.keys().next().value as string)
  return built
}

function buildWalls(maze: Maze, color: string): WallsRaster {
  const region = rasterRegion(maze)
  const cp = rasterCellPx(region.rw, region.rh)
  const canvas = document.createElement('canvas')
  canvas.width = region.rw * cp; canvas.height = region.rh * cp
  const ctx = canvas.getContext('2d')
  const open: number[] = []
  if (!ctx) return { canvas, region, cp, open }
  const isOpen = (x: number, y: number) => x >= 0 && y >= 0 && x < maze.w && y < maze.h && maze.open[y * maze.w + x]
  const path = new Path2D()
  ctx.fillStyle = color; ctx.globalAlpha = 0.075
  for (let y = region.ry0; y < region.ry0 + region.rh; y++) {
    for (let x = region.rx0; x < region.rx0 + region.rw; x++) {
      if (!isOpen(x, y)) continue
      open.push(y * maze.w + x)
      const px = (x - region.rx0) * cp, py = (y - region.ry0) * cp
      ctx.fillRect(px, py, cp, cp)
      if (!isOpen(x, y - 1)) { path.moveTo(px, py); path.lineTo(px + cp, py) }
      if (!isOpen(x, y + 1)) { path.moveTo(px, py + cp); path.lineTo(px + cp, py + cp) }
      if (!isOpen(x - 1, y)) { path.moveTo(px, py); path.lineTo(px, py + cp) }
      if (!isOpen(x + 1, y)) { path.moveTo(px + cp, py); path.lineTo(px + cp, py + cp) }
    }
  }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  ctx.strokeStyle = color
  ctx.globalAlpha = 0.16; ctx.lineWidth = cp * 0.46; ctx.stroke(path)
  ctx.globalAlpha = 0.42; ctx.lineWidth = cp * 0.2; ctx.stroke(path)
  ctx.globalAlpha = 1; ctx.strokeStyle = '#e9fcff'; ctx.lineWidth = Math.max(1.5, cp * 0.06); ctx.stroke(path)
  return { canvas, region, cp, open }
}

const MASK_SCALE = 4
let sprite: HTMLCanvasElement | null = null
let mask: HTMLCanvasElement | null = null
function fogSprite(): HTMLCanvasElement {
  if (sprite) return sprite
  sprite = document.createElement('canvas'); sprite.width = sprite.height = 64
  const c = sprite.getContext('2d')!
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)')
  c.fillStyle = g; c.fillRect(0, 0, 64, 64)
  return sprite
}

export interface FogAnim { cells: number[]; f: number }
/** Перерисовать видимый слой: стены × маска тумана. `revealed` — ключи клеток `y*w+x` (стабильные), `anim` — клетки, чей радиус меняется
 *  (раскрытие растёт 0→1, закрытие тумана 1→0), `full` — без тумана (показ карты целиком). */
export function paintFog(view: HTMLCanvasElement, walls: WallsRaster, maze: Maze, revealed: ReadonlySet<number>, anim: FogAnim | null, full: boolean): void {
  const ctx = view.getContext('2d')
  if (!ctx) return
  if (view.width !== walls.canvas.width || view.height !== walls.canvas.height) { view.width = walls.canvas.width; view.height = walls.canvas.height }
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, view.width, view.height)
  ctx.drawImage(walls.canvas, 0, 0)
  if (full && !anim) return
  const { rx0, ry0, rw, rh } = walls.region
  if (!mask) mask = document.createElement('canvas')
  if (mask.width !== rw * MASK_SCALE || mask.height !== rh * MASK_SCALE) { mask.width = rw * MASK_SCALE; mask.height = rh * MASK_SCALE }
  const m = mask.getContext('2d')!
  m.globalCompositeOperation = 'source-over'
  m.clearRect(0, 0, mask.width, mask.height)
  const spr = fogSprite()
  const stamp = (key: number, f: number) => {
    const x = key % maze.w, y = (key - x) / maze.w
    const r = 2.4 * MASK_SCALE * f
    if (r <= 0.2) return
    const cx = (x - rx0 + 0.5) * MASK_SCALE, cy = (y - ry0 + 0.5) * MASK_SCALE
    m.drawImage(spr, cx - r, cy - r, 2 * r, 2 * r)
  }
  if (full) { for (const k of walls.open) stamp(k, 1) } else revealed.forEach(k => stamp(k, 1))
  if (anim) for (const k of anim.cells) stamp(k, anim.f)
  ctx.globalCompositeOperation = 'destination-in'
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(mask, 0, 0, view.width, view.height)
  ctx.globalCompositeOperation = 'source-over'
}
