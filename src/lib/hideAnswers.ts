// ═══ Флаг «скрыть ответы» на пульте ведущего (10.112, HANDOFF §3gt) ═══
//
// Защита от СЛУЧАЙНОГО взгляда (ведущий ведёт игру, не зная ответов, —
// удалённая игра), а не безопасность: пакет целиком грузится на устройство
// и виден в DevTools. Флаг живёт в localStorage одного устройства.
// Включается ссылкой `?hide=1` (`hide=0` — выключает) или кнопкой-глазом.
export const HIDE_KEY = 'qp-hide-answers'
export const HIDE_EVENT = 'qp-hide-change'
/** Сколько ответ остаётся виден после нажатия «показать». */
export const PEEK_MS = 1500

/** `hide=1` → true, `hide=0` → false, иначе null. Ищет и в hash-части. */
export function hideFromUrl(href: string): boolean | null {
  const m = /[?&#]hide=([01])(?![0-9A-Za-z])/.exec(href)
  if (!m) return null
  return m[1] === '1'
}

export function readHideFlag(): boolean {
  if (typeof window === 'undefined') return false
  const fromUrl = hideFromUrl(window.location.href)
  try {
    if (fromUrl === true) { localStorage.setItem(HIDE_KEY, '1'); return true }
    if (fromUrl === false) { localStorage.removeItem(HIDE_KEY); return false }
    return localStorage.getItem(HIDE_KEY) === '1'
  } catch {
    return fromUrl === true
  }
}

export function setHideFlag(on: boolean): void {
  try {
    if (on) localStorage.setItem(HIDE_KEY, '1')
    else localStorage.setItem(HIDE_KEY, '0')
  } catch { /* приватный режим: флаг не запомнится */ }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(HIDE_EVENT))
}
