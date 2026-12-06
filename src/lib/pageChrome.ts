// ═══ Цвет «рамки» страницы: полоса над контентом на телефоне (10.91) ═══
// Под вырезом/статус-баром и за краем прокрутки браузер показывает фон `html` и цвет `<meta name="theme-color">`.
// Раньше фона у `html` не было вовсе (тёмным был только корневой div темы) — на телефоне сверху светлая полоса.
// Здесь: чистая подготовка цвета (без DOM, тестируется) + запись в `html` и в meta.

/** Цвет админки/редактора/входа (`.cyber --bg`) — значение по умолчанию, пока тема игры не известна. */
export const DEFAULT_CHROME = '#070b12'

/** Из значения `getComputedStyle().backgroundColor` и переменной `--bg` темы — цвет рамки. Прозрачный фон → `--bg` → умолчание. */
export function pickChromeColor(bgColor: string | null | undefined, bgVar: string | null | undefined): string {
  const opaque = (c: string | null | undefined): c is string => {
    const v = (c ?? '').trim().toLowerCase()
    if (!v || v === 'transparent') return false
    const m = v.match(/^rgba?\(([^)]+)\)$/)
    if (m) { const p = m[1].split(/[\s,/]+/).filter(Boolean); if (p.length >= 4 && Number(p[3]) === 0) return false }
    return true
  }
  if (opaque(bgColor)) return bgColor.trim()
  if (opaque(bgVar)) return bgVar.trim()
  return DEFAULT_CHROME
}

/** Записать цвет в `html` (фон за вырезом и за краем прокрутки) и в `<meta name="theme-color">` (статус-бар/адресная строка). */
export function applyPageChrome(color: string): void {
  if (typeof document === 'undefined') return
  document.documentElement.style.setProperty('--chrome-bg', color)
  let meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'theme-color'); document.head.appendChild(meta) }
  meta.setAttribute('content', color)
}

/** Прочитать цвет у корня темы и применить; нет элемента — умолчание. */
export function applyChromeFrom(el: Element | null): void {
  if (!el || typeof getComputedStyle === 'undefined') { applyPageChrome(DEFAULT_CHROME); return }
  const cs = getComputedStyle(el)
  applyPageChrome(pickChromeColor(cs.backgroundColor, cs.getPropertyValue('--bg')))
}
