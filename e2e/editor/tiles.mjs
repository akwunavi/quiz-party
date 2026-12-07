// Сценарий 10.117: плитки раундов на экране пакета — колоночный порядок, одна высота, подписи, ↑↓ на соседнюю позицию
// usage: OUT=/tmp/ed-tiles QP_ED_SCRATCH=/tmp/qp-ed-tiles [NB=1] [PACK=2] node e2e/editor/tiles.mjs
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-tiles'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const SIZES = [[360, 780], [390, 844], [1440, 900], [1920, 1080], [2560, 1440], [3840, 2160]]
const wantCols = w => w >= 1280 ? 3 : w > 720 ? 2 : 1
const info = {}
for (const [w, h] of SIZES) {
  const page = await s.newPage({ width: w, height: h })
  await page.waitForSelector('.ed-pack-row'); await page.waitForTimeout(300)
  await page.getByRole('button', { name: /Открыть/ }).nth(Number(process.env.PACK ?? 2)).click(); await page.waitForSelector('.ed-round-row'); await page.waitForTimeout(500)
  // «Проверить» — чтобы увидеть пометки проблем на плитках
  await page.locator('.ed-tb-btn', { hasText: /Настройки/ }).click(); await page.waitForSelector('.ed-settings')
  const chk = page.getByRole('button', { name: /Проверить/ }); if (await chk.count()) { await chk.first().click(); await page.waitForTimeout(700) }
  await page.locator('.ed-tb-btn', { hasText: /Пакет|Раунды/ }).first().click(); await page.waitForSelector('.ed-round-row'); await page.waitForTimeout(300)
  const r = await page.evaluate(`${PROBE}(${w})`); for (const i of r.issues) fail(`@${w}: ${i}`)
  const m = await page.evaluate(() => {
    const R = e => { const b = e.getBoundingClientRect(); return { x: b.x, y: b.y + scrollY, w: b.width, h: b.height, r: b.right, b: b.bottom + scrollY } }
    const tiles = [...document.querySelectorAll('.ed-rounds .ed-round-row')]
    const rects = tiles.map(R)
    const per = tiles.map(t => {
      const tn = t.querySelector('.ed-tn'); const lh = parseFloat(getComputedStyle(tn).lineHeight)
      const mt = [...t.querySelectorAll('.ed-mti')].map(e => { const sp = e.querySelector(':scope > span'); const g = document.createRange(); g.selectNodeContents(sp); const b = g.getBoundingClientRect(); return { y: b.y + b.height / 2, top: b.y, fs: parseFloat(getComputedStyle(sp).fontSize), lines: new Set([...g.getClientRects()].map(x => Math.round(x.top))).size, right: b.right } })
      const chips = [...t.querySelectorAll('.ed-rchip')].map(e => ({ lines: Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)), fs: parseFloat(getComputedStyle(e).fontSize), txt: e.textContent }))
      const btns = [...t.querySelectorAll('button')].map(b => { const q = b.getBoundingClientRect(); return Math.round(Math.min(q.width, q.height)) })
      const tr = R(t); const inside = [...t.querySelectorAll('*')].filter(e => e.getBoundingClientRect().width > 0).some(e => { const q = e.getBoundingClientRect(); return q.right > tr.r + 0.5 || q.bottom + scrollY > tr.b + 0.5 })
      return { title: tn.textContent, titleLines: Math.round(tn.getBoundingClientRect().height / lh), clipped: tn.scrollHeight > tn.clientHeight + 4, titleFs: parseFloat(getComputedStyle(tn).fontSize), mt, chips, btns, inside, mtTop: t.querySelector('.ed-mt').getBoundingClientRect().y, noFs: parseFloat(getComputedStyle(t.querySelector('.ed-no')).fontSize) }
    })
    const grid = document.querySelector('.ed-rounds'); const cs = getComputedStyle(grid)
    return { rects, per, rows: cs.gridTemplateRows.split(' ').length, cols: cs.gridTemplateColumns.split(' ').length, scrollW: document.documentElement.scrollWidth }
  })
  const n = m.rects.length, rows = m.rows, cols = m.cols
  info[w] = { n, cols, rows, h: Math.round(m.rects[0].h), wTile: Math.round(m.rects[0].w), title: m.per[0].titleFs, meta: m.per[0].mt[0]?.fs, chip: m.per.flatMap(p => p.chips)[0]?.fs }
  if (cols !== wantCols(w)) fail(`@${w}: колонок ${cols}, нужно ${wantCols(w)}`)
  // колоночный порядок: плитка i — колонка floor(i/rows), строка i%rows
  const xs = [...new Set(m.rects.map(q => Math.round(q.x)))].sort((a, b) => a - b)
  m.rects.forEach((q, i) => { const c = Math.floor(i / rows), rr = i % rows
    if (Math.round(q.x) !== xs[c]) fail(`@${w}: плитка ${i + 1} не в колонке ${c + 1}`)
    if (rr > 0 && !(q.y > m.rects[i - 1].y)) fail(`@${w}: плитка ${i + 1} не ниже предыдущей`) })
  const hs = m.rects.map(q => q.h); if (Math.max(...hs) - Math.min(...hs) > 1) fail(`@${w}: плитки разной высоты ${Math.min(...hs)}…${Math.max(...hs)}`)
  if (m.scrollW > w) fail(`@${w}: горизонтальный скролл ${m.scrollW}`)
  m.per.forEach((p, i) => {
    if (p.clipped && p.title.length < 60) fail(`@${w}: название раунда ${i + 1} обрезано («${p.title}»)`)
    if (p.titleLines > 3) fail(`@${w}: название ${i + 1} в ${p.titleLines} строк`)
    if (p.inside) fail(`@${w}: содержимое плитки ${i + 1} вылезает за рамку`)
    for (const t of p.mt) { if (t.lines > 1) fail(`@${w}: подпись плитки ${i + 1} в несколько строк`) }
    // подписи одного ряда на одной базовой линии (разброс центров ≤1 px внутри одной строки ряда)
    const byRow = new Map(); for (const t of p.mt) { const k = Math.round(t.top / 6); (byRow.get(k) ?? byRow.set(k, []).get(k)).push(t.y) }
    for (const ys of byRow.values()) if (Math.max(...ys) - Math.min(...ys) > 1) fail(`@${w}: подписи плитки ${i + 1} не на одной линии`)
    if (new Set(p.mt.map(t => t.fs)).size > 1) fail(`@${w}: у подписей плитки ${i + 1} разный кегль`)
    for (const c of p.chips) if (c.lines > 1) fail(`@${w}: чип «${c.txt}» плитки ${i + 1} в несколько строк`)
    if (Math.min(...p.btns) < 39.5) fail(`@${w}: кнопка плитки ${i + 1} меньше 40 (${p.btns})`)
  })
  // ↑↓: ровно на соседнюю позицию (в т.ч. через границу колонок)
  const titles = async () => page.locator('.ed-rounds .ed-row-title').allTextContents()
  const t0 = await titles()
  if (n >= 4) {
    const k = Math.min(rows - 1, n - 2)   // последняя в первой колонке → ↓ уходит в начало второй (в одной колонке — предпоследняя)
    await page.locator('.ed-round-row').nth(k).getByRole('button', { name: /Раунд ниже/ }).click(); await page.waitForTimeout(800)
    const t1 = await titles(); const exp = [...t0]; [exp[k], exp[k + 1]] = [exp[k + 1], exp[k]]
    if (JSON.stringify(t1) !== JSON.stringify(exp)) fail(`@${w}: ↓ на границе колонок сдвинул не на соседнюю позицию`)
    const lbl = await page.locator('.ed-round-row').nth(k + 1).getByRole('button', { name: /Раунд выше/ }).getAttribute('aria-label')
    if (!new RegExp(`№ ${k + 1}$`).test(lbl)) fail(`@${w}: подсказка «${lbl}» не совпадает с позицией`)
    await page.locator('.ed-round-row').nth(k + 1).getByRole('button', { name: /Раунд выше/ }).click(); await page.waitForTimeout(800)
    if (JSON.stringify(await titles()) !== JSON.stringify(t0)) fail(`@${w}: ↑ не вернул порядок`)
    // 10.118: фокус остаётся на кнопке перемещённой плитки (и после ↑, и после ↓)
    const focused = () => page.evaluate(() => { const a = document.activeElement; const r = a?.closest?.('.ed-round-row'); return { id: r?.dataset.roundId ?? null, tip: a?.getAttribute?.('aria-label') ?? '' } })
    const idAt = i => page.locator('.ed-round-row').nth(i).getAttribute('data-round-id')
    const movedId = await idAt(k)
    await page.locator('.ed-round-row').nth(k).getByRole('button', { name: /Раунд ниже/ }).focus()
    await page.keyboard.press('Enter'); await page.waitForTimeout(900)
    let f = await focused(); const atEnd = (await idAt(n - 1)) === movedId   // на границе «ниже» заблокирована — фокус уходит на «выше» той же плитки
    if (f.id !== movedId || !(atEnd ? /Раунд выше/ : /Раунд ниже/).test(f.tip)) fail(`@${w}: после ↓ фокус не на «ниже» перемещённой плитки: ${JSON.stringify(f)}`)
    await page.keyboard.press('Enter'); await page.waitForTimeout(900)   // ещё раз ↓ тем же клавишным фокусом
    f = await focused(); if (f.id !== movedId) fail(`@${w}: после второго ↓ фокус потерян: ${JSON.stringify(f)}`)
    // двойной быстрый клик ↓: сдвиг ровно на ОДНУ позицию
    const before = await titles()
    await page.locator('.ed-round-row').nth(0).getByRole('button', { name: /Раунд ниже/ }).dblclick(); await page.waitForTimeout(1200)
    const after = await titles(); const pos = after.indexOf(before[0])
    if (pos !== 1) fail(`@${w}: двойной клик ↓ сдвинул на ${pos} позиций, ждали 1`)
    // граница: поднять до первой позиции — кнопка «выше» блокируется, фокус уходит на «ниже» той же плитки
    for (let g = 0; g < n && (await idAt(0)) !== movedId; g++) {
      const cur = await page.locator('.ed-round-row[data-round-id="' + movedId + '"]').evaluate(el => [...el.parentElement.children].indexOf(el))
      if (cur === 0) break
      await page.locator('.ed-round-row').nth(cur).getByRole('button', { name: /Раунд выше/ }).click(); await page.waitForTimeout(900)
    }
    f = await focused(); if (f.id !== movedId) fail(`@${w}: на границе фокус ушёл с плитки: ${JSON.stringify(f)}`)
  }
  // Tab-порядок = порядок раундов
  const tabs = await page.evaluate(() => [...document.querySelectorAll('.ed-rounds .ed-round-open')].map(b => b.querySelector('.ed-no').textContent))
  if (tabs.join() !== Array.from({ length: n }, (_, i) => i + 1).join()) fail(`@${w}: DOM-порядок не 1..n: ${tabs}`)
  for (const sel of [0]) await page.evaluate(() => scrollTo(0, 0))
  await page.screenshot({ path: `${OUT}/pack-${w}.png`, fullPage: w < 1000 })
  if (page.errs.length) fail(`ошибки страницы@${w}: ${page.errs.join(' | ').slice(0, 200)}`)
  await page.context().close()
}
console.log(JSON.stringify(info))
console.log(bad ? `НАЙДЕНО ПРОБЛЕМ: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ')
await s.close(); process.exit(bad ? 1 : 0)
