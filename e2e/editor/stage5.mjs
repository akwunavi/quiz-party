// Сценарии ревью 10.108: проблемы в настройках, плашка штрафа, сводка, дубль «Создать», «?» вне label, банк, права, превью, клавиатура
import { start } from './stand.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-out5'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
for (const [w, h] of [[360, 780], [390, 844], [1440, 900], [1920, 1080]]) {
  s.db.packs[0].status = 'draft'
  const page = await s.newPage({ width: w, height: h })
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  const packId = s.db.packs[0].id
  // 1: проблемы видны в «Настройках» после «Проверить»
  await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForSelector('.ed-settings')
  await page.getByRole('button', { name: 'Проверить', exact: true }).click(); await page.waitForTimeout(500)
  if (!(await page.locator('.ed-check-bad, .ed-check-ok').isVisible())) fail(`${w}: после «Проверить» в «Настройках» рядом с кнопкой нет итога`)
  // 5: клик по тексту «Статус» не открывает подсказку; клик по «?» — открывает; текст подсказки выделяется
  await page.locator('.ed-l .ed-l-t', { hasText: 'Статус' }).click(); await page.waitForTimeout(100)
  if (await page.locator('.ed-pop').count()) fail(`${w}: клик по подписи «Статус» открыл подсказку`)
  if (await page.locator('.ed-fld label .ed-help').count()) fail(`${w}: «?» всё ещё внутри label`)
  await page.locator('.ed-l .ed-help').first().click(); await page.waitForTimeout(100)
  if ((await page.locator('.ed-pop').count()) !== 1) fail(`${w}: «?» не открылся`)
  // 9: Esc закрывает только верхний слой (окно), «?» под ним остаётся
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.keyboard.press('Escape'); await page.waitForTimeout(150)
  if (await page.locator('.ed-modal').count()) fail(`${w}: Esc не закрыл окно`)
  if ((await page.locator('.ed-pop').count()) !== 1) fail(`${w}: Esc закрыл и «?» под окном`)
  await page.keyboard.press('Escape'); await page.waitForTimeout(100)
  if (await page.locator('.ed-pop').count()) fail(`${w}: второй Esc не закрыл «?»`)
  // 4: двойной Enter — один раунд
  const n0 = s.db.pack_rounds.filter(r => r.pack_id === packId).length
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption('stakes_unique'); await page.locator('.ed-modal input').fill('Ставки')
  await page.locator('.ed-modal input').press('Enter'); await page.locator('.ed-modal input').press('Enter').catch(() => {}); await page.waitForTimeout(1000)
  const n1 = s.db.pack_rounds.filter(r => r.pack_id === packId).length
  if (n1 !== n0 + 1) fail(`${w}: двойной Enter создал ${n1 - n0} раундов`)
  // 9: Space на строке раунда открывает раунд
  await page.locator('.ed-tb-btn[aria-label="Пакет"]').click(); await page.waitForTimeout(200)
  if (await page.locator('.ed-round-row button button, .ed-round-row [role=button] button').count()) fail(`${w}: кнопка в кнопке`)
  const open = page.locator('.ed-round-row', { hasText: /ставки/i }).last().locator('.ed-round-open')
  await open.focus(); await page.keyboard.press('Space'); await page.waitForSelector('.ed-hd-round', { timeout: 3000 }).catch(() => fail(`${w}: Space не открыл раунд`))
  // 2: плашка штрафа видна при СВЁРНУТЫХ настройках
  const rid = s.db.pack_rounds.filter(r => r.pack_id === packId).pop().id
  for (let i = 0; i < 2; i++) { await page.locator('.ed-tb-btn[aria-label="Добавить вопрос"]').click(); await page.waitForSelector('.qm-window textarea'); await page.keyboard.press('Escape'); await page.getByRole('button', { name: 'Закрыть без сохранения' }).click(); await page.waitForTimeout(400) }
  await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForTimeout(200)
  await page.locator('.ed-grp', { hasText: 'Штраф за ставки' }).locator('input[type=checkbox]').click(); await page.waitForTimeout(900)
  await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForTimeout(200)
  const collapsed = await page.evaluate(() => getComputedStyle(document.querySelector('.ed-setcard > div[hidden]')).display === 'none')
  if (!collapsed) fail(`${w}: настройки раунда не свёрнуты`)
  if (!(await page.locator('.ed-warn-plate').isVisible())) fail(`${w}: плашка штрафа не видна при свёрнутых настройках (rid ${rid})`)
  else if (!/штраф/.test(await page.locator('.ed-set-sum').innerText() + await page.locator('.ed-warn-plate').innerText())) fail(`${w}: плашка без текста`)
  await page.screenshot({ path: `${OUT}/warn-${w}.png` })
  // 8: превью — размеры внутри .pv-backdrop не задеты общими min-height
  if (w <= 720) {
    await page.locator('.ed-hd-eye').click().catch(() => {}); await page.waitForTimeout(800)
    const pv = await page.evaluate(() => { const b = document.querySelector('.pv-backdrop'); if (!b) return null; const bad = []; for (const e of b.querySelectorAll('button, select, input:not([type=checkbox]):not([type=file])')) { const mh = parseFloat(getComputedStyle(e).minHeight); if (mh >= 40) bad.push((e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 20) + ':' + mh) } return { n: b.querySelectorAll('button').length, bad } })
    if (!pv) fail(`${w}: превью не открылось`)
    else { if (pv.bad.length) fail(`${w}: в превью сработали общие min-height: ${pv.bad.slice(0, 5)}`); await page.screenshot({ path: `${OUT}/preview-${w}.png` }) }
    await page.locator('.pv-close').click(); await page.waitForTimeout(300)
  }
  // 3: four_pics — в сводке нет «таймер»
  await page.locator('.ed-hd-back').click(); await page.waitForSelector('.ed-round-row')
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption('four_pics'); await page.locator('.ed-modal input').fill('Картинки'); await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(700)
  await page.locator('.ed-round-row', { hasText: /картинки/i }).last().locator('.ed-round-open').click(); await page.waitForSelector('.ed-hd-round')
  if (/таймер/.test(await page.locator('.ed-set-sum').innerText())) fail(`${w}: у four_pics в сводке «таймер»`)
  if (page.errs.length) fail(`${w}: ошибки страницы ${page.errs.slice(0, 2)}`)
  await page.context().close()
}
// 6: банк — статус заблокирован; 7: не-владелец не видит «Удалить раунд»
{
  s.db.packs[0].status = 'bank'
  const page = await s.newPage({ width: 1440, height: 900 })
  await page.getByRole('button', { name: /Банк/ }).first().click(); await page.waitForSelector('.ed-tb')
  await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForSelector('.ed-settings')
  const dis = await page.locator('.ed-seg button').first().isDisabled()
  if (!dis) fail('банк: сегмент статуса не заблокирован')
  await page.context().close(); s.db.packs[0].status = 'draft'
  s.db.editor_roles[0].role = 'editor'
  const p2 = await s.newPage({ width: 1440, height: 900 })
  await p2.evaluate(() => { const v = JSON.parse(localStorage.getItem('qp-editor-role')); v.role = 'editor'; localStorage.setItem('qp-editor-role', JSON.stringify(v)) })
  await p2.reload(); await p2.waitForSelector('.ed-page')
  const open = p2.getByRole('button', { name: /Открыть/ }); if (await open.count()) { await open.first().click(); await p2.waitForSelector('.ed-tb'); await p2.locator('.ed-round-row .ed-round-open').first().click(); await p2.waitForSelector('.ed-hd-round')
    if (await p2.getByRole('button', { name: 'Удалить раунд' }).count()) fail('редактор (не владелец) видит «Удалить раунд»') } else fail('редактор не увидел пакеты — проверка прав не состоялась')
  await p2.context().close(); s.db.editor_roles[0].role = 'owner'
}
console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); await s.close(); process.exit(bad ? 1 : 0)
