// ═══ «Дуэль мелодий»: ПУЛЬТ ведущего — рендер на настоящей сборке + замеры + сквозной сценарий (10.128, HANDOFF §3hd, этап 4) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер; QP_DUEL=1 добавляет раунд-дуэль (индекс 15).
// part=shots: состояния пульта на 360/390/412 (телефон) и 768/1366 (планшет/окно) — числа: горизонтальный скролл (против ЗАДАННОЙ ширины),
//   выход за окно, текст шире рамки, пересечения соседей в потоке, базовая линия в карточках команд (≤ 1 px), ширина сетки ставок.
// part=flow: сквозной сценарий — проектор (1280×720, PIN) и пульт (390×844, PIN) на одной игре; всё нажимается на пульте настоящими кликами:
//   «Стартуем» → тема → «время на ответ +» → «К торгу» → ставки вслух → «Закрыть торг» → отрывок играет проектор → ответ с телефона →
//   вердикт автопроверки → разбор; и ветка промаха: ход уходит сам → «Всё-таки верно» у первой.
// usage: QP_BOOK_THEME=classic QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/melody-duel/duel-admin-check.cjs [--no-build] [--part shots|flow|all] [--vp 360x740,...]
'use strict'
process.env.QP_DUEL = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '360x740,390x844,412x915,768x1024,1366x768').split(',').map(s => s.split('x').map(Number))
const PART = opt('--part', 'all')
const PAPER = argv.includes('--paper')
const OUT = path.resolve(process.env.OUT || 'duel-admin-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const NAMES = ['Мандарины и шампанское', 'Самая длинная команда вечера в баре', 'Снежный барс', 'Ёлочки']

const MEASURE = W => `(() => {
  const root = document.querySelector('.adm-duel'); if (!root) return { err: 'нет .adm-duel', text: document.body.innerText.slice(0, 80) }
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const vis = e => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
  const name = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\\s+/).join('.') : '') + ' «' + (e.textContent || '').trim().slice(0, 24) + '»'
  const out = { hscroll: document.documentElement.scrollWidth - ${W}, W: ${W}, rootW: Math.round(R(root).w), out: [], textOver: [], overlap: [], base: [], tiny: [] }
  const all = [...root.querySelectorAll('*')].filter(vis)
  for (const e of all) {
    const r = R(e)
    if (r.r > ${W} + 1 || r.x < -1) out.out.push(name(e) + ' L' + r.x.toFixed(0) + ' R' + r.r.toFixed(0))
    if (e.matches('button, .dla-nm, .dla-ans-t, .dla-theme-t, .dla-log, .dla-key, .dla-judge') && e.scrollWidth > e.clientWidth + 1) out.textOver.push(name(e) + ' sw' + e.scrollWidth + '>cw' + e.clientWidth)
  }
  // соседи в потоке: прямые дети панели не пересекаются
  const kids = [...root.children].filter(vis).map(k => [k, R(k)])
  for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i][1], b = kids[j][1]; if (a.x < b.r - 1 && a.r > b.x + 1 && a.y < b.b - 1 && a.b > b.y + 1) out.overlap.push(name(kids[i][0]) + ' × ' + name(kids[j][0])) }
  // внутри карточек и рядов: ребёнок не вылезает из рамки родителя
  out.inner = []
  for (const p of root.querySelectorAll('.dla-card, .dla-ans, .dla-set, .dla-row, .dla-bids, .dla-grid, .dla-step, .dla-seg')) { if (!vis(p)) continue; const pr = R(p); for (const k of p.children) { if (!vis(k)) continue; const r = R(k); if (r.r > pr.r + 1.5 || r.x < pr.x - 1.5 || r.b > pr.b + 1.5 || r.y < pr.y - 1.5) out.inner.push(name(k) + ' ⊄ ' + name(p).slice(0, 30)) } }
  // базовая линия текста в карточке команды: зонд на baseline в конце каждого однострочного текста
  const probe = el => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(s); const y = s.getBoundingClientRect().bottom; s.remove(); return y }
  for (const c of root.querySelectorAll('.dla-card')) {
    if (!vis(c)) continue
    const ys = []
    const nm = c.querySelector('.dla-nm'), pts = c.querySelector('.dla-pts'), sec = c.querySelector('.dla-sec b')
    const one = e => e && e.getBoundingClientRect().height < parseFloat(getComputedStyle(e).lineHeight) * 1.6
    if (nm && !one(nm)) continue   // имя в две строки: числа ряда по центру (data-two), baseline не сравниваем
    if (nm) ys.push(probe(nm)); if (pts) ys.push(probe(pts)); if (sec) ys.push(probe(sec))
    if (ys.length > 1) out.base.push(Math.round((Math.max(...ys) - Math.min(...ys)) * 10) / 10)
  }
  // сетка ставок: 5 равных колонок, кнопки одной высоты
  const g = root.querySelector('.dla-grid')
  if (g) { const bs = [...g.children].map(R); out.grid = { n: bs.length, wSpread: Math.round((Math.max(...bs.map(b => b.w)) - Math.min(...bs.map(b => b.w))) * 10) / 10, minH: Math.round(Math.min(...bs.map(b => b.h))), cols: getComputedStyle(g).gridTemplateColumns.split(' ').length, minW: Math.round(Math.min(...bs.map(b => b.w))) } }
  // мелкие цели нажатия
  for (const b of root.querySelectorAll('button')) if (vis(b) && R(b).h < 40) out.tiny.push(name(b) + ' h' + R(b).h.toFixed(0))
  const main = root.querySelector('.dla-main'); out.main = main ? { text: main.textContent, w: Math.round(R(main).w), h: Math.round(R(main).h), live: main.classList.contains('live'), anim: getComputedStyle(main).animationName } : null
  out.steps = [...root.querySelectorAll('.dla-bar i')].map(i => i.className || '-').join(',')
  out.cards = [...root.querySelectorAll('.dla-card')].map(c => c.textContent.replace(/\\s+/g, ' ').trim())
  out.btns = [...root.querySelectorAll('button')].filter(vis).map(b => b.textContent.trim())
  out.hasAnswer = !!root.querySelector('[data-testid=duel-answer]')
  return out
})()`

async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE, PACK_PAPER } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const RN = 15
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlP = `${ORIGIN}/quiz-party/#/?room=stand`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const base = { pack_id: PAPER ? PACK_PAPER : PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const duel = (ids, over) => ({ round: RN, game: GAME, startScores: Object.fromEntries(ids.map((t, i) => [t, [14, 17, 11, 9][i]])), pts: Object.fromEntries(ids.map(t => [t, 0])), circles: 2,
    schedule: [[{ teams: ids }]], circle: 0, match: 0, track: 0, stage: 'topic', bids: [], done: [], ...over })
  const dl = s => iso(Date.now() + s * 1000)
  const sc = []; const mk = (id, n, f, rows) => sc.push({ id, n, f, rows })
  const ab = (ids, i) => ({ team_id: ids[i], question_ref: 'q-duel-' + RN + '-0', round_number: RN, answer_text: 'Три коня белых', is_correct: null })
  const won = ids => ({ track: 0, circle: 0, order: ids, res: [{ team: ids[0], pts: 2, correct: true }, { team: ids[1], pts: 0, correct: null }] })
  mk('idle', 2, ids => duel(ids, { stage: 'idle', track: -1 }))
  mk('topic', 2, ids => duel(ids, { stage: 'topic' }))
  mk('topic-set', 2, ids => duel(ids, { stage: 'topic', over: { answerSec: 35, bidMode: 'phones' } }))
  mk('bid-first', 2, ids => duel(ids, { stage: 'bidding', bids: [] }))
  mk('bid-q', 2, ids => duel(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 10 }, { team: ids[1], sec: 7 }, { team: ids[0], sec: 4 }] }))
  mk('play', 2, ids => duel(ids, { stage: 'listen', turn: 0, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids }))
  mk('answer-wait', 2, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(14), bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }))
  mk('answer-got', 2, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(11), bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5,
    judge: { team: ids[0], track: 0, turn: 0, text: 'Три коня белых', verdict: 'maybe', reason: 'part', at: iso(Date.now()), by: 'auto', round: RN, game: GAME } }), ids => [ab(ids, 0)])
  mk('answer-low', 2, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(4), bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }), ids => [ab(ids, 0)])
  mk('play2-over', 2, ids => duel(ids, { stage: 'listen2', turn: 1, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }), ids => [{ ...ab(ids, 0), is_correct: false }])
  mk('result-win', 2, ids => duel(ids, { stage: 'result', turn: 0, order: ids, win: { team: ids[0], sec: 4 }, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], pts: { [ids[0]]: 2, [ids[1]]: 0 }, done: [won(ids)] }), ids => [{ ...ab(ids, 0), is_correct: true, stake: 2 }])
  mk('result-none', 2, ids => duel(ids, { stage: 'result', turn: 1, order: ids, win: { team: ids[0], sec: 4 }, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], done: [{ track: 0, circle: 0, order: ids, res: ids.map(t => ({ team: t, pts: 0, correct: false })) }] }),
    ids => [{ ...ab(ids, 0), is_correct: false }, { ...ab(ids, 1), is_correct: false }])
  mk('done', 3, ids => duel(ids, { stage: 'done', circle: 2, pts: { [ids[0]]: 3, [ids[1]]: 1, [ids[2]]: 0 } }))
  mk('trio-bid', 3, ids => duel(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }] }))
  mk('trio-answer', 3, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(15), bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }, { team: ids[2], sec: null }], win: { team: ids[1], sec: 6 }, order: [ids[1], ids[0], ids[2]], startSec: 3 }), ids => [{ ...ab(ids, 1), answer_text: 'Очень длинный ответ команды, который никак не помещается в одну строку на телефоне, и ещё немного про Новый год' }])
  const only = (process.env.ONLY || '').split(',').filter(Boolean)

  if (PART === 'shots' || PART === 'all') for (const [w, h] of VPS) for (const s of sc) {
    if (only.length && !only.includes(s.id)) continue
    await api.reset(); const ts = await api.teams(s.n, NAMES); const ids = ts.map(t => t.id)
    if (s.rows) await api.answers(s.rows(ids))
    await api.session({ ...base, melody: { duel: s.f(ids) } })
    const mobile = w < 800
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: mobile, hasTouch: mobile })
    await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
    const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => errs.push(String(e.message || e)))
    await page.goto(urlA)
    await page.waitForSelector('.adm-duel[data-stage]', { timeout: 25000 }).catch(() => fail(`${s.id} ${w}: нет пульта дуэли`))
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1500)
    let m
    try { m = await page.evaluate(MEASURE(w)) } catch (e) { fail(`${s.id} ${w}: ${e.message}`); await ctx.close(); continue }
    const tag = `${THEME}${PAPER ? '-paper' : ''}-${s.id}-${w}x${h}`
    await page.screenshot({ path: path.join(OUT, `${tag}.png`), fullPage: true }).catch(() => {})
    if (m.err) { fail(`${tag}: ${JSON.stringify(m)}`); await ctx.close(); continue }
    fs.writeFileSync(path.join(OUT, `${tag}.json`), JSON.stringify(m, null, 1))
    if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
    if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
    if (m.out.length) fail(`${tag}: вне окна ${m.out.slice(0, 3).join(' ; ')}`)
    if (m.textOver.length) fail(`${tag}: текст шире рамки ${m.textOver.slice(0, 3).join(' ; ')}`)
    if (m.overlap.length) fail(`${tag}: пересечения ${m.overlap.join(' ; ')}`)
    if (m.inner.length) fail(`${tag}: ребёнок вне рамки ${m.inner.slice(0, 3).join(' ; ')}`)
    if (m.base.some(x => x > 1)) fail(`${tag}: базовая линия в карточках ${m.base}`)
    if (mobile && m.tiny.length) fail(`${tag}: мелкие кнопки ${m.tiny.join(' ; ')}`)
    if (m.grid && (m.grid.cols !== 5 || m.grid.wSpread > 1)) fail(`${tag}: сетка ставок ${JSON.stringify(m.grid)}`)
    if (mobile && m.rootW > w) fail(`${tag}: панель шире окна ${m.rootW}>${w}`)
    console.log(`  ${tag}: панель ${m.rootW}px · лента ${m.steps} · главная «${m.main && m.main.text}» ${m.main && m.main.w}×${m.main && m.main.h} · база ${m.base} · сетка ${m.grid ? m.grid.minW + 'px×' + m.grid.minH : '—'}`)
    await ctx.close()
  }
  if ((PART === 'shots' || PART === 'all') && !only.length) {   // «уменьшить движение»: пульсации выключены
    await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { duel: sc.find(x => x.id === 'bid-q').f(ids) } })
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' }); await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
    const page = await ctx.newPage(); await page.goto(urlA); await page.waitForSelector('.dla-sec.q'); await page.waitForTimeout(500)
    const an = await page.evaluate(() => ({ chip: getComputedStyle(document.querySelector('.dla-sec.q')).animationName }))
    console.log('  reduced-motion:', JSON.stringify(an)); if (an.chip !== 'none') fail('reduced-motion: пульсация не выключена')
    await ctx.close()
  }

  if (PART === 'flow' || PART === 'all') {
    const sess = async () => (await api.call('/api/session')).melody?.duel
    const waitFor = async (fn, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(300) } return null }
    await api.reset(); const ts = await api.teams(2, NAMES); const tid = ts.map(t => t.id)
    await api.session({ ...base, melody: {} })
    const pin = p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }
    const cp = await b.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' }); await cp.addInitScript(pin, PIN)
    const proj = await cp.newPage(); const errs = []; proj.on('pageerror', e => errs.push('проектор: ' + String(e.message || e)))
    await proj.goto(urlP)
    const ca = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true }); await ca.addInitScript(pin, PIN)
    const adm = await ca.newPage(); adm.on('pageerror', e => errs.push('пульт: ' + String(e.message || e))); adm.on('console', m => { if (/duel|дуэл|ошиб|error|warn/i.test(m.text())) console.log('    [console пульт]', m.text().slice(0, 200)) })
    await adm.goto(urlA)
    const click = async (testid, label) => { await adm.locator(`[data-testid=${testid}]`).first().click({ timeout: 8000 }).catch(e => fail(`flow: не нажать ${label || testid}: ${e.message.split('\n')[0]}`)) }
    const mainKind = () => adm.locator('[data-testid=duel-main]').getAttribute('data-kind').catch(() => null)
    const seeded = await waitFor(sess, 20000); console.log('  сев:', seeded ? `stage=${seeded.stage}` : 'НЕТ'); if (!seeded) fail('flow: состояние не создано')
    await adm.waitForSelector('[data-testid=duel-main][data-kind=start]', { timeout: 15000 }).catch(() => fail('flow: на пульте нет «Стартуем»'))
    await click('duel-main', 'Стартуем')
    const topic = await waitFor(async () => { const d = await sess(); return d && d.stage === 'topic' ? d : null }, 10000); console.log('  пульт «Стартуем» →', topic ? 'topic' : 'НЕТ'); if (!topic) fail('flow: topic не наступил')
    // настройки на теме: время на ответ +5, режим торга
    await adm.waitForSelector('[data-testid=duel-settings]', { timeout: 10000 }).catch(() => fail('flow: нет блока настроек'))
    await click('duel-sec-plus'); await sleep(2500); console.log('  после «+»: на пульте', await adm.locator('[data-testid=duel-sec-v]').textContent(), '· в базе', JSON.stringify((await sess()).over), '· статус:', (await adm.locator('.adm-status').first().textContent().catch(() => '')) + ' | ' + (await adm.evaluate(() => [...document.querySelectorAll('[role=alert],.adm-err,.adm-toast')].map(e => e.textContent).join(';')))); await click('duel-mode-phones'); await sleep(2500); await click('duel-mode-voice')
    const withOver = await waitFor(async () => { const d = await sess(); return d && d.over && d.over.answerSec === 25 && d.over.bidMode === 'voice' ? d : null }, 8000)
    console.log('  настройки на игре:', withOver ? JSON.stringify(withOver.over) : 'НЕТ ' + JSON.stringify((await sess()).over)); if (!withOver) fail('flow: настройки на игре не записались')
    await click('duel-main', 'К торгу')
    const bid = await waitFor(async () => { const d = await sess(); return d && d.stage === 'bidding' ? d : null }, 10000); if (!bid) fail('flow: bidding не наступил')
    await adm.waitForSelector('[data-testid=duel-bids]', { timeout: 10000 }).catch(() => fail('flow: нет сетки ставок'))
    const [x, y] = bid.schedule[0][0].teams
    // «Пас» до первой ставки — подсказка, ничего не пишется
    await adm.getByText(/^Пас за/).click({ force: true }); await sleep(600)
    const hintTxt = await adm.locator('.ui-hint').textContent().catch(() => null); console.log('  «Пас» до ставки: подсказка =', hintTxt && hintTxt.slice(0, 50)); if (!hintTxt || !/Пас/.test(hintTxt)) fail('flow: нет подсказки про «Пас»')
    if ((await sess()).bids.length) fail('flow: «Пас» до ставки что-то записал')
    await adm.locator('.dla-bid[data-sec="10"]').click(); await waitFor(async () => (await sess()).bids.length === 1, 6000)
    // недоступная ставка (10 после 10) — подсказка
    await adm.waitForFunction(() => document.querySelector('.dla-bid[data-sec="10"]')?.getAttribute('aria-disabled') === 'true', null, { timeout: 8000 }).catch(() => fail('flow: 10 не стала серой'))
    await adm.locator(".dla-bid[data-sec=\"10\"]").click({ force: true }); await sleep(500)
    if ((await sess()).bids.length !== 1) fail('flow: недоступная ставка записалась')
    await adm.locator('.dla-bid[data-sec="7"]').click(); await waitFor(async () => (await sess()).bids.length === 2, 6000)
    await adm.getByText('↶ Отмена').click(); await waitFor(async () => (await sess()).bids.length === 1, 6000)
    const cancelled = (await sess()).bids.length === 1; console.log('  ставки 10, 7, отмена →', (await sess()).bids.length, 'ставка(и)'); if (!cancelled) fail('flow: отмена не сработала')
    await adm.locator('.dla-bid[data-sec="2"]').click(); await waitFor(async () => (await sess()).bids.length === 2, 6000)   // второй команде 2 с (в журнале 10 и 2)
    const d2 = await sess()
    // ход вернулся первой команде: пасует → играет вторая (2 с)
    await adm.getByText(/^Пас за/).click()
    const listen = await waitFor(async () => { const d = await sess(); return d && (d.stage === 'listen' || d.stage === 'answering') ? d : null }, 10000)
    console.log('  торг:', JSON.stringify(d2.bids.map(q => q.sec)), '→', listen ? `играет ${listen.win.sec} с (${listen.win.team === y ? 'вторая' : 'первая'})` : 'НЕТ'); if (!listen) fail('flow: торг не закончился')
    const ans = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 25000)
    console.log('  отрывок сыграл проектор → answering', ans ? `дедлайн через ${Math.round((new Date(ans.deadline) - Date.now()) / 1000)} с (ждём 25)` : 'НЕТ'); if (!ans) fail('flow: answering не наступил')
    if (ans) {
      const left = (new Date(ans.deadline) - Date.now()) / 1000; if (left < 19 || left > 26) fail('flow: время на ответ не 25 с: ' + left)
      const who = ans.order[0]
      await adm.waitForSelector('[data-testid=duel-answer]', { timeout: 8000 })
      const panel = await adm.locator('[data-testid=duel-answer]').textContent(); if (!/виден только вам/.test(panel)) fail('flow: нет панели ответа')
      // ответ с телефона: неверный → автопроверка «промах» → ход уходит сам → «Всё-таки верно» у первой
      await api.answers([{ team_id: who, question_ref: `q-duel-${RN}-0`, round_number: RN, answer_text: 'Пять минут', is_correct: null }])
      await adm.waitForFunction(() => /Пять минут/.test(document.querySelector('[data-testid=duel-answer]')?.textContent || ''), null, { timeout: 8000 }).catch(() => fail('flow: ответ не показан на пульте'))
      const judged = await waitFor(async () => { const d = await sess(); return d && d.judge ? d.judge : null }, 12000)
      console.log('  ответ «Пять минут» → вердикт автопроверки:', judged ? judged.verdict : 'НЕТ'); if (!judged || judged.verdict !== 'miss') fail('flow: вердикт не miss')
      const l2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'listen2' ? d : null }, 15000)
      console.log('  промах → ход уходит сам → listen2', l2 ? `(startSec=${l2.startSec})` : 'НЕТ'); if (!l2) fail('flow: ход не ушёл')
      await adm.waitForSelector('[data-testid=duel-override]', { timeout: 10000 }).catch(() => fail('flow: нет «Всё-таки верно»'))
      await click('duel-main', 'главная при отрывке'); await sleep(300)
      const mtxt = await adm.locator('.ui-hint').textContent().catch(() => null); if (!mtxt) fail('flow: главная «играет» не объяснила')
      await adm.locator('[data-testid=duel-override] button').first().click()
      const res = await waitFor(async () => { const d = await sess(); return d && d.stage === 'result' ? d : null }, 10000)
      console.log('  «Всё-таки верно» у первой → result', res ? `очки ${JSON.stringify(res.pts)} победитель ${res.done[0].res.find(r => r.correct)?.team === who ? 'первая' : '?'}` : 'НЕТ'); if (!res) fail('flow: матч не закрылся')
      else if (res.pts[who] !== 2) fail('flow: очков первой не 2: ' + JSON.stringify(res.pts))
      const rows = (await api.call('/api/answers?game=' + GAME).catch(() => null))
      await proj.waitForSelector('.dl-card.on', { timeout: 8000 }).catch(() => {})
      await adm.screenshot({ path: path.join(OUT, `${THEME}-flow-result.png`), fullPage: true }).catch(() => {})
      await proj.screenshot({ path: path.join(OUT, `${THEME}-flow-projector-result.png`) }).catch(() => {})
      await sleep(3500)
      const ptsOnScreen = await proj.evaluate(() => [...document.querySelectorAll('.dl-pts b')].map(e => e.textContent)); console.log('  проектор показывает баллы:', ptsOnScreen.join('/')); if (!ptsOnScreen.includes('2')) fail('flow: проектор не показал 2 балла: ' + ptsOnScreen)
      void rows
      // следующая пара → тема второго трека; верный ответ в разборе только через SecretAnswer
      await adm.waitForSelector('[data-testid=duel-key]', { timeout: 8000 }).catch(() => fail('flow: нет блока «Верный ответ»'))
      await click('duel-main', 'Следующая пара')
      const nxt = await waitFor(async () => { const d = await sess(); return d && d.stage === 'topic' && d.track === 1 ? d : null }, 10000)
      console.log('  «Следующая пара» →', nxt ? 'topic, track=1 (настройки на игре сохранены: ' + JSON.stringify(nxt.over) + ')' : 'НЕТ'); if (!nxt) fail('flow: следующий матч не открылся')
      else if (!nxt.over || nxt.over.answerSec !== 25) fail('flow: настройки на игре пропали в следующем матче')
      // верная ветка: торг 3 с у первой, ответ верный → автопроверка ok
      await click('duel-main', 'К торгу')
      await adm.waitForSelector('[data-testid=duel-bids]', { timeout: 10000 })
      await click('duel-main', 'главная «Закрыть торг» без ставок'); await sleep(400)
      const noBid = await adm.locator('.ui-hint').textContent().catch(() => null); if (!noBid || !/Торг без ставок/.test(noBid)) fail('flow: «Закрыть торг» без ставок не объяснила')
      if ((await sess()).stage !== 'bidding') fail('flow: «Закрыть торг» без ставок что-то записала')
      await adm.locator('.dla-bid[data-sec="9"]').click(); await waitFor(async () => (await sess()).bids.length === 1, 6000)
      await adm.waitForFunction(() => {
        const button = document.querySelector('[data-testid=duel-main]')
        const team = button?.querySelector('.round-action-team')?.textContent?.trim()
        return button?.textContent?.includes('Закрыть торг · 9 с') && team && team !== '—'
          && button.scrollHeight <= button.clientHeight + 1
      }, null, { timeout: 8000 }).catch(() => fail('flow: кнопка закрытия торга должна вмещать ставку 9 с и название команды'))
      console.log('  главная кнопка:', await adm.locator('[data-testid=duel-main]').textContent())
      await click('duel-main', 'Закрыть торг')           // вторая команда пасует сама, играет держатель 9 с
      const l3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'listen' && d.track === 1 ? d : null }, 10000)
      console.log('  «Закрыть торг» после ставки 9 →', l3 ? 'listen, играет ' + l3.win.sec + ' с' : 'НЕТ'); if (!l3) fail('flow: «Закрыть торг» не закрыл')
      const a3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' && d.track === 1 ? d : null }, 20000)
      if (a3) {
        await api.answers([{ team_id: a3.order[0], question_ref: `q-duel-${RN}-1`, round_number: RN, answer_text: 'пять минут', is_correct: null }])
        const r3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'result' && d.track === 1 ? d : null }, 15000)
        console.log('  верный ответ с телефона → автопроверка ok → result', r3 ? `очки ${JSON.stringify(r3.pts)}` : 'НЕТ'); if (!r3) fail('flow: автопроверка не засчитала')
        else if (r3.pts[a3.order[0]] !== 2 + (a3.order[0] === who ? 2 : 0)) fail('flow: очки после ok: ' + JSON.stringify(r3.pts))
        const rowsNow = await api.call('/api/answers?game=' + GAME).catch(() => null)
        void rowsNow
        // конец дуэли: «К итогам» → done → «Завершить раунд» уводит с вопроса
        await adm.waitForSelector('[data-testid=duel-main][data-kind=to_final]', { timeout: 10000 }).catch(() => fail('flow: нет «К итогам»'))
        await click('duel-main', 'К итогам')
        const dn = await waitFor(async () => { const d = await sess(); return d && d.stage === 'done' ? d : null }, 10000); console.log('  «К итогам» →', dn ? 'done' : 'НЕТ'); if (!dn) fail('flow: done не наступил')
        await adm.waitForSelector('[data-testid=duel-final]', { timeout: 10000 }).catch(() => fail('flow: нет итогов'))
        await adm.screenshot({ path: path.join(OUT, `${THEME}-flow-done.png`), fullPage: true }).catch(() => {})
        await adm.waitForSelector('[data-testid=duel-main][data-kind=finish]', { timeout: 10000 }); await click('duel-main', 'Завершить раунд')
        const left = await waitFor(async () => { const s = await api.call('/api/session'); return s.phase !== 'question' || s.round_number !== RN ? s : null }, 10000); console.log('  «Завершить раунд» → phase', left ? left.phase : 'НЕТ'); if (!left) fail('flow: раунд не завершён')
      } else fail('flow: второй матч не дошёл до ответа')
    }
    if (errs.length) fail('flow: ошибки страницы ' + errs.join(' | ').slice(0, 300))
    await cp.close(); await ca.close()
  }
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
