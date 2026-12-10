// «Рост из точки» (10.136): общий хук вынесен из useTileModal без изменения поведения; «Лабиринт» растёт из цифры-маяка и сворачивается обратно.
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { growVarsFor } from '../../hooks/useGrowFrom'

const here = dirname(fileURLToPath(import.meta.url))
const read = (...p: string[]) => readFileSync(join(here, '..', '..', ...p), 'utf8')
const el = (left: number, top: number, w: number, h: number) =>
  ({ getBoundingClientRect: () => ({ left, top, width: w, height: h, right: left + w, bottom: top + h, x: left, y: top }) }) as unknown as HTMLElement

describe('growVarsFor', () => {
  it('точка роста — в локальных px модалки (как делал useTileModal), плюс сдвиг центра модалки к точке', () => {
    const v = growVarsFor(el(400, 200, 600, 300), { x: 450, y: 700 }, true) as Record<string, string>
    expect(v['--qt-ox']).toBe('50px'); expect(v['--qt-oy']).toBe('500px')
    expect(v['--qt-dx']).toBe(`${450 - 700}px`); expect(v['--qt-dy']).toBe(`${700 - 350}px`)
  })
  it('центр модалки = точка → сдвиг ноль (центр в первом кадре совпадает с маяком по построению)', () => {
    const v = growVarsFor(el(100, 100, 400, 200), { x: 300, y: 200 }, true) as Record<string, string>
    expect(v['--qt-dx']).toBe('0px'); expect(v['--qt-dy']).toBe('0px')
  })
})

describe('«Своя игра»: рост без сдвига центра (10.141)', () => {
  it('по умолчанию --qt-dx/--qt-dy НЕ задаются (иначе кадр 0% уезжает от точки клика), --qt-ox/--qt-oy на месте', () => {
    const v = growVarsFor(el(400, 200, 600, 300), { x: 450, y: 700 }) as Record<string, string>
    expect(v['--qt-ox']).toBe('50px'); expect(v['--qt-oy']).toBe('500px')
    expect('--qt-dx' in v).toBe(false); expect('--qt-dy' in v).toBe(false)
  })
  it('сдвиг центра включает только «Лабиринт»', () => {
    expect(read('pages', 'rounds', 'maze', 'MazeModal.tsx')).toContain('useGrowFrom(p.origin, p.turnKey, true)')
    expect(read('pages', 'rounds', 'JeopardyRound.tsx')).toContain('useGrowFrom(origin, tileIndex)')
  })
})

describe('«Своя игра» переведена на общий хук, прежние переменные и классы на месте', () => {
  it('JeopardyRound зовёт useGrowFrom(origin, tileIndex) и сам --qt-ox больше не считает', () => {
    const src = read('pages', 'rounds', 'JeopardyRound.tsx')
    expect(src).toContain('useGrowFrom(origin, tileIndex)')
    expect(src).not.toContain('--qt-ox')
    expect(src).toContain("className={`hud-frame${growVars ? ' qt-grow' : ''}`}")
  })
  it('CSS: рост обобщён на `.jp-modal.qt-grow, .mz-modal.qt-grow`, у «Своей игры» без --qt-dx/--qt-dy ключевые кадры те же (translate 0)', () => {
    const css = read('styles', 'parts', '37-tile-card.css')
    expect(css).toContain('.jp-modal.qt-grow, .mz-modal.qt-grow {')
    expect(css).toContain('translate(var(--qt-dx, 0px), var(--qt-dy, 0px)) scale(.12)')
    // reduced-motion — тем же селектором дословно
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*\.jp-modal\.qt-grow, \.mz-modal\.qt-grow \{ animation: none; \}/)
    expect(css).toContain('html.fx-force-motion .jp-modal.qt-grow, html.fx-force-motion .mz-modal.qt-grow {')
    expect(css).toContain('@keyframes qtShrinkToTile')
  })
})

describe('«Лабиринт»: модалка и сцена', () => {
  it('ScrollKind знает mz, модалка — на theme="classic" всегда', () => {
    expect(read('ny', 'book', 'ScrollModal.tsx')).toContain("'mel' | 'jp' | 'grp' | 'mz'")
    expect(read('pages', 'rounds', 'maze', 'MazeModal.tsx')).toContain('theme="classic" kind="mz"')
    expect(read('pages', 'rounds', 'MazeRound.tsx')).toContain('mz-board theme-classic')
  })
  it('оверлей модалки ниже кнопок ведущего и не ловит нажатий', () => {
    const css = read('styles', 'parts', '58-maze-round.css')
    expect(css).toMatch(/\.mz-overlay \{[^}]*z-index: 60;[^}]*pointer-events: none/)
    expect(css).toContain('.host-screen.mz-screen .host-actions { z-index: 70; }')
  })
})
