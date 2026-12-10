// Сценарий 10.139: «Лабиринт» в редакторе — раунд, настройки (границы с подсказкой), треки без темы, предпросмотр на боевом экране
// usage: OUT=/tmp/ed-maze QP_ED_SCRATCH=/tmp/qp-ed-maze [NB=1] [W=360,1366,1920,3840] node e2e/editor/maze.mjs
// Стенд — e2e/editor/stand.mjs (порт 7611, мини-PostgREST в памяти). Перед прогоном: df -h / (диск 100 % → «Page crashed»).
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-maze'; fs.mkdirSync(OUT, { recursive: true })
const WIDTHS = (process.env.W || '360,1366,1920').split(',').map(Number)
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const MP3 = Buffer.alloc(64, 1)
const NAME = 'Лабиринт'
const roundOf = packId => s.db.pack_rounds.filter(r => r.pack_id === packId && /лабиринт/i.test(r.title_lines.join(' ')) && r.mechanic === 'maze').pop()
const tracksOf = rid => s.db.pack_questions.filter(q => q.round_id === rid).sort((a, b) => a.position - b.position)
const PHASE = { preview: 'preview', choose: 'choose', pause: 'pause', listen: 'listen', answering: 'answering', 'verdict-forward': 'verdict', 'verdict-dead': 'verdict', 'verdict-miss': 'verdict', done: 'done' }
const KEYS = Object.keys(PHASE)
const MODAL = new Set(['pause', 'listen', 'answering', 'verdict-forward', 'verdict-dead', 'verdict-miss'])

const openPack = async page => { await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400) }
const openRound = async page => {
  await page.locator('.ed-round-row', { hasText: new RegExp(NAME, 'i') }).last().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
}
const settingsOpen = page => page.locator('.ed-tb-btn[aria-label="Настройки"]').click()
/** подсказка именно ЭТОГО поля (у каждого поля свой `.ui-hint`, прежние живут 8 с) */
const hintOf = (page, id) => page.getByTestId(id).locator('xpath=..').locator('.ui-hint').first().textContent().catch(() => '')
/** ввод в числовую настройку: значение, Enter, ждём запись */
const setNum = async (page, id, v) => { const f = page.getByTestId(id).locator('input'); await f.fill(String(v)); await f.press('Enter'); await page.waitForTimeout(450); return f }

for (const w of WIDTHS) {
  const h = w >= 3000 ? 2160 : w >= 1900 ? 1080 : w >= 1300 ? 768 : 844
  const mob = w <= 720, tag = `@${w}`
  const page = await s.newPage({ width: w, height: h, touch: mob })
  await openPack(page)
  const packId = s.db.packs[0].id
  s.db.packs[0].theme = 'classic'

  // ── 1. создать раунд «Лабиринт» ──
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption('maze'); await page.locator('.ed-modal input').fill(NAME)
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
  const r0 = roundOf(packId)
  if (!r0) { fail(`создание${tag}: раунда нет в БД`); continue }
  const want = { pathLen: 10, pauseSec: 3, previewSec: 20, answerSec: 15, listenMin: 15, listenMax: 30, perCorrect: 0.5, chooseMode: 'voice', autoJudge: true, judgeParts: 'all' }
  for (const [k, v] of Object.entries(want)) if (r0.settings[k] !== v) fail(`шаблон${tag}: ${k}=${JSON.stringify(r0.settings[k])}, ожидали ${JSON.stringify(v)}`)
  if (JSON.stringify(r0.settings.placePoints) !== '[5,3,2]') fail(`шаблон${tag}: placePoints=${JSON.stringify(r0.settings.placePoints)}`)
  await openRound(page)

  // ── 2. настройки: границы объясняются подсказкой, а не молча ──
  await settingsOpen(page); await page.waitForTimeout(250)
  let f = await setNum(page, 'ed-maze-answersec', 5)
  if (!/от 10 до 60/.test((await hintOf(page, 'ed-maze-answersec')) ?? '')) fail(`ответ 5${tag}: подсказка «${await hintOf(page, 'ed-maze-answersec')}»`)
  if (roundOf(packId).settings.answerSec !== 10) fail(`ответ 5${tag}: в БД ${roundOf(packId).settings.answerSec} (ждали 10)`)
  if ((await f.inputValue()) !== '10') fail(`ответ 5${tag}: в поле «${await f.inputValue()}»`)
  await setNum(page, 'ed-maze-answersec', 45)
  if (roundOf(packId).settings.answerSec !== 45) fail(`ответ 45${tag}: в БД ${roundOf(packId).settings.answerSec}`)
  await setNum(page, 'ed-maze-pathlen', 2)
  if (roundOf(packId).settings.pathLen !== 3 || !/не меньше 3/.test((await hintOf(page, 'ed-maze-pathlen')) ?? '')) fail(`путь 2${tag}: ${roundOf(packId).settings.pathLen} / «${await hintOf(page, 'ed-maze-pathlen')}»`)
  await setNum(page, 'ed-maze-pathlen', 31)
  if (roundOf(packId).settings.pathLen !== 30 || !/не больше 30/.test((await hintOf(page, 'ed-maze-pathlen')) ?? '')) fail(`путь 31${tag}: ${roundOf(packId).settings.pathLen}`)
  await setNum(page, 'ed-maze-pathlen', 4)
  if (roundOf(packId).settings.pathLen !== 4) fail(`путь 4${tag}: ${roundOf(packId).settings.pathLen}`)
  f = await setNum(page, 'ed-maze-listenmin', 40)
  if (roundOf(packId).settings.listenMin !== 15 || !/не может быть больше верхней/.test((await hintOf(page, 'ed-maze-listenmin')) ?? '')) fail(`от 40${tag}: ${roundOf(packId).settings.listenMin} / «${await hintOf(page, 'ed-maze-listenmin')}»`)
  if ((await f.inputValue()) !== '15') fail(`от 40${tag}: в поле «${await f.inputValue()}»`)
  await setNum(page, 'ed-maze-listenmax', 40)
  if (roundOf(packId).settings.listenMax !== 40) fail(`до 40${tag}: ${roundOf(packId).settings.listenMax}`)
  await setNum(page, 'ed-maze-listenmin', 40)
  if (roundOf(packId).settings.listenMin !== 40) fail(`от 40 после до 40${tag}: ${roundOf(packId).settings.listenMin}`)
  await setNum(page, 'ed-maze-listenmin', 20); await setNum(page, 'ed-maze-listenmax', 25)
  await setNum(page, 'ed-maze-pause', 11)
  if (roundOf(packId).settings.pauseSec !== 10) fail(`пауза 11${tag}: ${roundOf(packId).settings.pauseSec}`)
  await setNum(page, 'ed-maze-pause', 2)
  await setNum(page, 'ed-maze-preview', 0)
  if (roundOf(packId).settings.previewSec !== 0) fail(`показ 0${tag}: ${roundOf(packId).settings.previewSec}`)
  await setNum(page, 'ed-maze-preview', 20)
  await setNum(page, 'ed-maze-percorrect', '1,5')
  if (roundOf(packId).settings.perCorrect !== 1.5) fail(`за верный 1,5${tag}: ${roundOf(packId).settings.perCorrect}`)
  await setNum(page, 'ed-maze-percorrect', 0.5)
  await setNum(page, 'ed-maze-place1', 6); await setNum(page, 'ed-maze-place2', '3,5')
  if (JSON.stringify(roundOf(packId).settings.placePoints) !== '[6,3.5,2]') fail(`места${tag}: ${JSON.stringify(roundOf(packId).settings.placePoints)}`)
  await page.locator('.ed-seg button', { hasText: 'С телефона' }).click(); await page.waitForTimeout(400)
  if (roundOf(packId).settings.chooseMode !== 'phones') fail(`выбор с телефона${tag}: ${roundOf(packId).settings.chooseMode}`)
  await page.getByTestId('ed-maze-autojudge').click(); await page.waitForTimeout(400)
  if (roundOf(packId).settings.autoJudge !== false) fail(`автопроверка${tag}: не выключилась`)
  await page.getByTestId('ed-maze-autojudge').click(); await page.waitForTimeout(400)
  if (!(await page.getByTestId('ed-maze-judgeparts').count())) fail(`judgeParts${tag}: нет поля`)
  { const m = await page.evaluate(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
      return { fields: [...document.querySelectorAll('.ed-grp .ed-fld')].map(e => ({ r: R(e), t: e.querySelector('.ed-l-t')?.textContent })), n: document.querySelectorAll('[data-testid^="ed-maze-"] input').length,
        scroll: document.documentElement.scrollWidth } })
    if (m.scroll > w) fail(`настройки${tag}: горизонтальный скролл ${m.scroll}`)
    for (const x of m.fields) if (x.r.r > w + 0.5 || x.r.x < -0.5) fail(`настройки${tag}: поле «${x.t}» вне окна`)
    console.log(`${tag}: настроек-полей ${m.fields.length}, числовых ${m.n}`) }
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-настройки${tag}: ${i}`) }
  await page.screenshot({ path: `${OUT}/settings-${w}.png` })
  await settingsOpen(page)

  // ── 3. треки: добавить три, заполнить, файлы, варианты ──
  for (let i = 0; i < 3; i++) { await page.locator('.ed-tb-btn[aria-label="Добавить трек"]').click(); await page.waitForTimeout(400) }
  const rid = roundOf(packId).id
  if (tracksOf(rid).length !== 3) fail(`треки${tag}: в БД ${tracksOf(rid).length}`)
  const names = ['Twenty One Pilots — Stressed Out', 'Людмила Гурченко — Пять минут (из фильма «Карнавальная ночь», 1956 год)', 'Pink Floyd — Time']
  for (let i = 0; i < 3; i++) {
    const row = page.getByTestId(`ed-maze-row-${i}`)
    if (await row.locator('.ed-duel-topic').count()) fail(`строка${tag} #${i + 1}: есть поле темы`)
    await row.getByTestId(`ed-maze-answer-${i}`).fill(names[i]); await row.getByTestId(`ed-maze-answer-${i}`).press('Enter'); await page.waitForTimeout(250)
    if (i < 2) { await row.locator('input[type=file]').setInputFiles({ name: `track-${i}-very-long-original-file-name.mp3`, mimeType: 'audio/mpeg', buffer: MP3 }); await page.waitForTimeout(500) }
  }
  const q0 = tracksOf(rid)
  names.forEach((a, i) => {
    if (q0[i].answer.correct !== a || q0[i].answer.display !== a) fail(`ответ${tag} #${i + 1}: ${JSON.stringify(q0[i].answer)}`)
    if (q0[i].question_text) fail(`тема${tag} #${i + 1}: записана тема «${q0[i].question_text}»`)
    if (i < 2 && !q0[i].media.question?.[0]) fail(`файл${tag} #${i + 1}: не записан`)
  })
  await page.getByTestId('ed-maze-vbtn-0').click(); await page.waitForTimeout(200)
  const vin = page.getByLabel('Новый вариант ответа, трек 1'); await vin.fill('Стрэсд аут'); await vin.press('Enter'); await page.waitForTimeout(500)
  if (JSON.stringify(tracksOf(rid)[0].answer.accept) !== JSON.stringify(['Стрэсд аут'])) fail(`accept${tag}: ${JSON.stringify(tracksOf(rid)[0].answer.accept)}`)
  if (!(await page.getByTestId('ed-vres-1').count())) fail(`варианты${tag}: нет песочницы проверки`)
  await page.getByTestId('ed-maze-vbtn-0').click()

  // ── замеры строк ──
  const m = await page.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
    return [...document.querySelectorAll('.ed-trow-maze')].map(row => {
      const q = c => row.querySelector(c), an = q('.ed-ans'), ico = q('.ed-media-ico'), up = q('.ed-media-add label.ed-ibtn')
      const grip = q('.ed-grip'); const acts = [...row.querySelectorAll('.ed-rowacts button')].map(R)
      return { row: R(row), an: R(an), no: R(q('.ed-no')), first: R(ico ?? up), has: !!ico, grip: grip && getComputedStyle(grip).display !== 'none' ? R(grip) : null, acts, actsBox: R(q('.ed-rowacts')),
        text: row.innerText.replace(/\s+/g, ' ').trim(), aria: ico?.getAttribute('aria-label') ?? null, anFs: parseFloat(getComputedStyle(an).fontSize), anWeight: getComputedStyle(an).fontWeight }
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
      // линия 1 — номер + ответ; линия 2 — значок файла слева, действия справа
      if (Math.abs((r.no.y + r.no.h / 2) - (r.an.y + r.an.h / 2)) > 3) fail(`${t}: номер и ответ не на одной линии`)
      if (r.an.r < r.row.r - 12) fail(`${t}: ответ не тянется до края строки (${Math.round(r.an.r)} при ${Math.round(r.row.r)})`)
      if (r.first.y < r.an.b - 0.5) fail(`${t}: значок не под ответом`)
      if (r.actsBox.y < r.an.b - 0.5) fail(`${t}: действия не под ответом`)
    } else {
      if (r.grip && !(r.grip.x < r.no.x && r.no.x < r.first.x && r.first.x < r.an.x && r.an.r <= r.actsBox.x + 1)) fail(`${t}: порядок ⋮⋮ → № → файл → ответ → действия нарушен`)
      for (const [n, b] of [['действия', r.actsBox], ['файл', r.first], ['номер', r.no]])
        if (Math.abs((b.y + b.h / 2) - (r.an.y + r.an.h / 2)) > 3) fail(`${t}: ${n} не на одной линии с ответом (центр ${Math.round(b.y + b.h / 2)} против ${Math.round(r.an.y + r.an.h / 2)})`)
      if (r.an.w < 0.4 * r.row.w) fail(`${t}: ответ занимает ${Math.round(100 * r.an.w / r.row.w)}% строки (главное поле, темы нет)`)
    }
  })
  if (m.length === 3) {
    const hs = m.map(r => r.row.h); if (Math.max(...hs) - Math.min(...hs) > 1) fail(`${tag}: строки разной высоты ${hs.map(Math.round)}`)
    console.log(`${tag}: строка ${Math.round(m[0].row.w)}x${Math.round(m[0].row.h)}, ответ ${Math.round(m[0].an.w)}px (${m[0].anFs}px, вес ${m[0].anWeight}) = ${Math.round(100 * m[0].an.w / m[0].row.w)}% строки`)
  }
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-треки${tag}: ${i}`) }
  await page.getByTestId('ed-maze-row-0').scrollIntoViewIfNeeded(); await page.screenshot({ path: `${OUT}/tracks-${w}.png` })

  // ── порядок: ↓ и (мышь) перетаскивание ──
  await page.getByTestId('ed-maze-row-0').getByRole('button', { name: 'Трек ниже' }).click(); await page.waitForTimeout(500)
  if (tracksOf(rid)[0].answer.correct !== names[1]) fail(`↓${tag}: порядок ${tracksOf(rid).map(q => q.answer.correct)}`)
  if (!mob) {
    await page.getByTestId('ed-maze-row-0').locator('.ed-grip').dragTo(page.getByTestId('ed-maze-row-2')); await page.waitForTimeout(700)
    const ord = tracksOf(rid).map(q => q.answer.correct)
    if (ord[2] !== names[1]) fail(`drag${tag}: порядок после переноса 0→2: ${ord}`)
    const pos = tracksOf(rid).map(q => q.position); if (new Set(pos).size !== 3) fail(`drag${tag}: позиции ${pos}`)
  }
  // ── проверка пакета: нехватка треков (путь 4 → нужно ≥ 12) и трек без файла ──
  const note = await page.getByTestId('ed-maze-note').textContent().catch(() => null)
  if (!note || !/Не хватает данных у треков: 1/.test(note) || !/нужно минимум 12/.test(note)) fail(`подсказка${tag}: «${note}»`)

  // ── 4. предпросмотр на боевом экране: 3 темы × 9 стадий ──
  for (const theme of w === WIDTHS[0] || w >= 1366 ? ['classic', 'potter', 'new_year'] : ['classic']) {
    s.db.packs[0].theme = theme
    await page.reload(); await page.waitForSelector('.ed-page'); await openPack(page); await openRound(page)
    const logN = s.log.length
    await page.locator('.ed-hd-eye:visible, .ed-tb-btn[aria-label="Просмотр"]:visible').first().click(); await page.waitForSelector('.pv-backdrop'); await page.waitForTimeout(900)
    const stages = await page.locator('.pv-stage').allTextContents()
    if (stages.length !== 9) fail(`предпросмотр${tag}/${theme}: стадий ${stages.length}`)
    for (let k = 0; k < KEYS.length; k++) {
      await page.locator('.pv-stage').nth(k).click(); await page.waitForTimeout(KEYS[k].startsWith('verdict') ? 450 : 800)
      const r = await page.evaluate(() => {
        const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
        const stage = document.querySelector('.mz-stage'); const cards = [...document.querySelectorAll('.mz-tc')]
        const modal = document.querySelector('.mz-modal')
        return { has: !!stage, phase: stage?.dataset.phase, mode: stage?.dataset.mode, cards: cards.length, stageR: R(stage), cardsR: cards.map(R),
          modal: !!modal, modalR: R(modal), modalIn: !!document.querySelector('.pv-backdrop .mz-overlay'), vw: innerWidth, vh: innerHeight, beacons: document.querySelectorAll('.mz-beacon').length, prev: !!document.querySelector('.mz-prev'),
          canvas: [...document.querySelectorAll('.mz-stage canvas')].length, actions: R(document.querySelector('.host-actions')),
          frozen: !!document.querySelector('.host-actions.pv-actions-frozen'), scroll: document.documentElement.scrollWidth,
          names: cards.map(c => c.querySelector('.mz-nm')?.textContent), pts: cards.map(c => c.querySelector('.mz-pts')?.textContent) }
      })
      const t = `предпросмотр${tag}/${theme}/${KEYS[k]}`
      if (!r.has) { fail(`${t}: нет .mz-stage`); continue }
      if (r.phase !== PHASE[KEYS[k]]) fail(`${t}: data-phase=${r.phase}, ожидали ${PHASE[KEYS[k]]}`)
      if (r.cards !== 3) fail(`${t}: карточек ${r.cards}`)
      if (!r.frozen && r.actions) fail(`${t}: кнопки не заморожены`)
      if (r.scroll > w) fail(`${t}: горизонтальный скролл ${r.scroll} > ${w}`)
      if (r.modal !== MODAL.has(KEYS[k])) fail(`${t}: модалка ${r.modal}, ожидали ${MODAL.has(KEYS[k])}`)
      if (r.modal) {
        // окно живёт ВНУТРИ .pv-backdrop (иначе оно под ним: z-index 120 против 60) и целиком в окне браузера, по центру по горизонтали
        if (!r.modalIn) fail(`${t}: модалка не внутри .pv-backdrop (скрыта за предпросмотром)`)
        const mr = r.modalR
        if (mr.x < -0.5 || mr.r > r.vw + 0.5 || mr.y < -0.5 || mr.b > r.vh + 0.5) fail(`${t}: модалка вне окна (${Math.round(mr.x)}…${Math.round(mr.r)} × ${Math.round(mr.y)}…${Math.round(mr.b)} при ${r.vw}x${r.vh})`)
        if (Math.abs((mr.x + mr.r) / 2 - r.vw / 2) > 4) fail(`${t}: модалка не по центру (${Math.round((mr.x + mr.r) / 2)} при ${r.vw / 2})`)
      }
      if (KEYS[k] === 'preview' && !r.prev) fail(`${t}: нет кольца показа карты`)
      if (KEYS[k] === 'choose' && r.beacons < 2) fail(`${t}: маяков ${r.beacons}`)
      if (KEYS[k] === 'done') { const first = r.pts.map(x => parseFloat(String(x).replace(',', '.'))); if (!(first[0] > first[1])) fail(`${t}: очки ${r.pts}`) }
      for (const c of r.cardsR) if (c.x < r.stageR.x - 1 || c.r > r.stageR.r + 1 || c.b > r.stageR.b + 1) fail(`${t}: карточка вне сцены`)
      if (r.cardsR.length === 3) {
        const ys = r.cardsR.map(c => c.y); if (Math.max(...ys) - Math.min(...ys) > 1) fail(`${t}: карточки не на одной оси ${ys.map(Math.round)}`)
      }
      if (r.stageR.w < 0.5 * w) fail(`${t}: сцена ${Math.round(r.stageR.w)} при окне ${w}`)
      if (k === 0 || k === 2 || k === 5 || k === 8) await page.screenshot({ path: `${OUT}/pv-${theme}-${KEYS[k]}-${w}.png` })
    }
    const wrote = s.log.slice(logN).filter(x => /^(POST|PATCH|DELETE|PUT) /.test(x))
    if (wrote.length) fail(`предпросмотр${tag}/${theme}: записи в базу: ${wrote.slice(0, 4)}`)
    console.log(`${tag}/${theme}: записей за предпросмотр ${wrote.length}, запросов всего ${s.log.length - logN}`)
    await page.locator('.pv-close').click(); await page.waitForTimeout(200)
  }
  // ── удаление трека (с подтверждением) ──
  await page.getByTestId('ed-maze-row-0').getByRole('button', { name: 'Удалить трек' }).click(); await page.waitForTimeout(500)
  if (tracksOf(rid).length !== 2) fail(`удаление${tag}: треков ${tracksOf(rid).length}`)
  if (page.errs.length) { fail(`лабиринт${tag}: ошибки страницы ${page.errs.slice(0, 2)}`); page.errs.length = 0 }
  // ── плитка раунда на экране пакета ──
  await page.locator('.ed-hd-back').click(); await page.waitForSelector('.ed-round-row')
  const tile = await page.locator('.ed-round-row', { hasText: new RegExp(NAME, 'i') }).last().innerText()
  if (!/Лабиринт/.test(tile) || !/2 трека/.test(tile) || /таймер/.test(tile)) fail(`плитка${tag}: «${tile.replace(/\s+/g, ' ')}»`)
  console.log(`${tag}: плитка «${tile.replace(/\s+/g, ' ').slice(0, 110)}»`)
  { const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe-пакет${tag}: ${i}`) }
  await page.context().close()
}
await s.close()
console.log(bad ? `\nНАРУШЕНИЙ: ${bad}` : '\nвсё в порядке')
process.exit(bad ? 1 : 0)
