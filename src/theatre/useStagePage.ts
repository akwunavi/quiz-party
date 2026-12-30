import { useEffect, useState } from 'react'

/** Меняет только видимые строки. Обновление ответов команд без изменения
 * числа страниц не должно сбивать текущую страницу или отсчёт. */
export function useStagePage(count: number, size: number, intervalMs = 6000) {
  const pages = Math.max(1, Math.ceil(count / size))
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    if (pages <= 1) return
    const id = setInterval(() => setOffset(i => (i + 1) % pages), intervalMs)
    return () => clearInterval(id)
  }, [pages, intervalMs])
  const index = offset % pages
  return { start: index * size, end: (index + 1) * size, index, pages }
}
