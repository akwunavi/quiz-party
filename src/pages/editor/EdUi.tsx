// ═══ Общие кирпичи нового дизайна редактора (10.104): иконки, тулбар, «?»-поповер, сегменты ═══
// Макеты: docs-dev/mockups/editor-2026-12/. Только экран редактора — игровые экраны эти компоненты не используют.
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { placeFloating } from './floatPos'

const P: Record<string, string> = {
  plus: 'M12 5v14M5 12h14',
  pack: 'M5 4h14v16H5zM5 10h14',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M13 5v4M7 15v4',
  eye: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zM12 9.2a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6z',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  warn: 'M12 4l9 16H3zM12 10v4.5M12 17.2v.3',
  play: 'M7 5l12 7-12 7z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3',
  users: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 2.7-5 6-5s6 2 6 5M16 6a2.6 2.6 0 010 5M18 14c1.8.6 3 2.2 3 5',
  download: 'M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  broom: 'M14 4l6 6M12 8l4 4M4 20l5-9 4 4-9 5zM8 16l2 2',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16.5 16.5L21 21',
  help: 'M12 3a9 9 0 100 18 9 9 0 000-18zM9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17v.2',
  back: 'M10 6l-6 6 6 6M4 12h16',
  dots: 'M4.6 12h.8M11.6 12h.8M18.6 12h.8',
  pencil: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  note: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM19 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  save: 'M5 4h12l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6',
  upload: 'M12 16V5M7.5 9L12 4.5 16.5 9M5 20h14',
  link: 'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',
  archive: 'M3 5h18v4H3zM5 9v11h14V9M10 13h4',
  copy: 'M9 9h11v11H9zM5 15V5a2 2 0 012-2h8',
  logout: 'M9 21H5V3h4M16 17l5-5-5-5M21 12H9',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21a8 8 0 0116 0',
  bank: 'M4 5c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
  reset: 'M3 12a9 9 0 103-6.7L3 8M3 3v5h5',
  slides: 'M3 4h18v12H3zM8 20h8M12 16v4',
  doc: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3',
  scroll: 'M6 4h11a2 2 0 012 2v11H8a2 2 0 00-2 2V4zM6 19a2 2 0 002 2h11M10 9h6M10 13h6',
  swap: 'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',
  moveth: 'M4 7h10M4 12h6M4 17h10M17 8l3 4-3 4',
  variants: 'M4 6h10M4 12h7M4 18h5M18 10v8M14 14h8',
  clock: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4.5l3 1.8',
  grip: 'M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
}

/** Иконка 20×20 (stroke = currentColor); `aria-hidden` — смысл несёт подпись/aria-label кнопки. */
export function EdIcon({ name, size = 20 }: { name: keyof typeof P | string; size?: number }) {
  return (
    <svg className="ed-ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={name === 'dots' || name === 'grip' ? 3.4 : 1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={P[name] ?? P.dots} />
    </svg>
  )
}

export type ToolbarItem = {
  key: string; icon: string; label: string
  /** короткая подпись для узкого экрана (на 360: «Раунд» вместо «Добавить раунд») */
  short?: string
  active?: boolean; disabled?: boolean; hidden?: boolean
  onClick: () => void
}

/** Единый тулбар: на широком экране — под шапкой, на узком — липкий снизу (CSS `52-editor-redesign.css`).
 *  Иконка слева, подпись справа В ОДНУ строку; все кнопки одной высоты, ряд делит ширину поровну. */
export function EdToolbar({ items, label = 'Действия', compactMobile }: { items: ToolbarItem[]; label?: string; /** 4+ кнопок: на телефоне неактивные — только иконки (подпись у активной) */ compactMobile?: boolean }) {
  const vis = items.filter(i => !i.hidden)
  return (
    <nav className={`ed-tb${compactMobile ? ' ed-tb-compact' : ''}`} aria-label={label} style={{ '--n': vis.length } as CSSProperties}>
      {vis.map(i => (
        <button key={i.key} type="button" className={`ed-tb-btn${i.active ? ' on' : ''}`} disabled={i.disabled}
          aria-pressed={i.active === undefined ? undefined : i.active} aria-label={i.label} data-tip={i.label} onClick={i.onClick}>
          <EdIcon name={i.icon} />
          <span className="ed-tb-l">
            <span className="ed-tb-full">{i.label}</span>
            <span className="ed-tb-short">{i.short ?? i.label}</span>
          </span>
        </button>
      ))}
    </nav>
  )
}

/** Подсказка «?» (10.119): ВСПЛЫВАЮЩАЯ — position: fixed поверх страницы, поток не трогает (раньше раскрывалась строкой в потоке и
 *  сдвигала соседей). По середине кнопки, с зажимом по краям окна. Мышь: по наведению; тач/клик: по тапу (повторный тап, тап мимо, Esc — закрыть);
 *  клавиатура: по фокусу. Выводится порталом в `.ed-page` (там же переменные темы), z-index выше модалок. */
export function InfoPop({ title, children }: { title?: string; children: ReactNode }) {
  const [pinned, setPinned] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const pop = useRef<HTMLSpanElement>(null)
  const id = useId()
  const open = pinned || hover || focus
  useLayoutEffect(() => {
    if (!open || !btn.current || !pop.current) return
    const place = () => { if (btn.current && pop.current) placeFloating(btn.current, pop.current) }
    place()
    window.addEventListener('resize', place); document.addEventListener('scroll', place, true)
    return () => { window.removeEventListener('resize', place); document.removeEventListener('scroll', place, true) }
  }, [open])
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPinned(false); setHover(false); setFocus(false) } }
    const down = (e: PointerEvent) => {
      const t = e.target as Node
      if (btn.current?.contains(t) || pop.current?.contains(t)) return
      setPinned(false)
    }
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', down)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', down) }
  }, [open])
  const host = open ? (btn.current?.closest('.ed-page') ?? document.body) : null
  return (
    <>
      <button ref={btn} type="button" className="ed-help" aria-label={title ? `Пояснение: ${title}` : 'Пояснение'} aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(true) }}
        onPointerLeave={e => { if (e.pointerType === 'mouse') setHover(false) }}
        onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setFocus(true) }}
        onBlur={() => setFocus(false)}
        onClick={e => {
          e.preventDefault(); e.stopPropagation()
          // закрыта → открыть и закрепить (на таче и мышью); открыта → закрыть совсем (hover гасим: вернётся только после ухода и входа курсора)
          if (open && pinned) { setPinned(false); setHover(false); setFocus(false) } else setPinned(true)
        }}><EdIcon name="help" size={18} /></button>
      {host && createPortal(
        <span ref={pop} id={id} role="note" className={`ed-pop${pinned ? ' pinned' : ''}`} onClick={e => e.stopPropagation()}>{title && <b>{title}</b>}{children}</span>,
        host)}
    </>
  )
}

/** Единый тултип иконок-кнопок (10.119): один слой на редактор, читает `data-tip` у кнопок. Мышь — по наведению, клавиатура — по фокусу;
 *  на таче не показывается (тап = действие). По середине кнопки, с зажимом по краям окна, поверх страницы (fixed). */
export function EdTipLayer() {
  const [tip, setTip] = useState<{ el: HTMLElement; text: string } | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const find = (t: EventTarget | null): HTMLElement | null => {
      const el = (t as Element | null)?.closest?.('[data-tip]') as HTMLElement | null
      return el && el.dataset.tip && !el.matches('.ed-tb-btn, .ed-ibtn') ? el : null
    }
    const set = (el: HTMLElement | null) => setTip(cur => (cur?.el === el ? cur : el ? { el, text: el.dataset.tip as string } : null))
    const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') set(find(e.target)) }
    const hide = () => set(null)
    const focusIn = (e: FocusEvent) => { const el = find(e.target); if (el && el.matches(':focus-visible')) set(el) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') set(null) }
    document.addEventListener('pointerover', over); document.addEventListener('pointerdown', hide)
    document.addEventListener('focusin', focusIn); document.addEventListener('focusout', hide)
    document.addEventListener('keydown', key); document.addEventListener('scroll', hide, true)
    return () => {
      document.removeEventListener('pointerover', over); document.removeEventListener('pointerdown', hide)
      document.removeEventListener('focusin', focusIn); document.removeEventListener('focusout', hide)
      document.removeEventListener('keydown', key); document.removeEventListener('scroll', hide, true)
    }
  }, [])
  useLayoutEffect(() => { if (tip && ref.current) placeFloating(tip.el, ref.current, 7) }, [tip])
  // кнопка исчезла из DOM (перерисовка) — слой не должен зависнуть
  useEffect(() => { if (tip && !tip.el.isConnected) setTip(null) }, [tip])
  if (!tip) return null
  return <div ref={ref} className="ed-tip" role="tooltip">{tip.text}</div>
}

/** Сегментированный переключатель (2–4 варианта): поровну в ряд, активный подсвечен. */
export function Seg<T extends string>({ value, options, onChange, disabled, label }: {
  value: T | null; options: { v: T; label: string; icon?: string }[]; onChange: (v: T) => void; disabled?: boolean; label: string
}) {
  return (
    <div className="ed-seg" role="group" aria-label={label} style={{ '--n': options.length } as CSSProperties}>
      {options.map(o => (
        <button key={o.v} type="button" className={value === o.v ? 'on' : ''} aria-pressed={value === o.v} disabled={disabled}
          onClick={() => { if (value !== o.v) onChange(o.v) }}>
          {o.icon && <EdIcon name={o.icon} size={18} />}<span>{o.label}</span>
        </button>
      ))}
    </div>
  )
}

/** Кнопка-действие с иконкой слева и подписью справа в одну строку (панели выгрузки/обслуживания, настройки). */
export function ToolBtn({ icon, children, onClick, disabled, tone, title }: {
  icon: string; children: ReactNode; onClick?: () => void; disabled?: boolean; tone?: 'danger' | 'warn'; title?: string
}) {
  return (
    <button type="button" className={`ed-tbtn${tone ? ` ${tone}` : ''}`} disabled={disabled} onClick={onClick} title={title}>
      <EdIcon name={icon} /><span>{children}</span>
    </button>
  )
}

/** Чип со значением (сводка пакета/раунда). */
export function Chip({ children, tone }: { children: ReactNode; tone?: 'ok' | 'accent' | 'amber' | 'warn' }) {
  return <span className={`ed-chip${tone ? ` ${tone}` : ''}`}>{children}</span>
}

/** Иконка-кнопка (как `.ib` в макете): 32 px на десктопе, 40 на телефоне; подпись — aria-label + тултип. */
export function IconBtn({ icon, label, onClick, disabled, danger, className }: {
  icon: string; label: string; onClick?: () => void; disabled?: boolean; danger?: boolean; className?: string
}) {
  return (
    <button type="button" className={`ico ed-ib${danger ? ' danger' : ''}${className ? ` ${className}` : ''}`} aria-label={label} data-tip={label}
      disabled={disabled} onClick={e => { e.stopPropagation(); onClick?.() }}><EdIcon name={icon} size={18} /></button>
  )
}

/** Поле настройки: подпись (капсом) + «?» справа, под ней контрол (макет: `.fld`). */
export function Field({ label, help, helpTitle, wide, plain, children, className }: {
  label: ReactNode; /** plain — подпись обычным текстом (галочка), не капсом */ plain?: boolean; help?: ReactNode; helpTitle?: string; wide?: boolean; children?: ReactNode; className?: string
}) {
  return (
    <div className={`ed-fld${wide ? ' wide' : ''}${className ? ` ${className}` : ''}`}>
      <div className={`ed-l${plain ? ' plain' : ''}`}><span className="ed-l-t">{label}</span>{help && <InfoPop title={helpTitle}>{help}</InfoPop>}</div>
      {children}
    </div>
  )
}

/** Группа настроек: статичный блок с заголовком (макет: `.grp`). */
export function Group({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`ed-grp${className ? ` ${className}` : ''}`}>
      <div className="ed-gt">{title}</div>
      <div className="ed-ab">{children}</div>
    </section>
  )
}
