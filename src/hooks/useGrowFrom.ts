// ═══ «Рост из точки»: модалка появляется из места, где нажали (плитка «Своей игры», цифра-маяк «Лабиринта») ═══
// Вынесено из `JeopardyRound.useTileModal` без изменения поведения (10.136): координаты точки (viewport px) переводятся в локальные px МОДАЛКИ
// (`--qt-ox/--qt-oy`: transform-origin принимает офсеты в системе самого элемента) и в сдвиг центра модалки к точке (`--qt-dx/--qt-dy`:
// «Лабиринт» растёт из центра цифры — в первом кадре центр модалки ТАМ). Меряем после монтирования (`useLayoutEffect` — до первой отрисовки).
// `origin` — точка либо функция, которая её вычислит в момент монтирования (маяк мог сдвинуться); null — роста нет (открыли с пульта/после
// перезагрузки), модалка входит прежним способом темы.
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

export interface GrowOrigin { x: number; y: number }

/** `shiftCenter` — сдвинуть центр модалки к точке в первом кадре (`--qt-dx/--qt-dy`, «Лабиринт»). «Своя игра» растёт от точки клика
 *  через `transform-origin` БЕЗ сдвига — для неё переменные не задаются вовсе (по умолчанию выкл.). */
export function growVarsFor(modal: HTMLElement, o: GrowOrigin, shiftCenter = false): CSSProperties {
  const r = modal.getBoundingClientRect()
  return {
    '--qt-ox': `${o.x - r.left}px`,
    '--qt-oy': `${o.y - r.top}px`,
    ...(shiftCenter ? {
      '--qt-dx': `${o.x - (r.left + r.width / 2)}px`,
      '--qt-dy': `${o.y - (r.top + r.height / 2)}px`,
    } : {}),
  } as CSSProperties
}

export function useGrowFrom(origin: GrowOrigin | null | (() => GrowOrigin | null), key: unknown, shiftCenter = false) {
  const modalRef = useRef<HTMLDivElement>(null)
  const [growVars, setGrowVars] = useState<CSSProperties | undefined>(undefined)
  useLayoutEffect(() => {
    const o = typeof origin === 'function' ? origin() : origin
    if (!o || !modalRef.current) { setGrowVars(undefined); return }
    setGrowVars(growVarsFor(modalRef.current, o, shiftCenter))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return { modalRef, growVars }
}
