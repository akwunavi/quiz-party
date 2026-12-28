import { useEffect, useState } from 'react'

/** Только локальная смена листа. Не двигает шаг раскрытия в сессии. */
export function useSheet(count: number, rotate: boolean, delayMs = 8000, reset = false) {
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    if (reset) setOffset(0)
    if (!rotate || count <= 1) return
    const handle = window.setInterval(() => setOffset(i => (i + 1) % count), delayMs)
    return () => window.clearInterval(handle)
  }, [count, rotate, delayMs, reset])
  return offset % Math.max(1, count)
}

/** Равномерные листы без последней страницы из одной строки или столбца.
 * Сначала показываем все раунды текущей группы команд. */
export function resultSheet(rows: number, cols: number, offset: number, maxCols = 6) {
  const across = Math.max(1, Math.ceil(cols / Math.max(1, maxCols)))
  const down = Math.max(1, Math.ceil(rows / 12))
  const count = across * down
  const page = offset % count
  const x = page % across
  const y = Math.floor(page / across)
  return {
    count, page,
    rowStart: Math.floor(y * rows / down), rowEnd: Math.floor((y + 1) * rows / down),
    colStart: Math.floor(x * cols / across), colEnd: Math.floor((x + 1) * cols / across),
  }
}

export function useResultSheet(rows: number, cols: number, active: boolean, maxCols = 6) {
  const { count } = resultSheet(rows, cols, 0, maxCols)
  const page = useSheet(count, active, 8000, true)
  return resultSheet(rows, cols, active ? page : 0, maxCols)
}
