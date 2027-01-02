// ═══ AdaptiveMedia: 1–4 картинки по реальным пропорциям (ADAPTIVE.md) — только «Книга» ═══
// Контейнер заполняет отведённое место; после загрузки берутся naturalWidth/Height, planMedia (чистая функция) считает ячейки и рамки
// ТОЧНО по пропорции файла (никакого растяжения), подписи — на одной линии. Прозрачные PNG/WebP — без подложки (data-alpha).
// Пока файлы не загружены, контейнер невидим (нет прыжка раскладки); если файл не грузится 2.5 с — показываем что есть.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { hasAlpha } from '../../../lib/imgAlpha'
import { FOLD_GAP } from './safeArea'
import { useBookUnit } from '../useBookUnit'
import { chooseLayout } from './mediaLayout'

export interface MediaItem { src: string; marker?: string; caption?: string }

export function AdaptiveMedia({ items, spansFold = false, lettered = false, crossFold = false }: {
  items: MediaItem[]
  /** контейнер лежит на обеих страницах → колонки разводятся на ширину сгиба */
  spansFold?: boolean
  /** есть маркеры/подписи → под каждой картинкой зона подписи одной высоты */
  lettered?: boolean
  /** единственная картинка по центру разворота: ей разрешено лежать на сгибе, поверх рисуется мягкая тень сгиба (data-fold) */
  crossFold?: boolean
}) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [ratios, setRatios] = useState<(number | null)[]>(() => items.map(() => null))
  const [alpha, setAlpha] = useState<boolean[]>(() => items.map(() => false))
  const [late, setLate] = useState(false)
  const key = items.map(i => i.src).join('|')
  useEffect(() => { setRatios(items.map(() => null)); setAlpha(items.map(() => false)); setLate(false)
    const t = window.setTimeout(() => setLate(true), 2500); return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  useLayoutEffect(() => {
    const el = box.current; if (!el) return
    const measure = () => setSize(s => (s.w === el.clientWidth && s.h === el.clientHeight ? s : { w: el.clientWidth, h: el.clientHeight }))
    measure()
    const ro = new ResizeObserver(measure); ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const readUnit = useBookUnit()
  const u = readUnit()
  const ready = ratios.every(r => r != null) || late
  const prev = useRef<string | null>(null)
  const lens = items.map(i => (i.caption ?? '').length)
  const baseIn = {
    ratios: ratios.map(r => r ?? 1.5), width: size.w, height: size.h, gap: 20 * u,
    midGap: spansFold ? FOLD_GAP * u : 20 * u, spansFold, unit: u,
    captionLens: lens, capFontPx: 26 * u, markerW: lettered ? 45 * u : 0, prev: prev.current,
  }
  // подписи: зона на 2 строки; если ни одна раскладка не вмещает подписи в 2 строки — зона на 3 (выше), а не обрезка текста
  let capLines = 2, choice = chooseLayout({ ...baseIn, captionH: lettered ? 76 * u : 0, capLines })
  if (lettered && choice && choice.metrics.captionOk < 1) {
    const c3 = chooseLayout({ ...baseIn, captionH: 104 * u, capLines: 3 })
    if (c3 && c3.metrics.captionOk >= choice.metrics.captionOk) { choice = c3; capLines = 3 }
  }
  if (choice && size.w > 0 && ready) prev.current = choice.name
  const plan = choice?.placed ?? []
  return (
    <div ref={box} className="bk-media" data-bk-container="media" data-ready={ready ? '1' : '0'}
      data-bk-caplines={lettered ? capLines : undefined} data-bk-layout={choice?.name} data-bk-score={choice ? choice.score.toFixed(1) : undefined} style={{ opacity: ready ? 1 : 0 }}>
      {plan.map((p, i) => (
        <figure key={i} className="bk-cell" style={{ left: p.cell.x, top: p.cell.y, width: p.cell.w, height: p.cell.h } as CSSProperties}>
          <div className="bk-photo" data-alpha={alpha[i] ? '' : undefined}
            data-fold={crossFold && Math.abs(p.photo.x + p.photo.w / 2 - size.w / 2) < p.photo.w / 2 ? '' : undefined}
            style={{ left: p.photo.x - p.cell.x, top: p.photo.y - p.cell.y, width: p.photo.w, height: p.photo.h }}>
            <img src={items[i].src} alt="" data-bk-photo draggable={false} onLoad={e => {
              const im = e.currentTarget
              if (im.naturalWidth && im.naturalHeight) setRatios(r => r.map((x, k) => (k === i ? im.naturalWidth / im.naturalHeight : x)))
              setAlpha(a => a.map((x, k) => (k === i ? hasAlpha(im) : x)))
            }} />
          </div>
          {p.caption && (
            <figcaption className="bk-cap" style={{ top: p.caption.y - p.cell.y, height: p.caption.h }}>
              {items[i].marker && <span className="bk-cap-key">{items[i].marker}</span>}
              {items[i].caption && <span className="bk-cap-text">{items[i].caption}</span>}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}
