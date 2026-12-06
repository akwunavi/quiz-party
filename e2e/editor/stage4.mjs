// Сценарии этапа 4 (10.107): «Угадай мелодию» и «Своя игра» — добавить тему/трек/плитку, перенести ↑↓, сохранить
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-out4'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const MP3 = Buffer.alloc(64, 1)
const mk = async (page, m, name) => {
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption(m); await page.locator('.ed-modal input').fill(name)
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
  await page.locator('.ed-round-row', { hasText: new RegExp(name, 'i') }).last().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
}
const probe = async (page, w, tag) => { const r = await page.evaluate(`${PROBE}(${w})`); for (const i of r.issues) fail(`${tag}@${w}: ${i}`) }
for (const [w, h] of [[360, 780], [390, 844], [1440, 900], [1920, 1080]]) {
  const page = await s.newPage({ width: w, height: h })
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  const packId = s.db.packs[0].id
  // ── мелодия ──
  await mk(page, 'melody', 'Мел')
  const rid = () => s.db.pack_rounds.filter(r => r.pack_id === packId && /мел/i.test(r.title_lines.join(' '))).pop()
  await page.getByRole('button', { name: '+ Новая тема', exact: true }).click(); await page.waitForTimeout(300)
  await page.getByRole('button', { name: /\+ Трек в эту тему/ }).first().click(); await page.waitForTimeout(200)
  const tracks = page.locator('.mel-track-row'); const nt = await tracks.count()
  if (nt < 2) fail(`melody@${w}: треков ${nt}, ждали ≥2`)
  // имя в первый трек, загрузка аудио во второй
  const ans = tracks.nth(0).locator('input:not([type=file])').first(); await ans.fill('Первый ответ')
  await tracks.nth(1).locator('input[type=file]').setInputFiles({ name: 'song.mp3', mimeType: 'audio/mpeg', buffer: MP3 }); await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/melody-${w}.png` })
  await probe(page, w, 'melody')
  // ↓ у первого трека
  await tracks.nth(0).getByRole('button', { name: /Трек ниже/ }).click(); await page.waitForTimeout(400)
  const firstVal = await page.locator('.mel-track-row').nth(1).locator('input:not([type=file])').first().inputValue()
  if (firstVal !== 'Первый ответ') fail(`melody@${w}: ↓ не перенёс трек (${firstVal})`)
  await page.getByRole('button', { name: 'Сохранить темы' }).first().click(); await page.waitForTimeout(700)
  const th = rid().settings?.themes ?? []
  if (!th.length || th[0].tracks.length < 2) fail(`melody@${w}: темы не сохранились ${JSON.stringify(th).slice(0, 120)}`)
  else if (th[0].tracks[1].correct !== 'Первый ответ') fail(`melody@${w}: порядок/ответ не сохранились ${JSON.stringify(th[0].tracks)}`)
  if (page.errs.length) { fail(`melody@${w}: ошибки ${page.errs.slice(0, 2)}`); page.errs.length = 0 }
  await page.locator('.ed-hd-back').click(); await page.waitForSelector('.ed-round-row')
  // ── «Своя игра» ──
  await mk(page, 'jeopardy', 'Своя')
  await page.getByRole('button', { name: '+ Тема', exact: true }).click(); await page.waitForTimeout(300)
  await page.screenshot({ path: `${OUT}/jeopardy-${w}.png` })
  await probe(page, w, 'jeopardy')
  const save = page.getByRole('button', { name: 'Сохранить темы' })
  if (await save.count()) { await save.first().click(); await page.waitForTimeout(600) }
  const jr = s.db.pack_rounds.filter(r => r.pack_id === packId && /своя/i.test(r.title_lines.join(' '))).pop()
  if (!(jr.settings?.themes ?? []).length) fail(`jeopardy@${w}: тема не сохранилась`)
  if (page.errs.length) fail(`jeopardy@${w}: ошибки ${page.errs.slice(0, 2)}`)
  await page.context().close()
}
console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); await s.close(); process.exit(bad ? 1 : 0)
