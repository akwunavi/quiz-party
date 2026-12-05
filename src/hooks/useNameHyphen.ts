// Мягкие переносы длинного названия — последняя мера после ужима кегля (10.87, lib/fitName.ts, HANDOFF §3go).
// Использование: const { text, onFit } = useNameHyphen(name, () => NAME_FLOOR_U * bookUnit(...));
//   useFitText(deps с text, { range, onFit });  …  <span ref={fit}>{text}</span>
// Состояние хранит ИМЯ, для которого переносы включены, — смена названия сбрасывает их сама (без эффекта «сбросить»).
import { useCallback, useRef, useState } from 'react'
import type { FitResult } from '../ny/book/adaptive/fit'
import { needsHyphen, nameText } from '../lib/fitName'

export function useNameHyphen(name: string, floorPx: () => number): { text: string; onFit: (r: FitResult) => void } {
  const [on, setOn] = useState<string | null>(null)
  const floorRef = useRef(floorPx); floorRef.current = floorPx
  const active = on === name
  const onFit = useCallback((r: FitResult) => {
    if (!active && needsHyphen(name, r.size, floorRef.current(), r.overflow)) setOn(name)
  }, [active, name])
  return { text: nameText(name, active), onFit }
}
