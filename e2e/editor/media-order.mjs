// Сценарий 10.142: порядок файлов в слоте медиа — перетаскивание за ручку (мышь) и стрелки с клавиатуры
// usage: OUT=/tmp/ed-mo QP_ED_SCRATCH=/tmp/qp-ed-mo [NB=1] node e2e/editor/media-order.mjs
import { start } from './stand.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-mo'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64')
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await s.newPage({ width: w, height: h }); const tag = `@${w}`
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  await page.locator('.ed-round-row').first().click(); await page.waitForSelector('.ed-hd-round')
  await page.locator('.ed-tb-btn[aria-label="Добавить вопрос"]').click(); await page.waitForSelector('.qm-window textarea')
  const slot = page.locator('.qm-window .media-slot').first()
  for (let i = 1; i <= 4; i++) { await slot.locator('input[type=file]').setInputFiles({ name: `img${i}.png`, mimeType: 'image/png', buffer: PNG }); await page.waitForTimeout(350) }
  const names = () => slot.locator('.media-name').allInnerTexts()
  const before = await names()
  if (before.length !== 4) { fail(`${tag}: загружено ${before.length} вместо 4`); await page.close(); continue }
  // стрелка вниз на ручке 2-й → 2 и 3 меняются местами
  await slot.locator('.media-grip').nth(1).focus(); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(200)
  const k = await names()
  if (k.join() !== [before[0], before[2], before[1], before[3]].join()) fail(`${tag}: стрелка ↓ не поменяла порядок: ${k}`)
  // мышью: 2-ю плитку (сейчас) тащим на последнее место
  const chips = slot.locator('.media-chip'); const g = await slot.locator('.media-grip').nth(1).boundingBox(); const last = await chips.nth(3).boundingBox()
  await page.mouse.move(g.x + g.width / 2, g.y + g.height / 2); await page.mouse.down()
  await page.mouse.move(g.x + 5, g.y + 40, { steps: 5 }); await page.mouse.move(last.x + 30, last.y + last.height / 2, { steps: 8 })
  await page.waitForTimeout(100)
  if (!(await slot.locator('.media-chip.is-dragging').count())) fail(`${tag}: нет класса is-dragging во время тяги`)
  if (!(await slot.locator('.media-chip.is-drop').count())) fail(`${tag}: нет подсветки места вставки`)
  await page.screenshot({ path: `${OUT}/drag${tag}.png` })
  await page.mouse.up(); await page.waitForTimeout(250)
  const m = await names()
  if (m.join() !== [k[0], k[2], k[3], k[1]].join()) fail(`${tag}: после перетаскивания порядок ${m}, ждали ${[k[0], k[2], k[3], k[1]]}`)
  if (await slot.locator('.media-chip.is-dragging').count()) fail(`${tag}: is-dragging остался после отпускания`)
  // горизонтального переполнения нет
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (ov > 1) fail(`${tag}: страница шире окна на ${ov}`)
  await page.screenshot({ path: `${OUT}/after${tag}.png` })
  await page.close()
}
await s.close?.()
console.log(bad ? `FAIL (${bad})` : 'OK'); process.exit(bad ? 1 : 0)
