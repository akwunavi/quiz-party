// Сценарий этапа Б2 (10.113): «Угадай мелодию» — автопроверка ответов: галочка, часть ответа, «варианты» у трека, подсказки, песочница
// usage: OUT=/tmp/ed-out6 QP_ED_SCRATCH=/tmp/qp-ed6 [NB=1] node e2e/editor/stage6.mjs
import { start } from './stand.mjs'
import { PROBE } from './probe.mjs'
import fs from 'node:fs'
const OUT = process.env.OUT || '/tmp/ed-out6'; fs.mkdirSync(OUT, { recursive: true })
const s = await start({ noBuild: !!process.env.NB, scratch: process.env.QP_ED_SCRATCH })
let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
const mk = async (page, m, name) => {
  await page.locator('.ed-tb-btn[aria-label="Добавить раунд"]').click(); await page.waitForSelector('.ed-modal')
  await page.locator('.ed-modal select').selectOption(m); await page.locator('.ed-modal input').fill(name)
  await page.getByRole('button', { name: 'Создать' }).click(); await page.waitForTimeout(500)
  await page.locator('.ed-round-row', { hasText: new RegExp(name, 'i') }).last().click(); await page.waitForSelector('.ed-hd-round'); await page.waitForTimeout(300)
}
for (const [w, h] of [[360, 780], [390, 844], [1280, 800], [1440, 900], [1920, 1080], [3840, 2160]]) {
  const page = await s.newPage({ width: w, height: h })
  const tag = `@${w}`
  await page.getByRole('button', { name: /Открыть/ }).first().click(); await page.waitForSelector('.ed-tb'); await page.waitForTimeout(400)
  const packId = s.db.packs[0].id
  await mk(page, 'melody', 'Авто')
  const rnd = () => s.db.pack_rounds.filter(r => r.pack_id === packId && /авто/i.test(r.title_lines.join(' '))).pop()
  await page.locator('[data-add-theme]').click(); await page.waitForTimeout(300)
  await page.locator('.mel-track-row input:not([type=file])').first().fill('Людмила Гурченко')
  // ── настройки раунда: галочка и «часть ответа» ──
  await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForTimeout(250)
  const chk = page.getByTestId('ed-autojudge')
  if (await chk.isChecked()) fail(`autoJudge${tag}: по умолчанию должна быть выключена`)
  if (await page.getByTestId('ed-judgeparts').count()) fail(`judgeParts${tag}: выбор части виден при выключенной автопроверке`)
  await chk.click(); await page.waitForTimeout(700)
  if (rnd().settings?.autoJudge !== true) fail(`autoJudge${tag}: не записалась в БД ${JSON.stringify(rnd().settings).slice(0, 100)}`)
  const sel = page.getByTestId('ed-judgeparts')
  if (!(await sel.count())) fail(`judgeParts${tag}: после включения выбор не появился`)
  else {
    if ((await sel.inputValue()) !== 'all') fail(`judgeParts${tag}: по умолчанию должно быть «целиком» (all)`)
    await sel.selectOption('any'); await page.waitForTimeout(500)
    if (rnd().settings?.judgeParts !== 'any') fail(`judgeParts${tag}: 'any' не записалась`)
    await sel.selectOption('all'); await page.waitForTimeout(500)
  }
  await page.getByTestId('ed-autojudge').scrollIntoViewIfNeeded(); await page.screenshot({ path: `${OUT}/settings-${w}.png` })
  { const pr0 = await page.evaluate(`${PROBE}(${w})`); for (const i of pr0.issues) fail(`probe-настройки${tag}: ${i}`) }
  await page.locator('.ed-tb-btn[aria-label="Настройки"]').click(); await page.waitForTimeout(200)
  // ── строка трека: кнопка «варианты» ──
  const vb = page.getByTestId('ed-vbtn-0-0')
  const bb = await vb.boundingBox()
  if (!bb || bb.width < (w <= 720 ? 40 : 30) || bb.height < (w <= 720 ? 40 : 30)) fail(`vbtn${tag}: размер ${bb && Math.round(bb.width)}x${bb && Math.round(bb.height)}`)
  await vb.click(); await page.waitForTimeout(250)
  const panel = page.getByTestId('ed-vars-1')
  if (!(await panel.count())) fail(`панель${tag}: не раскрылась`)
  // подсказки: «Гурченко · фамилия»
  const sug = page.locator('.ed-vsug', { hasText: 'Гурченко' }).first()
  if (!(await sug.count())) fail(`подсказки${tag}: нет «Гурченко»`)
  else { await sug.click(); await page.waitForTimeout(200) }
  const chips = await page.locator('.ed-vchip').allInnerTexts()
  if (!chips.some(c => /Гурченко/.test(c))) fail(`чип${tag}: «Гурченко» не добавился ${JSON.stringify(chips)}`)
  // ручной ввод + Enter, дубль не добавляется
  const add = page.locator('.ed-vadd input'); await add.fill('Л. Гурченко'); await add.press('Enter'); await page.waitForTimeout(150)
  await add.fill('гурченко'); await add.press('Enter'); await page.waitForTimeout(150)
  if (!(await page.getByText('Такой вариант уже есть').count())) fail(`дубль${tag}: нет сообщения`)
  if ((await page.locator('.ed-vchip').count()) !== 2) fail(`чипы${tag}: ждали 2, есть ${await page.locator('.ed-vchip').count()}`)
  const badge = await page.locator('.ed-ib-n').first().innerText().catch(() => '')
  if (badge !== '2') fail(`бейдж${tag}: «${badge}», ждали 2`)
  // песочница
  const verdict = async txt => { await page.locator('.ed-vtest input').fill(txt); await page.waitForTimeout(120); return (await page.getByTestId('ed-vres-1').innerText()).replace(/\s+/g, ' ') }
  const cases = [['Гурченко', /верно/], ['людмила гурченко', /верно/], ['Людмила', /сомнительно/], ['Битлз', /мимо/]]
  for (const [t, re] of cases) { const v = await verdict(t); if (!re.test(v)) fail(`песочница${tag}: «${t}» → «${v}»`) }
  if ((await verdict('Битлз')).includes('Гурченко')) fail(`песочница${tag}: причина цитирует ответ`)
  await page.locator('.ed-vtest input').fill('Людмила')
  // «?» (10.119): всплывающая, не двигает следующий блок
  const nextTop0 = await page.locator('.ed-vars-h').evaluate(e => e.nextElementSibling?.getBoundingClientRect().top ?? null)
  await page.locator('.ed-vars-h .ed-help').click(); await page.waitForTimeout(150)
  const pop = await page.locator('.ed-pop').evaluate(e => ({ pos: getComputedStyle(e).position, r: e.getBoundingClientRect().right }))
  const nextTop1 = await page.locator('.ed-vars-h').evaluate(e => e.nextElementSibling?.getBoundingClientRect().top ?? null)
  if (pop.pos !== 'fixed') fail(`«?»${tag}: position ${pop.pos}`)
  if (nextTop0 != null && Math.abs(nextTop1 - nextTop0) > 0.5) fail(`«?»${tag}: сдвинул следующий блок (${nextTop0} → ${nextTop1})`)
  await page.locator('.ed-vars-h .ed-help').click()
  // замеры: тач-цели, один ряд подсказок, пересечения, ширина
  const m = await page.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
    const o = { x: [...document.querySelectorAll('.ed-vx')].filter(vis).map(R), plus: [...document.querySelectorAll('.ed-vplus')].filter(vis).map(R),
      sug: [...document.querySelectorAll('.ed-vsug')].filter(vis).map(e => {
        const b = e.querySelector('b'), i = e.querySelector('i'); const rb = document.createRange(); rb.selectNodeContents(b); const ri = document.createRange(); ri.selectNodeContents(i)
        return { h: e.getBoundingClientRect().height, one: Math.abs(rb.getBoundingClientRect().bottom - ri.getBoundingClientRect().bottom), tall: rb.getClientRects().length }
      }),
      vars: R(document.querySelector('.ed-vars')), chips: [...document.querySelectorAll('.ed-vchip')].map(R), inputs: [...document.querySelectorAll('.ed-vars input')].filter(vis).map(R) }
    return o
  })
  const touch = w <= 720 ? 40 : 28
  for (const x of m.x) if (x.w < touch - 0.5 || x.h < touch - 0.5) fail(`✕${tag}: ${Math.round(x.w)}x${Math.round(x.h)}`)
  for (const x of m.plus) if (x.w < touch - 0.5 || x.h < touch - 0.5) fail(`＋${tag}: ${Math.round(x.w)}x${Math.round(x.h)}`)
  for (const x of m.sug) { if (w <= 720 && x.h < 39.5) fail(`подсказка${tag}: высота ${x.h}`); if (x.one > 1.5) fail(`подсказка${tag}: слово и метка на разных базовых линиях (${x.one})`); if (x.tall > 1) fail(`подсказка${tag}: слово в несколько строк`) }
  for (const x of m.inputs) if (w <= 720 && x.h < 39.5) fail(`поле${tag}: высота ${x.h}`)
  if (m.vars.r > w + 0.5 || m.vars.x < -0.5) fail(`панель${tag}: вышла за окно ${Math.round(m.vars.x)}…${Math.round(m.vars.r)}`)
  for (let a = 0; a < m.chips.length; a++) for (let b2 = a + 1; b2 < m.chips.length; b2++) { const p = m.chips[a], q = m.chips[b2]; if (p.x < q.r - 0.5 && q.x < p.r - 0.5 && p.y < q.b - 0.5 && q.y < p.b - 0.5) fail(`чипы${tag}: пересекаются`) }
  const pr = await page.evaluate(`${PROBE}(${w})`); for (const i of pr.issues) fail(`probe${tag}: ${i}`)
  await page.screenshot({ path: `${OUT}/vars-${w}.png` })
  // ── сохранение ──
  await page.getByRole('button', { name: 'Сохранить темы' }).first().click(); await page.waitForTimeout(700)
  const tr = rnd().settings?.themes?.[0]?.tracks?.[0]
  if (!tr || JSON.stringify(tr.accept) !== JSON.stringify(['Гурченко', 'Л. Гурченко'])) fail(`сохранение${tag}: accept в БД ${JSON.stringify(tr)}`)
  if (rnd().settings?.autoJudge !== true) fail(`сохранение${tag}: «Сохранить темы» затёрло autoJudge`)
  // ✕ убирает вариант, пустой список → поле accept исчезает
  await page.locator('.ed-vx').first().click(); await page.locator('.ed-vx').first().click(); await page.waitForTimeout(150)
  await page.getByRole('button', { name: 'Сохранить темы' }).first().click(); await page.waitForTimeout(700)
  const tr2 = rnd().settings?.themes?.[0]?.tracks?.[0]
  if (!tr2 || 'accept' in tr2) fail(`очистка${tag}: accept остался ${JSON.stringify(tr2)}`)
  // «Проверить пакет» видит замечание про тире? (одно слово — без замечаний автопроверки)
  if (page.errs.length) { fail(`ошибки страницы${tag}: ${page.errs.slice(0, 2)}`); page.errs.length = 0 }
  await page.context().close()
}
console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); await s.close(); process.exit(bad ? 1 : 0)
