// ═══ «Книга»: ЕДИНАЯ свиток-модалка «Угадай мелодию» и «Своей игры» (ассет public/ny-book/scroll.webp ← assets-src/scroll-modal.webp) ═══
// Один компонент на все модальные состояния обеих механик (ставки, прослушивание, ответ, плитка...): портал в body, затемнение, свиток-фон,
// текст и кнопки — обычный HTML внутри (children). Для других тем рисует прежний каркас (то, что было в MelodyRound/JeopardyRound).
// `load` — «тяжесть» содержимого ('m' по умолчанию, 'l' — длинные списки ставок/ответов): свиток чуть крупнее, но не больше экрана.
import { useContext, useLayoutEffect, useRef, type CSSProperties, type ReactNode, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { PreviewPortalRoot } from '../../components/previewPlayback'

export type ScrollKind = 'mel' | 'jp' | 'grp' | 'mz'

/** Ступени «ужима» содержимого свитка: масштаб единицы --u внутри `.bk-sm-in` (кегль, отступы, плитки — всё в calc(N * var(--u)), значит ужимается разом). */
export const FIT_STEPS = [1, .94, .88, .82, .76, .7, .64] as const

/** Ступень по линейной оценке: наибольшая из FIT_STEPS, при которой need1·k ≤ room (чистая — для теста). Не лезет и на минимальной — минимальная. */
export function estimateStep(need1: number, room: number): number {
  const want = room / Math.max(need1, 1)
  for (const k of FIT_STEPS) if (k <= want + 1e-9) return k
  return FIT_STEPS[FIT_STEPS.length - 1]
}
/** «Отпечаток» содержимого и области: пока он тот же, перемер не нужен. Не вызывает reflow, кроме clientWidth/Height (чистый лайаут). */
function sigOf(el: HTMLElement): string {
  // + сумма высот детей при ТЕКУЩЕЙ ступени: подмена шрифта/перенос строк меняют её без изменения текста (один reflow на рендер)
  const view = el.ownerDocument.defaultView ?? window
  let h = 0; for (const c of Array.from(el.children) as HTMLElement[]) h += c.offsetHeight
  return `${el.textContent?.length ?? 0}|${el.children.length}|${h}|${el.clientWidth}x${el.clientHeight}|${view.innerWidth}x${view.innerHeight}`
}

/** Первая ступень, при которой содержимое помещается в пергаментную область (чистая — для теста): `need(k)` — высота содержимого при масштабе k. */
export function pickFitStep(need: (k: number) => number, room: number): number {
  for (const k of FIT_STEPS) if (need(k) <= room + 1) return k
  return FIT_STEPS[FIT_STEPS.length - 1]
}

export function ScrollModal({ theme, kind, load = 'm', modalRef, className = '', style, onClose, container, children }: {
  theme: string | undefined
  kind: ScrollKind
  load?: 'm' | 'l'
  modalRef?: Ref<HTMLDivElement>
  /** классы прежнего каркаса (hud-frame, qt-grow…) — в «Книге» не нужны */
  className?: string
  style?: CSSProperties
  /** клик по затемнению (только «Книга») закрывает модалку; клик внутри свитка не всплывает */
  onClose?: () => void
  /** куда вынести окно (по умолчанию `body`). Предпросмотр редактора (`.pv-backdrop`, z-index 120) закрывал бы окно, вынесенное в `body` (10.139) */
  container?: HTMLElement | null
  children: ReactNode
}) {
  const host = useContext(PreviewPortalRoot) ?? container ?? document.body
  const book = theme === 'ny_book'
  const th = `theme-${theme ?? 'classic'}`
  const inRef = useRef<HTMLDivElement>(null)
  const sigRef = useRef('')
  const fitRef = useRef<((force: boolean) => void) | null>(null)
  // «Книга»: содержимое центрируется по пергаменту; если не помещается — ужимается ступенями (на любом экране, не только 1920). Хук — ДО любых return.
  // Меряем без влияния transform: rect детей делим на масштаб самого .bk-sm-in (rect/offsetHeight) — в первом кадре bk-unroll (scaleY .55) «голый» rect даёт сжатую высоту.
  // Перемер — только если изменился «отпечаток» (текст, число детей, размер области); обычно 1–2 reflow: замер при k=1, оценка ступени, одна проверка.
  // «Составы команд» (grp) своё содержимое подгоняет сама (BookGroupsModal) — общий ужим ей не нужен, обёртки нет.
  useLayoutEffect(() => {
    const el = inRef.current
    if (!el) return
    const run = (force: boolean) => {
      if (!force && sigOf(el) === sigRef.current) return
      const room = el.clientHeight
      // дробные высоты детей без влияния transform предков: rect / (rect.el / offset.el) — масштаб анимации разворота сокращается
      const need = (k: number) => {
        el.style.setProperty('--k', String(k))
        const sy = el.offsetHeight ? el.getBoundingClientRect().height / el.offsetHeight : 1
        let sum = 0, n = 0
        for (const c of Array.from(el.children) as HTMLElement[]) { const h = c.getBoundingClientRect().height / (sy || 1); if (h) { sum += h; n++ } }
        return sum + Math.max(0, n - 1) * (parseFloat(el.ownerDocument.defaultView?.getComputedStyle(el).rowGap ?? '') || 0)
      }
      const need1 = need(1)
      let k: number = need1 <= room + 1 ? 1 : estimateStep(need1, room)
      if (k !== 1) {
        // оценка линейная, а перенос строк — нет: вниз — пока не влезает, вверх — пока следующая ступень тоже влезает
        let i = FIT_STEPS.indexOf(k as typeof FIT_STEPS[number])
        while (i < FIT_STEPS.length - 1 && need(FIT_STEPS[i]) > room + 1) i++
        while (i > 1 && need(FIT_STEPS[i - 1]) <= room + 1) i--
        k = FIT_STEPS[i]
      }
      el.style.setProperty('--k', String(k))
      el.dataset.fit = String(k)
      sigRef.current = sigOf(el)
    }
    fitRef.current = run
    run(false)
  })
  useLayoutEffect(() => {
    const view = host.ownerDocument.defaultView
    const fonts = host.ownerDocument.fonts
    let alive = true
    const redo = () => {
      if (!alive) return
      sigRef.current = ''
      fitRef.current?.(true)
    }
    view?.addEventListener('resize', redo)
    void fonts?.ready.then(redo)
    fonts?.addEventListener?.('loadingdone', redo)
    return () => {
      alive = false
      view?.removeEventListener('resize', redo)
      fonts?.removeEventListener?.('loadingdone', redo)
    }
  }, [host])
  return createPortal(
    book
      ? <div className={`${kind}-overlay mel-overlay bk-scroll-overlay ${th}`} onClick={onClose}>
          <div ref={modalRef} className={`${kind}-modal mel-modal bk-scroll`} data-load={load} data-kind={kind} onClick={onClose ? e => e.stopPropagation() : undefined}>{kind === 'grp' ? children : <div ref={inRef} className="bk-sm-in">{children}</div>}</div>
        </div>
      : <div className={`${kind}-overlay ${th}`}>
          <div ref={modalRef} className={`${kind}-modal ${className}`.trim()} style={style}>{children}</div>
        </div>,
    host,
  )
}
