// Сценарий 10.119: подсказки «?» (InfoPop) и тултипы иконок — всплывающие, без сдвигов вёрстки
// usage: OUT=/tmp/ed-tips QP_ED_SCRATCH=/tmp/qp-ed-tips [NB=1] node e2e/editor/tips.mjs
// Проверяет числом: (1) открытие «?» не двигает НИ ОДИН соседний элемент и не меняет высоту документа; (2) подсказка внутри окна,
// по середине кнопки (или прижата к краю, если иначе вылезла бы); (3) нет горизонтального скролла; (4) закрытие тапом по «?», тапом мимо, Esc;
// (5) тултип иконки (мышь) по середине кнопки и внутри окна; (6) подписи с «?» в одну строку; (7) строки вопросов: ≥ 40 px, нет карандаша.
import { start } from './stand.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-tips'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const SIZES = [[360, 780], [390, 844], [1440, 900], [1920, 1080]]
const stats = {}

// снимок: координаты всех видимых элементов страницы (кроме самой подсказки) + размеры документа
const SNAP = `(() => {
  const out = []
  for (const e of document.querySelectorAll('.ed-page *')) {
    if (e.closest('.ed-pop, .ed-tip')) continue
    const r = e.getBoundingClientRect(); if (r.width === 0 && r.height === 0) continue
    out.push([e.className && e.className.baseVal === undefined ? String(e.className).slice(0, 30) : e.tagName, Math.round(r.x * 10) / 10, Math.round(r.y * 10) / 10, Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10])
  }
  return { els: out, sh: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth }
})()`
const diff = (a, b) => {
  if (a.els.length !== b.els.length) return `число элементов ${a.els.length} → ${b.els.length}`
  for (let i = 0; i < a.els.length; i++) for (let k = 1; k < 5; k++) if (Math.abs(a.els[i][k] - b.els[i][k]) > 0.2) return `${a.els[i][0]}: ${a.els[i].slice(1)} → ${b.els[i].slice(1)}`
  if (a.sh !== b.sh) return `scrollHeight ${a.sh} → ${b.sh}`
  return null
}

async function checkHelps(page, w, tag, shotName) {
  const n = await page.locator('.ed-page button.ed-help:visible').count()
  stats[`${tag}@${w}`] = n
  let shot = false
  for (let i = 0; i < n; i++) {
    const btn = page.locator('.ed-page button.ed-help:visible').nth(i)
    await btn.scrollIntoViewIfNeeded()
    const name = await btn.getAttribute('aria-label')
    const before = await page.evaluate(SNAP)
    await btn.click(); await page.waitForTimeout(60)
    const after = await page.evaluate(SNAP)
    const d = diff(before, after); if (d) fail(`${tag}@${w} «${name}»: открытие сдвинуло вёрстку: ${d}`)
    const g = await page.evaluate(([W]) => {
      const p = document.querySelector('.ed-pop'); const b = document.querySelector('button.ed-help[aria-expanded="true"]')
      if (!p || !b) return null
      const r = p.getBoundingClientRect(), br = b.getBoundingClientRect()
      const cs = getComputedStyle(p)
      return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, pc: r.left + r.width / 2, bc: br.left + br.width / 2, bt: br.top, bb: br.bottom, pos: cs.position, sw: document.documentElement.scrollWidth, vw: W, vh: window.innerHeight }
    }, [w])
    if (!g) { fail(`${tag}@${w} «${name}»: подсказка не открылась`); continue }
    if (g.pos !== 'fixed') fail(`${tag}@${w} «${name}»: position=${g.pos}`)
    if (g.l < 7.5 || g.r > w - 7.5) fail(`${tag}@${w} «${name}»: подсказка вне окна ${Math.round(g.l)}…${Math.round(g.r)} (окно ${w})`)
    const clamped = g.l <= 8.5 || g.r >= w - 8.5
    if (!clamped && Math.abs(g.pc - g.bc) > 1) fail(`${tag}@${w} «${name}»: не по центру кнопки (${Math.round(g.pc)} vs ${Math.round(g.bc)})`)
    if (g.sw > w) fail(`${tag}@${w} «${name}»: горизонтальный скролл ${g.sw} > ${w}`)
    const overlap = !(g.b <= g.bt || g.t >= g.bb); if (overlap) fail(`${tag}@${w} «${name}»: подсказка перекрывает свою кнопку`)
    if (!shot && shotName) { await page.screenshot({ path: `${OUT}/${shotName}-${w}.png` }); shot = true }
    // закрытие: повторный тап
    await btn.click(); await page.waitForTimeout(40)
    if (await page.locator('.ed-pop').count()) fail(`${tag}@${w} «${name}»: повторный тап не закрыл`)
    // Esc
    await btn.click(); await page.keyboard.press('Escape'); await page.waitForTimeout(40)
    if (await page.locator('.ed-pop').count()) fail(`${tag}@${w} «${name}»: Esc не закрыл`)
    // тап мимо
    await btn.click(); await page.mouse.click(2, Math.round(g.vh / 2)); await page.waitForTimeout(40)
    if (await page.locator('.ed-pop').count()) fail(`${tag}@${w} «${name}»: тап мимо не закрыл`)
  }
}

for (const [w, h] of SIZES) {
  const page = await s.newPage({ width: w, height: h })
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  // ── настройки пакета ──
  await page.locator('.ed-tb-btn', { hasText: /Настройки/ }).click(); await page.waitForSelector('.ed-settings'); await page.waitForTimeout(300)
  await checkHelps(page, w, 'settings', 'tips-settings')
  // подписи с «?»: «?» на одной строке с текстом подписи (разница центров по вертикали ≤ 3 px) и подпись в одну строку
  const wrap = await page.evaluate(() => [...document.querySelectorAll('.ed-l')].filter(l => l.getBoundingClientRect().width > 0 && l.querySelector('.ed-help') && !l.matches('.plain')).map(l => {
    const t = l.querySelector('.ed-l-t').getBoundingClientRect(), b = l.querySelector('.ed-help').getBoundingClientRect()
    const rg = document.createRange(); rg.selectNodeContents(l.querySelector('.ed-l-t')); const lines = new Set([...rg.getClientRects()].map(x => Math.round(x.top))).size
    return { text: l.querySelector('.ed-l-t').textContent.trim(), dy: Math.abs((t.top + t.height / 2) - (b.top + b.height / 2)), lines }
  }).filter(x => x.dy > 3 || x.lines > 1))
  for (const x of wrap) fail(`settings@${w}: подпись «${x.text}» и «?» не на одной строке (dy=${Math.round(x.dy)}, строк ${x.lines})`)
  // «Тема оформления» и «Как играем» — в одном ряду
  const pair = await page.evaluate(() => {
    const f = [...document.querySelectorAll('.ed-pair .ed-fld')].map(e => e.getBoundingClientRect())
    const sel = [...document.querySelectorAll('.ed-pair select')].map(e => e.getBoundingClientRect())
    const lab = [...document.querySelectorAll('.ed-pair .ed-l-t')].map(e => { const rg = document.createRange(); rg.selectNodeContents(e); return new Set([...rg.getClientRects()].map(x => Math.round(x.top))).size })
    return { n: f.length, top: f.map(r => Math.round(r.top)), x: f.map(r => Math.round(r.left)), selH: sel.map(r => Math.round(r.height)), selTop: sel.map(r => Math.round(r.top)), lab, right: Math.round(Math.max(...f.map(r => r.right))) }
  })
  stats[`pair@${w}`] = pair
  if (pair.n !== 2 || pair.top[0] !== pair.top[1] || pair.x[0] === pair.x[1]) fail(`pair@${w}: поля не в одном ряду ${JSON.stringify(pair)}`)
  if (pair.selTop[0] !== pair.selTop[1]) fail(`pair@${w}: поля ввода на разной высоте ${pair.selTop}`)
  if (pair.lab.some(x => x > 1)) fail(`pair@${w}: подпись в несколько строк ${pair.lab}`)
  if (pair.right > w) fail(`pair@${w}: ряд шире окна ${pair.right}`)
  await page.evaluate(() => document.querySelector('.ed-pair').scrollIntoView({ block: 'center' }))
  await page.screenshot({ path: `${OUT}/settings-pair-${w}.png` })
  await page.evaluate(() => document.querySelector('.ed-music')?.scrollIntoView({ block: 'center' }))
  await page.screenshot({ path: `${OUT}/settings-music-${w}.png` })
  // ── список раундов → раунд ──
  await page.locator('.ed-tb-btn', { hasText: /Пакет|Раунды/ }).first().click().catch(() => {}); await page.waitForTimeout(200)
  await page.locator('.ed-round-open').first().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(400)
  await checkHelps(page, w, 'round', 'tips-round')
  // строки вопросов
  const rows = await page.evaluate(() => {
    const r = document.querySelector('.ed-qrow'); if (!r) return null
    const vis = e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 }
    const btns = [...r.querySelectorAll('.ed-rowacts button')].filter(vis).map(b => [b.getAttribute('aria-label'), Math.round(b.getBoundingClientRect().width), Math.round(b.getBoundingClientRect().height)])
    return { btns, pencil: !!r.querySelector('.ed-rowacts [aria-label="Редактировать"]'), rowW: Math.round(r.getBoundingClientRect().width), txtW: Math.round(r.querySelector('.ed-tx').getBoundingClientRect().width) }
  })
  stats[`qrow@${w}`] = rows
  if (!rows) fail(`qrow@${w}: нет строк вопросов`)
  else {
    if (rows.pencil) fail(`qrow@${w}: карандаш остался`)
    const min = w <= 720 ? 40 : 32
    for (const [n, bw, bh] of rows.btns) if (Math.min(bw, bh) < min - 0.5) fail(`qrow@${w}: кнопка «${n}» ${bw}x${bh} < ${min}`)
  }
  // меню «⋯»: пункты
  const menuBtn = page.locator('.ed-qrow').first().locator('.ed-menu button.ed-ib')
  const sb = await page.evaluate(SNAP)
  await menuBtn.click(); await page.waitForTimeout(80)
  const items = await page.evaluate(() => [...document.querySelectorAll('.ed-qrow .ed-menu-pop .ed-mi')].filter(e => e.getBoundingClientRect().width > 0).map(e => [e.textContent.trim(), Math.round(e.getBoundingClientRect().height)]))
  stats[`menu@${w}`] = items.map(i => i[0])
  const wantPrev = w <= 720
  if (items.some(i => i[0] === 'Предпросмотр') !== wantPrev) fail(`menu@${w}: «Предпросмотр» в меню ${wantPrev ? 'должен быть (на телефоне «глаза» нет)' : 'не нужен (дубль «глаза»)'}`)
  if (items.some(i => i[0] === 'Редактировать')) fail(`menu@${w}: «Редактировать» в меню`)
  for (const need of ['Скрыть из игры', 'Перенести в банк', 'Удалить безвозвратно']) if (!items.some(i => i[0] === need)) fail(`menu@${w}: нет «${need}»`)
  if (w <= 720) for (const [n, hh] of items) if (hh < 40) fail(`menu@${w}: пункт «${n}» ${hh} px`)
  await page.screenshot({ path: `${OUT}/qrows-menu-${w}.png` })
  await page.keyboard.press('Escape'); await page.mouse.click(2, 400); await page.waitForTimeout(80)
  // тап по строке открывает редактирование
  await page.locator('.ed-qrow .ed-q-open').first().click(); await page.waitForTimeout(400)
  if (!(await page.locator('.qm-window').count())) fail(`qrow@${w}: тап по строке не открыл редактор вопроса`)
  else await page.keyboard.press('Escape').catch(() => {})
  await page.reload(); await page.waitForSelector('.ed-page')
  // ── раунд «Угадай мелодию»: «?» в настройках и в плитках ──
  await page.getByRole('button', { name: /Открыть/ }).first().click().catch(() => {}); await page.waitForSelector('.ed-tb')
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption('melody'); await page.locator('.ed-modal input').fill('Мелодии')
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
  await page.locator('.ed-round-row', { hasText: /мелодии/i }).last().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
  await page.locator('[data-add-theme]').click().catch(() => {}); await page.waitForTimeout(250)
  await checkHelps(page, w, 'melody', 'tips-melody')
  await page.reload(); await page.waitForSelector('.ed-page')
  // ── тултипы иконок (мышь) ──
  if (w > 720) {
    await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb')
    await page.locator('.ed-round-open').first().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
    const ibs = page.locator('.ed-page .ed-ib:visible')
    const cnt = await ibs.count(); stats[`tips@${w}`] = cnt
    for (let i = 0; i < Math.min(cnt, 14); i++) {
      const b = ibs.nth(i); const lab = await b.getAttribute('aria-label')
      await b.scrollIntoViewIfNeeded()
      const before = await page.evaluate(SNAP)
      await b.hover(); await page.waitForTimeout(80)
      const after = await page.evaluate(SNAP)
      const d = diff(before, after); if (d) fail(`tips@${w} «${lab}»: тултип сдвинул вёрстку: ${d}`)
      const g = await page.evaluate(() => { const t = document.querySelector('.ed-tip'); const b = document.querySelector('.ed-ib:hover'); if (!t || !b) return null; const r = t.getBoundingClientRect(), br = b.getBoundingClientRect(); return { l: r.left, r: r.right, pc: r.left + r.width / 2, bc: br.left + br.width / 2, text: t.textContent } })
      if (!g) { fail(`tips@${w} «${lab}»: тултип не показан`); continue }
      if (g.text !== lab) fail(`tips@${w} «${lab}»: текст тултипа «${g.text}»`)
      if (g.l < 7.5 || g.r > w - 7.5) fail(`tips@${w} «${lab}»: тултип вне окна ${Math.round(g.l)}…${Math.round(g.r)}`)
      if (!(g.l <= 8.5 || g.r >= w - 8.5) && Math.abs(g.pc - g.bc) > 1) fail(`tips@${w} «${lab}»: тултип не по центру (${Math.round(g.pc)} vs ${Math.round(g.bc)})`)
      if (i === 0 || lab === 'Выше') await page.screenshot({ path: `${OUT}/tip-${lab}-${w}.png` })
    }
  }
  if (page.errs.length) fail(`ошибки страницы@${w}: ${page.errs.join(' | ').slice(0, 200)}`)
  await page.context().close()
}
console.log(JSON.stringify(stats))
console.log(bad ? `НАЙДЕНО ПРОБЛЕМ: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ')
await s.close(); process.exit(bad ? 1 : 0)
