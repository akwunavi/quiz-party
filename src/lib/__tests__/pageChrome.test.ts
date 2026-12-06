import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { pickChromeColor, applyPageChrome, DEFAULT_CHROME } from '../pageChrome'

describe('pageChrome (цвет под вырезом, 10.91)', () => {
  it('непрозрачный фон корня темы — берём его', () => {
    expect(pickChromeColor('rgb(7, 22, 48)', '#ffffff')).toBe('rgb(7, 22, 48)')
  })
  it('прозрачный фон (rgba(0,0,0,0), transparent) — переменная --bg темы', () => {
    expect(pickChromeColor('rgba(0, 0, 0, 0)', ' #071630 ')).toBe('#071630')
    expect(pickChromeColor('transparent', '#071630')).toBe('#071630')
    expect(pickChromeColor('rgb(0 0 0 / 0)', '#071630')).toBe('#071630')
  })
  it('нет ни фона, ни переменной — тёмное значение по умолчанию (не белое)', () => {
    expect(pickChromeColor('rgba(0, 0, 0, 0)', '')).toBe(DEFAULT_CHROME)
    expect(pickChromeColor(null, undefined)).toBe(DEFAULT_CHROME)
  })
  describe('запись в документ (минимальная подставка document: окружения jsdom в проекте нет)', () => {
    const made: { name: string; content: string }[] = []
    const vars: Record<string, string> = {}
    beforeEach(() => {
      made.length = 0; for (const k of Object.keys(vars)) delete vars[k]
      vi.stubGlobal('document', {
        documentElement: { style: { setProperty: (k: string, v: string) => { vars[k] = v } } },
        querySelector: (sel: string) => sel === 'meta[name="theme-color"]' ? (made[0] ? { setAttribute: (_k: string, v: string) => { made[0].content = v } } : null) : null,
        createElement: () => { const m = { name: '', content: '' }; return { setAttribute: (k: string, v: string) => { if (k === 'name') m.name = v; else m.content = v; if (!made.includes(m)) made.push(m) } } },
        head: { appendChild: () => {} },
      })
    })
    afterEach(() => { vi.unstubAllGlobals() })
    it('создаёт theme-color, пишет --chrome-bg в html, повторный вызов не плодит meta', () => {
      applyPageChrome('#102030'); applyPageChrome('#405060')
      expect(made.length).toBe(1)
      expect(made[0]).toEqual({ name: 'theme-color', content: '#405060' })
      expect(vars['--chrome-bg']).toBe('#405060')
    })
  })
})
