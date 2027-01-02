import { Component, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { displayRoundNumber } from '../../lib/roundMeta'
import type { LoadedPack } from '../../lib/roundMeta'
import type { Note, Progress } from '../../lib/rehearsal/game'
import { scenes } from '../../lib/rehearsal/scenes'
import { PreviewPortalRoot } from '../../components/previewPlayback'
import { QuestionPreview } from './QuestionPreview'

// Ошибка одной сцены не должна закрывать редактор или прерывать остальные проверки.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <div data-scene-error /> : this.props.children }
}

const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// Только видимые строки текста. Учитываем реальную геометрию после fit, transform
// и переноса строк, не принимаем за обрезку тени, вылетевшие декорации и таймеры.
export function inspectText(root: HTMLElement, width: number, height: number) {
  const doc = root.ownerDocument, view = doc.defaultView!
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const range = doc.createRange()
  const css = new Map<Element, CSSStyleDeclaration>()
  let small: string | null = null
  const excerpt = (node: Node) => {
    const value = (node.textContent ?? '').trim().replace(/\s+/g, ' ')
    return ' «' + (value.length > 40 ? value.slice(0, 40) + '…' : value) + '»'
  }
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement
    if (!parent || (node.textContent?.trim().length ?? 0) < 3 ||
        parent.closest('button,svg,style,script,[aria-hidden="true"],.host-actions')) continue
    range.selectNodeContents(node)
    const boxes = Array.from(range.getClientRects()).filter(b => b.height > 0 && b.width > 0)
    if (!boxes.length) continue
    let l = 0, t = 0, r = width, b = height, hidden = false
    for (let p: HTMLElement | null = parent; p && p !== root; p = p.parentElement) {
      const s = css.get(p) ?? view.getComputedStyle(p)
      css.set(p, s)
      if (s.visibility === 'hidden' || Number(s.opacity) < .05) { hidden = true; break }
      if (s.overflowX === 'visible' && s.overflowY === 'visible') continue
      const box = p.getBoundingClientRect()
      if (!box.width || !box.height) continue
      if (s.overflowX !== 'visible') { l = Math.max(l, box.left); r = Math.min(r, box.right) }
      if (s.overflowY !== 'visible') { t = Math.max(t, box.top); b = Math.min(b, box.bottom) }
    }
    if (hidden) continue
    if (boxes.some(box => box.left < l - 5 || box.right > r + 5 || box.top < t - 6 || box.bottom > b + 6))
      return { clipped: true, text: 'возможно, обрезан текст' + excerpt(node) }
    // Мелкая подпись не должна скрывать обрезанный вопрос ниже на том же экране.
    if (!small && boxes.some(box => box.height < height * .013)) small = excerpt(node).trim()
  }
  return small ? { clipped: false, text: small } : null
}

async function prepare(doc: Document, signal: AbortSignal) {
  doc.documentElement.lang = 'ru'
  const sheets: HTMLLinkElement[] = []
  document.querySelectorAll('style, link[rel="stylesheet"]').forEach(node => {
    const clone = node.cloneNode(true) as HTMLStyleElement | HTMLLinkElement
    if (clone.tagName === 'LINK') sheets.push(clone as HTMLLinkElement)
    doc.head.append(clone)
  })
  const style = doc.createElement('style')
  style.textContent = '*, *::before, *::after { animation-duration: .001ms !important; animation-delay: 0s !important; transition: none !important }'
  doc.head.append(style)
  const end = Date.now() + 7000
  while (sheets.some(s => !s.sheet)) {
    if (signal.aborted || Date.now() > end) return false
    await delay(40)
  }
  return true
}

async function settle(root: HTMLElement, signal: AbortSignal) {
  const doc = root.ownerDocument
  // Даём загрузиться шрифтам и отработать ResizeObserver. Не ждём конца
  // анимации или воспроизведения дорожки. Не зависаем в фоновой вкладке.
  const end = Date.now() + 2500
  do {
    await delay(65)
    if (signal.aborted || root.querySelector('[data-scene-error]')) return false
    if (!root.querySelector('[class*="theme-"] > *')) continue
    if (doc.fonts?.status === 'loading' || Array.from(root.querySelectorAll('img')).some(i => !i.complete)) continue
    await delay(35)
    return true
  } while (Date.now() < end)
  return false
}

/** Один отдельный viewport на проход. Не создаём вторую игру и не загружаем
 * приложение в iframe. Сцена получает те же данные и режим тишины, что предпросмотр. */
export async function inspectScreens(pack: LoadedPack, signal: AbortSignal, progress: (p: Progress) => void) {
  const list = scenes(pack), sizes = [[1280, 720], [1920, 1080]]
  const total = list.length * sizes.length, notes: Note[] = []
  const smallNotes = new Map<string, { note: Note; sizes: string[] }>()
  let done = 0
  if (!total || signal.aborted) return { done, notes }
  const frame = document.createElement('iframe')
  frame.tabIndex = -1
  frame.setAttribute('aria-hidden', 'true')
  frame.title = 'Проверка экрана проектора'
  frame.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none;border:0;z-index:-1'
  frame.inert = true
  document.body.append(frame)
  try {
    const doc = frame.contentDocument!
    // Стили ленивой сцены «Леса» Vite добавляет в родительский документ.
    if (pack.theme === 'enchanted_forest') await import('../../forest/shell')
    if (!await prepare(doc, signal)) {
      notes.push({ roundIdx: -1, uncertain: true, text: 'Не загрузились стили проектора' })
      return { done, notes }
    }
    const mount = doc.createElement('div')
    mount.id = 'root'
    doc.body.append(mount)
    const root = createRoot(mount)
    try {
      for (const [width, height] of sizes) {
        frame.style.width = width + 'px'
        frame.style.height = height + 'px'
        for (const scene of list) {
          if (signal.aborted) return { done, notes }
          const { roundIdx, questionIdx, key, label } = scene
          const stage = label + ' · ' + width + '×' + height
          progress({ phase: 'Экраны · раунд ' + displayRoundNumber(pack, roundIdx), done, total })
          try {
            flushSync(() => root.render(<SceneBoundary key={done}>
              <PreviewPortalRoot.Provider value={mount}>
                <QuestionPreview pack={pack} round={pack.rounds[roundIdx]} qIndex={questionIdx ?? 0} probe={key} onClose={() => {}} />
              </PreviewPortalRoot.Provider>
            </SceneBoundary>))
            const ready = await settle(mount, signal)
            if (signal.aborted) return { done, notes }
            if (mount.querySelector('[data-scene-error]')) {
              notes.push({ roundIdx, questionIdx, text: stage + ' · экран не открылся' })
            } else if (!ready || doc.documentElement.clientWidth !== width) {
              notes.push({ roundIdx, questionIdx, uncertain: true, text: stage + ' · не удалось измерить экран' })
            } else {
              const warning = inspectText(mount, width, height)
              if (warning?.clipped) {
                notes.push({ roundIdx, questionIdx, text: stage + ' · ' + warning.text })
              } else if (warning) {
                // На обоих разрешениях это одна подсказка и одна ссылка на вопрос.
                const id = JSON.stringify([roundIdx, questionIdx, key, warning.text])
                let item = smallNotes.get(id)
                if (!item) {
                  item = { note: { roundIdx, questionIdx, readability: true, text: '' }, sizes: [] }
                  smallNotes.set(id, item)
                  notes.push(item.note)
                }
                item.sizes.push(width + '×' + height)
                item.note.text = label + ' · ' + item.sizes.join(', ') + ' · ' + warning.text
              }
            }
          } catch {
            notes.push({ roundIdx, questionIdx, uncertain: true, text: stage + ' · не удалось проверить экран' })
          }
          done++
        }
      }
    } finally { root.unmount() }
  } finally { frame.remove() }
  return { done, notes }
}
