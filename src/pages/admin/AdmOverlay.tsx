import { useId, useLayoutEffect, useRef } from 'react'

const panels: HTMLDivElement[] = []
let previousOverflow = ''
const focusable = 'button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex="0"]'

/** Оверлей блока «Команды» (8.62): шторка снизу на телефоне, модалка по
 *  центру на широком экране (переключает только медиазапрос, см.
 *  .adm-ov-backdrop). Раскрытие НА МЕСТЕ не подходит: внутри — таблица на
 *  N раундов со скроллом и форма со списком правок, которые в узкой боковой
 *  колонке не поместятся, а на телефоне двигали бы «Служебное» и низ экрана
 *  при каждом открытии — кнопки ведущего в этом проекте держат на
 *  стабильном месте (см. .host-actions). */
export function AdmOverlay({ title, onClose, children }: {
  title: string; onClose: () => void; children: React.ReactNode
}) {
  // Без этого фон страницы под шторкой оставался прокручиваемым — на
  // телефоне это давало ровно то самое «залипание» при вводе баллов:
  // тапаешь по клавиатуре/полю ввода, страница ПОЗАДИ шторки чуть
  // прокручивается или скроллится вместе с открытием клавиатуры, и
  // следующий тап по кнопке «✓» физически попадает уже не в неё, а в
  // то, что оказалось под пальцем на фоне. Стандартный приём модалок —
  // блокировать скролл body, пока оверлей открыт, и вернуть как было
  // при закрытии.
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const panel = ref.current!
    const trigger = document.activeElement
    if (!panels.length) previousOverflow = document.body.style.overflow
    panels.push(panel)
    document.body.style.overflow = 'hidden'
    if (!panel.contains(trigger)) panel.focus({ preventScroll: true })
    return () => {
      panels.splice(panels.indexOf(panel), 1)
      if (!panels.length) document.body.style.overflow = previousOverflow
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])

  // Таблица и корректировка могут открываться поверх списка команд.
  const keyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const panel = ref.current
    if (!panel || panels[panels.length - 1] !== panel || e.defaultPrevented) return
    if (e.key === 'Escape') {
      e.stopPropagation()
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      const fields = Array.from(panel.querySelectorAll<HTMLElement>(focusable))
        .filter(el => el.tabIndex >= 0 && el.getClientRects().length && el.closest('.adm-ov-panel') === panel)
      const first = fields[0], last = fields[fields.length - 1]
      if (document.activeElement === panel || document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault()
        const next = e.shiftKey ? last : first
        next?.focus()
      }
    }
  }
  return (
    <div className="adm-ov-backdrop" onClick={onClose}>
      <div ref={ref} className="adm-ov-panel" role="dialog" aria-modal="true" aria-labelledby={id}
        tabIndex={-1} onKeyDown={keyDown} onClick={e => e.stopPropagation()}>
        <div className="adm-ov-head">
          <span id={id}>{title}</span>
          <button type="button" className="adm-ov-close" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}
