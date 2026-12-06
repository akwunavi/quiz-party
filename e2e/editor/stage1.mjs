// Сценарии этапа 1 (10.104): экран пакета, настройки пакета, добавление раунда, выгрузка/мусор — на 360/390/1440/1920
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-out'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const check = async (page, w, tag) => {
  const r = await page.evaluate(`${PROBE}(${w})`)
  for (const i of r.issues) fail(`${tag} ${w}: ${i}`)
  await page.screenshot({ path: `${OUT}/${tag}-${w}.png` })
  return r
}
for (const [w, h] of [[360, 780], [390, 844], [1440, 900], [1920, 1080]]) {
  const page = await s.newPage({ width: w, height: h })
  // список → пакет
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb')
  await page.waitForTimeout(500)
  let r = await check(page, w, 'pack')
  if (!(await page.locator('.ed-round-row').count())) fail(`${w}: нет строк раундов`)
  // ↑↓ на виду
  const before = await page.locator('.ed-round-row .ed-row-title').allTextContents()
  await page.locator('.ed-round-row').nth(1).getByRole('button', { name: 'Раунд выше' }).click(); await page.waitForTimeout(700)
  const after = await page.locator('.ed-round-row .ed-row-title').allTextContents()
  if (after[0] !== before[1] || after[1] !== before[0]) fail(`${w}: ↑ не поменял раунды местами`)
  await page.locator('.ed-round-row').nth(0).getByRole('button', { name: 'Раунд ниже' }).click(); await page.waitForTimeout(700)
  // «Проверить» → проблемы → закрыть
  await page.locator('.ed-tb-btn', { hasText: /Настройки/ }).click(); await page.waitForSelector('.ed-settings')
  r = await check(page, w, 'settings')
  await page.getByRole('button', { name: 'Проверить', exact: true }).click(); await page.waitForTimeout(500)
  await page.locator('.ed-tb-btn[aria-label="Пакет"]').click(); await page.waitForTimeout(300)
  r = await check(page, w, 'pack-problems')
  // подсказка «?» открывается по клику и не перекрывает текст
  await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForSelector('.ed-tools')
  const helps = page.locator('.ed-tool-h .ed-help')
  await helps.first().scrollIntoViewIfNeeded(); await helps.first().click(); await page.waitForTimeout(200)
  const pop = await page.evaluate(() => { const p = document.querySelector('.ed-pop'); if (!p) return null; const h = p.closest('.ed-tool'); const next = [...h.querySelectorAll('.ed-tool-b button')][0]; const pr = p.getBoundingClientRect(); return { x: pr.x, r: pr.right, b: pr.bottom, nextY: next ? next.getBoundingClientRect().y : 1e9, inflow: getComputedStyle(p).position } })
  if (!pop) fail(`${w}: «?» не открылся по клику`)
  else { if (pop.b > pop.nextY + 1) fail(`${w}: подсказка налезает на кнопки блока (${Math.round(pop.b)} > ${Math.round(pop.nextY)})`); if (pop.r > w + 1 || pop.x < 0) fail(`${w}: подсказка вышла за окно`); if (pop.inflow !== 'static') fail(`${w}: подсказка не в потоке (${pop.inflow})`) }
  await page.screenshot({ path: `${OUT}/pop-${w}.png` })
  await page.keyboard.press('Escape'); await page.waitForTimeout(100)
  if (await page.locator('.ed-pop').count()) fail(`${w}: Esc не закрыл поповер`)
  // выгрузка: оба файла уходят
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }).catch(() => null), page.getByRole('button', { name: /Excel \+ резервный JSON/ }).click()])
  if (!dl) fail(`${w}: выгрузка Excel+JSON не скачалась`)
  // мусор
  await page.getByRole('button', { name: 'Проверить мусор', exact: true }).click(); await page.waitForTimeout(800)
  if (!(await page.locator('.ed-tool-ok, .ed-tbtn.danger, .ed-tbtn.warn').count())) fail(`${w}: после «Проверить мусор» нет результата`)
  await check(page, w, 'settings-tools')
  // статус: В черновик ↔ Готов; доступ
  await page.locator('.ed-seg button', { hasText: 'Черновик' }).click(); await page.waitForTimeout(500)
  if (s.db.packs[0].status !== 'draft') fail(`${w}: статус не стал draft (${s.db.packs[0].status})`)
  await page.locator('.ed-seg button', { hasText: 'Приватный' }).click(); await page.waitForTimeout(400)
  if (!s.db.packs[0].is_private) fail(`${w}: приватность не записалась`)
  await page.locator('.ed-seg button', { hasText: 'Для редакторов' }).click(); await page.waitForTimeout(400)
  // как играем / тема меняются
  await page.locator('select').filter({ has: page.locator('option[value=paper]') }).selectOption('paper'); await page.waitForTimeout(400)
  if (s.db.packs[0].settings?.play_mode !== 'paper') fail(`${w}: «как играем» не записался`)
  await page.locator('select').filter({ has: page.locator('option[value=paper]') }).selectOption('phones'); await page.waitForTimeout(300)
  // добавить раунд (окно)
  await page.locator('.ed-tb-btn[aria-label="Пакет"]').click()
  const n0 = s.db.pack_rounds.filter(x => x.pack_id === s.db.packs[0].id).length
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await check(page, w, 'add-round')
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(300)
  if (!(await page.locator('.ui-hint, .hint').count()) && n0 !== s.db.pack_rounds.filter(x => x.pack_id === s.db.packs[0].id).length) fail(`${w}: раунд без названия создался`)
  await page.locator('.ed-modal input').fill('Тестовый раунд'); await page.locator('.ed-modal select').selectOption('standard')
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(900)
  if (s.db.pack_rounds.filter(x => x.pack_id === s.db.packs[0].id).length !== n0 + 1) fail(`${w}: раунд не создался`)
  if (await page.locator('.ed-modal').count()) fail(`${w}: окно не закрылось после создания`)
  // тап по строке открывает раунд
  await page.locator('.ed-round-row', { hasText: /тестовый раунд/i }).first().click(); await page.waitForTimeout(800)
  if (!/тестовый раунд/i.test(await page.locator('.ed-page').innerText()) || !(await page.locator('.ed-card h4', { hasText: 'Настройки раунда' }).count())) fail(`${w}: тап по строке не открыл раунд`)
  if (page.errs.length) fail(`${w}: ошибки страницы ${page.errs.slice(0, 2)}`)
  await page.context().close()
}
console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); await s.close(); process.exit(bad ? 1 : 0)
