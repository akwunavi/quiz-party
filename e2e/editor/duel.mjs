// Сценарий 10.130: «Дуэль мелодий» в редакторе — раунд, настройки (минимум 20 с), треки, предпросмотр на боевом экране
// usage: OUT=/tmp/ed-duel QP_ED_SCRATCH=/tmp/qp-ed-duel [NB=1] [W=360,390,1366,1920,3840] node e2e/editor/duel.mjs
// Стенд — e2e/editor/stand.mjs (порт 7611, мини-PostgREST в памяти). Перед прогоном: df -h / (диск 100 % → «Page crashed»).
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-duel'; fs.mkdirSync(OUT, { recursive: true })
const WIDTHS = (process.env.W || '360,390,1366,1920').split(',').map(Number)
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const MP3 = Buffer.alloc(64, 1)
const NAME = 'Дуэль'
const roundOf = packId => s.db.pack_rounds.filter(r => r.pack_id === packId && /дуэль/i.test(r.title_lines.join(' '))).pop()
const tracksOf = rid => s.db.pack_questions.filter(q => q.round_id === rid).sort((a, b) => a.position - b.position)
const PHASE = { topic: 'topic', bidding: 'bidding', listen: 'play', answering: 'answer', listen2: 'play', answering2: 'answer', result: 'result' }
const KEYS = Object.keys(PHASE)

const openPack = async page => { await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400) }
const openRound = async page => {
  await page.locator('.ed-round-row', { hasText: new RegExp(NAME, 'i') }).last().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
}
const settingsOpen = page => page.locator('.ed-tb-btn[aria-label="Настройки"]').click()

for (const w of WIDTHS) {
  const h = w >= 3000 ? 2160 : w >= 1900 ? 1080 : w >= 1300 ? 768 : 844
  const mob = w <= 720, tag = `@${w}`
  const page = await s.newPage({ width: w, height: h, touch: mob })
  await openPack(page)
  const packId = s.db.packs[0].id
  s.db.packs[0].theme = 'classic'

  // ── 1. создать раунд «Дуэль мелодий» ──
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption('melody_duel'); await page.locator('.ed-modal input').fill(NAME)
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
  const r0 = roundOf(packId)
  if (!r0) { fail(`создание${tag}: раунда нет в БД`); continue }
  const want = { secondListenSec: 10, maxBidSec: 10, bidMode: 'voice', circles: 1, answerSec: 20, autoJudge: true, judgeParts: 'all' }
  for (const [k, v] of Object.entries(want)) if (r0.settings[k] !== v) fail(`шаблон${tag}: ${k}=${JSON.stringify(r0.settings[k])}, ожидали ${JSON.stringify(v)}`)
  await openRound(page)

  // ── 2. настройки: минимум 20 с объясняется подсказкой, а не молча ──
  await settingsOpen(page); await page.waitForTimeout(250)
  const ans = page.getByTestId('ed-duel-answersec').locator('input')
  await ans.fill('5'); await ans.press('Enter'); await page.waitForTimeout(500)
  const hintTxt = await page.locator('.ui-hint').first().textContent().catch(() => '')
  if (!/минимум 20/.test(hintTxt ?? '')) fail(`20 с${tag}: подсказка «${hintTxt}»`)
  if (roundOf(packId).settings.answerSec !== 20) fail(`20 с${tag}: в БД ${roundOf(packId).settings.answerSec}`)
  if ((await ans.inputValue()) !== '20') fail(`20 с${tag}: в поле «${await ans.inputValue()}»`)
  await ans.fill('45'); await ans.press('Enter'); await page.waitForTimeout(500)
  if (roundOf(packId).settings.answerSec !== 45) fail(`45 с${tag}: в БД ${roundOf(packId).settings.answerSec}`)
  const mb = page.getByTestId('ed-duel-maxbid').locator('input')
  await mb.fill('1'); await mb.press('Enter'); await page.waitForTimeout(400)
  if (roundOf(packId).settings.maxBidSec !== 2) fail(`торг до 1${tag}: в БД ${roundOf(packId).settings.maxBidSec} (должно записаться 2 — меньше торговаться не о чем)`)
  if (!/меньше 2/.test((await page.locator('.ui-hint').first().textContent().catch(() => '')) ?? '')) fail(`торг до 1${tag}: нет подсказки`)
  await mb.fill('8'); await mb.press('Enter'); await page.waitForTimeout(400)
  const ci = page.getByTestId('ed-duel-circles').locator('input')
  await ci.fill('2'); await ci.press('Enter'); await page.waitForTimeout(400)
  await page.locator('.ed-seg button', { hasText: 'С телефонов' }).click(); await page.waitForTimeout(400)
  const st = roundOf(packId).settings
  if (st.maxBidSec !== 8 || st.circles !== 2 || st.bidMode !== 'phones') fail(`настройки${tag}: ${JSON.stringify(st)}`)
  await page.getByTestId('ed-duel-autojudge').click(); await page.waitForTimeout(400)
  if (roundOf(packId).settings.autoJudge !== false) fail(`автопроверка${tag}: не выключилась`)
  await page.getByTestId('ed-duel-autojudge').click(); await page.waitForTimeout(400)
  if (!(await page.getByTestId('ed-duel-judgeparts').count())) fail(`judgeParts${tag}: нет поля`)
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-настройки${tag}: ${i}`) }
  await page.screenshot({ path: `${OUT}/settings-${w}.png` })
  await settingsOpen(page)

  // ── 3. треки: добавить три, заполнить, файлы, варианты ──
  for (let i = 0; i < 3; i++) { await page.locator('.ed-tb-btn[aria-label="Добавить трек"]').click(); await page.waitForTimeout(400) }
  const rid = roundOf(packId).id
  if (tracksOf(rid).length !== 3) fail(`треки${tag}: в БД ${tracksOf(rid).length}`)
  const LONGTOPIC = 'Песня о зиме и трёх единицах, которую знают все'
  const names = [['Зимний вечер', 'Twenty One Pilots — Stressed Out'], [LONGTOPIC, 'Людмила Гурченко — Пять минут'], ['Лето', 'Pink Floyd — Time']]
  for (let i = 0; i < 3; i++) {
    const row = page.getByTestId(`ed-duel-row-${i}`)
    await row.getByTestId(`ed-duel-topic-${i}`).fill(names[i][0]); await row.getByTestId(`ed-duel-topic-${i}`).press('Enter'); await page.waitForTimeout(250)
    await row.getByTestId(`ed-duel-answer-${i}`).fill(names[i][1]); await row.getByTestId(`ed-duel-answer-${i}`).press('Enter'); await page.waitForTimeout(250)
    if (i < 2) { await row.locator('input[type=file]').setInputFiles({ name: `track-${i}-very-long-original-file-name.mp3`, mimeType: 'audio/mpeg', buffer: MP3 }); await page.waitForTimeout(500) }
  }
  const q0 = tracksOf(rid)
  names.forEach(([t, a], i) => {
    if (q0[i].question_text !== t) fail(`тема${tag} #${i + 1}: «${q0[i].question_text}»`)
    if (q0[i].answer.correct !== a || q0[i].answer.display !== a.split('/')[0].trim()) fail(`ответ${tag} #${i + 1}: ${JSON.stringify(q0[i].answer)}`)
    if (i < 2 && !q0[i].media.question?.[0]) fail(`файл${tag} #${i + 1}: не записан`)
  })
  // варианты ответа — тот же компонент, что у мелодии; пишется в answer.accept
  await page.getByTestId('ed-duel-vbtn-0').click(); await page.waitForTimeout(200)
  const vin = page.getByLabel('Новый вариант ответа, трек 1'); await vin.fill('Стрэсд аут'); await vin.press('Enter'); await page.waitForTimeout(500)
  if (JSON.stringify(tracksOf(rid)[0].answer.accept) !== JSON.stringify(['Стрэсд аут'])) fail(`accept${tag}: ${JSON.stringify(tracksOf(rid)[0].answer.accept)}`)
  if (!(await page.getByTestId('ed-vres-1').count())) fail(`варианты${tag}: нет песочницы проверки`)
  await page.getByTestId('ed-duel-vbtn-0').click()

  // ── замеры строк ──
  const m = await page.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
    return [...document.querySelectorAll('.ed-trow-duel')].map(row => {
      const q = c => row.querySelector(c), top = q('.ed-duel-topic'), an = q('.ed-ans'), ico = q('.ed-media-ico'), up = q('.ed-media-add label.ed-ibtn')
      const grip = q('.ed-grip'); const acts = [...row.querySelectorAll('.ed-rowacts button')].map(R)
      return { row: R(row), top: R(top), an: R(an), no: R(q('.ed-no')), first: R(ico ?? up), has: !!ico, grip: grip && getComputedStyle(grip).display !== 'none' ? R(grip) : null, acts, actsBox: R(q('.ed-rowacts')),
        text: row.innerText.replace(/\s+/g, ' ').trim(), aria: ico?.getAttribute('aria-label') ?? null, anFs: parseFloat(getComputedStyle(an).fontSize), anClip: an.scrollWidth > an.clientWidth + 1, topFs: parseFloat(getComputedStyle(top).fontSize),
        anWeight: getComputedStyle(an).fontWeight }
    })
  })
  if (m.length !== 3) fail(`строки${tag}: ${m.length}`)
  m.forEach((r, i) => {
    const t = `${tag} трек ${i + 1}`
    if (/very-long|track-\d|\.mp3/i.test(r.text)) fail(`${t}: в строке виден текст имени файла «${r.text}»`)
    if (r.row.r > w + 0.5) fail(`${t}: строка шире окна`)
    if (r.has && (r.first.w < 39.4 || r.first.w > 52 || Math.abs(r.first.w - r.first.h) > 0.6)) fail(`${t}: значок ${r.first.w}x${r.first.h}`)
    if (!r.has && (r.first.w < 39.4 || r.first.h < 39.4)) fail(`${t}: кнопка загрузки ${r.first.w}x${r.first.h}`)
    for (const a of r.acts.filter(x => x.w > 0)) if (a.w < (mob ? 39.4 : 31) || a.h < (mob ? 39.4 : 31)) fail(`${t}: кнопка действия ${a.w}x${a.h}`)
    if (r.has && !r.aria?.startsWith('Файл: ')) fail(`${t}: aria-label значка «${r.aria}»`)
    if (mob) {
      // линия 1 — номер + тема; линия 2 — ответ на всю ширину; линия 3 — значок слева, действия справа
      if (Math.abs((r.no.y + r.no.h / 2) - (r.top.y + r.top.h / 2)) > 3) fail(`${t}: номер и тема не на одной линии`)
      if (r.an.y < r.top.b - 0.5) fail(`${t}: ответ не под темой`)
      if (r.an.r < r.row.r - 12 || r.an.x > r.row.x + 12) fail(`${t}: ответ не занимает ширину строки (${Math.round(r.an.x)}…${Math.round(r.an.r)} при ${Math.round(r.row.x)}…${Math.round(r.row.r)})`)
      if (r.first.y < r.an.b - 0.5) fail(`${t}: значок не под ответом`)
      if (r.actsBox.y < r.an.b - 0.5) fail(`${t}: действия не под ответом`)
    } else {
      if (r.grip && !(r.grip.x < r.no.x && r.no.x < r.first.x && r.first.x < r.top.x && r.top.x < r.an.x && r.an.r <= r.actsBox.x + 1)) fail(`${t}: порядок ⋮⋮ → № → файл → тема → ответ → действия нарушен`)
      for (const [n, b] of [['тема', r.top], ['ответ', r.an], ['действия', r.actsBox], ['файл', r.first], ['номер', r.no]])
        if (Math.abs((b.y + b.h / 2) - (r.an.y + r.an.h / 2)) > 3) fail(`${t}: ${n} не на одной линии с ответом (центр ${Math.round(b.y + b.h / 2)} против ${Math.round(r.an.y + r.an.h / 2)})`)
      if (r.an.w < r.top.w * 0.9) fail(`${t}: ответ (${Math.round(r.an.w)}) уже темы (${Math.round(r.top.w)}) — главное поле строки`)
      if (r.an.w < 0.3 * r.row.w) fail(`${t}: ответ занимает ${Math.round(100 * r.an.w / r.row.w)}% строки`)
    }
  })
  if (m.length === 3) {
    const hs = m.map(r => r.row.h); if (Math.max(...hs) - Math.min(...hs) > 1) fail(`${tag}: строки разной высоты ${hs.map(Math.round)}`)
    console.log(`${tag}: строка ${Math.round(m[0].row.w)}x${Math.round(m[0].row.h)}, тема ${Math.round(m[0].top.w)}px (${m[0].topFs}px), ответ ${Math.round(m[0].an.w)}px (${m[0].anFs}px, вес ${m[0].anWeight})`)
  }
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-треки${tag}: ${i}`) }
  await page.getByTestId('ed-duel-row-0').scrollIntoViewIfNeeded(); await page.screenshot({ path: `${OUT}/tracks-${w}.png` })

  // ── порядок: ↓ и (мышь) перетаскивание ──
  await page.getByTestId('ed-duel-row-0').getByRole('button', { name: 'Трек ниже' }).click(); await page.waitForTimeout(500)
  if (tracksOf(rid)[0].question_text !== LONGTOPIC) fail(`↓${tag}: порядок ${tracksOf(rid).map(q => q.question_text)}`)
  if (!mob) {
    await page.getByTestId('ed-duel-row-0').locator('.ed-grip').dragTo(page.getByTestId('ed-duel-row-2')); await page.waitForTimeout(700)
    const ord = tracksOf(rid).map(q => q.question_text)
    if (ord[2] !== LONGTOPIC) fail(`drag${tag}: порядок после переноса 0→2: ${ord}`)
    const pos = tracksOf(rid).map(q => q.position); if (new Set(pos).size !== 3) fail(`drag${tag}: позиции ${pos}`)
  }
  // ── проверка пакета и подсказка про нехватку треков (2 круга, 3 трека) ──
  const note = await page.locator('.ed-duel-note').textContent().catch(() => null)
  if (!note || !/Не хватает данных у треков: 1/.test(note) || !/нужно/.test(note)) fail(`подсказка${tag}: «${note}»`)

  // ── 4. предпросмотр на боевом экране: 3 темы × 7 стадий ──
  for (const theme of w === WIDTHS[0] || w >= 1366 ? ['classic', 'potter', 'new_year'] : ['classic']) {
    s.db.packs[0].theme = theme
    await page.reload(); await page.waitForSelector('.ed-page'); await openPack(page); await openRound(page)
    const topic0 = (await page.getByTestId('ed-duel-topic-0').inputValue())
    const logN = s.log.length
    await page.locator('.ed-hd-eye:visible, .ed-tb-btn[aria-label="Просмотр"]:visible').first().click(); await page.waitForSelector('.pv-backdrop'); await page.waitForTimeout(600)
    const stages = await page.locator('.pv-stage').allTextContents()
    if (stages.length !== 7) fail(`предпросмотр${tag}/${theme}: стадий ${stages.length}`)
    for (let k = 0; k < KEYS.length; k++) {
      await page.locator('.pv-stage').nth(k).click(); await page.waitForTimeout(700)
      const r = await page.evaluate(() => {
        const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
        const stage = document.querySelector('.duel-stage'); const cards = [...document.querySelectorAll('.dl-card')]
        return { has: !!stage, phase: stage?.dataset.phase, theme: document.querySelector('.dl-theme')?.textContent, cards: cards.length, stageR: R(stage), cardsR: cards.map(R), dial: R(document.querySelector('.dl-dial')),
          actions: R(document.querySelector('.host-actions')), frozen: !!document.querySelector('.host-actions.pv-actions-frozen'), scroll: document.documentElement.scrollWidth, second: stage?.dataset.second,
          names: cards.map(c => c.querySelector('.dl-nm')?.textContent) }
      })
      const t = `предпросмотр${tag}/${theme}/${KEYS[k]}`
      if (!r.has) { fail(`${t}: нет .duel-stage`); continue }
      if (r.phase !== PHASE[KEYS[k]]) fail(`${t}: data-phase=${r.phase}, ожидали ${PHASE[KEYS[k]]}`)
      if (r.cards !== 2) fail(`${t}: карточек ${r.cards}`)
      if (r.theme !== topic0) fail(`${t}: тема «${r.theme}», ожидали «${topic0}»`)
      if (!r.frozen) fail(`${t}: кнопки не заморожены`)
      if (r.scroll > w) fail(`${t}: горизонтальный скролл ${r.scroll} > ${w}`)
      for (const c of r.cardsR) if (c.x < r.stageR.x - 1 || c.r > r.stageR.r + 1 || c.b > r.stageR.b + 1) fail(`${t}: карточка вне сцены`)
      if (r.cardsR.length === 2 && !(r.cardsR[0].r < r.dial.x && r.dial.r < r.cardsR[1].x)) fail(`${t}: циферблат пересекает карточки`)
      if (KEYS[k] === 'listen2' || KEYS[k] === 'answering2') { if (r.second !== '1') fail(`${t}: data-second=${r.second}`) }
      if (k === 1 || k === 3 || k === 6) await page.screenshot({ path: `${OUT}/pv-${theme}-${KEYS[k]}-${w}.png` })
    }
    const wrote = s.log.slice(logN).filter(x => /game_sessions|answers|teams/.test(x) || /^(POST|PATCH|DELETE) /.test(x))
    if (wrote.length) fail(`предпросмотр${tag}/${theme}: записи в базу: ${wrote.slice(0, 4)}`)
    await page.locator('.pv-close').click(); await page.waitForTimeout(200)
  }
  // ── удаление трека (с подтверждением) ──
  await page.getByTestId('ed-duel-row-0').getByRole('button', { name: 'Удалить трек' }).click(); await page.waitForTimeout(500)
  if (tracksOf(rid).length !== 2) fail(`удаление${tag}: треков ${tracksOf(rid).length}`)
  if (page.errs.length) { fail(`дуэль${tag}: ошибки страницы ${page.errs.slice(0, 2)}`); page.errs.length = 0 }
  // ── плитка раунда на экране пакета ──
  await page.locator('.ed-hd-back').click(); await page.waitForSelector('.ed-round-row')
  const tile = await page.locator('.ed-round-row', { hasText: new RegExp(NAME, 'i') }).last().innerText()
  if (!/Дуэль мелодий/.test(tile) || !/2 трека/.test(tile) || /таймер/.test(tile)) fail(`плитка${tag}: «${tile.replace(/\s+/g, ' ')}»`)
  console.log(`${tag}: плитка «${tile.replace(/\s+/g, ' ').slice(0, 90)}»`)
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-пакет${tag}: ${i}`) }
  await page.context().close()
}
await s.close()
console.log(bad ? `\nНАРУШЕНИЙ: ${bad}` : '\nвсё в порядке')
process.exit(bad ? 1 : 0)
