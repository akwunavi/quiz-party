// Позиция всплывающей подсказки редактора (10.119): по СЕРЕДИНЕ кнопки, но не выходит за края окна.
// Чистая математика без DOM — проверяется юнит-тестом; DOM-часть (`placeFloating`) только читает прямоугольники.

/** Левый край подсказки шириной `w`, центрированной на `center`, зажатый в [margin, vw − w − margin]. */
export function clampCenter(center: number, w: number, vw: number, margin = 8): number {
  const max = vw - w - margin
  if (max < margin) return margin // подсказка шире окна — прижимаем к левому краю (ширину ограничивает CSS)
  return Math.min(Math.max(center - w / 2, margin), max)
}

/** Вертикаль: под кнопкой; не влезает снизу, а сверху место есть — над кнопкой; иначе — где места больше. */
export function placeVertical(anchorTop: number, anchorBottom: number, h: number, vh: number, gap = 8, margin = 8): number {
  const below = anchorBottom + gap
  if (below + h <= vh - margin) return below
  const above = anchorTop - gap - h
  if (above >= margin) return above
  const roomBelow = vh - margin - below
  const roomAbove = anchorTop - gap - margin
  return roomBelow >= roomAbove ? Math.max(margin, below) : Math.max(margin, above)
}

/** Ставит `pop` (position: fixed) рядом с `anchor`. Вызывать после того, как `pop` уже в DOM (нужен его размер). */
export function placeFloating(anchor: Element, pop: HTMLElement, gap = 8): void {
  const a = anchor.getBoundingClientRect()
  const vw = document.documentElement.clientWidth
  const vh = window.innerHeight
  const w = pop.offsetWidth
  const h = pop.offsetHeight
  pop.style.left = `${Math.round(clampCenter(a.left + a.width / 2, w, vw))}px`
  pop.style.top = `${Math.round(placeVertical(a.top, a.bottom, h, vh, gap))}px`
}
