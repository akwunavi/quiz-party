// Сценарий 10.116: редактор на широких экранах (1366…3840) и узких (360/390) — размеры числом + кадры
// usage: OUT=/tmp/ed-wide QP_ED_SCRATCH=/tmp/qp-ed-wide [NB=1] node e2e/editor/wide.mjs
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-wide'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const SIZES = [[360, 780], [390, 844], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440], [3840, 2160]]
const info = {}
const probe = async (page, w, tag) => {
  const r = await page.evaluate(`${PROBE}(${w})`)
  for (const i of r.issues) fail(`${tag}@${w}: ${i}`)
}
const shot = async (page, w, tag) => { if (w === 1920 || w === 2560 || w === 1440) await page.screenshot({ path: `${OUT}/${tag}-${w}.png` }) }
// однотипные блоки одного размера + одна база у ряда
const sameSize = async (page, w, tag, sel) => {
  const r = await page.evaluate(sel => { const els = [...document.querySelectorAll(sel)].filter(e => e.getBoundingClientRect().width > 0); const hs = els.map(e => Math.round(e.getBoundingClientRect().height * 10) / 10); return { n: els.length, min: Math.min(...hs), max: Math.max(...hs) } }, sel)
  if (r.n > 1 && r.max - r.min > 1.5) fail(`${tag}@${w}: ${sel} разной высоты ${r.min}…${r.max}`)
  return r
}
const geom = (page) => page.evaluate(() => {
  const q = (s) => document.querySelector(s); const fs_ = (s) => { const e = q(s); return e ? parseFloat(getComputedStyle(e).fontSize) : null }
  const main = q('.ed-main'); const rows = [...document.querySelectorAll('.ed-rounds .ed-round-row')]
  const cols = new Set(rows.map(r => Math.round(r.getBoundingClientRect().x))).size
  const small = [...document.querySelectorAll('.ed-page button, .ed-page .ico')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && Math.min(r.width, r.height) < 39.5 && !e.closest('.ed-seg') }).map(e => (e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 20) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height))
  return { main: main ? Math.round(main.getBoundingClientRect().width) : null, mainX: main ? Math.round(main.getBoundingClientRect().x) : null, cols, rows: rows.length, rowH: rows.length ? Math.round(rows[0].getBoundingClientRect().height) : null, title: fs_('.ed-hd .ed-h'), tn: fs_('.ed-round-row .ed-tn'), no: fs_('.ed-round-row .ed-no'), tb: fs_('.ed-tb-btn'), ico: q('.ed-round-row .ico') ? Math.round(q('.ed-round-row .ico').getBoundingClientRect().width) : null, small: small.slice(0, 6) }
})
for (const [w, h] of SIZES) {
  const page = await s.newPage({ width: w, height: h }); const tag = (t) => t
  // ── список пакетов ──
  await page.waitForSelector('.ed-pack-row'); await page.waitForTimeout(500)
  await probe(page, w, 'list'); await shot(page, w, 'list'); 
  const gl = await geom(page); info[`list@${w}`] = { main: gl.main, mainX: gl.mainX, tn: fs_(gl) }
  // ── пакет ──
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(500)
  await probe(page, w, 'pack'); await shot(page, w, 'pack'); if (w >= 721) await sameSize(page, w, 'pack', '.ed-round-row')
  const g = await geom(page); info[`pack@${w}`] = g
  { const clip = await page.evaluate(() => [...document.querySelectorAll('.ed-round-row .ed-mt, .ed-round-row .ed-tn')].filter(e => e.scrollWidth > e.clientWidth + 1 && e.matches('.ed-mt')).length); if (w >= 1600 && clip) fail(`pack@${w}: подпись «тип · мин» обрезана в ${clip} строках`) }
  if (w >= 1600 && g.main > 1800.5) fail(`pack@${w}: контент шире 1800 (${g.main})`)
  if (w >= 1920 && g.main < 1600) fail(`pack@${w}: контент уже 1600 (${g.main})`)
  const wantCols = w >= 1280 ? 3 : w > 720 ? 2 : 1   // 10.117: плитки крупнее — 3 колонки на всех широких
  if (w >= 1366 && g.cols !== (w < 1440 ? g.cols : wantCols)) fail(`pack@${w}: колонок раундов ${g.cols}, нужно ${wantCols}`)
  if (w <= 720 && g.cols !== 1) fail(`pack@${w}: колонок ${g.cols}`)
  if (g.small.length && w >= 1600) fail(`pack@${w}: тач-цели < 40: ${g.small.join('; ')}`)
  // ── настройки пакета ──
  await page.locator('.ed-tb-btn', { hasText: /Настройки/ }).click(); await page.waitForSelector('.ed-settings'); await page.waitForTimeout(300)
  await probe(page, w, 'settings'); await shot(page, w, 'settings')
  const fl = await page.evaluate(() => [...document.querySelectorAll('.ed-setgrid > .ed-grp')].map(g => Math.round(g.getBoundingClientRect().width)))
  info[`settings@${w}`] = fl
  await page.locator('.ed-tb-btn', { hasText: /Пакет|Раунды/ }).first().click().catch(() => {}); await page.waitForTimeout(200)
  // ── раунд ──
  await page.locator('.ed-round-open').first().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(500)
  await probe(page, w, 'round'); await shot(page, w, 'round'); 
  const gr = await page.evaluate(() => ({ n: document.querySelectorAll('.ed-qrow').length, tx: document.querySelector('.ed-tx') ? parseFloat(getComputedStyle(document.querySelector('.ed-tx')).fontSize) : null, main: Math.round(document.querySelector('.ed-main').getBoundingClientRect().width) }))
  info[`round@${w}`] = gr
  // правила
  const rb = page.locator('.ed-tb-btn[aria-label="Правила"]'); if (await rb.count()) { await rb.click(); await page.waitForTimeout(300); await probe(page, w, 'rules'); await shot(page, w, 'rules') }
  // форма вопроса
  await page.locator('.ed-tb-btn[aria-label="Вопросы"]').click().catch(() => {}); await page.waitForTimeout(200)
  const add = page.locator('.ed-tb-btn[aria-label="Добавить вопрос"]')
  if (await add.count()) { await add.click(); await page.waitForSelector('.qm-window'); await page.waitForTimeout(400); await probe(page, w, 'qform'); await shot(page, w, 'qform')
    const q = await page.evaluate(() => { const e = document.querySelector('.qm-window').getBoundingClientRect(); return { w: Math.round(e.width), x: Math.round(e.x) } }); info[`qform@${w}`] = q
    if (w < 1500 ? false : q.w > 1800.5 || q.x < 0) fail(`qform@${w}: окно ${q.w} x=${q.x}`) }
  else fail(`round@${w}: нет кнопки «Добавить вопрос»`)
  if (page.errs.length) fail(`ошибки страницы@${w}: ${page.errs.join(' | ').slice(0, 200)}`)
  await page.context().close()
}
// ── мелодия: темы и треки ──
for (const [w, h] of [[360, 780], [1440, 900], [1920, 1080], [2560, 1440], [3840, 2160]]) {
  const page = await s.newPage({ width: w, height: h })
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption('melody'); await page.locator('.ed-modal input').fill('Мелодии')
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
  await page.locator('.ed-round-row', { hasText: /мелодии/i }).last().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
  for (let i = 0; i < 3; i++) { await page.locator('[data-add-theme]').click(); await page.waitForTimeout(250) }
  await page.locator('.mel-track-row input:not([type=file])').first().fill('Людмила Гурченко').catch(() => {})
  await probe(page, w, 'melody'); await shot(page, w, 'melody')
  const mm = await page.evaluate(() => ({ cards: document.querySelectorAll('.ed-tcard').length, cols: new Set([...document.querySelectorAll('.ed-tcard')].map(e => Math.round(e.getBoundingClientRect().x))).size }))
  info[`melody@${w}`] = mm
  await page.context().close()
}
console.log(JSON.stringify(info))
console.log(bad ? `НАЙДЕНО ПРОБЛЕМ: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ')
await s.close(); process.exit(bad ? 1 : 0)
function fs_(g) { return g.tn }
