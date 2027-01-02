// Service Worker и библиотека собак: версия в sw.js обязана совпадать с MANIFEST.json (sha256), адреса файлов несут ?v=, чужую версию кеш не отдаёт.
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'
const ROOT = path.resolve(__dirname, '../../..')
const sw = readFileSync(path.join(ROOT, 'public/sw.js'), 'utf8')
const mv = createHash('sha256').update(readFileSync(path.join(ROOT, 'public/bulldog/MANIFEST.json'))).digest('hex').slice(0, 12)

describe('Service Worker × библиотека собак', () => {
  it('BULLDOG_V в sw.js == sha256(MANIFEST.json)[0..12] (иначе после смены ассетов кеш не сменится)', () => {
    expect(sw.match(/const BULLDOG_V = '([0-9a-f]{12})'/)?.[1]).toBe(mv)
  })
  it('кеш библиотеки не удаляется при активации новой версии приложения и не смешивается с кешем приложения', () => {
    expect(sw).toContain('k !== CACHE && k !== BULLDOG_CACHE && QUIZ_CACHE.test(k)')
    const cachePattern = sw.match(/^const QUIZ_CACHE = (.+)$/m)?.[1]
    expect(cachePattern).toBeTruthy()
    expect(readFileSync(path.join(ROOT, 'src/lib/resetQuizCache.ts'), 'utf8'))
      .toContain('return ' + cachePattern + '.test(key)')
    expect(sw).toMatch(/BULLDOG_CACHE = 'qp-bd-' \+ BULLDOG_V/)
  })
  it('версия сборки приложения (define) совпадает с версией в sw.js, адреса файлов получают ?v=', async () => {
    const { BULLDOG_V, versionedUrl, stillUrl } = await import('../bulldog/config')
    expect(BULLDOG_V).toBe(mv)
    expect(versionedUrl('/x/a.webp')).toBe(`/x/a.webp?v=${mv}`); expect(versionedUrl('/x/a.json?q=1')).toBe(`/x/a.json?q=1&v=${mv}`)
    expect(stillUrl('frenk')).toMatch(new RegExp(`bulldog/frenk/still\\.webp\\?v=${mv}$`))
  })
  it('телефону игрока нужны только still.webp: игровые листы (десятки МБ) в страницу игрока не попадают', () => {
    const sizes = ['frenk', 'zefir', 'rocky', 'pups', 'luna'].map(d => readFileSync(path.join(ROOT, `public/bulldog/${d}/still.webp`)).length)
    expect(sizes.reduce((a, b) => a + b, 0)).toBeLessThan(150 * 1024)
  })
})

describe('Service Worker × версия приложения', () => {
  it('VERSION в public/sw.js == VERSION в src/version.ts (иначе после деплоя устройства остаются на старом коде)', () => {
    const app = readFileSync(path.join(ROOT, 'src/version.ts'), 'utf8').match(/VERSION = '([0-9.]+)'/)?.[1]
    expect(sw.match(/^const VERSION = '([0-9.]+)'/m)?.[1]).toBe(app)
  })
})
