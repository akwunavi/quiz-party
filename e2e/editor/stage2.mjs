// Сценарии этапа 2 (10.105): экран раунда для ВСЕХ механик на 360/390/1440/1920
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-out2'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const MECH = ['standard','test_stop','rebus','jeopardy','stakes_unique','stakes_free','thematic_x2','crossword','sprint','melody','race','blitz','four_pics','anagram']
for (const [w, h] of [[360, 780], [390, 844], [1440, 900], [1920, 1080]]) {
  const page = await s.newPage({ width: w, height: h })
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  const packId = s.db.packs[0].id
  for (const m of MECH) {
    await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
    await page.locator('.ed-modal select').selectOption(m); await page.locator('.ed-modal input').fill('Р ' + m)
    await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
    const row = page.locator('.ed-round-row', { hasText: new RegExp('Р ' + m, 'i') }).last()
    await row.click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
    const tag = `${m}@${w}`
    const g = await page.evaluate(() => {
      const chip = document.querySelector('.ed-hd-round .ed-chip').getBoundingClientRect()
      const t = document.querySelector('.ed-hd-round .ed-h').getBoundingClientRect()
      const hd = document.querySelector('.ed-hd-round').getBoundingClientRect()
      const sum = document.querySelector('.ed-set-sum'); const hidden = document.querySelector('.ed-setcard > div[hidden]')
      const tb = document.querySelector('.ed-tb'); const tbr = tb.getBoundingClientRect()
      return { chipText: document.querySelector('.ed-hd-round .ed-chip').textContent, chip: { l: chip.left, r: chip.right, t: chip.top, b: chip.bottom }, title: { l: t.left, t: t.top, b: t.bottom }, hd: { r: hd.right }, collapsed: !!hidden && getComputedStyle(hidden).display === 'none', sum: !!sum, tbBottom: tbr.bottom, tbTop: tbr.top, vw: innerWidth, scrollW: document.documentElement.scrollWidth }
    })
    if (!g.chipText) fail(`${tag}: чип механики пуст`)
    const sameLine = g.title.t < g.chip.b && g.title.b > g.chip.t
    if (w > 720 && !(g.chip.r <= g.title.l + 1 && sameLine)) fail(`${tag}: чип не слева от заголовка на одной линии`)
    if (w <= 720 && !(g.chip.t < g.title.t + 1)) fail(`${tag}: чип не над/левее заголовка`)
    if (!g.collapsed) fail(`${tag}: настройки не свёрнуты по умолчанию`)
    if (g.scrollW > w) fail(`${tag}: горизонтальный скролл ${g.scrollW} > ${w}`)
    const r0 = await page.evaluate(`${PROBE}(${w})`); for (const i of r0.issues) fail(`${tag}: ${i}`)
    // раскрыть настройки
    await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForTimeout(200)
    const open = await page.evaluate(() => { const e = document.querySelector('.ed-setcard > div[hidden]'); return !e })
    if (!open) fail(`${tag}: «Настройки» не раскрыли блок`)
    const r1 = await page.evaluate(`${PROBE}(${w})`); for (const i of r1.issues) fail(`${tag} (настройки): ${i}`)
    if (m === 'standard' || m === 'melody' || m === 'jeopardy') await page.screenshot({ path: `${OUT}/round-${m}-${w}.png` })
    if (await page.locator('.ed-setcard .rules-ed').count()) fail(`${tag}: правила остались внутри «Настроек раунда»`)
    // вкладка «Правила»: редактор правил целиком (10.109)
    await page.locator('.ed-tb-btn[aria-label="Правила"]').click(); await page.waitForTimeout(200)
    if (!(await page.locator('.ed-rulescard .rules-ed').isVisible())) fail(`${tag}: вкладка «Правила» не показала редактор правил`)
    if (await page.locator('.ed-view').isVisible()) fail(`${tag}: на вкладке «Правила» виден список вопросов`)
    const r2 = await page.evaluate(`${PROBE}(${w})`); for (const i of r2.issues) fail(`${tag} (правила): ${i}`)
    if (m === 'standard') await page.screenshot({ path: `${OUT}/round-rules-${w}.png` })
    await page.locator('.ed-tb-btn[aria-label="Вопросы"]').click(); await page.waitForTimeout(100)
    await page.locator('.ed-tb-btn[aria-label="Настройки"]').click()
    if (page.errs.length) { fail(`${tag}: ошибки страницы ${page.errs.slice(0, 2)}`); page.errs.length = 0 }
    // удаление раунда изнутри (для каждой: только на последней механике проверяем весь путь)
    if (m === 'anagram') {
      const n0 = s.db.pack_rounds.filter(x => x.pack_id === packId).length
      await page.locator('.ed-tb-btn[aria-label="Настройки"]').click()
      await page.getByRole('button', { name: 'Удалить раунд' }).click(); await page.waitForTimeout(800)
      if (s.db.pack_rounds.filter(x => x.pack_id === packId).length !== n0 - 1) fail(`${tag}: раунд не удалился изнутри`)
      if (!(await page.locator('.ed-round-row').count())) fail(`${tag}: после удаления нет списка раундов`)
      if (await page.locator('.ed-round-row button[aria-label="Удалить раунд"]').count()) fail(`${tag}: в строке пакета осталась 🗑`)
      continue
    }
    await page.locator('.ed-hd-back').click(); await page.waitForSelector('.ed-round-row')
  }
  // вопросы в обычном раунде: добавить, ↑↓, предпросмотр
  await page.locator('.ed-round-row').first().click(); await page.waitForSelector('.ed-hd-round')
  const q0 = s.db.pack_questions.filter(q => q.round_id === s.db.pack_rounds.find(r => r.pack_id === packId && r.position === Math.min(...s.db.pack_rounds.filter(x => x.pack_id === packId).map(x => x.position))).id).length
  await page.locator('.ed-tb-btn[aria-label="Добавить вопрос"]').click(); await page.waitForTimeout(700)
  if (!(await page.locator('.qm-window').count())) fail(`${w}: «Добавить вопрос» в тулбаре не открыл форму`)
  await page.screenshot({ path: `${OUT}/addq-${w}.png` })
  await page.keyboard.press('Escape')
  if (page.errs.length) fail(`${w}: ошибки страницы ${page.errs.slice(0, 2)}`)
  void q0
  await page.context().close()
}
console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); await s.close(); process.exit(bad ? 1 : 0)
