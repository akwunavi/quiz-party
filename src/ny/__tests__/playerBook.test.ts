// ═══ «Книга» на телефоне игрока 10.75: всё под классом темы, ассеты лёгкие и существуют, декор — только на экранах ожидания/разбора ═══
import { describe, it, expect } from 'vitest'
import ts from 'typescript'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(__dirname, '../../..')
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8')
const css = read('src/styles/parts/46-ny-book-player.css').replace(/\/\*[\s\S]*?\*\//g, '')

/** Селекторы всех правил файла (внутри @media тоже), без тел. */
function selectors(src: string): string[] {
  const out: string[] = []
  const re = /([^{}]+)\{/g
  let m: RegExpExecArray | null
  while ((m = re.exec(src))) {
    const sel = m[1].trim()
    if (sel.startsWith('@')) continue
    out.push(...sel.split(/,(?![^(]*\))/).map(s => s.trim()))
  }
  return out
}

describe('Книга на телефоне: стили не задевают другие темы', () => {
  it('каждый селектор файла 46 начинается с .theme-ny_book (или :has-варианта на нём)', () => {
    const bad = selectors(css).filter(s => !s.startsWith('.theme-ny_book'))
    expect(bad).toEqual([])
  })
  it('файл подключён в global.css после 41-ny-book (равный вес — выигрывает он)', () => {
    const g = read('src/styles/global.css')
    expect(g.indexOf('46-ny-book-player.css')).toBeGreaterThan(g.indexOf('41-ny-book.css'))
  })
})

describe('Книга на телефоне: декор', () => {
  const urls = [...css.matchAll(/url\('\/(ny-book\/[^']+)'\)/g)].map(m => m[1])
  it('картинки CSS существуют и вместе весят до 160 КБ (hscroll 50 + гирлянда 43 + бугор 33 + ёлка 11)', () => {
    expect(urls).toEqual(expect.arrayContaining([
      'ny-book/hscroll.webp', 'ny-book/player-garland.webp',
      'ny-book/player-hill.webp', 'ny-book/player-tree.webp',
    ]))
    let total = 0
    for (const u of new Set(urls)) { const f = path.join(ROOT, 'public', u); expect(fs.existsSync(f), u).toBe(true); total += fs.statSync(f).size }
    expect(total).toBeLessThan(160 * 1024)
  })
  it('псевдоэлементы-декор заданы только для .pl-center и .pl-calm (экраны ввода ответа без декора)', () => {
    const deco = selectors(css).filter(s => /::(before|after)/.test(s))
    expect(deco.length).toBeGreaterThan(0)
    for (const s of deco) expect(s, s).toMatch(/\.pl-center|\.pl-calm/)
  })
  it('у игрока pl-calm стоит только на экранах ожидания/разбора, а не на формах ввода', () => {
    const page = read('src/pages/PlayerPage.tsx')
    const players = import.meta.glob<string>('../../pages/player/*.tsx', {
      eager: true, query: '?raw', import: 'default',
    })
    const src = [page, ...Object.values(players)].join('\n')
    // «Своя игра»: ждём плитку; «3 попытки»: ждём/разбор/закрыто; разбор раунда
    expect(src.match(/pl-root pl-calm/g)).toHaveLength(5)
    const jp = players['../../pages/player/JeopardyPlayer.tsx']
    const form = jp.lastIndexOf('return (')
    expect(form).toBeGreaterThan(0)
    expect(jp.slice(0, form)).toContain('pl-root pl-calm')
    expect(jp.slice(form)).toContain('pl-input-col')
    expect(jp.slice(form)).not.toContain('pl-calm')
    // Границы компонента не зависят от порядка файлов и наличия export.
    const forms = [page, ...Object.values(players)].flatMap(source =>
      ts.createSourceFile('player.tsx', source, ts.ScriptTarget.Latest, true)
        .statements.filter(ts.isFunctionDeclaration))
    for (const name of ['AnswerForm', 'AnswerPicker', 'MatchPicker', 'MelodyPlayer', 'RacePlayer', 'AnagramPlayer']) {
      const matches = forms.filter(fn => fn.name?.text === name)
      expect(matches, name).toHaveLength(1)
      expect(matches[0].getText(), name).not.toContain('pl-calm')
    }
  })
})
