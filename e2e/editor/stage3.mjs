// Сценарии этапа 3 (10.106): форма вопроса + блоки медиа на 360/390/1440/1920
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-out3'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')
for (const [w, h] of [[360, 780], [390, 844], [1440, 900], [1920, 1080]]) {
  const page = await s.newPage({ width: w, height: h })
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  await page.locator('.ed-round-row').first().click(); await page.waitForSelector('.ed-hd-round')
  const packId = s.db.packs[0].id
  const nq0 = s.db.pack_questions.length
  await page.locator('.ed-tb-btn[aria-label="Добавить вопрос"]').click(); await page.waitForSelector('.qm-window textarea')
  if (s.db.pack_questions.length !== nq0 + 1) fail(`${w}: вопрос не создался`)
  await page.locator('.qm-window textarea').fill('Тестовый вопрос про столицу')
  await page.waitForTimeout(300)
  const slot = page.locator('.qm-window .media-slot').first()
  // загрузка файла
  await slot.locator('input[type=file]').setInputFiles({ name: 'pic.png', mimeType: 'image/png', buffer: PNG }); await page.waitForTimeout(900)
  if (![...s.storage.keys()].some(k => k.endsWith('pic.png') || k.includes('pic'))) fail(`${w}: файл не ушёл в хранилище`)
  if (!(await slot.locator('.media-chip').count())) fail(`${w}: после загрузки нет плашки файла`)
  // ссылка с сайта
  await slot.locator('.media-link-toggle').click()
  const linkIn = slot.locator('.media-link input'); await linkIn.fill('https://example.test/a.png')
  // 404 на HEAD не вернётся (сеть закрыта → catch → добавляем)
  await slot.getByRole('button', { name: 'Добавить', exact: true }).click(); await page.waitForTimeout(900)
  const chips = await slot.locator('.media-chip').count()
  // замеры
  const g = await page.evaluate(() => {
    const out = []
    for (const el of document.querySelectorAll('.qm-window .media-slot .ed-ibtn, .qm-window .media-slot .ed-media-thumb')) { const r = el.getBoundingClientRect(); if (r.width) out.push([el.className.split(' ')[0] + (el.getAttribute('aria-label') ? ':' + el.getAttribute('aria-label') : ''), Math.round(r.width), Math.round(r.height)]) }
    const chip = document.querySelector('.qm-window .media-chip'); let rows = null
    if (chip) { const c = chip.getBoundingClientRect(); const kids = [...chip.children].map(k => k.getBoundingClientRect()); rows = { h: Math.round(c.height), sameLine: kids.every(k => k.top < c.bottom && k.bottom > c.top), right: Math.round(c.right) } }
    const qw = document.querySelector('.qm-window').getBoundingClientRect()
    return { out, rows, qwRight: Math.round(qw.right), vw: innerWidth, sw: document.documentElement.scrollWidth }
  })
  for (const [n, ww, hh] of g.out) if (ww < 40 || hh < 40) fail(`${w}: ${n} ${ww}x${hh} меньше 40`)
  if (g.rows && !g.rows.sameLine) fail(`${w}: плашка файла не в одну строку`)
  if (g.sw > w) fail(`${w}: горизонтальный скролл ${g.sw}`)
  if (g.qwRight > w + 1) fail(`${w}: окно вопроса шире экрана`)
  if (chips < 2) fail(`${w}: ссылка не добавилась (плашек ${chips})`)
  await page.screenshot({ path: `${OUT}/qform-${w}.png` })
  // убрать плашку
  await slot.locator('.media-del').first().click(); await page.waitForTimeout(300)
  if ((await slot.locator('.media-chip').count()) !== chips - 1) fail(`${w}: «убрать» не сработал`)
  const r = await page.evaluate(`${PROBE}(${w})`); for (const i of r.issues) fail(`${w}: ${i}`)
  // сохранить
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click(); await page.waitForTimeout(800)
  const q = s.db.pack_questions[s.db.pack_questions.length - 1]
  if (q.question_text !== 'Тестовый вопрос про столицу') fail(`${w}: текст вопроса не сохранён (${q.question_text})`)
  if ((q.media?.question ?? []).length !== chips - 1) fail(`${w}: медиа не сохранились (${JSON.stringify(q.media)})`)
  if (page.errs.length) fail(`${w}: ошибки страницы ${page.errs.slice(0, 2)}`)
  await page.context().close()
}
console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); await s.close(); process.exit(bad ? 1 : 0)
