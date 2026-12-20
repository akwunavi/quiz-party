import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

const css = readFileSync(new URL('../styles/parts/00-fonts.css', import.meta.url), 'utf8')
const faces = css.match(/@font-face\s*\{[^}]*\}/g) ?? []
const font = (name: string) => readFileSync(new URL(`../../public/fonts/${name}`, import.meta.url))

// Старые CSS ссылаются на отдельный файл для каждого веса. При замене
// шрифтов отличающиеся файлы нельзя отдавать через общий URL.
it.each([
  { family: 'Inter', weights: [400, 500, 600], subsets: 4 },
  { family: 'Cormorant Garamond', weights: [500, 600, 700], subsets: 4 },
  { family: 'Orbitron', weights: [500, 700, 900], subsets: 1 },
])('$family сохраняет веса и байты старых файлов, один URL на подмножество', ({ family, weights, subsets }) => {
  const rules = faces.filter(rule => rule.includes(`font-family: '${family}'`))
  const urls = new Map<string, Set<string>>()
  expect(rules).toHaveLength(weights.length * subsets)
  for (const weight of weights) {
    const ranges = new Set<string>()
    for (const rule of rules.filter(r => r.includes(`font-weight: ${weight};`))) {
      const range = rule.match(/unicode-range:\s*([^;]+)/)?.[1]
      const name = rule.match(/\/quiz-party\/fonts\/([\w-]+\.woff2)/)?.[1]
      if (!range || !name) throw new Error(rule)
      ranges.add(range)
      const names = urls.get(range) ?? new Set<string>()
      names.add(name)
      urls.set(range, names)
      const legacy = name.replace(/-\d+-normal-/, `-${weight}-normal-`)
      expect(font(name).equals(font(legacy)), legacy).toBe(true)
    }
    expect(ranges.size).toBe(subsets)
  }
  expect(urls.size).toBe(subsets)
  for (const names of urls.values()) expect(names.size).toBe(1)
})
