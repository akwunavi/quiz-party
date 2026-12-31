// ═══ BookLayoutDiagnostics, DOM-часть: снимок геометрии экрана → diagnoseLayout (ADAPTIVE.md) ═══
// Только чтение DOM. В бою включается ?bkdiag=1 или DEV; в стенде/e2e вызывается window.__bkDiagnose(). Игру не меняет.
import { useEffect, type RefObject } from 'react'
import { diagnoseLayout, type DiagInput, type DiagIssue } from './diagnostics'
import { TEXT_ROLES, type TextRole } from './fit'
import { bookRect, bookUnit, contentArea, decorZones } from './safeArea'

const rectOf = (e: Element) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }

export function collectDiag(root: ParentNode): DiagInput {
  const view = root.ownerDocument?.defaultView ?? window
  const viewport = { w: view.innerWidth, h: view.innerHeight }, u = bookUnit(viewport)
  const texts = [...root.querySelectorAll<HTMLElement>('[data-bk-text]')].map((el, i) => {
    const role = (el.dataset.bkText as TextRole) in TEXT_ROLES ? (el.dataset.bkText as TextRole) : 'plain'
    return { id: `text:${role}#${i}`, fontPx: parseFloat(view.getComputedStyle(el).fontSize), minPx: TEXT_ROLES[role].min * u,
      rect: rectOf(el), overflow: el.dataset.bkFit === 'overflow' }
  })
  const media = [...root.querySelectorAll<HTMLImageElement>('img[data-bk-photo]')].map((im, i) => ({
    id: `photo#${i}`, rect: rectOf(im), natural: { w: im.naturalWidth, h: im.naturalHeight }, foldOk: !!im.closest('[data-fold]') }))
  const containers = [...root.querySelectorAll<HTMLElement>('[data-bk-container]')].map((el, i) => ({
    id: `${el.dataset.bkContainer}#${i}`, scrollW: el.scrollWidth, clientW: el.clientWidth, scrollH: el.scrollHeight, clientH: el.clientHeight }))
  const q = root.querySelector('.host-topbar .qnum'), slot = root.querySelector('[data-bk-slot="timer"]'), art = slot?.querySelector('.bk-tm, .p-ros')
  const captions = [...root.querySelectorAll<HTMLElement>('.bk-cap')].map((el, i) => ({ id: `caption#${i}`, fontPx: parseFloat(view.getComputedStyle(el.querySelector('.bk-cap-text') ?? el).fontSize), minPx: 18 * u,
    overflow: el.scrollHeight > el.clientHeight + 1 }))
  const mediaBoxes = [...root.querySelectorAll<HTMLElement>('.bk-media')].map((el, i) => ({ id: `media#${i}`, rect: rectOf(el) }))
  const crit = [...root.querySelectorAll('.choices-grid')].map((el, i) => ({ id: `choices#${i}`, rect: rectOf(el) }))
  return { viewport, content: contentArea(viewport), book: bookRect(viewport), texts, media, containers,
    qnum: q ? rectOf(q) : null, timer: slot && art ? { slot: rectOf(slot), art: rectOf(art), artRatio: parseFloat((slot as HTMLElement).dataset.artRatio ?? '') || 1 } : null, critical: crit, mediaMayCrossFold: false, captions, decor: decorZones(viewport), mediaBoxes, unit: u }
}

declare global { interface Window { __bkDiagnose?: () => DiagIssue[] } }

/** Хук экрана вопроса «Книги»: пересчитывает диагностику после загрузки/ресайза/шрифтов, пишет data-bk-diag на корень экрана
 *  (ok | N замечаний), в консоль — только при ?bkdiag=1 или DEV. Никаких побочных эффектов на игру. */
export function useBookDiagnostics(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const root = ref.current
    if (!enabled || !root) return
    const loud = /[?&]bkdiag=1/.test(location.href) || import.meta.env.DEV
    const view = root.ownerDocument.defaultView ?? window
    let t = 0, last = '', alive = true
    const run = () => {
      const issues = diagnoseLayout(collectDiag(root))
      const errs = issues.filter(i => i.severity === 'error')
      root.dataset.bkDiag = errs.length ? String(errs.length) : 'ok'
      root.dataset.bkDiagCodes = [...new Set(issues.map(i => i.code))].join(' ')
      root.dataset.bkDiagWarn = String(issues.filter(i => i.severity === 'warn').length)
      const sig = issues.map(i => `${i.code}:${i.id}`).join(',')
      if (loud && issues.length && sig !== last) console.warn('[book-diag]', issues)
      last = sig
    }
    const soon = () => {
      if (!alive) return
      view.clearTimeout(t)
      t = view.setTimeout(run, 350)
    }
    const diagnose = () => diagnoseLayout(collectDiag(root))
    view.__bkDiagnose = diagnose
    const ro = new ResizeObserver(soon); ro.observe(root)
    root.addEventListener('load', soon, true)
    void root.ownerDocument.fonts?.ready?.then(soon)
    soon()
    return () => {
      alive = false
      view.clearTimeout(t)
      ro.disconnect()
      root.removeEventListener('load', soon, true)
      if (view.__bkDiagnose === diagnose) delete view.__bkDiagnose
    }
  }, [ref, enabled])
}
