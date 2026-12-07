// Сценарий 10.122: перетаскивание плиток раундов (мышь — настоящими событиями мыши, тач — настоящими touch-событиями через CDP)
// usage: OUT=/tmp/ed-drag QP_ED_SCRATCH=/tmp/qp-ed-drag [NB=1] [PACK=2] node e2e/editor/drag.mjs
import { start } from './stand.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-drag'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }; const ok = m => console.log('  ✓', m)
const PACK = Number(process.env.PACK ?? 2)
const open = async (w, h, touch) => {
  const page = await s.newPage({ width: w, height: h, touch })
  await page.waitForSelector('.ed-pack-row'); await page.waitForTimeout(300)
  await page.getByRole('button', { name: /Открыть/ }).nth(PACK).click(); await page.waitForSelector('.ed-round-row'); await page.waitForTimeout(500)
  return page
}
const titles = page => page.locator('.ed-rounds .ed-row-title').allTextContents()
const center = async (page, i) => { const b = await page.locator('.ed-round-row').nth(i).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, b } }
const dbOrder = ids => s.db.pack_rounds.filter(r => ids.includes(r.id)).sort((a, b) => a.position - b.position).map(r => r.id)
const uiIds = page => page.locator('.ed-round-row').evaluateAll(els => els.map(e => e.dataset.roundId))
const splice = (a, f, t) => { const c = [...a]; c.splice(t, 0, c.splice(f, 1)[0]); return c }
const state = page => page.evaluate(() => ({
  drag: document.querySelector('.ed-rounds')?.classList.contains('is-dragging'), src: document.querySelectorAll('.is-drag-src').length,
  mark: [...document.querySelectorAll('.is-drop-before, .is-drop-after')].map(e => e.className.match(/is-drop-(before|after)/)[1]),
  tr: [...document.querySelectorAll('.ed-round-row')].filter(e => e.style.transform).length, scrollY: Math.round(scrollY),
  opened: !!document.querySelector('.ed-round-screen, .ed-rs, [data-round-screen]') }))
const mouseDrag = async (page, from, to, { hold = false, edge = '' } = {}) => {
  const a = await center(page, from), z = await center(page, to)
  await page.mouse.move(a.x, a.y); await page.mouse.down()
  await page.mouse.move(a.x + 8, a.y + 8, { steps: 3 })
  const ty = edge === 'low' ? z.b.y + z.b.height * 0.8 : edge === 'high' ? z.b.y + z.b.height * 0.2 : z.y
  await page.mouse.move(z.x, ty, { steps: 12 }); await page.waitForTimeout(80)
  if (!hold) { await page.mouse.up(); await page.waitForTimeout(1000) }
}

for (const [w, h] of [[360, 780], [1440, 900], [1920, 1080]]) {
  console.log(`— ${w}×${h}`)
  const page = await open(w, h, false)
  const t0 = await titles(page); const n = t0.length
  const rows = Math.ceil(n / (w >= 1280 ? 3 : w > 720 ? 2 : 1))
  // 1. вниз, на последнюю — с кадром посреди жеста
  await mouseDrag(page, 0, n - 1, { hold: true, edge: 'low' })
  const st = await state(page)
  if (!st.drag || st.src !== 1 || st.tr !== 1 || st.mark.join() !== 'after') fail(`@${w}: посреди жеста: ${JSON.stringify(st)}`); else ok(`посреди жеста: подсветка источника, линия «после» у цели, плитка едет за указателем`)
  // линия вставки лежит у нижнего края плитки-цели
  const ind = await page.evaluate(() => { const t = document.querySelector('.is-drop-after'); const r = t.getBoundingClientRect(); const a = getComputedStyle(t, '::after'); return { bottom: r.bottom, h: parseFloat(a.height), bo: parseFloat(a.bottom), w: r.width } })
  if (!(ind.h >= 3 && ind.bo < 0)) fail(`@${w}: линия вставки: ${JSON.stringify(ind)}`)
  await page.screenshot({ path: `${OUT}/drag-mid-${w}.png` })
  // 4. Esc отменяет
  await page.keyboard.press('Escape'); await page.waitForTimeout(150)
  const sEsc = await state(page); await page.mouse.up(); await page.waitForTimeout(800)
  if (sEsc.drag || sEsc.src || sEsc.tr || sEsc.mark.length) fail(`@${w}: после Esc остались следы ${JSON.stringify(sEsc)}`)
  if (JSON.stringify(await titles(page)) !== JSON.stringify(t0)) fail(`@${w}: Esc не отменил перенос`); else ok('Esc: порядок прежний, подсветки нет')
  // 1b. тот же жест, отпускаем
  await mouseDrag(page, 0, n - 1, { edge: 'low' })
  let t1 = await titles(page)
  if (JSON.stringify(t1) !== JSON.stringify(splice(t0, 0, n - 1))) fail(`@${w}: 0→${n - 1}: ${t1.map(x => x.slice(0, 6))}`); else ok(`0→${n - 1}: порядок как после splice`)
  const ids1 = await uiIds(page); if (JSON.stringify(dbOrder(ids1)) !== JSON.stringify(ids1)) fail(`@${w}: порядок в базе не совпал с экраном`); else ok('позиции в базе = порядок на экране')
  const poss = s.db.pack_rounds.filter(r => ids1.includes(r.id)).map(r => r.position); if (new Set(poss).size !== poss.length || poss.some(p => p < 0)) fail(`@${w}: позиции в базе: ${poss}`)
  const f = await page.evaluate(() => document.activeElement?.closest?.('.ed-round-row')?.dataset.roundId ?? null)
  const movedId = await page.locator('.ed-round-row').nth(n - 1).getAttribute('data-round-id'); if (f !== movedId) fail(`@${w}: фокус не на перенесённой плитке (${f})`); else ok('фокус на перенесённой плитке')
  if ((await state(page)).opened) fail('раунд открылся после перетаскивания')
  // 2. вверх, через границу колонок
  const from = w === 360 ? 4 : Math.min(n - 1, rows + 1), to = w === 360 ? 2 : 1
  await mouseDrag(page, from, to, { edge: 'high' })
  const t2 = await titles(page)
  if (JSON.stringify(t2) !== JSON.stringify(splice(t1, from, to))) fail(`@${w}: ${from}→${to}`); else ok(`${from}→${to} (вверх${w >= 721 ? ', через колонки' : ''}): порядок верный`)
  // 3. сдвиг меньше допуска — обычный клик, раунд открывается
  const c0 = await center(page, 2); await page.mouse.move(c0.x - 60, c0.y - 10); await page.mouse.down(); await page.mouse.move(c0.x - 58, c0.y - 9); await page.mouse.up(); await page.waitForTimeout(500)
  const openedClick = await page.evaluate(() => !document.querySelector('.ed-rounds')); if (!openedClick) fail(`@${w}: клик с дрожью мыши не открыл раунд`); else ok('клик с дрожью <6 px открывает раунд')
  await page.close()
  // 5. автопрокрутка (где страница длиннее окна) — на низком окне
  const p2 = await open(w, 600, false)
  const tt = await titles(p2); const nn = tt.length
  const a = await center(p2, 0); await p2.mouse.move(a.x, a.y); await p2.mouse.down(); await p2.mouse.move(a.x + 10, a.y + 10, { steps: 3 })
  await p2.mouse.move(a.x + 10, 590, { steps: 5 }); await p2.waitForTimeout(900)
  const sc = await state(p2); await p2.screenshot({ path: `${OUT}/autoscroll-${w}.png` })
  await p2.keyboard.press('Escape'); await p2.mouse.up()
  const docH = await p2.evaluate(() => document.documentElement.scrollHeight)
  if (docH > 630 && sc.scrollY < 30) fail(`@${w}: автопрокрутка не сработала (scrollY ${sc.scrollY}, высота ${docH})`); else ok(`автопрокрутка у нижнего края: scrollY ${sc.scrollY} (высота страницы ${docH})`)
  await p2.waitForTimeout(100); if (JSON.stringify(await titles(p2)) !== JSON.stringify(tt)) fail('порядок изменился после Esc на автопрокрутке')
  await p2.close()
  // ↑↓ остались
  const p3 = await open(w, h, false); const q0 = await titles(p3)
  await p3.locator('.ed-round-row').nth(0).getByRole('button', { name: /Раунд ниже/ }).click(); await p3.waitForTimeout(800)
  const q1 = await titles(p3); if (JSON.stringify(q1) !== JSON.stringify(splice(q0, 0, 1))) fail('кнопка ↓ перестала работать'); else ok('кнопки ↑↓ работают')
  await p3.close()
  if (w === 360) {
    // ТАЧ (CDP): короткий свайп — прокрутка; удержание 250+ мс — перетаскивание, страница не едет
    const pt = await open(360, 780, true)
    const cdp = await pt.context().newCDPSession(pt)
    const T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] })
    const t0t = await titles(pt)
    const b = await center(pt, 1)
    await T('touchStart', b.x, b.y + 40)
    for (let i = 1; i <= 8; i++) { await T('touchMove', b.x, b.y + 40 - i * 12); await pt.waitForTimeout(20) }
    await T('touchEnd'); await pt.waitForTimeout(600)
    const sw = await state(pt); const docT = await pt.evaluate(() => document.documentElement.scrollHeight)
    if (sw.drag) fail('тач: быстрый свайп начал перетаскивание'); else if (docT > 830 && sw.scrollY <= 0) fail(`тач: свайп не прокрутил страницу (scrollY ${sw.scrollY})`); else ok(`тач: быстрый свайп = обычная прокрутка (scrollY ${sw.scrollY}), перетаскивания нет`)
    await pt.evaluate(() => scrollTo(0, 0)); await pt.waitForTimeout(200)
    const c1 = await center(pt, 0)
    await T('touchStart', c1.x, c1.y); await pt.waitForTimeout(120)
    const early = await state(pt); if (early.drag) fail('тач: перетаскивание началось раньше удержания')
    await pt.waitForTimeout(300)
    const held = await state(pt); if (!held.drag || held.src !== 1) fail(`тач: после удержания перетаскивания нет ${JSON.stringify(held)}`); else ok('тач: через ~250 мс удержания плитка «взята»')
    const c2 = await center(pt, 1)
    for (let i = 1; i <= 10; i++) { await T('touchMove', c1.x, c1.y + (c2.y + c2.b.height * 0.3 - c1.y) * i / 10); await pt.waitForTimeout(25) }
    const mid = await state(pt); await pt.screenshot({ path: `${OUT}/touch-mid-360.png` })
    if (mid.scrollY !== 0) fail(`тач: страница прокрутилась во время перетаскивания (${mid.scrollY})`); else ok('тач: во время перетаскивания страница не прокручивается')
    await T('touchEnd'); await pt.waitForTimeout(1000)
    const tt1 = await titles(pt)
    if (JSON.stringify(tt1) !== JSON.stringify(splice(t0t, 0, 1))) fail(`тач: порядок после переноса 0→1: ${tt1.map(x => x.slice(0, 6))}`); else ok('тач: перенос 0→1 записан')
    // отмена: удержание, отпускание на месте — ничего не пишется
    await pt.close()
  }
}
console.log(bad ? `НАЙДЕНО ПРОБЛЕМ: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ')
await s.close(); process.exit(bad ? 1 : 0)
