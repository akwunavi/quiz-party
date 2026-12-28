// Телефон игрока: бульдоги листаются по одному (свайп/стрелки), выбор подтверждается кнопкой. Только лёгкие картинки (по ~15 КБ), без анимации —
// на телефоне держать кадры анимации (сотни МБ) нельзя. Протокол ставки прежний (ответ q-race-<раунд>), меняется до старта.
import { useLayoutEffect, useRef, useState } from 'react'
import { DOG_IDS, stillUrl } from '../lib/bulldog/config'

export function BulldogPicker({ names, counts, selected, locked, onPick }: {
  names: string[]; counts: number[]; selected: number | null; locked: boolean; onPick: (dogNumber: number) => void
}) {
  const [idx, setIdx] = useState(selected ? selected - 1 : 0)
  const box = useRef<HTMLDivElement>(null)
  const n = DOG_IDS.length
  const settle = useRef<ReturnType<typeof setTimeout>>()
  const initialSlide = useRef(idx)
  const onScroll = () => {
    const el = box.current
    if (!el?.clientWidth) return
    const slot = Math.max(0, Math.min(n + 1, Math.round(el.scrollLeft / el.clientWidth)))
    setIdx((slot + n - 1) % n)
    clearTimeout(settle.current)
    // На краях стоят дубликаты соседей. После свайпа возвращаемся на оригинал без анимации.
    settle.current = setTimeout(() => {
      if (Math.abs(el.scrollLeft - slot * el.clientWidth) > 2) return
      if (slot === 0 || slot === n + 1) el.scrollLeft = (slot ? 1 : n) * el.clientWidth
    }, 100)
  }
  const go = (k: number) => {
    const el = box.current
    if (!el) return
    clearTimeout(settle.current)
    const at = Math.round(el.scrollLeft / el.clientWidth)
    if (at === 0 || at === n + 1) el.scrollLeft = (at ? 1 : n) * el.clientWidth
    el.scrollTo({ left: (k + 1) * el.clientWidth, behavior: 'smooth' })
  }
  useLayoutEffect(() => {
    const el = box.current
    if (el) el.scrollLeft = (initialSlide.current + 1) * el.clientWidth
    return () => clearTimeout(settle.current)
  }, [])
  return (
    <div className="bd-picker">
      <div className="bd-track" ref={box} onScroll={onScroll}>
        {[n - 1, ...DOG_IDS.map((_, i) => i), 0].map((i, slot) => (
          <div className={`bd-slide${selected === i + 1 ? ' chosen' : ''}`} key={slot} aria-hidden={slot === 0 || slot === n + 1}>
            <div className="bd-num">№{i + 1}</div>
            <img className="bd-img" src={stillUrl(DOG_IDS[i])} alt={names[i]} loading={Math.abs(i - idx) <= 1 ? 'eager' : 'lazy'} draggable={false} />
            <div className="bd-name">{names[i]}</div>
            <div className="bd-count">выбрали: {counts[i] ?? 0}</div>
          </div>
        ))}
      </div>
      <div className="bd-nav">
        <button className="bd-arrow" aria-label="Предыдущий" onClick={() => go(idx - 1)}>‹</button>
        <div className="bd-dots">{DOG_IDS.map((id, i) => <span key={id} className={i === idx ? 'on' : ''} onClick={() => go(i)} />)}</div>
        <button className="bd-arrow" aria-label="Следующий" onClick={() => go(idx + 1)}>›</button>
      </div>
      <button className={`pl-send${selected === idx + 1 ? ' ghosted' : ''}`} disabled={locked || selected === idx + 1} onClick={() => onPick(idx + 1)}>
        {locked ? 'ВЫБОР ЗАКРЫТ' : selected === idx + 1 ? `ВЫБРАН: №${idx + 1} ${names[idx]}` : `ВЫБРАТЬ №${idx + 1} ${names[idx]}`}
      </button>
      {selected && selected !== idx + 1 && <div>Ваш выбор · №{selected} {names[selected - 1]}</div>}
    </div>
  )
}
