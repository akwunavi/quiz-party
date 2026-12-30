import { MainButton } from './Dock'
import { Hint, useHint } from '../../components/Hint'
import { useEffect, useRef, useState } from 'react'
import { displayRoundNumber, type LoadedPack, listPacks } from '../../lib/packLoader'
import { selectPackAndStart } from '../../lib/gameActions'
import { runAction } from '../../lib/actionStatus'
import { quietStale, exactScreen } from '../../lib/navGuard'
import { type Pack, type GameState } from '../../types/quiz'

// ── Выбор пакета (новое: раньше пакет был один, зашитый в код) ──
export function PackPicker({ current }: { current: GameState }) {
  const [packs, setPacks] = useState<Pack[] | null | 'error'>(null)
  const [sel, setSel] = useState('')
  const selectRef = useRef<HTMLSelectElement>(null)
  const hint = useHint()
  useEffect(() => { void listPacks().then(setPacks).catch(() => setPacks('error')) }, [])
  if (packs === null) return <div className="adm-pad adm-dim">Загружаем пакеты…</div>
  if (packs === 'error') return <div className="adm-pad" role="alert">Не удалось загрузить пакеты. Обновите страницу.</div>
  const available = packs.filter(p => p.id !== current.pack_id)
  if (current.pack_id && !available.length) return <div className="adm-pad adm-dim">Других пакетов пока нет.</div>
  return (
    <div className="adm-pad">
      <div className="adm-dim">ВЫБЕРИ ПАКЕТ</div>
      <select ref={selectRef} value={sel} onChange={e => { setSel(e.target.value); hint.clear() }}
        style={{ width: '100%' }}>
        <option value="">—</option>
        {available.map(p => <option key={p.id} value={p.id}>{p.name} ({p.status})</option>)}
      </select>
      {/* кнопка живая всегда: она объясняет, чего не хватает, а не молчит серым */}
      <MainButton inline={!!current.pack_id} className="adm-btn primary" onClick={() => {
        if (!sel) return hint.show(packs.length === 0
          ? 'Пакетов пока нет. Их создают в редакторе — вкладка «Редактор», кнопка «+ Новый пакет».'
          : 'Сначала выбери пакет в списке выше — из него соберётся игра.', selectRef.current)
        if (current.pack_id && !confirm('Создать новую игру с пакетом «' + packs.find(p => p.id === sel)?.name + '»? Командам придётся зарегистрироваться заново.')) return
        const from = exactScreen(current)
        void runAction('запуск игры с выбранным пакетом', () => selectPackAndStart(sel, from)).catch(quietStale)
      }}>{current.pack_id ? 'Создать новую игру' : 'НАЧАТЬ ИГРУ'}</MainButton>
      <Hint text={hint.text} />
    </div>
  )
}

export function RoundPicker({ pack, current, canStart, onPick }: {
  pack: LoadedPack; current: number; canStart: (i:number)=>boolean; onPick: (i:number)=>void
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="adm-dim">После подтверждения раунд откроется на проекторе с самого начала.</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {pack.rounds.map((r, i) => (
          !canStart(i) ? null :
          <button key={r.id} className={`adm-round${current === i ? ' active' : ''}`}
            onClick={() => onPick(i)}>
            Р{displayRoundNumber(pack, i)} {r.title_lines.join(' ')}
          </button>
        ))}
      </div>
    </div>
  )
}
