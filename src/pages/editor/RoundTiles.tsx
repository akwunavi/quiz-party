// ═══ Плитки раундов на экране пакета (10.117) ═══
// Порядок — СВЕРХУ ВНИЗ по колонкам (1,2,3 в первой колонке, 4,5,6 во второй…): так «выше/ниже» стрелок
// совпадает с тем, что глаз видит в колонке. DOM-порядок = порядок раундов = порядок Tab.
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { LoadedPack } from '../../lib/roundMeta'
import type { Problem } from '../../lib/validate'
import { swapRounds, updateRound } from '../../lib/editorApi'
import { EdIcon, IconBtn } from './EdUi'
import { DRAG_HOLD_MS, autoScrollStep, dropIndex, dropSide, movedPastSlop, roundCols, roundRows, roundTileInfo, swapChain, type Box } from './roundTile'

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
  const restoreFocus = (id: string, act: 0 | 1 | 2) => {
    const row = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('.ed-round-row') ?? []).find(el => el.dataset.roundId === id)
    if (!row) return
    const btns = Array.from(row.querySelectorAll<HTMLButtonElement>('.ed-rowacts button'))
    const open = row.querySelector<HTMLButtonElement>('.ed-round-open')
    const target = (act === 2 ? [open] : [btns[act], btns[1 - act], open]).find(b => b && !b.disabled)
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

  // ── перетаскивание (10.122): мышь — сразу после сдвига, тач — по удержанию; запись теми же `swapRounds`, что у ↑↓ ──
  const [drag, setDrag] = useState<{ from: number; to: number } | null>(null)
  const g = useRef<{
    pid: number; touch: boolean; sx: number; sy: number; x: number; y: number; sScrollX: number; sScrollY: number
    from: number; to: number; active: boolean; boxes: Box[]; maxY: number; row: HTMLElement; timer: number; raf: number; off: () => void
  } | null>(null)
  // свежие значения для обработчиков окна (они живут дольше одного рендера)
  const latest = useRef({ pack, onChanged, restoreFocus })
  latest.current = { pack, onChanged, restoreFocus }

  // запись переноса может идти секунды (цепочка запросов): плитка держит подсветку цели, повторные жесты не принимаются
  const [saving, setSaving] = useState<{ from: number; to: number } | null>(null)
  const [err, setErr] = useState('')
  const moveTo = async (from: number, to: number) => {
    if (busy.current || from === to) return
    busy.current = true
    setErr(''); setSaving({ from, to })
    const { pack: pk, onChanged: reload, restoreFocus: rf } = latest.current
    const id = pk.rounds[from].id
    try {
      try {
        // копии со СВОИМИ позициями: swapRounds читает position из объектов, а после шага они поменялись
        const arr = pk.rounds.map(r => ({ ...r }))
        for (const [a, b] of swapChain(from, to)) {
          try { await swapRounds(arr[a], arr[b]) } catch (e) {
            // сбой посреди обмена: раунд a мог застрять на временной позиции -1 — вернуть его на свободное место
            const pa0 = arr[a].position, pb0 = arr[b].position
            try { await updateRound(arr[a].id, { position: pb0 }) } catch { try { await updateRound(arr[a].id, { position: pa0 }) } catch { /* связи нет совсем */ } }
            throw e
          }
          const pa = arr[a].position; arr[a].position = arr[b].position; arr[b].position = pa
          ;[arr[a], arr[b]] = [arr[b], arr[a]]
        }
      } finally { await reload() }   // и после частичной записи показываем то, что реально в базе
      await new Promise<void>(res => requestAnimationFrame(() => res()))
      rf(id, 2)
    } catch { setErr('Не удалось записать порядок раундов — проверьте связь; на экране то, что сохранилось.') }
    finally { busy.current = false; setSaving(null) }
  }

  const stopDrag = () => {
    const s = g.current; if (!s) return
    window.clearTimeout(s.timer); cancelAnimationFrame(s.raf); s.off()
    s.row.style.transform = ''
    g.current = null; setDrag(null)
  }
  const place = () => {
    const s = g.current; if (!s?.active) return
    s.row.style.transform = `translate(${s.x - s.sx + (window.scrollX - s.sScrollX)}px, ${s.y - s.sy + (window.scrollY - s.sScrollY)}px)`
    const to = dropIndex(s.boxes, s.x + window.scrollX, s.y + window.scrollY)
    if (to !== s.to) { s.to = to; setDrag({ from: s.from, to }) }
  }
  const begin = () => {
    const s = g.current; if (!s || s.active) return
    const rows = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('.ed-round-row') ?? [])
    s.boxes = rows.map(el => { const b = el.getBoundingClientRect(); return { left: b.left + window.scrollX, top: b.top + window.scrollY, right: b.right + window.scrollX, bottom: b.bottom + window.scrollY } })
    // предел прокрутки — по странице ДО жеста: едущая за пальцем плитка сама растягивает документ, и прокрутка не кончалась бы
    s.maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    s.active = true; s.sScrollX = window.scrollX; s.sScrollY = window.scrollY; s.sx = s.x; s.sy = s.y
    try { s.row.setPointerCapture(s.pid) } catch { /* указатель уже снят */ }
    if (s.touch) navigator.vibrate?.(12)
    setDrag({ from: s.from, to: s.from })
    const loop = () => {
      const c = g.current; if (!c?.active) return
      let step = autoScrollStep(c.y, window.innerHeight)
      if (step > 0) step = Math.min(step, c.maxY - window.scrollY)
      if (step) { window.scrollBy(0, step); place() }
      c.raf = requestAnimationFrame(loop)
    }
    s.raf = requestAnimationFrame(loop)
  }
  const onDown = (e: React.PointerEvent<HTMLDivElement>, i: number) => {
    if (locked || n < 2 || busy.current || g.current) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if ((e.target as HTMLElement).closest('.ed-rowacts')) return    // кнопки ↑↓ — обычные кнопки
    const touch = e.pointerType !== 'mouse'
    const row = e.currentTarget
    const onMove = (ev: PointerEvent) => {
      const s = g.current; if (!s || ev.pointerId !== s.pid) return
      s.x = ev.clientX; s.y = ev.clientY
      if (!s.active) {
        if (!movedPastSlop(s.x - s.sx, s.y - s.sy)) return
        if (s.touch) stopDrag()    // палец поехал до срабатывания удержания — это прокрутка
        else { begin(); place() }
        return
      }
      ev.preventDefault(); place()
    }
    const onUp = (ev: PointerEvent) => {
      const s = g.current; if (!s || ev.pointerId !== s.pid) return
      const was = s.active, from = s.from, to = s.to
      stopDrag()
      if (was && from !== to) {
        // клик, который браузер сгенерирует по отпусканию, не должен открыть раунд (а тап «на месте» открывает — как обычный)
        const eat = (c: Event) => { c.stopPropagation(); c.preventDefault() }
        window.addEventListener('click', eat, true)
        window.setTimeout(() => window.removeEventListener('click', eat, true), 60)
        void moveTo(from, to)
      }
    }
    const onCancel = (ev: PointerEvent) => { if (ev.pointerId === g.current?.pid) stopDrag() }
    const onKey = (ev: KeyboardEvent) => { if (ev.key === 'Escape' && g.current?.active) { ev.preventDefault(); ev.stopPropagation(); stopDrag() } }
    // пока тащим пальцем — страница не прокручивается (до срабатывания удержания прокрутка обычная)
    const onTouchMove = (ev: TouchEvent) => { if (g.current?.active && ev.cancelable) ev.preventDefault() }
    const onMenu = (ev: Event) => { if (g.current?.touch) ev.preventDefault() }
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel); window.addEventListener('keydown', onKey, true)
    window.addEventListener('touchmove', onTouchMove, { passive: false }); window.addEventListener('contextmenu', onMenu)
    const off = () => {
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel); window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('touchmove', onTouchMove); window.removeEventListener('contextmenu', onMenu)
    }
    g.current = { pid: e.pointerId, touch, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, sScrollX: 0, sScrollY: 0, from: i, to: i, active: false, boxes: [], row, timer: 0, raf: 0, maxY: 0, off }
    if (touch) g.current.timer = window.setTimeout(() => { begin(); place() }, DRAG_HOLD_MS)
  }
  // уход со страницы/смена пакета посреди жеста — снять обработчики
  useEffect(() => () => stopDrag(), [])
  const shown = drag ?? saving
  const side = shown ? dropSide(shown.from, shown.to) : null

  return (
    <>
    {saving && <div className="ed-rt-note" role="status">Переставляю раунды…</div>}
    {err && <div className="ed-rt-note err" role="alert">{err}</div>}
    <div className={`ed-rounds${drag ? ' is-dragging' : ''}${saving ? ' is-saving' : ''}`} aria-busy={!!saving} ref={rootRef} style={{ '--rt-cols': cols, '--rt-rows': rows } as CSSProperties}>
      {pack.rounds.map((r, i) => {
        const probs = (problems ?? []).filter(p => p.roundIdx === i)
        const info = roundTileInfo(pack, r, mechShort[r.mechanic] ?? r.mechanic, probs.length)
        return (
          <div key={r.id} className={`ed-row ed-round-row${shown?.from === i ? ' is-drag-src' : ''}${shown && shown.to === i && side ? ` is-drop-${side}` : ''}`} data-round-id={r.id}
            onPointerDown={e => onDown(e, i)}>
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
    </>
  )
}
