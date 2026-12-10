// ═══ «Лабиринт»: ТЕЛЕФОН игрока — рендер на настоящей сборке + замеры + сквозной сценарий (10.138, HANDOFF §3he, этап 5) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер; QP_MAZE=1 добавляет раунд-лабиринт (индекс 15).
// part=shots: состояния телефона на 360/390/412 — горизонтальный скролл (против ЗАДАННОЙ ширины), выход за окно, текст шире рамки,
//   пересечения соседей, дети в рамках родителей, базовая линия шапки, цели нажатия ≥ 44, двери — равные колонки по числу дверей,
//   утечка ответа соперника, отсутствие N/«развилок», reduced-motion.
// part=flow: проектор (1280×720) + пульт (390×844) + ДВА телефона (390×844) на одной игре: «Старт» на пульте → показ карты («смотрите на
//   экран» у обоих) → «Пропустить» → выбор двери С ТЕЛЕФОНА (двойной тап = одна строка; число дверей = генератору) → проектор свернул
//   выбор → пауза → отрывок → поле открыто, черновик переживает перезагрузку → ответ с телефона (двойной тап = одна строка, таймер = серверному
//   дедлайну) → автопроверка → «верно» → ход второй команды → тупик (+0,5) → промах; чужой ответ на телефоне не виден; запросы на запись.
// usage: QP_BOOK_THEME=classic QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/maze/maze-player-check.cjs [--no-build] [--part shots|flow|all] [--vp 360x740,...]
'use strict'
process.env.QP_MAZE = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '360x740,390x844,412x915').split(',').map(s => s.split('x').map(Number))
const PART = opt('--part', 'all')
const OUT = path.resolve(process.env.OUT || 'maze-player-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const NAMES = ['Мандарины и шампанское', 'Самая длинная команда вечера в баре', 'Снежный барс']
const ANS = ['Три белых коня', 'Ёлочка', 'Пять минут', 'Last Christmas', 'Jingle Bells', 'Щелкунчик', 'Снегурочка', 'Новый год', 'Дед Мороз', 'Метель', 'Хоровод', 'Подарок', 'Звёздочка', 'Каникулы']
const ROOT = path.resolve(__dirname, '..', '..')
const GEN = path.join(OUT, 'mazeGen.cjs')
execFileSync('npx', ['esbuild', path.join(ROOT, 'src/lib/mazeGen.ts'), '--bundle', '--platform=node', '--format=cjs', `--outfile=${GEN}`, '--log-level=error'], { cwd: ROOT })
const G = require(GEN)
const SEED = 424242

const MEASURE = W => `(() => {
  const root = document.querySelector('.mzp-root'); if (!root) return { err: 'нет .mzp-root', text: document.body.innerText.slice(0, 80) }
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const vis = e => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
  const name = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\\s+/).join('.') : '') + ' «' + (e.textContent || '').trim().slice(0, 24) + '»'
  const out = { hscroll: document.documentElement.scrollWidth - ${W}, W: ${W}, rootW: Math.round(R(root).w), out: [], textOver: [], overlap: [], inner: [], base: [], tiny: [] }
  for (const e of [...root.querySelectorAll('*')].filter(vis)) {
    const r = R(e)
    if (e.closest('svg') && e.tagName !== 'svg') continue
    if (r.r > ${W} + 1 || r.x < -1) out.out.push(name(e) + ' L' + r.x.toFixed(0) + ' R' + r.r.toFixed(0))
    if (e.matches('button, .mzp-badge, .mzp-turn, .mzp-input, .mzp-final-n, .mzp-who-n, .mzp-door') && e.scrollWidth > e.clientWidth + 1) out.textOver.push(name(e) + ' sw' + e.scrollWidth + '>cw' + e.clientWidth)
  }
  for (const par of root.querySelectorAll('.mzp-center, .mzp-col, .mzp-state, .mzp-top')) {
    const kids = [...par.children].filter(vis).map(k => [k, R(k)])
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i][1], b = kids[j][1]; if (a.x < b.r - 1 && a.r > b.x + 1 && a.y < b.b - 1 && a.b > b.y + 1) out.overlap.push(name(kids[i][0]) + ' × ' + name(kids[j][0])) }
  }
  for (const p of root.querySelectorAll('.mzp-who, .mzp-final-row, .mzp-doors, .mzp-chips, .mzp-head')) { if (!vis(p)) continue; const pr = R(p); for (const k of p.children) { if (!vis(k)) continue; const r = R(k); if (r.r > pr.r + 1.5 || r.x < pr.x - 1.5 || r.b > pr.b + 1.5 || r.y < pr.y - 1.5) out.inner.push(name(k) + ' вне ' + name(p)) } }
  const probe = el => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(s); const y = s.getBoundingClientRect().bottom; s.remove(); return y }
  { const row = root.querySelector('.mzp-head'); const n = row.querySelector('.pl-hname-t')
    if (n.getBoundingClientRect().height <= parseFloat(getComputedStyle(n).lineHeight) * 1.6) { const ys = [probe(n), probe(row.querySelector('.mzp-head-r b'))]; out.base.push(['head', Math.round(Math.abs(ys[0] - ys[1]) * 10) / 10]) } }
  for (const b of root.querySelectorAll('button, input')) if (vis(b) && R(b).h < 44) out.tiny.push(name(b) + ' h' + R(b).h.toFixed(0))
  const g = root.querySelector('.mzp-doors')
  if (g) { const bs = [...g.children].map(R); out.grid = { n: bs.length, wSpread: Math.round((Math.max(...bs.map(b => b.w)) - Math.min(...bs.map(b => b.w))) * 10) / 10, hSpread: Math.round((Math.max(...bs.map(b => b.h)) - Math.min(...bs.map(b => b.h))) * 10) / 10, minH: Math.round(Math.min(...bs.map(b => b.h))), minW: Math.round(Math.min(...bs.map(b => b.w))), cols: getComputedStyle(g).gridTemplateColumns.split(' ').length, right: Math.round(R(g).r), off: [...g.children].filter(c => c.classList.contains('off')).length } }
  out.docH = document.documentElement.scrollHeight
  out.kind = root.dataset.kind; out.text = root.innerText.replace(/\\s+/g, ' ').trim()
  out.btns = [...root.querySelectorAll('button')].filter(vis).map(b => b.textContent.trim())
  out.input = !!root.querySelector('input.mzp-input')
  return out
})()`

async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const RN = 15
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const urlP = `${ORIGIN}/quiz-party/#/?room=stand&lite=0`, urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlPl = `${ORIGIN}/quiz-party/#/player?room=stand`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const dl = s => iso(Date.now() + s * 1000)
  const tseed = i => 1000 + i * 977
  const doorOf = (ti, fork, kind) => G.mazeDoors(SEED, tseed(ti), fork).find(d => d.kind === kind).digit
  const forkWith = k => { for (let f = 0; f < 30; f++) if (G.mazeDoors(SEED, tseed(0), f).length === k) return f; throw new Error('нет развилки на ' + k) }
  const F2 = forkWith(2), F3 = forkWith(3)
  const mv = (ids, ti, turn, fork, outcome, door) => ({ turn, team: ids[ti], fork, door: door ?? doorOf(ti, fork, outcome === 'dead' ? 'dead' : 'forward'), track: turn % 14, ok: outcome !== 'miss', outcome, by: 'auto' })
  const mz = (ids, o) => ({ round: RN, game: GAME, seed: SEED, teamSeeds: Object.fromEntries(ids.map((t, i) => [t, tseed(i)])), order: ids,
    startScores: Object.fromEntries(ids.map((t, i) => [t, [14, 17, 11][i]])), turn: 0, stage: 'choose', moves: [], guessed: [], ...o })
  const cur = (ids, ti, turn, fork, extra) => ({ team: ids[ti], turn, fork, ...extra })
  const base = { pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const PH = { over: { chooseMode: 'phones' } }
  const sc = []; const mk = (id, want, me, f, rows) => sc.push({ id, want, me, f, rows })
  const door = (ids, turn, extra = {}) => ({ team_id: ids[0], question_ref: `q-maze-${RN}-${turn}-door`, round_number: RN, answer_text: String(doorOf(0, F2, 'forward')), ...extra })
  const A = (ids, ti, turn, txt, ex) => ({ team_id: ids[ti], question_ref: `q-maze-${RN}-${turn}`, round_number: RN, answer_text: txt, ...ex })
  const live = (ids, ti, fork, extra) => cur(ids, ti, 0, fork, { door: doorOf(ti, fork, 'forward'), track: 3, ...extra })
  const SECRET = 'СЕКРЕТ-СОПЕРНИКА'
  mk('idle', 'wait', 0, ids => mz(ids, { stage: 'idle' }))
  mk('preview', 'preview', 0, ids => mz(ids, { stage: 'preview', cur: cur(ids, 0, 0, 0, { previewUntil: dl(300) }) }))
  mk('preview-other', 'preview', 1, ids => mz(ids, { stage: 'preview', cur: cur(ids, 0, 0, 0, { previewUntil: dl(300) }) }))
  mk('choose-2', 'choose', 0, ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, F2), ...PH }))
  mk('choose-3', 'choose', 0, ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, F3), ...PH }))
  mk('choose-closed', 'choose', 0, ids => mz(ids, { stage: 'choose', turn: 4, moves: [mv(ids, 0, 0, F3, 'dead')], guessed: [0], cur: cur(ids, 0, 4, F3), ...PH }))
  mk('choose-sent', 'choose_sent', 0, ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, F2), ...PH }), ids => [door(ids, 0)])
  mk('choose-voice', 'choose_voice', 0, ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, F3) }))
  mk('choose-other', 'other', 1, ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, F2), ...PH }), ids => [door(ids, 0, { answer_text: '7' })])
  mk('pause', 'pause', 0, ids => mz(ids, { stage: 'pause', cur: live(ids, 0, F2, { pauseUntil: dl(2.2) }) }))
  mk('listen', 'listen', 0, ids => mz(ids, { stage: 'listen', cur: live(ids, 0, F3, { startSec: 2, listenSec: 300 }) }))
  mk('listen-sent', 'answer_sent', 0, ids => mz(ids, { stage: 'listen', cur: live(ids, 0, F2, { startSec: 2, listenSec: 300 }) }), ids => [A(ids, 0, 0, 'Очень длинный ответ команды, который никак не помещается в одну строку на телефоне, и ещё немного про Новый год')])
  mk('answer', 'answer', 0, ids => mz(ids, { stage: 'answering', cur: live(ids, 0, F2, { startSec: 2, listenSec: 10, deadline: dl(14) }) }))
  mk('answer-low', 'answer', 0, ids => mz(ids, { stage: 'answering', cur: live(ids, 0, F2, { startSec: 2, listenSec: 10, deadline: dl(4) }) }))
  mk('answer-sent', 'answer_sent', 0, ids => mz(ids, { stage: 'answering', cur: live(ids, 0, F2, { startSec: 2, listenSec: 10, deadline: dl(9) }) }), ids => [A(ids, 0, 0, 'Три белых коня')])
  mk('answer-late', 'answer_late', 0, ids => mz(ids, { stage: 'answering', cur: live(ids, 0, F2, { startSec: 2, listenSec: 10, deadline: dl(-3) }) }))
  mk('other-listen', 'other', 1, ids => mz(ids, { stage: 'listen', cur: live(ids, 0, F2, { startSec: 2, listenSec: 300 }) }))
  mk('other-answer', 'other', 1, ids => mz(ids, { stage: 'answering', cur: live(ids, 0, F2, { startSec: 2, listenSec: 10, deadline: dl(11) }) }), ids => [A(ids, 0, 0, SECRET)])
  mk('verdict-ok', 'ok', 0, ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, F2, 'forward')], guessed: [3], cur: live(ids, 0, F2, { nextAt: dl(300) }) }))
  mk('verdict-dead', 'dead', 0, ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, F2, 'dead')], guessed: [3], cur: cur(ids, 0, 0, F2, { door: doorOf(0, F2, 'dead'), track: 3, nextAt: dl(300) }) }))
  mk('verdict-miss', 'miss', 0, ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, F2, 'miss')], cur: live(ids, 0, F2, { nextAt: dl(300) }) }), ids => [A(ids, 0, 0, SECRET)])
  mk('other-verdict', 'other', 1, ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, F2, 'forward')], guessed: [3], cur: live(ids, 0, F2, { nextAt: dl(300) }) }))
  mk('exited', 'exited', 1, ids => mz(ids, { stage: 'choose', turn: 5, exits: { [ids[1]]: 4 }, lastTurn: 6, cur: cur(ids, 0, 5, F2), ...PH }))
  mk('done', 'done', 0, ids => mz(ids, { stage: 'done', turn: 12, moves: [mv(ids, 0, 0, 0, 'forward'), mv(ids, 0, 3, 1, 'forward'), mv(ids, 1, 1, 0, 'dead')], exits: {}, guessed: [0, 1, 2], cur: undefined }))
  mk('done-third', 'done', 2, ids => mz(ids, { stage: 'done', turn: 12, moves: [mv(ids, 0, 0, 0, 'forward'), mv(ids, 1, 1, 0, 'forward'), mv(ids, 1, 3, 1, 'forward')], exits: {}, guessed: [0, 1, 2], cur: undefined }))
  const only = (process.env.ONLY || '').split(',').filter(Boolean)

  if (PART === 'shots' || PART === 'all') for (const [w, h] of VPS) for (const s of sc) {
    if (only.length && !only.includes(s.id)) continue
    await api.reset(); const nt = s.id.includes('third') || s.id === 'done' ? 3 : 2
    const ts = await api.teams(nt, NAMES); const ids = ts.map(t => t.id)
    if (s.rows) await api.answers(s.rows(ids))
    await api.session({ ...base, melody: { maze: s.f(ids) } })
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
    await ctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, ts[s.me])
    const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => errs.push(String(e.message || e)))
    await page.goto(urlPl)
    await page.waitForSelector('.mzp-root', { timeout: 25000 }).catch(() => fail(`${s.id} ${w}: нет экрана лабиринта`))
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(2600)
    let m
    try { m = await page.evaluate(MEASURE(w)) } catch (e) { fail(`${s.id} ${w}: ${e.message}`); await ctx.close(); continue }
    const tag = `${THEME}-${s.id}-${w}x${h}`
    await page.screenshot({ path: path.join(OUT, `${tag}.png`), fullPage: true }).catch(() => {})
    if (m.err) { fail(`${tag}: ${JSON.stringify(m)}`); await ctx.close(); continue }
    fs.writeFileSync(path.join(OUT, `${tag}.json`), JSON.stringify(m, null, 1))
    if (m.kind !== s.want) fail(`${tag}: экран «${m.kind}», ждали «${s.want}»`)
    if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
    if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
    if (m.out.length) fail(`${tag}: вне окна ${m.out.slice(0, 3).join(' ; ')}`)
    if (m.textOver.length) fail(`${tag}: текст шире рамки ${m.textOver.slice(0, 3).join(' ; ')}`)
    if (m.overlap.length) fail(`${tag}: пересечения ${m.overlap.join(' ; ')}`)
    if (m.inner.length) fail(`${tag}: ребёнок вне рамки ${m.inner.slice(0, 3).join(' ; ')}`)
    const bad1 = m.base.filter(x => x[1] > 1); if (bad1.length) fail(`${tag}: базовая линия ${JSON.stringify(bad1)}`)
    if (m.tiny.length) fail(`${tag}: мелкие цели нажатия ${m.tiny.join(' ; ')}`)
    if (m.grid) {
      const k = s.id === 'choose-3' || s.id === 'choose-closed' ? 3 : 2
      if (m.grid.n !== k || m.grid.cols !== k || m.grid.wSpread > 1 || m.grid.hSpread > 1 || m.grid.minH < 44) fail(`${tag}: двери ${JSON.stringify(m.grid)} (ждали ${k})`)
      if (m.grid.right > w - 8) fail(`${tag}: двери касаются края ${m.grid.right}`)
      if (s.id === 'choose-closed' && m.grid.off !== 1) fail(`${tag}: закрытая дверь не серая (${m.grid.off})`)
    }
    if (m.text.includes(SECRET)) fail(`${tag}: виден ответ СОПЕРНИКА/чужой текст`)
    if (/\bиз \d+|развилк|мелодий на пути/i.test(m.text)) fail(`${tag}: на экране число пути/развилок: ${m.text.slice(0, 80)}`)
    if (s.id === 'verdict-ok' && /Три белых|Ёлочка/.test(m.text)) fail(`${tag}: виден правильный ответ`)
    console.log(`  ${tag}: ${m.kind} · ${m.rootW}px · кнопки ${JSON.stringify(m.btns)} · «${m.text.slice(0, 60)}»${m.grid ? ' · двери ' + m.grid.n + ' (' + m.grid.minW + '×' + m.grid.minH + ')' : ''}`)
    await ctx.close()
  }
  if ((PART === 'shots' || PART === 'all') && !only.length) {   // «уменьшить движение»
    await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { maze: sc.find(x => x.id === 'listen').f(ids) } })
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' })
    await ctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, ts[0])
    const page = await ctx.newPage(); await page.goto(urlPl); await page.waitForSelector('.mzp-eq'); await page.waitForTimeout(500)
    const an = await page.evaluate(() => ({ eq: getComputedStyle(document.querySelector('.mzp-eq i')).animationName }))
    console.log('  reduced-motion:', JSON.stringify(an)); if (an.eq !== 'none') fail('reduced-motion: эквалайзер не остановлен')
    await ctx.close()
  }

  if (PART === 'flow' || PART === 'all') {
    const sess = async () => (await api.call('/api/session')).melody?.maze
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
    const phones = []; const writes = []     // журнал запросов на запись с телефонов
    for (let i = 0; i < 2; i++) {
      const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
      await c.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, ts[i])
      const p = await c.newPage(); p.on('pageerror', e => errs.push('телефон' + i + ': ' + String(e.message || e)))
      p.on('request', r => { if (r.method() !== 'GET' && /answers/.test(r.url())) writes.push({ i, url: r.url(), body: r.postData() || '' }) })
      await p.goto(urlPl); phones.push({ c, p, team: ts[i] })
    }
    const ph = id => phones.find(x => x.team.id === id)
    const kindOf = p => p.locator('.mzp-root').getAttribute('data-kind').catch(() => null)
    const click = async (testid, label) => { await adm.locator(`[data-testid=${testid}]`).first().click({ timeout: 8000 }).catch(e => fail(`flow: не нажать ${label || testid}: ${e.message.split('\n')[0]}`)) }
    const wk = async (x, k, ms = 8000) => { const ok = await waitFor(async () => (await kindOf(x.p)) === k, ms); if (!ok) fail(`flow: телефон ${tid.indexOf(x.team.id)} ждали «${k}», а «${await kindOf(x.p)}»`); return !!ok }
    const seeded = await waitFor(sess, 25000); if (!seeded) fail('flow: состояние не создано')
    await adm.waitForSelector('[data-testid=maze-main][data-kind=start]', { timeout: 15000 }).catch(() => fail('flow: на пульте нет «Старт»'))
    for (const x of phones) await wk(x, 'wait')
    // режим «с телефонов» и короткая пауза/ответ задаёт пульт
    await click('maze-settings-toggle'); await click('maze-mode-phones')
    await waitFor(async () => { const d = await sess(); return d.over && d.over.chooseMode === 'phones' }, 8000)
    await click('maze-set-pauseSec-minus'); await sleep(900); await click('maze-set-pauseSec-minus'); await sleep(900)
    await click('maze-settings-toggle')
    await click('maze-main', 'Старт')
    const pv = await waitFor(async () => { const d = await sess(); return d && d.stage === 'preview' ? d : null }, 10000); if (!pv) fail('flow: показ карты не начался')
    for (const x of phones) await wk(x, 'preview')
    console.log('  показ карты: у обоих телефонов «смотрите на экран»')
    await phones[0].p.screenshot({ path: path.join(OUT, `${THEME}-flow-preview.png`) }).catch(() => {})
    await click('maze-main', 'Пропустить показ карты')
    const ch = await waitFor(async () => { const d = await sess(); return d && d.stage === 'choose' ? d : null }, 10000); if (!ch) fail('flow: choose не наступил')
    const t1 = ch.cur.team, T1 = ph(t1), T2 = phones.find(x => x !== T1)
    await wk(T1, 'choose'); await wk(T2, 'other')
    const want = G.mazeDoors(ch.seed, ch.teamSeeds[t1], ch.cur.fork)
    const nDoors = await T1.p.locator('.mzp-door').count()
    console.log('  дверей на телефоне', nDoors, '· по генератору', want.length, '· пульт:', await adm.locator('[data-testid=maze-door]').count())
    if (nDoors !== want.length || nDoors !== await adm.locator('[data-testid=maze-door]').count()) fail('flow: число дверей телефона ≠ генератору/пульту')
    const labels = await T1.p.locator('.mzp-door').allTextContents(); if (labels.join() !== want.map(x => x.digit).join()) fail('flow: цифры дверей не совпали: ' + labels)
    await T1.p.screenshot({ path: path.join(OUT, `${THEME}-flow-choose.png`) }).catch(() => {})
    // подсказка «Выбрать» без выбора
    await T1.p.locator('.mzp-go').click({ force: true }); await sleep(300)
    const hn = await T1.p.locator('.ui-hint').textContent().catch(() => null); if (!hn || !/Выберите/.test(hn)) fail('flow: нет подсказки «выберите дорогу»')
    if ((await rowsOf()).some(r => /-door$/.test(r.question_ref))) fail('flow: подсказка что-то отправила')
    const fwd = want.find(x => x.kind === 'forward').digit
    await T1.p.locator('.mzp-door', { hasText: new RegExp('^' + fwd + '$') }).click()
    await T1.p.locator('.mzp-go').dblclick()
    const pz = await waitFor(async () => { const d = await sess(); return d && d.stage === 'pause' ? d : null }, 12000)
    console.log('  дверь', fwd, 'с телефона → проектор свернул:', pz ? `pause, дверь ${pz.cur.door}, трек ${pz.cur.track}` : 'НЕТ'); if (!pz) fail('flow: выбор с телефона не свернулся'); else if (pz.cur.door !== fwd) fail('flow: выбрана не та дверь')
    const doorRows = (await rowsOf()).filter(r => r.team_id === t1 && /-door$/.test(r.question_ref))
    const doorPosts = writes.filter(w => w.i === phones.indexOf(T1) && /-door/.test(w.body))
    console.log('  строк двери в базе:', doorRows.length, '· запросов на запись двери с телефона:', doorPosts.length); if (doorRows.length !== 1) fail('flow: двойной тап «Выбрать» — строк ' + doorRows.length); if (doorPosts.length !== 1) fail('flow: двойной тап — запросов ' + doorPosts.length)
    if (doorRows[0] && /stake/.test(JSON.stringify(doorRows[0])) && doorRows[0].stake != null) fail('flow: у строки двери есть stake')
    // пауза на стенде короче опроса телефона (2 с): экран «пауза» ловим, только если успели; «слушайте» уже значит, что пауза прошла
    if (pz) {
      const sawPause = await waitFor(async () => (await kindOf(T1.p)) === 'pause', 3000)
      if (sawPause) { const dn = await T1.p.locator('.mzp-ring b').textContent({ timeout: 2000 }).catch(() => null); if (Number(dn) !== fwd) fail('flow: цифра в кольце паузы ' + dn) }
      else console.log('  пауза короче опроса телефона — экран паузы не пойман (не ошибка)')
    }
    await wk(T1, 'listen', 25000)
    await T1.p.screenshot({ path: path.join(OUT, `${THEME}-flow-listen.png`) }).catch(() => {})
    // поле открыто со стартом трека; черновик переживает перезагрузку
    await T1.p.locator('.mzp-input').fill('Три бел'); await sleep(300)
    await T1.p.reload(); await T1.p.waitForSelector('.mzp-input', { timeout: 15000 }).catch(() => fail('flow: после перезагрузки нет поля'))
    const restored = await T1.p.locator('.mzp-input').inputValue().catch(() => ''); console.log('  черновик после перезагрузки:', JSON.stringify(restored)); if (restored !== 'Три бел') fail('flow: черновик не вернулся')
    const an = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 40000); if (!an) fail('flow: answering не наступил')
    if (an) {
      await wk(T1, 'answer'); await wk(T2, 'other')
      const [txt, nowP] = await T1.p.evaluate(() => [document.querySelector('.mzp-timer').textContent, Date.now()])
      const exact = (new Date(an.cur.deadline) - nowP) / 1000
      console.log('  таймер на телефоне:', txt, 'с · серверный дедлайн через', exact.toFixed(2), 'с'); if (Math.abs(Number(txt) - Math.ceil(exact)) > 1) fail('flow: таймер расходится с дедлайном > 1 с')
      const inp0 = await T1.p.locator('.mzp-input').inputValue(); if (inp0 !== 'Три бел') fail('flow: черновик пропал при переходе в answering: ' + inp0)
      const right = ANS[an.cur.track]
      await T1.p.locator('.mzp-input').fill(right)
      await T1.p.locator('.mzp-go').dblclick()
      const myRef = `q-maze-${RN}-${an.cur.turn}`
      const row = await waitFor(async () => (await rowsOf()).find(r => r.team_id === t1 && r.question_ref === myRef), 8000)
      const posts = writes.filter(w => w.i === phones.indexOf(T1) && w.body.includes(myRef) && !/-door/.test(w.body))
      console.log('  ответ в базе:', row ? JSON.stringify(row.answer_text) : 'НЕТ', '· строк:', (await rowsOf()).filter(r => r.team_id === t1 && r.question_ref === myRef).length, '· запросов на запись:', posts.length)
      if (!row || row.answer_text !== right) fail('flow: ответ не дошёл'); if ((await rowsOf()).filter(r => r.team_id === t1 && r.question_ref === myRef).length !== 1) fail('flow: двойная отправка ответа'); if (posts.length !== 1) fail('flow: двойной тап «Отправить» — запросов ' + posts.length)
      if (row && row.stake != null) fail('flow: у строки ответа есть stake: ' + row.stake)
      if ((await T1.p.locator('input.mzp-input').count()) !== 0) fail('flow: поле не заблокировано после отправки')
      const other = await T2.p.evaluate(() => document.body.innerText); if (other.includes(right)) fail('flow: ответ соперника виден на телефоне соперника')
      const v1 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'verdict' ? d : null }, 15000)
      console.log('  автопроверка →', v1 ? v1.moves[v1.moves.length - 1].outcome : 'НЕТ'); if (!v1 || v1.moves[0].outcome !== 'forward') fail('flow: ждали forward')
      await wk(T1, 'ok', 6000)
      const okTxt = await T1.p.evaluate(() => document.querySelector('.mzp-root').innerText.replace(/\s+/g, ' ')); console.log('  экран победителя хода:', okTxt); if (!/\+0,5/.test(okTxt)) fail('flow: нет «+0,5»'); if (okTxt.includes(right)) fail('flow: правильный ответ на телефоне')
      await T1.p.screenshot({ path: path.join(OUT, `${THEME}-flow-ok.png`) }).catch(() => {})
    }
    // ── ход второй команды: первый ход → показ карты → пропустить → ТУПИК ──
    await adm.waitForSelector('[data-testid=maze-main][data-kind=next]', { timeout: 10000 }).catch(() => fail('flow: нет «Дальше»'))
    await click('maze-main', 'Дальше')
    const p2 = await waitFor(async () => { const d = await sess(); return d && (d.stage === 'preview' || d.stage === 'choose') && d.cur.team !== t1 ? d : null }, 10000); if (!p2) fail('flow: ход второй команды не открылся')
    if (p2 && p2.stage === 'preview') { await wk(T1, 'preview'); await wk(T2, 'preview'); await click('maze-main', 'Пропустить'); await waitFor(async () => (await sess()).stage === 'choose', 8000) }
    await wk(T2, 'choose'); await wk(T1, 'other')
    const c2 = await sess(); const dead = G.mazeDoors(c2.seed, c2.teamSeeds[T2.team.id], c2.cur.fork).find(x => x.kind === 'dead').digit
    await T2.p.locator('.mzp-door', { hasText: new RegExp('^' + dead + '$') }).click(); await T2.p.locator('.mzp-go').click()
    const an2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 40000); if (!an2) fail('flow: второй ход не дошёл до ответа')
    if (an2) {
      await wk(T2, 'answer'); await T2.p.locator('.mzp-input').fill(ANS[an2.cur.track]); await T2.p.locator('.mzp-input').press('Enter')
      const v2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'verdict' ? d : null }, 15000)
      const m2 = v2 && v2.moves[v2.moves.length - 1]; console.log('  тупик: верный ответ →', m2 ? m2.outcome : 'НЕТ'); if (!m2 || m2.outcome !== 'dead') fail('flow: ждали dead')
      await wk(T2, 'dead', 6000)
      const dt = await T2.p.evaluate(() => document.querySelector('.mzp-root').innerText.replace(/\s+/g, ' ')); console.log('  экран тупика:', dt); if (!/\+0,5/.test(dt)) fail('flow: тупик без «+0,5»')
      await T2.p.screenshot({ path: path.join(OUT, `${THEME}-flow-dead.png`) }).catch(() => {})
    }
    // ── третий ход: первая команда снова на развилке 1 (без показа карты), неверный ответ → «не угадали»; чужой текст не виден ──
    await click('maze-main', 'Дальше')
    const c3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'choose' && d.cur.team === t1 ? d : null }, 12000); if (!c3) fail('flow: третий ход не открылся')
    else {
      await wk(T1, 'choose')
      const f3 = G.mazeDoors(c3.seed, c3.teamSeeds[t1], c3.cur.fork).find(x => x.kind === 'forward').digit
      await T1.p.locator('.mzp-door', { hasText: new RegExp('^' + f3 + '$') }).click(); await T1.p.locator('.mzp-go').click()
      const an3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 40000)
      if (an3) {
        await wk(T1, 'answer'); await T1.p.locator('.mzp-input').fill(SECRET); await T1.p.locator('.mzp-go').click()
        const v3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'verdict' ? d : null }, 20000)
        console.log('  промах →', v3 ? v3.moves[v3.moves.length - 1].outcome : 'НЕТ'); if (!v3) fail('flow: промах не засчитан')
        await wk(T1, 'miss', 6000)
        const mt = await T1.p.evaluate(() => document.querySelector('.mzp-root').innerText.replace(/\s+/g, ' ')); if (mt.includes(SECRET)) fail('flow: на экране промаха виден собственный ответ/секрет')
        const ot = await T2.p.evaluate(() => document.body.innerText); if (ot.includes(SECRET)) fail('flow: текст ответа первой команды виден второй')
        await T1.p.screenshot({ path: path.join(OUT, `${THEME}-flow-miss.png`) }).catch(() => {})
      } else fail('flow: третий ход не дошёл до ответа')
    }
    // конец: два нажатия «Завершить лабиринт» → done на обоих телефонах
    await click('maze-end'); await sleep(400); await click('maze-end')
    const dn = await waitFor(async () => { const d = await sess(); return d && d.stage === 'done' ? d : null }, 10000); if (!dn) fail('flow: done не наступил')
    for (const x of phones) await wk(x, 'done', 8000)
    await T1.p.screenshot({ path: path.join(OUT, `${THEME}-flow-done.png`) }).catch(() => {})
    console.log('  запросов на запись с телефонов:', writes.length, JSON.stringify(writes.map(w => [w.i, (/q-maze-\d+-\d+(-door)?/.exec(w.body) || [''])[0]])))
    if (errs.length) fail('flow: ошибки страницы ' + errs.join(' | ').slice(0, 300))
    await cp.close(); await ca.close(); for (const x of phones) await x.c.close()
  }
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
