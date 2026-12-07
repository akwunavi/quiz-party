// Сценарий 10.121: строка трека «Угадай мелодии» и плитки «Своей игры» — значок файла вместо имени, ответ на всю ширину
// usage: OUT=/tmp/ed-tracks QP_ED_SCRATCH=/tmp/qp-ed-tracks [NB=1] node e2e/editor/tracks.mjs
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-tracks'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const MP3 = Buffer.alloc(64, 1)
const LONG = '1796547281653-twenty-one-pilots-stressed-out-official-video.mp3'
const ANSWER = 'Twenty One Pilots — Stressed Out'
const mk = async (page, m, name) => {
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption(m); await page.locator('.ed-modal input').fill(name)
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
  await page.locator('.ed-round-row', { hasText: new RegExp(name, 'i') }).last().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
}
/** замеры всех строк карточки: порядок, размеры, одна высота, ответ целиком */
const measure = (page, sel) => page.evaluate(sel => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  return [...document.querySelectorAll(sel)].map(row => {
    const q = c => row.querySelector(c)
    const ans = q('.ed-ans'), ico = q('.ed-media-ico'), up = q('.ed-media-add label.ed-ibtn'), link = q('.media-link-toggle'), del = q('.media-del')
    const first = ico ?? up
    const acts = [...row.querySelectorAll('.ed-rowacts button')]
    return {
      row: R(row), ans: R(ans), ansClip: ans.scrollWidth > ans.clientWidth + 1, ansFs: parseFloat(getComputedStyle(ans).fontSize), ansVal: ans.value,
      grip: q('.ed-grip') && getComputedStyle(q('.ed-grip')).display !== 'none' ? R(q('.ed-grip')) : null,
      no: R(q('.ed-no, .ed-val')), ico: ico && R(ico), up: up && R(up), link: link && R(link), del: del && R(del), first: R(first),
      acts: acts.map(R), actsBox: R(q('.ed-rowacts')), text: row.innerText.replace(/\s+/g, ' ').trim(), has: !!ico,
      aria: ico?.getAttribute('aria-label') ?? null, tip: ico?.dataset.tip ?? null,
    }
  })
}, sel)

for (const [w, h] of [[360, 780], [390, 844], [1440, 900], [1920, 1080]]) {
  const page = await s.newPage({ width: w, height: h }); const tag = `@${w}`; const mob = w <= 720
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  const packId = s.db.packs[0].id
  await mk(page, 'melody', 'Мел')
  const rid = () => s.db.pack_rounds.filter(r => r.pack_id === packId && /мел/i.test(r.title_lines.join(' '))).pop()
  await page.locator('[data-add-theme]').click(); await page.waitForTimeout(250)
  await page.locator('[data-add-theme]').click(); await page.waitForTimeout(250)
  await page.locator('.ed-addb').first().click(); await page.waitForTimeout(150)
  await page.locator('.ed-addb').first().click(); await page.waitForTimeout(150)
  const rows = page.locator('.mel-track-row')
  // треки 1 и 2 с аудио, 3 — без; во втором очень длинный ответ
  await rows.nth(0).locator('.ed-ans').fill(ANSWER)
  await rows.nth(1).locator('.ed-ans').fill('Людмила Гурченко — Пять минут')
  s.uploadDelay = 700
  await rows.nth(0).locator('input[type=file]').setInputFiles({ name: LONG, mimeType: 'audio/mpeg', buffer: MP3 })
  // «занято»: во время загрузки перенос заблокирован, значок не показывает имя
  await page.waitForTimeout(200)
  const upBtns = await rows.nth(0).getByRole('button', { name: /Трек ниже/ }).isDisabled()
  if (!upBtns) fail(`занято${tag}: ↓ не заблокирован во время загрузки`)
  await page.waitForTimeout(1000); s.uploadDelay = 0
  await rows.nth(1).locator('input[type=file]').setInputFiles({ name: 'song.mp3', mimeType: 'audio/mpeg', buffer: MP3 }); await page.waitForTimeout(500)
  if (await rows.nth(0).getByRole('button', { name: /Трек ниже/ }).isDisabled()) fail(`занято${tag}: ↓ остался заблокирован после загрузки`)
  await page.waitForTimeout(300)
  const m = await measure(page, '.mel-track-row')
  m.forEach((r, i) => {
    const t = `${tag} трек ${i + 1}`
    if (/twenty|1796|\.mp3|song/i.test(r.text)) fail(`${t}: в строке виден текст имени файла «${r.text}»`)
    if (r.ansClip && i < 2) { if (mob) console.log(`  (инфо) ${t}: ответ не помещается целиком на ${w}`); else fail(`${t}: ответ обрезан`) }
    if (r.row.r > w + 0.5) fail(`${t}: строка шире окна`)
    const q = r.first
    if (!mob && r.grip && !(r.grip.x < r.no.x && r.no.x < q.x)) fail(`${t}: порядок ⋮⋮ → номер → файл нарушен`)
    if (!mob && !(r.no.x < q.x && q.x < r.ans.x)) fail(`${t}: порядок номер → файл → ответ нарушен`)
    if (r.has) { if (r.ico.w < 39.4 || r.ico.w > 52 || Math.abs(r.ico.w - r.ico.h) > 0.6) fail(`${t}: значок ${r.ico.w}x${r.ico.h}`); if (r.del.w < 39.4 || r.del.h < 39.4) fail(`${t}: ✕ ${r.del.w}x${r.del.h}`) }
    else if (r.up.w < 39.4 || r.up.h < 39.4 || r.link.w < 39.4) fail(`${t}: кнопки загрузки/ссылки меньше 40`)
    for (const a of r.acts) if (a.w < (mob ? 39.4 : 31) || a.h < (mob ? 39.4 : 31)) fail(`${t}: кнопка действия ${a.w}x${a.h}`)
    if (mob) {
      // на телефоне (10.123): линия 1 — номер + ответ, линия 2 — значок + ✕ слева; действия справа (или ещё ниже, если не влезли)
      if (q.y < r.ans.b - 0.5) fail(`${t}: значок файла не под ответом`)
      if (r.no.y > r.ans.y + r.ans.h) fail(`${t}: номер не на линии ответа`)
      if (Math.abs((r.no.y + r.no.h / 2) - (r.ans.y + r.ans.h / 2)) > 3) fail(`${t}: номер и ответ не на одной линии`)
      if (r.actsBox.y < r.ans.b - 0.5) fail(`${t}: действия не под ответом`)
      if (r.ans.r < r.row.r - 12) fail(`${t}: ответ не занимает остаток (правый край ${r.ans.r} при строке ${r.row.r})`)
    } else {
      if (Math.abs((r.ans.y + r.ans.h / 2) - (r.actsBox.y + r.actsBox.h / 2)) > 3) fail(`${t}: ответ и действия на разных линиях`)
      const free = r.actsBox.x - (r.has ? r.del.r : r.link.r)
      if (r.ans.w < free - 40) fail(`${t}: ответ ${Math.round(r.ans.w)} при свободных ${Math.round(free)}`)
      if (r.ans.w < 0.38 * r.row.w) fail(`${t}: ответ занимает ${Math.round(100 * r.ans.w / r.row.w)}% строки`)
    }
  })
  const hs = m.map(r => r.row.h); if (Math.max(...hs) - Math.min(...hs) > 1) fail(`${tag}: строки разной высоты ${hs.map(Math.round)}`)
  if (!m[0].has || !m[1].has || m[2].has) fail(`${tag}: состояние значков ${m.map(r => r.has)}`)
  if (!m[0].aria?.startsWith('Файл: ') || !m[0].aria.endsWith(LONG)) fail(`${tag}: aria-label «${m[0].aria}»`)
  if (!m[0].tip?.endsWith(LONG)) fail(`${tag}: data-tip «${m[0].tip}»`)
  console.log(`${tag}: ответ ${Math.round(m[0].ans.w)}px, строка ${Math.round(m[0].row.w)}x${Math.round(m[0].row.h)}, шрифт ответа ${m[0].ansFs}`)
  // тултип с именем файла — оверлей при наведении (мышь)
  if (!mob) {
    await page.locator('.mel-track-row').nth(0).locator('.ed-media-ico').hover(); await page.waitForTimeout(200)
    const tip = await page.locator('.ed-tip').evaluate(e => ({ t: e.textContent, pos: getComputedStyle(e).position, r: e.getBoundingClientRect().right })).catch(() => null)
    if (!tip || !tip.t.endsWith(LONG) || tip.pos !== 'fixed' || tip.r > w) fail(`тултип${tag}: ${JSON.stringify(tip)}`)
  }
  await page.mouse.move(0, 0)
  // ссылка: поле открывается на своей строке, не ломает ширину
  await rows.nth(2).locator('.media-link-toggle').click(); await page.waitForTimeout(200)
  const lk = await page.evaluate(() => { const r = document.querySelectorAll('.mel-track-row')[2]; const l = r.querySelector('.ed-media-link').getBoundingClientRect(); const a = r.querySelector('.ed-ans').getBoundingClientRect(); return { lx: l.x, ly: l.y, lr: l.right, ab: a.bottom, scroll: document.documentElement.scrollWidth } })
  if (lk.scroll > w) fail(`ссылка${tag}: горизонтальный скролл`)
  if (lk.ly < lk.ab - 0.5) fail(`ссылка${tag}: поле ссылки наезжает на ответ`)
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-ссылка${tag}: ${i}`) }
  await rows.nth(2).locator('.ed-media-link-row button[aria-label="Закрыть"]').click()
  await page.locator('.mel-track-row').first().scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${OUT}/melody-${w}.png` })
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe${tag}: ${i}`) }
  // варианты: кнопка на месте, панель раскрывается
  await page.getByTestId('ed-vbtn-0-0').click(); await page.waitForTimeout(200)
  if (!(await page.getByTestId('ed-vars-1').count())) fail(`варианты${tag}: панель не раскрылась`)
  await page.getByTestId('ed-vbtn-0-0').click()
  // перенос в тему (RowMenu) и ↑↓
  await rows.nth(0).getByRole('button', { name: /Перенести трек/ }).click(); await page.waitForTimeout(200)
  const items = await page.locator('.ed-menu-pop .ed-mi').count()
  if (items < 1) fail(`перенос${tag}: меню пустое`)
  await page.keyboard.press('Escape'); await page.mouse.click(5, 5)
  await rows.nth(0).getByRole('button', { name: /Трек ниже/ }).click(); await page.waitForTimeout(300)
  const first = await page.locator('.mel-track-row').nth(0).locator('.ed-ans').inputValue()
  if (first !== 'Людмила Гурченко — Пять минут') fail(`↓${tag}: порядок «${first}»`)
  // перетаскивание (только мышь)
  if (!mob) {
    const g = page.locator('.mel-track-row').nth(0).locator('.ed-grip'), tgt = page.locator('.mel-track-row').nth(1)
    await g.dragTo(tgt); await page.waitForTimeout(300)
    const again = await page.locator('.mel-track-row').nth(0).locator('.ed-ans').inputValue()
    if (again !== ANSWER) fail(`drag${tag}: порядок после перетаскивания «${again}»`)
  }
  // ✕ убирает файл, возвращаются кнопки загрузки
  const n0 = await page.locator('.mel-track-row .ed-media-ico').count()
  await page.locator('.mel-track-row .media-del').first().click(); await page.waitForTimeout(500)
  const n1 = await page.locator('.mel-track-row .ed-media-ico').count()
  if (n1 !== n0 - 1) fail(`✕${tag}: значков было ${n0}, стало ${n1}`)
  const saved = (rid().settings?.themes ?? []).flatMap(t => t.tracks).filter(t => t.audio).length
  if (saved !== n1) fail(`✕${tag}: в БД файлов ${saved}, на экране ${n1}`)
  const m2 = (await measure(page, '.mel-track-row')).filter(r => !/остался в хранилище/.test(r.text)); const hs2 = m2.map(r => r.row.h)
  if (Math.max(...hs2) - Math.min(...hs2) > 1) fail(`${tag}: после ✕ строки разной высоты ${hs2.map(Math.round)}`)
  await page.getByRole('button', { name: 'Сохранить темы' }).first().click().catch(() => {}); await page.waitForTimeout(600)
  if (page.errs.length) { fail(`melody${tag}: ошибки ${page.errs.slice(0, 2)}`); page.errs.length = 0 }
  await page.locator('.ed-hd-back').click(); await page.waitForSelector('.ed-round-row')
  // ── «Своя игра» ──
  await mk(page, 'jeopardy', 'Своя')
  await page.locator('[data-add-theme]').click(); await page.waitForTimeout(250)
  await page.locator('[data-add-theme]').click(); await page.waitForTimeout(250)
  const jr = page.locator('.jp-ed-tile')
  await jr.nth(0).locator('.ed-ans').fill(ANSWER)
  await jr.nth(0).locator('input[type=file]').setInputFiles({ name: LONG, mimeType: 'audio/mpeg', buffer: MP3 }); await page.waitForTimeout(700)
  const jm = await measure(page, '.jp-ed-tile')
  jm.forEach((r, i) => {
    const t = `${tag} плитка ${i + 1}`
    if (/twenty|1796|\.mp3/i.test(r.text)) fail(`${t}: виден текст имени файла «${r.text}»`)
    if (r.row.r > w + 0.5) fail(`${t}: шире окна`)
    if (r.has && (r.ico.w < 39.4 || r.ico.w > 52 || r.del.w < 39.4)) fail(`${t}: значок/✕ не 40`)
    if (!mob && !(r.no.x < r.first.x && r.first.x < r.ans.x)) fail(`${t}: порядок значение → файл → ответ нарушен`)
    if (mob && r.first.y < r.ans.b - 0.5) fail(`${t}: значок файла не под ответом`)
    if (r.ansClip && i === 0 && !mob) fail(`${t}: ответ обрезан`)
  })
  const jh = jm.map(r => r.row.h); if (Math.max(...jh) - Math.min(...jh) > 1) fail(`${tag}: плитки разной высоты ${jh.map(Math.round)}`)
  if (!jm[0].has || jm[1].has) fail(`${tag}: плитки: значок только у первой (${jm.map(r => r.has)})`)
  await page.locator('.jp-ed-tile').first().scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${OUT}/jeopardy-${w}.png` })
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-своя${tag}: ${i}`) }
  const jt = (s.db.pack_rounds.filter(r => r.pack_id === packId && /своя/i.test(r.title_lines.join(' '))).pop().settings?.themes ?? [])[0]
  if (!jt?.tiles?.[0]?.audio) fail(`своя${tag}: файл плитки не сохранился сразу`)
  if (page.errs.length) fail(`jeopardy${tag}: ошибки ${page.errs.slice(0, 2)}`)
  await page.context().close()
}
console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); await s.close(); process.exit(bad ? 1 : 0)
