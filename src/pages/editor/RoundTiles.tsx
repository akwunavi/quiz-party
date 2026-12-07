// ═══ Плитки раундов на экране пакета (10.117) ═══
// Порядок — СВЕРХУ ВНИЗ по колонкам (1,2,3 в первой колонке, 4,5,6 во второй…): так «выше/ниже» стрелок
// совпадает с тем, что глаз видит в колонке. DOM-порядок = порядок раундов = порядок Tab.
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { LoadedPack } from '../../lib/roundMeta'
import type { Problem } from '../../lib/validate'
import { swapRounds } from '../../lib/editorApi'
import { EdIcon, IconBtn } from './EdUi'
import { roundCols, roundRows, roundTileInfo } from './roundTile'

const META_ICON: Record<string, string> = { mech: 'scroll', time: 'clock', themes: 'grid', count: 'list' }

/** Число колонок по ширине окна — те же пороги, что `roundCols` (JS нужен, чтобы посчитать строки колонки). */
function useRoundCols(): number {
  const get = () => roundCols(typeof window === 'undefined' ? 1440 : window.innerWidth)
  const [cols, setCols] = useState(get)
  useEffect(() => {
    const on = () => setCols(get())
    window.addEventListener('resize', on)
    on()
    return () => window.removeEventListener('resize', on)
  }, [])
  return cols
}

export function RoundTiles({ pack, problems, locked, mechShort, onOpen, onChanged }: {
  pack: LoadedPack
  problems: Problem[] | null
  locked: boolean
  mechShort: Record<string, string>
  onOpen: (idx: number) => void
  /** Перечитать пакет; промис завершается, когда новый порядок уже в состоянии (10.118: до этого кнопки заняты) */
  onChanged: () => Promise<unknown> | void
}) {
  const cols = useRoundCols()
  const n = pack.rounds.length
  const rows = roundRows(n, cols)
  const rootRef = useRef<HTMLDivElement>(null)
  // защита от двойного быстрого клика: пока перемещение не записано и пакет не перечитан, новые клики игнорируются
  // (две подряд «↓» по старому снимку меняли бы не те пары). `disabled` не ставим — он выбил бы фокус с кнопки.
  const busy = useRef(false)

  /** Вернуть фокус на плитку перемещённого раунда: DOM-узлы переставились (фокус потерян) или кнопка на границе стала неактивной. */
  const restoreFocus = (id: string, act: 0 | 1) => {
    const row = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('.ed-round-row') ?? []).find(el => el.dataset.roundId === id)
    if (!row) return
    const btns = Array.from(row.querySelectorAll<HTMLButtonElement>('.ed-rowacts button'))
    const target = [btns[act], btns[1 - act], row.querySelector<HTMLButtonElement>('.ed-round-open')].find(b => b && !b.disabled)
    target?.focus()
  }
  const move = async (i: number, to: number, act: 0 | 1) => {
    if (busy.current) return
    busy.current = true
    const id = pack.rounds[i].id
    try {
      await swapRounds(pack.rounds[i], pack.rounds[to])
      await onChanged()
      // пакет уже в состоянии; ждём кадр, чтобы React успел переставить плитки, и только потом возвращаем фокус
      await new Promise<void>(res => requestAnimationFrame(() => res()))
      restoreFocus(id, act)
    } catch { /* перемещение не записалось — порядок прежний, кнопки снова живые */ }
    finally { busy.current = false }
  }
  return (
    <div className="ed-rounds" ref={rootRef} style={{ '--rt-cols': cols, '--rt-rows': rows } as CSSProperties}>
      {pack.rounds.map((r, i) => {
        const probs = (problems ?? []).filter(p => p.roundIdx === i)
        const info = roundTileInfo(pack, r, mechShort[r.mechanic] ?? r.mechanic, probs.length)
        return (
          <div key={r.id} className="ed-row ed-round-row" data-round-id={r.id}>
            <button type="button" className="ed-round-open" aria-label={`Открыть раунд ${i + 1}: ${info.title}`} title={info.title} onClick={() => onOpen(i)}>
              <span className="ed-no">{i + 1}</span>
              <span className="ed-rowm">
                <span className="ed-tt"><span className="ed-tn ed-row-title">{info.title}</span></span>
                <span className="ed-mt">
                  {info.meta.map(m => (
                    <span key={m.key} className={`ed-mti ed-mti-${m.key}`}><EdIcon name={META_ICON[m.key]} size={14} /><span>{m.text}</span></span>
                  ))}
                </span>
                {info.chips.length > 0 && (
                  <span className="ed-chs">
                    {info.chips.map(c => (
                      <span key={c.text} className={`ed-rchip${c.tone ? ` ${c.tone}` : ''}`} title={c.tone === 'warn' ? probs.map(p => p.text).join('\n') : undefined}>{c.text}</span>
                    ))}
                  </span>
                )}
              </span>
            </button>
            <span className="ed-rowacts">
              <IconBtn icon="up" label={i === 0 ? 'Раунд выше' : `Раунд выше: станет № ${i}`} disabled={i === 0 || locked}
                onClick={() => void move(i, i - 1, 0)} />
              <IconBtn icon="down" label={i === n - 1 ? 'Раунд ниже' : `Раунд ниже: станет № ${i + 2}`} disabled={i === n - 1 || locked}
                onClick={() => void move(i, i + 1, 1)} />
            </span>
          </div>
        )
      })}
    </div>
  )
}
