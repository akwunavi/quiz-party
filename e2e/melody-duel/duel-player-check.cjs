// ═══ «Дуэль мелодий»: ТЕЛЕФОН игрока — рендер на настоящей сборке + замеры + сквозной сценарий (10.129, HANDOFF §3hd, этап 5) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер; QP_DUEL=1 добавляет раунд-дуэль (индекс 15).
// part=shots: состояния телефона на 360/390/412 — горизонтальный скролл (против ЗАДАННОЙ ширины), выход за окно, текст шире рамки,
//   пересечения соседей, дети в рамках родителей, базовая линия рядов, цели нажатия, утечка ответа соперника.
// part=flow: проектор (1280×720) + пульт (390×844) + ДВА телефона (390×844) на одной игре: торг С ТЕЛЕФОНОВ → отрывок → ответ с телефона →
//   автопроверка → разбор; повторные нажатия/двойная отправка/перезагрузка телефона; на пульте только «Стартуем/К торгу».
// usage: QP_BOOK_THEME=classic QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/melody-duel/duel-player-check.cjs [--no-build] [--part shots|flow|all] [--vp 360x740,...]
'use strict'
process.env.QP_DUEL = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '360x740,390x844,412x915').split(',').map(s => s.split('x').map(Number))
const PART = opt('--part', 'all')
const OUT = path.resolve(process.env.OUT || 'duel-player-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const NAMES = ['Мандарины и шампанское', 'Самая длинная команда вечера в баре', 'Снежный барс', 'Ёлочки']

const MEASURE = W => `(() => {
  const root = document.querySelector('.dlp-root'); if (!root) return { err: 'нет .dlp-root', text: document.body.innerText.slice(0, 80) }
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const vis = e => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
  const name = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\\s+/).join('.') : '') + ' «' + (e.textContent || '').trim().slice(0, 24) + '»'
  const out = { hscroll: document.documentElement.scrollWidth - ${W}, W: ${W}, rootW: Math.round(R(root).w), out: [], textOver: [], overlap: [], inner: [], base: [], tiny: [] }
  for (const e of [...root.querySelectorAll('*')].filter(vis)) {
    const r = R(e)
    if (e.closest('svg') && e.tagName !== 'svg') continue
    if (r.r > ${W} + 1 || r.x < -1) out.out.push(name(e) + ' L' + r.x.toFixed(0) + ' R' + r.r.toFixed(0))
    if (e.matches('button, .dlp-badge, .dlp-theme b, .dlp-pair-n, .dlp-turn, .dlp-input, .dlp-final-n, .dlp-key b, .dlp-mine b, .dlp-chip') && e.scrollWidth > e.clientWidth + 1) out.textOver.push(name(e) + ' sw' + e.scrollWidth + '>cw' + e.clientWidth)
  }
  for (const par of root.querySelectorAll('.dlp-center, .dlp-col, .dlp-state')) {
    const kids = [...par.children].filter(vis).map(k => [k, R(k)])
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i][1], b = kids[j][1]; if (a.x < b.r - 1 && a.r > b.x + 1 && a.y < b.b - 1 && a.b > b.y + 1) out.overlap.push(name(kids[i][0]) + ' × ' + name(kids[j][0])) }
  }
  for (const p of root.querySelectorAll('.dlp-chip, .dlp-pair-t, .dlp-final-row, .dlp-grid, .dlp-key, .dlp-now, .dlp-won, .dlp-next, .dlp-head')) { if (!vis(p)) continue; const pr = R(p); for (const k of p.children) { if (!vis(k)) continue; const r = R(k); if (r.r > pr.r + 1.5 || r.x < pr.x - 1.5 || r.b > pr.b + 1.5 || r.y < pr.y - 1.5) out.inner.push(name(k) + ' ⊄ ' + name(p).slice(0, 30)) } }
  const probe = el => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(s); const y = s.getBoundingClientRect().bottom; s.remove(); return y }
  for (const row of root.querySelectorAll('.dlp-now, .dlp-chip, .dlp-big, .dlp-head')) {
    if (!vis(row)) continue
    if (row.matches('.dlp-head')) { const n = row.querySelector('.pl-hname-t'); if (n.getBoundingClientRect().height > parseFloat(getComputedStyle(n).lineHeight) * 1.6) continue }   // имя в две строки — не сравниваем
    const parts = row.matches('.dlp-head') ? [row.querySelector('.pl-hname-t'), row.querySelector('.dlp-head-r b')] : row.matches('.dlp-now') ? [row.querySelector('.dlp-lab, b'), row.querySelector('b'), row.querySelector('small')] : [row.querySelector('b'), row.querySelector('small')]
    const ys = parts.filter(Boolean).filter(vis).map(probe)
    if (row.matches('.dlp-big')) { const t = row.firstChild; const sm = row.querySelector('small'); if (t && sm) { const sp = document.createElement('span'); sp.style.cssText = 'display:inline-block;width:0;height:0'; row.insertBefore(sp, sm); } }
    if (ys.length > 1) out.base.push([row.className.split(' ')[0], Math.round((Math.max(...ys) - Math.min(...ys)) * 10) / 10])
  }
  for (const b of root.querySelectorAll('button, input')) if (vis(b) && R(b).h < 44) out.tiny.push(name(b) + ' h' + R(b).h.toFixed(0))
  const g = root.querySelector('.dlp-grid')
  if (g) { const bs = [...g.children].map(R); out.grid = { n: bs.length, wSpread: Math.round((Math.max(...bs.map(b => b.w)) - Math.min(...bs.map(b => b.w))) * 10) / 10, minH: Math.round(Math.min(...bs.map(b => b.h))), minW: Math.round(Math.min(...bs.map(b => b.w))), cols: getComputedStyle(g).gridTemplateColumns.split(' ').length, right: Math.round(Math.max(...bs.map(b => b.r))) } }
  const bodyR = R(root.querySelector('.dlp-body')); out.bodyBottom = Math.round(bodyR.b); out.vh = innerHeight; out.docH = document.documentElement.scrollHeight
  out.kind = root.dataset.kind; out.text = root.innerText.replace(/\\s+/g, ' ').trim()
  out.btns = [...root.querySelectorAll('button')].filter(vis).map(b => b.textContent.trim())
  return out
})()`

async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const RN = 15
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const urlP = `${ORIGIN}/quiz-party/#/?room=stand`, urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlPl = `${ORIGIN}/quiz-party/#/player?room=stand`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const base = { pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const duel = (ids, over, pairs) => ({ round: RN, game: GAME, startScores: Object.fromEntries(ids.map((t, i) => [t, [14, 17, 11, 9][i]])), pts: Object.fromEntries(ids.map(t => [t, 0])), circles: 2,
    schedule: [pairs ? pairs.map(p => ({ teams: p.map(i => ids[i]) })) : [{ teams: ids.slice(0, 3) }]], circle: 0, match: 0, track: 0, stage: 'topic', bids: [], done: [], ...over })
  const dl = s => iso(Date.now() + s * 1000)
  const PH = { over: { bidMode: 'phones' } }
  const sc = []; const mk = (id, n, me, f, rows) => sc.push({ id, n, me, f, rows })
  const A = (t, txt, ex) => ({ team_id: t, question_ref: `q-duel-${RN}-0`, round_number: RN, answer_text: txt, ...ex })
  const B = (t, txt) => ({ team_id: t, question_ref: `q-duel-${RN}-0-bid`, round_number: RN, answer_text: txt })
  const two = (ids, extra) => duel(ids, extra, [[0, 1]])
  const won = ids => ({ track: 0, circle: 0, order: [ids[0], ids[1]], res: [{ team: ids[0], pts: 2, correct: true }, { team: ids[1], pts: 0, correct: null }] })
  const won2 = ids => ({ track: 0, circle: 0, order: [ids[0], ids[1]], res: [{ team: ids[0], pts: 0, correct: false }, { team: ids[1], pts: 1, correct: true }] })
  const bids = ids => [{ team: ids[0], sec: 10 }, { team: ids[1], sec: 7 }]
  mk('idle', 2, 0, ids => two(ids, { stage: 'idle', track: -1 }))
  mk('topic', 2, 0, ids => two(ids, { stage: 'topic' }))
  mk('topic-long', 2, 1, ids => two(ids, { stage: 'topic', track: 1 }))
  mk('topic-spect', 4, 2, ids => duel(ids, { stage: 'topic' }, [[0, 1], [2, 3]]))
  mk('spect-bid', 4, 3, ids => duel(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 8 }] }, [[0, 1], [2, 3]]))
  mk('spect-listen', 4, 3, ids => duel(ids, { stage: 'listen', turn: 0, order: [ids[0], ids[1]], win: { team: ids[0], sec: 4 }, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }] }, [[0, 1], [2, 3]]))
  mk('spect-answer', 4, 3, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(13), order: [ids[0], ids[1]], win: { team: ids[0], sec: 4 }, startSec: 2, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }] }, [[0, 1], [2, 3]]))
  mk('spect-result', 4, 3, ids => duel(ids, { stage: 'result', turn: 0, order: [ids[0], ids[1]], win: { team: ids[0], sec: 4 }, pts: { [ids[0]]: 2 }, done: [won(ids)] }, [[0, 1], [2, 3]]))
  mk('voice-my', 2, 0, ids => two(ids, { stage: 'bidding' }))
  mk('voice-opp', 2, 1, ids => two(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 9 }] }))
  mk('bid-turn-first', 2, 0, ids => two(ids, { stage: 'bidding', ...PH }))
  mk('bid-turn', 2, 0, ids => two(ids, { stage: 'bidding', bids: bids(ids), ...PH }), ids => [B(ids[1], '7')])
  mk('bid-sent-pending', 2, 0, ids => two(ids, { stage: 'bidding', ...PH }), ids => [B(ids[0], '5')])
  mk('bid-sent', 2, 1, ids => two(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 10 }, { team: ids[1], sec: 6 }], ...PH }), ids => [B(ids[1], '6')])
  mk('bid-wait', 2, 1, ids => two(ids, { stage: 'bidding', bids: [], ...PH }))
  mk('trio-bid-turn', 3, 2, ids => duel(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }], ...PH }))
  mk('trio-bid-wait', 3, 0, ids => duel(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }], ...PH }))
  const win = ids => ({ win: { team: ids[0], sec: 4 }, order: [ids[0], ids[1]], bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], startSec: 5 })
  mk('listen-my', 2, 0, ids => two(ids, { stage: 'listen', turn: 0, ...win(ids) }))
  mk('listen-opp', 2, 1, ids => two(ids, { stage: 'listen', turn: 0, ...win(ids) }))
  mk('answer', 2, 0, ids => two(ids, { stage: 'answering', turn: 0, deadline: dl(14), ...win(ids) }))
  mk('answer-low', 2, 0, ids => two(ids, { stage: 'answering', turn: 0, deadline: dl(4), ...win(ids) }))
  mk('answer-sent', 2, 0, ids => two(ids, { stage: 'answering', turn: 0, deadline: dl(9), ...win(ids) }), ids => [A(ids[0], 'Очень длинный ответ команды, который никак не помещается в одну строку на телефоне, и ещё немного про Новый год')])
  mk('answer-late', 2, 0, ids => two(ids, { stage: 'answering', turn: 0, deadline: dl(-3), ...win(ids) }))
  mk('answer-wait', 2, 1, ids => two(ids, { stage: 'answering', turn: 0, deadline: dl(11), ...win(ids) }), ids => [A(ids[0], 'СЕКРЕТ-СОПЕРНИКА')])
  mk('missed-listen', 2, 0, ids => two(ids, { stage: 'listen2', turn: 1, ...win(ids) }), ids => [A(ids[0], 'Три коня белых', { is_correct: false })])
  mk('missed-answer', 2, 0, ids => two(ids, { stage: 'answering2', turn: 1, deadline: dl(12), ...win(ids) }), ids => [A(ids[0], 'Три коня белых', { is_correct: false })])
  mk('second-listen', 2, 1, ids => two(ids, { stage: 'listen2', turn: 1, ...win(ids) }), ids => [A(ids[0], 'СЕКРЕТ-СОПЕРНИКА', { is_correct: false })])
  mk('second-answer', 2, 1, ids => two(ids, { stage: 'answering2', turn: 1, deadline: dl(15), ...win(ids) }), ids => [A(ids[0], 'СЕКРЕТ-СОПЕРНИКА', { is_correct: false })])
  mk('result-ok', 2, 0, ids => two(ids, { stage: 'result', turn: 0, ...win(ids), pts: { [ids[0]]: 2, [ids[1]]: 0 }, done: [won(ids)] }), ids => [A(ids[0], 'Три коня белых', { is_correct: true, stake: 2 })])
  mk('result-bad', 2, 0, ids => two(ids, { stage: 'result', turn: 1, ...win(ids), pts: { [ids[0]]: 0, [ids[1]]: 1 }, done: [won2(ids)] }), ids => [A(ids[0], 'Три коня белых', { is_correct: false })])
  mk('result-none', 2, 0, ids => two(ids, { stage: 'result', turn: 1, ...win(ids), done: [{ track: 0, circle: 0, order: ids, res: ids.map(t => ({ team: t, pts: 0, correct: false })) }] }), ids => [A(ids[0], 'Не знаю', { is_correct: false })])
  mk('trio-third', 3, 2, ids => duel(ids, { stage: 'result', turn: 0, order: [ids[0], ids[1], ids[2]], win: { team: ids[0], sec: 5 }, pts: { [ids[0]]: 2 }, done: [{ track: 0, circle: 0, order: ids, res: [{ team: ids[0], pts: 2, correct: true }, { team: ids[1], pts: 0, correct: null }, { team: ids[2], pts: 0, correct: null }] }] }))
  mk('trio-answer-wait', 3, 2, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(12), order: [ids[1], ids[0], ids[2]], win: { team: ids[1], sec: 6 }, startSec: 3, bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }, { team: ids[2], sec: null }] }))
  mk('done', 3, 1, ids => duel(ids, { stage: 'done', circle: 2, pts: { [ids[0]]: 3, [ids[1]]: 1, [ids[2]]: 0 } }))
  const only = (process.env.ONLY || '').split(',').filter(Boolean)
  const tlsKey = JSON.stringify
  void tlsKey

  if (PART === 'shots' || PART === 'all') for (const [w, h] of VPS) for (const s of sc) {
    if (only.length && !only.includes(s.id)) continue
    await api.reset(); const ts = await api.teams(s.n, NAMES); const ids = ts.map(t => t.id)
    if (s.rows) await api.answers(s.rows(ids))
    await api.session({ ...base, melody: { duel: s.f(ids) } })
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
    await ctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, ts[s.me])
    const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => errs.push(String(e.message || e)))
    await page.goto(urlPl)
    await page.waitForSelector('.dlp-root', { timeout: 25000 }).catch(() => fail(`${s.id} ${w}: нет экрана дуэли`))
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(2600)
    let m
    try { m = await page.evaluate(MEASURE(w)) } catch (e) { fail(`${s.id} ${w}: ${e.message}`); await ctx.close(); continue }
    const tag = `${THEME}-${s.id}-${w}x${h}`
    await page.screenshot({ path: path.join(OUT, `${tag}.png`), fullPage: true }).catch(() => {})
    if (m.err) { fail(`${tag}: ${JSON.stringify(m)}`); await ctx.close(); continue }
    fs.writeFileSync(path.join(OUT, `${tag}.json`), JSON.stringify(m, null, 1))
    if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
    if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
    if (m.out.length) fail(`${tag}: вне окна ${m.out.slice(0, 3).join(' ; ')}`)
    if (m.textOver.length) fail(`${tag}: текст шире рамки ${m.textOver.slice(0, 3).join(' ; ')}`)
    if (m.overlap.length) fail(`${tag}: пересечения ${m.overlap.join(' ; ')}`)
    if (m.inner.length) fail(`${tag}: ребёнок вне рамки ${m.inner.slice(0, 3).join(' ; ')}`)
    const bad1 = m.base.filter(x => x[1] > 1); if (bad1.length) fail(`${tag}: базовая линия ${JSON.stringify(bad1)}`)
    if (m.tiny.length) fail(`${tag}: мелкие цели нажатия ${m.tiny.join(' ; ')}`)
    if (m.grid && (m.grid.cols !== 5 || m.grid.wSpread > 1 || m.grid.minH < 48)) fail(`${tag}: сетка ставок ${JSON.stringify(m.grid)}`)
    if (m.grid && m.grid.right > w - 8) fail(`${tag}: сетка касается края ${m.grid.right}`)
    if (/СЕКРЕТ-СОПЕРНИКА/.test(m.text)) fail(`${tag}: виден ответ СОПЕРНИКА`)
    if (m.docH > h + 1 && ['bid-turn', 'answer', 'bid-turn-first', 'trio-bid-turn'].includes(s.id)) console.log(`    (${tag}: страница длиннее окна: ${m.docH} > ${h})`)
    console.log(`  ${tag}: ${m.kind} · ${m.rootW}px · база ${JSON.stringify(m.base)} · кнопки ${JSON.stringify(m.btns)} · «${m.text.slice(0, 70)}»`)
    await ctx.close()
  }
  if ((PART === 'shots' || PART === 'all') && !only.length) {   // «уменьшить движение»
    await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { duel: sc.find(x => x.id === 'listen-my').f(ids) } })
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' })
    await ctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, ts[0])
    const page = await ctx.newPage(); await page.goto(urlPl); await page.waitForSelector('.dlp-eq'); await page.waitForTimeout(500)
    const an = await page.evaluate(() => ({ eq: getComputedStyle(document.querySelector('.dlp-eq i')).animationName }))
    console.log('  reduced-motion:', JSON.stringify(an)); if (an.eq !== 'none') fail('reduced-motion: эквалайзер не остановлен')
    await ctx.close()
  }

  if (PART === 'flow' || PART === 'all') {
    const sess = async () => (await api.call('/api/session')).melody?.duel
    const waitFor = async (fn, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(250) } return null }
    const rowsOf = async () => (await api.call('/api/answers?game=' + GAME).catch(() => [])) || []
    await api.reset(); const ts = await api.teams(2, NAMES); const tid = ts.map(t => t.id)
    await api.session({ ...base, melody: {} })
    const pin = p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }
    const errs = []
    const cp = await b.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' }); await cp.addInitScript(pin, PIN)
    const proj = await cp.newPage(); proj.on('pageerror', e => errs.push('проектор: ' + String(e.message || e))); await proj.goto(urlP)
    const ca = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true }); await ca.addInitScript(pin, PIN)
    const adm = await ca.newPage(); adm.on('pageerror', e => errs.push('пульт: ' + String(e.message || e))); await adm.goto(urlA)
    const phones = []
    for (let i = 0; i < 2; i++) {
      const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
      await c.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, ts[i])
      const p = await c.newPage(); p.on('pageerror', e => errs.push('телефон' + i + ': ' + String(e.message || e))); await p.goto(urlPl); phones.push({ c, p, team: ts[i] })
    }
    const ph = id => phones.find(x => x.team.id === id)
    const kindOf = p => p.locator('.dlp-root').getAttribute('data-kind').catch(() => null)
    const click = async (testid, label) => { await adm.locator(`[data-testid=${testid}]`).first().click({ timeout: 8000 }).catch(e => fail(`flow: не нажать ${label || testid}: ${e.message.split('\n')[0]}`)) }
    const seeded = await waitFor(sess, 20000); if (!seeded) fail('flow: состояние не создано')
    await adm.waitForSelector('[data-testid=duel-main][data-kind=start]', { timeout: 15000 }).catch(() => fail('flow: на пульте нет «Стартуем»'))
    // на телефоне до старта — ожидание
    for (const x of phones) { const k = await waitFor(async () => (await kindOf(x.p)) === 'wait', 8000); if (!k) fail('flow: idle — телефон не «wait»: ' + await kindOf(x.p)) }
    await click('duel-main', 'Стартуем')
    const topic = await waitFor(async () => { const d = await sess(); return d && d.stage === 'topic' ? d : null }, 10000); if (!topic) fail('flow: topic не наступил')
    const [first, second] = topic.schedule[0][0].teams
    for (const x of phones) { const k = await waitFor(async () => (await kindOf(x.p)) === 'topic', 8000); if (!k) fail('flow: тема — телефон не «topic»: ' + await kindOf(x.p)) }
    const themeTxt = await phones[0].p.locator('.dlp-theme b').first().textContent(); console.log('  тема на телефоне:', themeTxt); if (!/зиме/.test(themeTxt)) fail('flow: нет темы на телефоне')
    // режим «с телефонов» + время на ответ задаёт пульт
    await click('duel-mode-phones'); await waitFor(async () => (await sess()).over && (await sess()).over.bidMode === 'phones', 8000)
    await click('duel-main', 'К торгу')
    const bid = await waitFor(async () => { const d = await sess(); return d && d.stage === 'bidding' ? d : null }, 10000); if (!bid) fail('flow: bidding не наступил')
    const P1 = ph(first), P2 = ph(second)
    if (!await waitFor(async () => (await kindOf(P1.p)) === 'bid_turn', 8000)) fail('flow: у первой нет сетки ставок: ' + await kindOf(P1.p))
    if (!await waitFor(async () => (await kindOf(P2.p)) === 'bid_wait', 8000)) fail('flow: у второй нет «bid_wait»: ' + await kindOf(P2.p))
    // первая: «Пас» до ставки — подсказка, ничего не уходит; «Поставить» без выбора — подсказка
    await P1.p.locator('.dlp-pass').click({ force: true }); await sleep(400)
    const h1 = await P1.p.locator('.ui-hint').textContent().catch(() => null); console.log('  «Пас» до ставки на телефоне:', h1); if (!h1 || !/Пас до первой/.test(h1)) fail('flow: нет подсказки про пас')
    await P1.p.locator('.dlp-go').click({ force: true }); await sleep(300)
    const h2 = await P1.p.locator('.ui-hint').textContent().catch(() => null); if (!h2 || !/Выберите/.test(h2)) fail('flow: нет подсказки «выберите»')
    if ((await rowsOf()).some(r => /-bid$/.test(r.question_ref))) fail('flow: подсказки что-то отправили')
    // выбор 10 → «Поставить 10 с»; двойной быстрый тап — одна запись
    await P1.p.locator('.dlp-bid', { hasText: /^10$/ }).click()
    const goTxt = await P1.p.locator('.dlp-go').textContent(); if (goTxt !== 'Поставить 10 с') fail('flow: подпись кнопки «' + goTxt + '»')
    await P1.p.locator('.dlp-go').dblclick()
    const folded1 = await waitFor(async () => { const d = await sess(); return d && d.bids.length === 1 ? d : null }, 12000)
    console.log('  ставка 10 с телефона → проектор свернул:', folded1 ? JSON.stringify(folded1.bids) : 'НЕТ'); if (!folded1) fail('flow: ставка с телефона не свернулась')
    const bidRows = (await rowsOf()).filter(r => r.team_id === first && /-bid$/.test(r.question_ref)); console.log('  строк ставки у первой:', bidRows.length, bidRows.map(r => r.answer_text)); if (bidRows.length !== 1) fail('flow: двойная отправка: строк ' + bidRows.length)
    if (!await waitFor(async () => (await kindOf(P1.p)) === 'bid_sent', 8000)) fail('flow: у первой нет «ставка принята»: ' + await kindOf(P1.p))
    const sentTxt = await P1.p.locator('.dlp-big').textContent(); if (!/10/.test(sentTxt)) fail('flow: «принята» без числа: ' + sentTxt)
    if (!await waitFor(async () => (await kindOf(P2.p)) === 'bid_turn', 8000)) fail('flow: у второй нет сетки ставок после ставки первой')
    // у второй 10 серая (не ниже), нажатие — подсказка, выбор не меняется
    const off10 = await P2.p.locator('.dlp-bid', { hasText: /^10$/ }).getAttribute('aria-disabled'); if (off10 !== 'true') fail('flow: у второй 10 не серая')
    await P2.p.locator('.dlp-bid', { hasText: /^10$/ }).click({ force: true }); await sleep(300)
    const h3 = await P2.p.locator('.ui-hint').textContent().catch(() => null); if (!h3 || !/меньше 10/.test(h3)) fail('flow: нет подсказки «меньше 10»: ' + h3)
    await P2.p.locator('.dlp-bid', { hasText: /^6$/ }).click(); await P2.p.locator('.dlp-go').click()
    const folded2 = await waitFor(async () => { const d = await sess(); return d && d.bids.length === 2 ? d : null }, 12000); if (!folded2) fail('flow: вторая ставка не свернулась')
    // первая: пас (двойной тап: первый просит подтверждение)
    if (!await waitFor(async () => (await kindOf(P1.p)) === 'bid_turn', 8000)) fail('flow: у первой нет сетки во втором круге торга')
    await P1.p.screenshot({ path: path.join(OUT, `${THEME}-flow-bid-turn.png`) }).catch(() => {})
    await P1.p.locator('.dlp-pass').click(); await sleep(300)
    if ((await sess()).bids.length !== 2) fail('flow: пас ушёл с первого нажатия')
    const armed = await P1.p.locator('.dlp-pass').textContent(); if (!/Точно/.test(armed)) fail('flow: нет подтверждения пасса: ' + armed)
    await P1.p.locator('.dlp-pass').click()
    const listen = await waitFor(async () => { const d = await sess(); return d && (d.stage === 'listen' || d.stage === 'answering') ? d : null }, 12000)
    console.log('  торг с телефонов: 10 / 6 / пас →', listen ? `играет ${ph(listen.win.team).team.name.slice(0, 12)}… ${listen.win.sec} с` : 'НЕТ'); if (!listen) fail('flow: торг не закончился')
    else if (listen.win.team !== second || listen.win.sec !== 6) fail('flow: победитель торга не вторая с 6 с')
    const actor = listen.order[0]
    if (!await waitFor(async () => (await kindOf(ph(actor).p)) === 'listen', 8000) && (await sess()).stage === 'listen') fail('flow: у играющей нет «listen»')
    await ph(actor).p.screenshot({ path: path.join(OUT, `${THEME}-flow-listen.png`) }).catch(() => {})
    const ans = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 25000); if (!ans) fail('flow: answering не наступил')
    if (ans) {
      const other = ans.order[1]
      if (!await waitFor(async () => (await kindOf(ph(actor).p)) === 'answer', 8000)) fail('flow: у отвечающей нет поля: ' + await kindOf(ph(actor).p))
      if (!await waitFor(async () => (await kindOf(ph(other).p)) === 'answer_wait', 8000)) fail('flow: у соперника нет «answer_wait»')
      const t1 = Number(await ph(actor).p.locator('.dlp-timer').textContent()); const left = (new Date(ans.deadline) - Date.now()) / 1000
      console.log('  таймер у отвечающей:', t1, 'с (серверный дедлайн: ' + left.toFixed(1) + ')'); if (Math.abs(t1 - left) > 3) fail('flow: таймер расходится с дедлайном')
      // перезагрузка телефона посреди набора: черновик возвращается, таймер тот же
      await ph(actor).p.locator('.dlp-input').fill('Три белых'); await sleep(300)
      await ph(actor).p.reload(); await ph(actor).p.waitForSelector('.dlp-input', { timeout: 15000 }).catch(() => fail('flow: после перезагрузки нет поля'))
      const restored = await ph(actor).p.locator('.dlp-input').inputValue().catch(() => ''); console.log('  черновик после перезагрузки:', JSON.stringify(restored)); if (restored !== 'Три белых') fail('flow: черновик не вернулся')
      await ph(actor).p.locator('.dlp-input').fill('Три белых коня')
      await ph(actor).p.locator('.dlp-go').dblclick()
      const row = await waitFor(async () => (await rowsOf()).find(r => r.team_id === actor && r.question_ref === `q-duel-${RN}-0`), 8000)
      console.log('  ответ в базе:', row ? JSON.stringify(row.answer_text) : 'НЕТ'); if (!row || row.answer_text !== 'Три белых коня') fail('flow: ответ не дошёл')
      if ((await rowsOf()).filter(r => r.team_id === actor && r.question_ref === `q-duel-${RN}-0`).length !== 1) fail('flow: двойная отправка ответа')
      const lockedNow = await ph(actor).p.locator('input.dlp-input').count().then(n => n === 0); if (lockedNow !== true) fail('flow: поле не заблокировано после отправки')
      const txtOpp = await ph(other).p.evaluate(() => document.body.innerText); if (/Три белых/.test(txtOpp)) fail('flow: ответ соперника виден на телефоне соперника')
      const r = await waitFor(async () => { const d = await sess(); return d && d.stage === 'result' ? d : null }, 20000)
      console.log('  автопроверка → разбор:', r ? `очки ${JSON.stringify(r.pts)}` : 'НЕТ'); if (!r) fail('flow: матч не закрылся')
      else {
        const win = r.done[0].res.find(x => x.correct)?.team; console.log('  победитель:', win === actor ? 'отвечавшая' : win)
        if (!await waitFor(async () => (await kindOf(ph(actor).p)) === 'result', 8000)) fail('flow: у победителя нет «result»')
        const t = await ph(actor).p.evaluate(() => document.querySelector('.dlp-root').innerText.replace(/\s+/g, ' ')); console.log('  экран победителя:', t); if (!/\+2/.test(t)) fail('flow: нет «+2»')
        const t2 = await ph(other).p.evaluate(() => document.querySelector('.dlp-root').innerText.replace(/\s+/g, ' ')); console.log('  экран соперника:', t2); if (!/\+2/.test(t2)) fail('flow: у соперника нет «+2» победителя');
        await ph(actor).p.screenshot({ path: path.join(OUT, `${THEME}-flow-result-win.png`) }).catch(() => {})
        await ph(other).p.screenshot({ path: path.join(OUT, `${THEME}-flow-result-opp.png`) }).catch(() => {})
      }
    }
    // ── второй матч: промах первой → вторая слушает с той же точки и отвечает → 1 очко; торг снова с телефонов ──
    {
      await adm.waitForSelector('[data-testid=duel-main][data-kind=next]', { timeout: 12000 }).catch(() => fail('flow: нет «Следующая пара»'))
      await click('duel-main', 'Следующая пара')
      const t2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'topic' && d.track === 1 ? d : null }, 10000); if (!t2) fail('flow: второй матч не открылся')
      await adm.waitForSelector('[data-testid=duel-main][data-kind=to_bids]', { timeout: 12000 }).catch(() => fail('flow: нет «К торгу»'))
      await click('duel-main', 'К торгу')
      const b2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'bidding' && d.track === 1 ? d : null }, 10000); if (!b2) fail('flow: второй торг не начался')
            const turnTeam = async () => { for (const x of phones) if (await kindOf(x.p) === 'bid_turn') return x; return null }
      const T1 = await waitFor(turnTeam, 8000); if (!T1) fail('flow: во втором торге ни у кого нет сетки')
      else {
        await T1.p.locator('.dlp-bid', { hasText: /^10$/ }).click(); await T1.p.locator('.dlp-go').click()
        await waitFor(async () => (await sess()).bids.length === 1, 12000)
        const T2 = await waitFor(async () => { const x = await turnTeam(); return x && x.team.id !== T1.team.id ? x : null }, 8000)
        if (!T2) fail('flow: ход не перешёл ко второй'); else { await T2.p.locator('.dlp-bid', { hasText: /^10$/ }).click({ force: true }); await sleep(200); await T2.p.locator('.dlp-bid', { hasText: /^9$/ }).click(); await T2.p.locator('.dlp-go').click() }
        await waitFor(async () => (await sess()).bids.length === 2, 12000)
        const T1b = await waitFor(async () => (await kindOf(T1.p)) === 'bid_turn', 8000); if (!T1b) fail('flow: у первой нет сетки (ход 3)')
        await T1.p.locator('.dlp-bid', { hasText: /^8$/ }).click(); await T1.p.locator('.dlp-go').click()
        await waitFor(async () => (await sess()).bids.length === 3, 12000)
        const T2b = await waitFor(async () => (await kindOf(T2.p)) === 'bid_turn', 8000); if (!T2b) fail('flow: у второй нет сетки (ход 4)')
        await T2.p.locator('.dlp-pass').click(); await T2.p.locator('.dlp-pass').click()
        const l = await waitFor(async () => { const d = await sess(); return d && d.track === 1 && (d.stage === 'listen' || d.stage === 'answering') ? d : null }, 12000)
        if (l) console.log('  второй торг: 10 / 9 / 8 → играет', l.win.sec, 'с'); else fail('flow: второй торг не закончился')
        // порядок торга: ставка 8 держит T1 (она играет), вторая — T2
        const a1 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' && d.track === 1 ? d : null }, 25000)
        if (a1) {
          const first = ph(a1.order[0]), sec = ph(a1.order[1])
          await first.p.locator('.dlp-input').fill('Мимо'); await first.p.locator('.dlp-go').click()
          const l2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'listen2' ? d : null }, 20000)
          console.log('  промах → вторая слушает', l2 ? `(та же точка: ${l2.startSec === a1.startSec})` : 'НЕТ'); if (!l2) fail('flow: ход не ушёл ко второй')
          if (!await waitFor(async () => (await kindOf(first.p)) === 'missed', 8000)) fail('flow: у первой нет «missed»: ' + await kindOf(first.p))
          const mtxt = await first.p.evaluate(() => document.querySelector('.dlp-root').innerText.replace(/\s+/g, ' ')); console.log('  экран первой:', mtxt); if (!/Мимо/.test(mtxt) || !/НЕ УГАДАЛИ/i.test(mtxt)) fail('flow: «не угадали» без её ответа')
          const stxt = await sec.p.evaluate(() => document.querySelector('.dlp-root').innerText); if (/Мимо/.test(stxt)) fail('flow: у второй виден ответ первой')
          await first.p.screenshot({ path: path.join(OUT, `${THEME}-flow-missed.png`) }).catch(() => {})
          const a2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering2' ? d : null }, 20000)
          if (a2) {
            if (!await waitFor(async () => (await kindOf(sec.p)) === 'answer', 8000)) fail('flow: у второй нет поля')
            const sstx = await sec.p.evaluate(() => document.querySelector('.dlp-root').innerText); if (/Мимо/.test(sstx)) fail('flow: у второй при ответе виден ответ первой')
            await sec.p.locator('.dlp-input').fill('Пять минут'); await sec.p.locator('.dlp-go').click()
            const r2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'result' && d.track === 1 ? d : null }, 20000)
            console.log('  вторая ответила верно →', r2 ? `очки ${JSON.stringify(r2.pts)}` : 'НЕТ'); if (!r2) fail('flow: второй матч не закрылся')
            else {
              await sleep(1500)
              const rt = await sec.p.evaluate(() => document.querySelector('.dlp-root').innerText.replace(/\s+/g, ' ')); console.log('  экран второй:', rt); if (!/\+1/.test(rt)) fail('flow: у второй нет «+1»')
              const bt = await first.p.evaluate(() => document.querySelector('.dlp-root').innerText.replace(/\s+/g, ' ')); console.log('  экран первой:', bt); if (!/НЕ УГАДАЛИ/i.test(bt)) fail('flow: у первой нет «не угадали»')
            }
          } else fail('flow: answering2 не наступил')
        } else fail('flow: второй матч не дошёл до ответа')
      }
    }
    if (errs.length) fail('flow: ошибки страницы ' + errs.join(' | ').slice(0, 300))
    await cp.close(); await ca.close(); for (const x of phones) await x.c.close()
  }
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
