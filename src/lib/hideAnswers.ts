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

// Параметр адреса применяется ОДИН раз — при первом чтении после загрузки страницы. Раньше `readHideFlag` перечитывал адрес
// на каждый вызов, и кнопка-глаз не переключалась, пока в адресе стояло `hide=1`/`0` (10.115). Дальше — только память/хранилище.
let urlApplied = false
let mem = false
/** Для тестов: «страница загружена заново». */
export function resetHideFlagForTests(): void { urlApplied = false; mem = false }

function applyUrlOnce(): void {
  if (urlApplied) return
  urlApplied = true
  const fromUrl = hideFromUrl(window.location.href)
  if (fromUrl === null) return
  mem = fromUrl
  try {
    if (fromUrl) localStorage.setItem(HIDE_KEY, '1')
    else localStorage.removeItem(HIDE_KEY)
  } catch { /* приватный режим: останется в памяти страницы */ }
}

export function readHideFlag(): boolean {
  if (typeof window === 'undefined') return false
  applyUrlOnce()
  try {
    const v = localStorage.getItem(HIDE_KEY)
    if (v !== null) return v === '1'
  } catch { return mem }
  return mem
}

export function setHideFlag(on: boolean): void {
  urlApplied = true; mem = on
  try {
    if (on) localStorage.setItem(HIDE_KEY, '1')
    else localStorage.setItem(HIDE_KEY, '0')
  } catch { /* приватный режим: флаг не запомнится, но на странице работает */ }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(HIDE_EVENT))
}
