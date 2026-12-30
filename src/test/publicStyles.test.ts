import { readdirSync, readFileSync, statSync } from 'node:fs'
import { expect, it } from 'vitest'

it('адреса ресурсов в стилях разрешаются из public без ручного префикса сайта', () => {
  const parts = new URL('../styles/parts/', import.meta.url)
  const publicDir = new URL('../../public/', import.meta.url)
  const paths = new Set<string>()
  for (const name of readdirSync(parts).filter(file => file.endsWith('.css'))) {
    const css = readFileSync(new URL(name, parts), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    for (const [, path] of css.matchAll(/url\(\s*['"]?\/(?!\/)([^'")\s?#]+)/g)) {
      expect(path, name).not.toMatch(/^quiz-party\//)
      paths.add(path)
    }
  }
  expect(paths.size).toBeGreaterThan(0)
  for (const path of paths) {
    const file = statSync(new URL(path, publicDir))
    expect(file.isFile() && file.size > 0, path).toBe(true)
  }
})
