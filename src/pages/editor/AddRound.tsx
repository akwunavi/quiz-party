import { useEffect, useRef, useState } from 'react'
import { Hint, useHint } from '../../components/Hint'
import { canCreateRubric } from '../../lib/editorBank'
import { createRound } from '../../lib/editorApi'
import type { MechanicKey } from '../../types/quiz'
import { ToolBtn } from './EdUi'
import { MECHANIC_NAMES } from './editorLabels'

/** Окно «Добавить раунд» (10.104): механика + название; Esc/клик по фону — отмена. */
export function AddRound({ isBank, packId, nextPos, onDone }: {
  isBank: boolean; packId: string; nextPos: number; onDone: (created: boolean) => void
}) {
  const [mechanic, setMechanic] = useState<MechanicKey>('standard')
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const writing = useRef(false)
  const titleRef = useRef<HTMLInputElement>(null)
  const hint = useHint()
  useEffect(() => {
    titleRef.current?.focus()
  }, [])
  useEffect(() => {
    // capture + stopImmediatePropagation: Esc закрывает только верхний слой (окно), а не заодно и открытую «?» под ним
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented) { e.stopImmediatePropagation(); if (!writing.current) onDone(false) } }
    document.addEventListener('keydown', k, true); return () => document.removeEventListener('keydown', k, true)
  }, [onDone])
  const create = async () => {
    if (writing.current) return   // Enter/двойной клик не должны создать дубль
    if (!title.trim()) return hint.show(
      isBank ? 'Введите название рубрики.' : 'У раунда должно быть название — оно показывается залу на заставке.', titleRef.current)
    writing.current = true
    setBusy(true)
    try { await createRound(packId, nextPos, mechanic, title.trim()); onDone(true) }
    catch (ex) { hint.show(`Раунд не создан: ${ex instanceof Error ? ex.message : 'ошибка базы'}. Попробуйте ещё раз.`, titleRef.current) }
    finally { writing.current = false; setBusy(false) }
  }
  return (
    <div className="ed-modal-bd" onPointerDown={e => { if (e.target === e.currentTarget && !writing.current) onDone(false) }}>
      <div className="ed-modal" role="dialog" aria-modal="true" aria-label={isBank ? 'Добавить рубрику' : 'Добавить раунд'}>
        <h4>{isBank ? 'Добавить рубрику' : 'Добавить раунд'}</h4>
        <div className="ed-field"><label>Механика</label>
          <select disabled={busy} value={mechanic} onChange={e => setMechanic(e.target.value as MechanicKey)}>
            {(Object.keys(MECHANIC_NAMES) as MechanicKey[]).filter(k => !isBank || canCreateRubric(k)).map(k =>
              <option key={k} value={k}>{MECHANIC_NAMES[k]}</option>)}
          </select></div>
        <div className="ed-field"><label>{isBank ? 'Название рубрики' : 'Название раунда'}</label>
          <input disabled={busy} ref={titleRef} placeholder={isBank ? 'Название рубрики' : 'Название раунда'} value={title}
            onChange={e => { setTitle(e.target.value); hint.clear() }}
            onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) void create() }} /></div>
        <Hint text={hint.text} />
        <div className="ed-modal-foot">
          <ToolBtn icon="plus" disabled={busy} onClick={() => void create()}>Создать</ToolBtn>
          <ToolBtn icon="close" disabled={busy} onClick={() => { if (!writing.current) onDone(false) }}>Отмена</ToolBtn>
        </div>
      </div>
    </div>
  )
}
