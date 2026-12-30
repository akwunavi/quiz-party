import { useEffect, useRef, useState } from 'react'
import { EdIcon, IconBtn } from './EdUi'

/** Меню «⋯»: редкие действия строки (макет: `menu()`); закрывается по клику вне/Esc/выбору пункта. */
export function RowMenu({ items, label, caption, className, icon = 'dots', disabled }: {
  items: { icon?: string; text: string; run: () => void | Promise<void>; danger?: boolean; /** доп. класс пункта (`only-m` — только на телефоне) */ cls?: string }[]; label: string; caption?: string; className?: string; icon?: string; disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!open) return
    const down = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); setOpen(false) } }
    document.addEventListener('pointerdown', down); document.addEventListener('keydown', key, true)
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key, true) }
  }, [open])
  if (items.length === 0) return null
  return (
    <span className={`ed-menu${className ? ` ${className}` : ''}`} ref={ref}>
      {caption ? <button type="button" className="ed-btn" disabled={disabled} aria-expanded={open} onClick={() => setOpen(o => !o)}>{caption}</button>
        : <IconBtn icon={icon} label={label} disabled={disabled} onClick={() => setOpen(o => !o)} />}
      {open && <div className="ed-menu-pop" role="menu">
        {items.map((it, i) => (
          <button key={i} type="button" role="menuitem" className={`ed-mi${it.danger ? ' danger' : ''}${it.cls ? ` ${it.cls}` : ''}`}
            onClick={() => { setOpen(false); void it.run() }}>{it.icon && <EdIcon name={it.icon} size={18} />}<span>{it.text}</span></button>
        ))}
      </div>}
    </span>
  )
}
