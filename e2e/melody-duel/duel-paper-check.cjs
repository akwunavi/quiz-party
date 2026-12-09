// ═══ «Дуэль мелодий» на БУМАГЕ (этап 7, HANDOFF §3hd): проектор + пульт, всё вслух, ✓/✗ ведущего, «всё-таки верно» без строки ответа ═══
// usage: QP_BOOK_THEME=classic QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/melody-duel/duel-paper-check.cjs [--no-build]
'use strict'
process.env.QP_DUEL = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2)
const OUT = path.resolve(process.env.OUT || 'duel-paper-out'); fs.mkdirSync(OUT, { recursive: true })
const NAMES = ['Мандарины и шампанское', 'Снежный барс', 'Ёлочки']
async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi } = await import('../book/scenes.mjs')
  const { PACK_PAPER } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlP = `${ORIGIN}/quiz-party/#/?room=stand`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const sess = async () => (await api.call('/api/session')).melody?.duel
  const waitFor = async (fn, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(300) } return null }
  const stage = s => waitFor(async () => { const d = await sess(); return d && d.stage === s ? d : null }, 30000)
  await api.reset(); const ts = await api.teams(2, NAMES)
  await api.session({ pack_id: PACK_PAPER, phase: 'question', round_number: 15, question_index: 0, timer_started_at: null, reveal: false, melody: {} })
  const pin = p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }
  const errs = []
  const cp = await b.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block' }); await cp.addInitScript(pin, PIN)
  const proj = await cp.newPage(); proj.on('pageerror', e => errs.push('проектор: ' + e.message)); await proj.goto(urlP)
  const W = +(process.env.ADM_W || 390)
  const ca = await b.newContext({ viewport: { width: W, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true }); await ca.addInitScript(pin, PIN)
  const adm = await ca.newPage(); adm.on('pageerror', e => errs.push('пульт: ' + e.message)); await adm.goto(urlA)
  const tid = id => adm.locator(`[data-testid=${id}]`).first()
  const hscroll = async tag => { const h = await adm.evaluate(w => document.documentElement.scrollWidth - w, W); if (h > 0) fail(`${tag}: горизонтальная прокрутка ${h}`) }
  await adm.waitForSelector('[data-testid=duel-main][data-kind=start]', { timeout: 20000 }).catch(() => fail('нет «Стартуем»'))
  await tid('duel-main').click(); await stage('topic')
  await adm.waitForSelector('[data-testid=duel-settings]')
  if (await adm.locator('[data-testid=duel-mode-phones]').count()) fail('в paper есть переключатель «с телефонов»')
  await adm.screenshot({ path: path.join(OUT, `${THEME}-paper-topic-${W}.png`), fullPage: true }); await hscroll('тема')
  await tid('duel-main').click(); const bid = await stage('bidding')
  await adm.waitForSelector('.dla-bid[data-sec="3"]'); await adm.locator('.dla-bid[data-sec="2"]').click()
  await waitFor(async () => (await sess()).bids.length === 1, 6000)
  await adm.getByText(/^Пас за/).click()
  const ans = await stage('answering'); console.log('  торг вслух → answering, дедлайн через', Math.round((new Date(ans.deadline) - Date.now()) / 1000), 'с')
  const panel = await tid('duel-answer').textContent(); if (/виден только вам|«/.test(panel)) fail('в paper панель ответа с телефонной подписью: ' + panel)
  await adm.screenshot({ path: path.join(OUT, `${THEME}-paper-answer-${W}.png`), fullPage: true }); await hscroll('ответ')
  await proj.screenshot({ path: path.join(OUT, `${THEME}-paper-projector-answer.png`) })
  // время вышло — автопаса на бумаге быть не должно
  await sleep(Math.max(0, new Date(ans.deadline) - Date.now()) + 6500)
  const still = await sess(); console.log('  после дедлайна +6,5 с:', still.stage); if (still.stage !== 'answering') fail('paper: автопас закрыл ход, стадия ' + still.stage)
  await tid('duel-no').click(); const l2 = await stage('listen2'); if (!l2) fail('✗ вслух не передал ход')
  await stage('answering2'); await tid('duel-no').click(); const res = await stage('result')
  const rows0 = (await api.call('/api/answers')).filter?.(a => /^q-duel-15-0$/.test(a.question_ref)) ?? []
  console.log('  оба ✗ → result; строк ответа:', rows0.length); if (rows0.length) fail('✗ вслух создал строки ответа')
  await adm.waitForSelector('[data-testid=duel-override] button', { timeout: 8000 }).catch(() => fail('нет «Всё-таки верно» без строки ответа'))
  await adm.screenshot({ path: path.join(OUT, `${THEME}-paper-result-${W}.png`), fullPage: true }); await hscroll('разбор')
  const nOver = await adm.locator('[data-testid=duel-override] button').count(); console.log('  кнопок «всё-таки верно»:', nOver); if (nOver !== 2) fail('ждали 2 кнопки, есть ' + nOver)
  await adm.locator('[data-testid=duel-override] button').first().click()
  const after = await waitFor(async () => { const d = await sess(); return Object.values(d.pts).some(v => v > 0) ? d : null }, 8000)
  console.log('  «всё-таки верно» → очки', JSON.stringify(after && after.pts)); if (!after) fail('очки не начислены')
  const rows = ((await api.call('/api/answers')) || []).filter(a => /^q-duel-15-0$/.test(a.question_ref))
  console.log('  строка ответа создана:', JSON.stringify(rows.map(r => [r.answer_text, r.is_correct, r.stake]))); if (rows.length !== 1 || rows[0].is_correct !== true) fail('строка «(вслух)» не создана/не верна')
  if (await adm.locator('[data-testid=duel-override] button').count()) fail('после очка кнопка «всё-таки верно» осталась (решение 5)')
  await proj.screenshot({ path: path.join(OUT, `${THEME}-paper-projector-result.png`) })
  // «Дальше» → второй круг (в пакете стенда circles: 2): новая тема, настройки paper на месте
  await tid('duel-main').click(); const mid = await stage('topic'); console.log('  «Следующая пара» →', mid ? `topic, круг ${mid.circle + 1}/${mid.circles}` : 'НЕТ'); if (!mid) fail('второй круг не открылся')
  if (await adm.locator('[data-testid=duel-mode-phones]').count()) fail('во втором круге появился переключатель «с телефонов»')
  await adm.screenshot({ path: path.join(OUT, `${THEME}-paper-topic2-${W}.png`), fullPage: true }); await hscroll('второй круг')
  if (errs.length) fail('ошибки страницы: ' + errs.join(' | ').slice(0, 300))
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
