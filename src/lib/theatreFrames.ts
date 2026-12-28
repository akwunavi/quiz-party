import type { Rects, Rect } from './layoutRects'

// Coordinates relative to the stage between the lights and the footlights.
export function theatreFrames(answer: boolean, imgs: string[], hasText: boolean, note: boolean, count: number): Rects {
  const width = answer ? .62 : 1
  const top = hasText ? (answer && !count ? .1 : .22) : 0
  const height = 1 - top - (answer && note ? .16 : 0)
  function grid(n: number, x: number, w: number): Rect[] {
    const cols = n <= 1 ? 1 : n <= 6 ? 2 : 3
    const rows = Math.ceil(n / cols)
    return Array.from({ length: n }, (_, i) => ({
      x: x + (i % cols + .03) * w / cols, y: top + (Math.floor(i / cols) + .05) * height / rows,
      w: .94 * w / cols, h: .9 * height / rows,
    }))
  }
  const split = imgs.length && (count || answer) ? width * .5 : width
  return {
    v: 2, imgs, images: grid(imgs.length, width - split, split),
    text: answer ? count ? undefined : { x: 0, y: .1, w: split, h: .62 }
      : hasText ? { x: 0, y: 0, w: 1, h: count || imgs.length ? .2 : .95 } : undefined,
    tiles: count ? grid(count, 0, split) : undefined,
    recall: answer && hasText ? { x: 0, y: 0, w: width, h: count ? .2 : .1 } : undefined,
    teams: answer ? { x: .65, y: 0, w: .35, h: 1 } : undefined,
    note: answer && note ? { x: 0, y: .85, w: width, h: .15 } : undefined,
  }
}
