// Порядок файлов в слоте медиа (перетаскивание за «ручку»). Чистая математика без DOM.

/** Переставить элемент с места `from` на место `to` (остальные сдвигаются). Выход за границы — копия без изменений. */
export function moveItem<T>(list: readonly T[], from: number, to: number): T[] {
  const out = list.slice()
  if (from === to || from < 0 || to < 0 || from >= out.length || to >= out.length) return out
  const [it] = out.splice(from, 1)
  out.splice(to, 0, it)
  return out
}

export interface Rect { left: number; top: number; right: number; bottom: number }

/** Индекс прямоугольника, ближайшего к точке (внутри — расстояние 0). Нет прямоугольников — -1. */
export function nearestIndex(rects: readonly Rect[], x: number, y: number): number {
  let best = -1
  let bestD = Infinity
  rects.forEach((r, i) => {
    const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0
    const dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0
    const d = dx * dx + dy * dy
    if (d < bestD) { bestD = d; best = i }
  })
  return best
}
