// ═══ «Лабиринт»: ПУЛЬТ ведущего — рендер на настоящей сборке + замеры + сквозной сценарий (10.137, HANDOFF §3he, этап 4) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер; QP_MAZE=1 добавляет раунд-лабиринт (индекс 15).
// part=shots: состояния пульта на 360/390/412 (телефон) и 768/1366 (планшет/окно), каждое — с закрытыми и ОТКРЫТЫМИ настройками. Числа: горизонтальный
//   скролл (против ЗАДАННОЙ ширины), выход за окно, текст шире рамки, пересечения соседей, базовая линия «имя · баллы» (≤ 1 px), двери — равные колонки,
//   цели нажатия ≥ 40 px, настройки раскрываются в любой стадии. + paper-пакет на 360 и 1366.
// part=flow: сквозной сценарий — проектор (1280×720, PIN) и пульт (390×844, PIN) на одной игре; всё нажимается на пульте настоящими кликами:
//   «Старт» → показ карты → «Пропустить» → настройки (пауза 1 с, ответ 20 с, граница с подсказкой) → дверь → пауза → отрывок играет проектор → ответ →
//   автопроверка ok → «Дальше» → тупик (+0,5) → промах → «Всё-таки верно» → «Завершить лабиринт» (два нажатия) → done → итоги `q-maze-res-15` →
//   смена очков за 1 место на пульте → итоги переписаны и равны независимой формуле → «Завершить раунд».
// usage: QP_BOOK_THEME=classic QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/maze/maze-admin-check.cjs [--no-build] [--part shots|flow|all] [--vp 360x740,...]
'use strict'
process.env.QP_MAZE = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '360x740,390x844,412x915,768x1024,1366x768').split(',').map(s => s.split('x').map(Number))
const PART = opt('--part', 'all')
const OUT = path.resolve(process.env.OUT || 'maze-admin-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const NAMES = ['Мандарины и шампанское', 'Самая длинная команда вечера в баре', 'Снежный барс']
const ANS = ['Три белых коня', 'Ёлочка', 'Пять минут', 'Last Christmas', 'Jingle Bells', 'Щелкунчик', 'Снегурочка', 'Новый год', 'Дед Мороз', 'Метель', 'Хоровод', 'Подарок', 'Звёздочка', 'Каникулы']
const ROOT = path.resolve(__dirname, '..', '..')
const GEN = path.join(OUT, 'mazeGen.cjs')
execFileSync('npx', ['esbuild', path.join(ROOT, 'src/lib/mazeGen.ts'), '--bundle', '--platform=node', '--format=cjs', `--outfile=${GEN}`, '--log-level=error'], { cwd: ROOT })
const G = require(GEN)
const SEED = 424242

const MEASURE = W => `(() => {
  const root = document.querySelector('.adm-maze'); if (!root) return { err: 'нет .adm-maze', text: document.body.innerText.slice(0, 80) }
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const vis = e => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
  const name = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\\s+/).join('.') : '') + ' «' + (e.textContent || '').trim().slice(0, 24) + '»'
  const out = { hscroll: document.documentElement.scrollWidth - ${W}, W: ${W}, rootW: Math.round(R(root).w), out: [], textOver: [], overlap: [], base: [], tiny: [], inner: [] }
  const all = [...root.querySelectorAll('*')].filter(vis)
  for (const e of all) {
    const r = R(e)
    if (r.r > ${W} + 1 || r.x < -1) out.out.push(name(e) + ' L' + r.x.toFixed(0) + ' R' + r.r.toFixed(0))
    if (e.matches('button, .mza-nm, .mza-ans-t, .mza-key, .mza-judge, .mza-cap, .mza-out') && e.scrollWidth > e.clientWidth + 1) out.textOver.push(name(e) + ' sw' + e.scrollWidth + '>cw' + e.clientWidth)
  }
  const kids = [...root.children].filter(vis).map(k => [k, R(k)])
  for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i][1], b = kids[j][1]; if (a.x < b.r - 1 && a.r > b.x + 1 && a.y < b.b - 1 && a.b > b.y + 1) out.overlap.push(name(kids[i][0]) + ' × ' + name(kids[j][0])) }
  for (const p of root.querySelectorAll('.mza-card, .mza-ans, .mza-set-b, .mza-row, .mza-doors, .mza-grid, .mza-step, .mza-seg, .mza-out, .mza-prev, .mza-set-t')) { if (!vis(p)) continue; const pr = R(p); for (const k of p.children) { if (!vis(k)) continue; const r = R(k); if (r.r > pr.r + 1.5 || r.x < pr.x - 1.5 || r.b > pr.b + 1.5 || r.y < pr.y - 1.5) out.inner.push(name(k) + ' ⊄ ' + name(p).slice(0, 30)) } }
  const probe = el => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(s); const y = s.getBoundingClientRect().bottom; s.remove(); return y }
  for (const c of root.querySelectorAll('.mza-card')) {
    if (!vis(c)) continue
    const nm = c.querySelector('.mza-nm'), pts = c.querySelector('.mza-pts')
    const one = e => e && e.getBoundingClientRect().height < parseFloat(getComputedStyle(e).lineHeight) * 1.6
    if (nm && !one(nm)) continue
    const ys = []; if (nm) ys.push(probe(nm)); if (pts) ys.push(probe(pts))
    if (ys.length > 1) out.base.push(Math.round((Math.max(...ys) - Math.min(...ys)) * 10) / 10)
  }
  const g = root.querySelector('.mza-grid')
  if (g) { const bs = [...g.children].map(R); const k = +getComputedStyle(g.parentElement).getPropertyValue('--k'); out.grid = { n: bs.length, k, wSpread: Math.round((Math.max(...bs.map(b => b.w)) - Math.min(...bs.map(b => b.w))) * 10) / 10, hSpread: Math.round((Math.max(...bs.map(b => b.h)) - Math.min(...bs.map(b => b.h))) * 10) / 10, minH: Math.round(Math.min(...bs.map(b => b.h))), minW: Math.round(Math.min(...bs.map(b => b.w))), cols: getComputedStyle(g).gridTemplateColumns.split(' ').length, fill: Math.round((bs[bs.length - 1].r - bs[0].x) - R(g).w) } }
  for (const b of root.querySelectorAll('button')) if (vis(b) && R(b).h < 40) out.tiny.push(name(b) + ' h' + R(b).h.toFixed(0))
  const main = root.querySelector('.mza-main'); out.main = main ? { text: main.textContent, w: Math.round(R(main).w), h: Math.round(R(main).h), live: main.classList.contains('live') } : null
  out.mainFull = main ? Math.round(R(main).w) - Math.round(R(root).w) : null
  out.steps = [...root.querySelectorAll('.mza-bar i')].map(i => i.className || '-').join(',')
  out.cards = [...root.querySelectorAll('.mza-card')].map(c => c.textContent.replace(/\\s+/g, ' ').trim())
  out.btns = [...root.querySelectorAll('button')].filter(vis).map(b => b.textContent.trim())
  const set = root.querySelector('[data-testid=maze-settings]'); out.settings = set ? { rows: set.querySelectorAll('.mza-srow').length, vals: [...set.querySelectorAll('.mza-step-v')].map(e => e.textContent), steppers: [...set.querySelectorAll('.mza-step')].map(s => { const b = [...s.children].map(R); return { w: Math.round(b[0].w) + '/' + Math.round(b[2].w), h: Math.round(Math.min(b[0].h, b[2].h)) } }) } : null
  out.hasAnswer = !!root.querySelector('[data-testid=maze-answer]')
  out.phoneAnswerText = !!root.querySelector('.mza-ans-t')
  return out
})()`

async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE, PACK_PAPER } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const RN = 15
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlP = `${ORIGIN}/quiz-party/#/?room=stand&lite=0`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const dl = s => iso(Date.now() + s * 1000)
  const tseed = i => 1000 + i * 977
  const doorOf = (ti, fork, kind) => G.mazeDoors(SEED, tseed(ti), fork).find(d => d.kind === kind).digit
  const mv = (ids, ti, turn, fork, outcome, door) => ({ turn, team: ids[ti], fork, door: door ?? doorOf(ti, fork, outcome === 'dead' ? 'dead' : 'forward'), track: turn % 14, ok: outcome !== 'miss', outcome, by: 'auto' })
  const mz = (ids, o) => ({ round: RN, game: GAME, seed: SEED, teamSeeds: Object.fromEntries(ids.map((t, i) => [t, tseed(i)])), order: ids,
    startScores: Object.fromEntries(ids.map((t, i) => [t, [14, 17, 11][i]])), turn: 0, stage: 'choose', moves: [], guessed: [], ...o })
  const cur = (ids, ti, turn, fork, extra) => ({ team: ids[ti], turn, fork, ...extra })
  const sc = []; const mk = (id, n, f, rows, o = {}) => sc.push({ id, n, f, rows, ...o })
  const ab = (ids, i, turn, over = {}) => ({ team_id: ids[i], question_ref: `q-maze-${RN}-${turn}`, round_number: RN, answer_text: 'Три белых коня', is_correct: null, ...over })
  const deepMoves = ids => [mv(ids, 0, 0, 0, 'forward'), mv(ids, 1, 1, 0, 'dead'), mv(ids, 0, 2, 1, 'forward'), mv(ids, 1, 3, 0, 'forward'), mv(ids, 0, 4, 2, 'dead')]
  for (const nt of [2, 3]) {
    mk(`idle-${nt}`, nt, ids => mz(ids, { stage: 'idle' }))
    mk(`preview-${nt}`, nt, ids => mz(ids, { stage: 'preview', cur: cur(ids, 0, 0, 0, { previewUntil: dl(300) }) }))
    mk(`choose-${nt}`, nt, ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, 0) }))
    mk(`choose-closed-${nt}`, nt, ids => mz(ids, { stage: 'choose', turn: 5, moves: deepMoves(ids), guessed: [0, 1, 2], cur: cur(ids, 0, 5, 2) }))
    mk(`choose-phones-${nt}`, nt, ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, 0), over: { chooseMode: 'phones' } }))
    mk(`pause-${nt}`, nt, ids => mz(ids, { stage: 'pause', cur: cur(ids, 0, 0, 0, { door: doorOf(0, 0, 'forward'), track: 3, pauseUntil: dl(300) }) }))
    mk(`listen-${nt}`, nt, ids => mz(ids, { stage: 'listen', cur: cur(ids, 0, 0, 0, { door: doorOf(0, 0, 'forward'), track: 3, startSec: 2, listenSec: 300 }) }), ids => [ab(ids, 0, 0, { answer_text: 'Очень длинный ответ команды, который никак не помещается в одну строку на телефоне, и ещё немного про Новый год' })])
    mk(`answer-wait-${nt}`, nt, ids => mz(ids, { stage: 'answering', cur: cur(ids, 0, 0, 0, { door: doorOf(0, 0, 'forward'), track: 3, startSec: 2, listenSec: 10, deadline: dl(14) }) }))
    mk(`answer-maybe-${nt}`, nt, ids => mz(ids, { stage: 'answering', cur: cur(ids, 0, 0, 0, { door: doorOf(0, 0, 'forward'), track: 3, startSec: 2, listenSec: 10, deadline: dl(11),
      judge: { team: ids[0], track: 3, turn: 0, text: 'Белых коней', verdict: 'maybe', reason: 'part', at: iso(Date.now()), by: 'auto', round: RN, game: GAME } }) }), ids => [ab(ids, 0, 0, { answer_text: 'Белых коней' })])
    mk(`verdict-ok-${nt}`, nt, ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, 0, 'forward')], guessed: [3], cur: cur(ids, 0, 0, 0, { door: doorOf(0, 0, 'forward'), track: 3, nextAt: dl(300) }) }))
    mk(`verdict-dead-${nt}`, nt, ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, 0, 'dead')], guessed: [3], cur: cur(ids, 0, 0, 0, { door: doorOf(0, 0, 'dead'), track: 3, nextAt: dl(300) }) }))
    mk(`verdict-miss-${nt}`, nt, ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, 0, 'miss')], cur: cur(ids, 0, 0, 0, { door: doorOf(0, 0, 'forward'), track: 3, nextAt: dl(300) }) }), ids => [ab(ids, 0, 0, { answer_text: 'Не то', is_correct: false })])
    mk(`done-${nt}`, nt, ids => mz(ids, { stage: 'done', turn: 12, moves: [mv(ids, 0, 0, 0, 'forward'), mv(ids, 0, 3, 1, 'forward'), mv(ids, 1, 1, 0, 'dead')], exits: {}, guessed: [0, 1, 2], cur: undefined }),
      null, { mayHeal: true })
  }
  const only = (process.env.ONLY || '').split(',').filter(Boolean)

  const shots = async (packId, tag0, vps, filter) => {
    for (const [w, h] of vps) {
      const mobile = w < 800
      const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: mobile, hasTouch: mobile })
      await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
      const page = await ctx.newPage(); let errs = []
      page.on('pageerror', e => errs.push(String(e.message || e)))
      for (const s of sc) {
        if (filter && !filter(s)) continue
        if (only.length && !only.some(o => s.id.startsWith(o))) continue
        errs = []
        await api.reset(); const ts = await api.teams(s.n, NAMES); const ids = ts.map(t => t.id)
        if (s.rows) await api.answers(s.rows(ids))
        await api.session({ pack_id: packId, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false, melody: { maze: s.f(ids) } })
        await page.goto(urlA); await page.reload()
        const ok = await page.waitForSelector('.adm-maze[data-stage]', { timeout: 25000 }).then(() => true).catch(() => false)
        if (!ok) { fail(`${tag0}${s.id} ${w}: нет пульта лабиринта`); continue }
        await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1300)
        for (const open of [false, true]) {
          if (open) {
            await page.locator('[data-testid=maze-settings-toggle]').click({ timeout: 5000 }).catch(() => fail(`${tag0}${s.id} ${w}: настройки не нажать`))
            await page.waitForSelector('[data-testid=maze-settings]', { timeout: 3000 }).catch(() => fail(`${tag0}${s.id} ${w}: настройки не открылись`))
            await page.waitForTimeout(250)
          }
          let m
          try { m = await page.evaluate(MEASURE(w)) } catch (e) { fail(`${tag0}${s.id} ${w}: ${e.message}`); continue }
          const tag = `${THEME}${tag0}-${s.id}-${w}x${h}${open ? '-set' : ''}`
          await page.screenshot({ path: path.join(OUT, `${tag}.png`), fullPage: true }).catch(() => {})
          if (m.err) { fail(`${tag}: ${JSON.stringify(m)}`); continue }
          fs.writeFileSync(path.join(OUT, `${tag}.json`), JSON.stringify(m, null, 1))
          if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
          if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
          if (m.out.length) fail(`${tag}: вне окна ${m.out.slice(0, 3).join(' ; ')}`)
          if (m.textOver.length) fail(`${tag}: текст шире рамки ${m.textOver.slice(0, 3).join(' ; ')}`)
          if (m.overlap.length) fail(`${tag}: пересечения ${m.overlap.join(' ; ')}`)
          if (m.inner.length) fail(`${tag}: ребёнок вне рамки ${m.inner.slice(0, 3).join(' ; ')}`)
          if (m.base.some(x => x > 1)) fail(`${tag}: базовая линия в карточках ${m.base}`)
          if (mobile && m.tiny.length) fail(`${tag}: мелкие кнопки ${m.tiny.join(' ; ')}`)
          if (!mobile && m.tiny.length) fail(`${tag}: мелкие кнопки ${m.tiny.join(' ; ')}`)
          if (m.grid && (m.grid.cols !== m.grid.n || m.grid.n !== m.grid.k || m.grid.wSpread > 1 || m.grid.hSpread > 1)) fail(`${tag}: сетка дверей ${JSON.stringify(m.grid)}`)
          if (mobile && m.rootW > w) fail(`${tag}: панель шире окна ${m.rootW}>${w}`)
          if (m.mainFull !== 0) fail(`${tag}: главная кнопка не на всю ширину панели (${m.mainFull})`)
          if (/choose|pause/.test(s.id) && !/paper/.test(tag0) && !m.grid) fail(`${tag}: нет сетки дверей`)
          if (/^(idle|preview|listen|answer|verdict|done)/.test(s.id) && m.grid) fail(`${tag}: сетка дверей не к месту`)
          if (open && (!m.settings || m.settings.rows < (/paper/.test(tag0) ? 10 : 11))) fail(`${tag}: настройки: ${JSON.stringify(m.settings)}`)
          if (open && m.settings && m.settings.steppers.some(x => x.h < 40)) fail(`${tag}: кнопки настроек <40 ${JSON.stringify(m.settings.steppers.slice(0, 2))}`)
          if (/paper/.test(tag0) && m.phoneAnswerText) fail(`${tag}: в paper показан текст ответа с телефона`)
          if (!open) console.log(`  ${tag}: панель ${m.rootW}px · лента ${m.steps} · главная «${m.main && m.main.text}» ${m.main && m.main.w}×${m.main && m.main.h} · база ${m.base} · двери ${m.grid ? m.grid.n + '×' + m.grid.minW + 'px×' + m.grid.minH : '—'}`)
        }
      }
      await ctx.close()
    }
  }
  if (PART === 'shots' || PART === 'all') {
    await shots(PACK_ONLINE, '', VPS, null)
    if (!only.length) await shots(PACK_PAPER, '-paper', VPS.filter(v => v[0] === 360 || v[0] === 1366), s => /^(choose-2|choose-phones-2|answer-wait-2|listen-2|verdict-miss-2|idle-2)$/.test(s.id))
  }
  if ((PART === 'shots' || PART === 'all') && !only.length) {   // «уменьшить движение»: пульсации выключены
    await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
    await api.session({ pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false, melody: { maze: sc.find(x => x.id === 'choose-phones-2').f(ids) } })
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' }); await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
    const page = await ctx.newPage(); await page.goto(urlA); await page.waitForSelector('.mza-dot'); await page.waitForTimeout(500)
    const an = await page.evaluate(() => ({ dot: getComputedStyle(document.querySelector('.mza-dot')).animationName }))
    console.log('  reduced-motion:', JSON.stringify(an)); if (an.dot !== 'none') fail('reduced-motion: пульсация не выключена')
    await ctx.close()
  }

  if (PART === 'flow' || PART === 'all') {
    const sess = async () => (await api.call('/api/session')).melody?.maze
    const rowsOf = async () => (await api.call('/api/answers?game=' + GAME).catch(() => null)) || []
    const waitFor = async (fn, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(300) } return null }
    await api.reset(); const ts = await api.teams(2, NAMES); const tid = ts.map(t => t.id)
    await api.session({ pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false, melody: {} })
    const pin = p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }
    const cp = await b.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' }); await cp.addInitScript(pin, PIN)
    const proj = await cp.newPage(); const errs = []; proj.on('pageerror', e => errs.push('проектор: ' + String(e.message || e)))
    await proj.goto(urlP)
    const ca = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true }); await ca.addInitScript(pin, PIN)
    const adm = await ca.newPage(); adm.on('pageerror', e => errs.push('пульт: ' + String(e.message || e)))
    await adm.goto(urlA)
    const click = async (testid, label) => { await adm.locator(`[data-testid=${testid}]`).first().click({ timeout: 8000 }).catch(e => fail(`flow: не нажать ${label || testid}: ${e.message.split('\n')[0]}`)) }
    const kind = () => adm.locator('[data-testid=maze-main]').getAttribute('data-kind', { timeout: 3000 }).catch(() => null)
    const seeded = await waitFor(sess, 25000); console.log('  сев:', seeded ? `stage=${seeded.stage}, очередь ${seeded.order.map(t => tid.indexOf(t))}` : 'НЕТ'); if (!seeded) fail('flow: состояние не создано')
    const order = seeded ? seeded.order : tid
    const ti = id => tid.indexOf(id)
    await adm.waitForSelector('[data-testid=maze-main][data-kind=start]', { timeout: 15000 }).catch(() => fail('flow: на пульте нет «Старт»'))
    // настройки доступны в idle (до старта)
    await click('maze-settings-toggle'); await adm.waitForSelector('[data-testid=maze-settings]', { timeout: 4000 }).catch(() => fail('flow: настройки не открылись в idle'))
    await click('maze-main', 'Старт')
    const pv = await waitFor(async () => { const d = await sess(); return d && d.stage === 'preview' ? d : null }, 10000); console.log('  пульт «Старт» →', pv ? `preview до ${Math.round((new Date(pv.cur.previewUntil) - Date.now()) / 1000)} с` : 'НЕТ'); if (!pv) fail('flow: показ карты не начался')
    await adm.waitForSelector('[data-testid=maze-main][data-kind=skip_preview]', { timeout: 8000 }).catch(() => fail('flow: нет «Пропустить показ карты»'))
    console.log('  главная на показе:', await adm.locator('[data-testid=maze-main]').textContent())
    // настройки на любой стадии: пауза 3 → 1 (два «−»), ответ 15 → 20, граница снизу с подсказкой
    const stepVal = async k => (await adm.locator(`[data-testid=maze-set-${k}-v]`).textContent()).trim()
    await click('maze-set-pauseSec-minus'); await sleep(1500); await click('maze-set-pauseSec-minus'); await sleep(1500)
    await click('maze-set-answerSec-plus'); await sleep(1500)
    const ov1 = await waitFor(async () => { const d = await sess(); return d && d.over && d.over.pauseSec === 1 && d.over.answerSec === 20 ? d.over : null }, 8000)
    console.log('  настройки в preview: пауза', await stepVal('pauseSec'), '· ответ', await stepVal('answerSec'), '· в базе', JSON.stringify((await sess()).over)); if (!ov1) fail('flow: настройки на показе карты не записались')
    await adm.locator('[data-testid=maze-set-pauseSec-minus]').click({ force: true }); await sleep(500)
    const hintTxt = await adm.locator('.ui-hint').textContent().catch(() => null); console.log('  пауза на минимуме: подсказка =', hintTxt && hintTxt.slice(0, 70)); if (!hintTxt || !/от 1 до 10/.test(hintTxt)) fail('flow: нет подсказки про границу')
    if (JSON.stringify((await sess()).over.pauseSec) !== '1') fail('flow: нажатие на минимуме что-то записало')
    await click('maze-settings-toggle')
    await click('maze-main', 'Пропустить показ карты')
    const ch = await waitFor(async () => { const d = await sess(); return d && d.stage === 'choose' ? d : null }, 10000); console.log('  «Пропустить» →', ch ? 'choose' : 'НЕТ'); if (!ch) fail('flow: choose не наступил')
    // ход 1: верная дверь первой команды → пауза 1 с → отрывок → ответ верный → forward
    const t1 = ch.cur.team
    await adm.waitForSelector('[data-testid=maze-door]', { timeout: 8000 }).catch(() => fail('flow: на пульте нет дверей на выборе'))
    const doorsN = await adm.locator('[data-testid=maze-door]').count()
    const wantDoors = G.mazeDoors(SEED === 0 ? 0 : ch.seed, ch.teamSeeds[t1], ch.cur.fork).length
    console.log('  дверей на пульте', doorsN, '· по генератору', wantDoors); if (doorsN !== wantDoors) fail('flow: число дверей не совпало с генератором')
    const fwd = G.mazeDoors(ch.seed, ch.teamSeeds[t1], ch.cur.fork).find(x => x.kind === 'forward').digit
    await adm.screenshot({ path: path.join(OUT, `${THEME}-flow-choose.png`), fullPage: true }).catch(() => {})
    await adm.locator(`[data-testid=maze-door][data-digit="${fwd}"]`).click()
    const pz = await waitFor(async () => { const d = await sess(); return d && d.stage === 'pause' ? d : null }, 8000); console.log('  дверь', fwd, '→', pz ? `pause, трек ${pz.cur.track}, пауза ${Math.round((new Date(pz.cur.pauseUntil) - Date.now()) / 1000)} с` : 'НЕТ'); if (!pz) fail('flow: pause не наступил')
    // выбранная дверь подсвечена, «Другая дверь» есть
    if (pz) { await adm.waitForSelector('.mza-door.sel', { timeout: 6000 }).catch(() => {}); const sel = await adm.locator('.mza-door.sel').count(); if (sel !== 1) fail('flow: выбранная дверь не подсвечена') }
    const an1 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 30000)
    console.log('  отрывок сыграл проектор → answering', an1 ? `дедлайн через ${Math.round((new Date(an1.cur.deadline) - Date.now()) / 1000)} с (ждём 20), длина отрывка ${an1.cur.listenSec} с` : 'НЕТ'); if (!an1) fail('flow: answering не наступил')
    if (an1) {
      const left = (new Date(an1.cur.deadline) - Date.now()) / 1000; if (left < 14 || left > 21) fail('flow: время на ответ не 20 с: ' + left)
      await adm.waitForSelector('[data-testid=maze-answer]', { timeout: 8000 }).catch(() => fail('flow: нет панели ответа'))
      const panel = await adm.locator('[data-testid=maze-answer]').textContent(); if (!/виден только вам/.test(panel)) fail('flow: нет «виден только вам»')
      await api.answers([{ team_id: t1, question_ref: `q-maze-${RN}-${an1.cur.turn}`, round_number: RN, answer_text: ANS[an1.cur.track], is_correct: null }])
      const v1 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'verdict' ? d : null }, 15000)
      console.log('  верный ответ → автопроверка →', v1 ? `verdict ${v1.moves[v1.moves.length - 1].outcome}` : 'НЕТ'); if (!v1) fail('flow: автопроверка не засчитала')
      else if (v1.moves[0].outcome !== 'forward') fail('flow: ждали forward')
      await adm.waitForSelector('[data-testid=maze-outcome][data-outcome=forward]', { timeout: 8000 }).catch(() => fail('flow: на пульте нет итога хода «Дорога открылась»'))
    }
    // ход 2: вторая команда — первый ход → показ карты → пропустить → ТУПИК
    await adm.waitForSelector('[data-testid=maze-main][data-kind=next]', { timeout: 8000 }).catch(() => fail('flow: нет «Дальше»'))
    await click('maze-main', 'Дальше')
    const p2 = await waitFor(async () => { const d = await sess(); return d && (d.stage === 'preview' || d.stage === 'choose') && d.cur.team !== t1 ? d : null }, 10000); console.log('  «Дальше» → ход второй команды:', p2 ? p2.stage : 'НЕТ'); if (!p2) fail('flow: следующий ход не открылся')
    if (p2 && p2.stage === 'preview') { await click('maze-main', 'Пропустить'); await waitFor(async () => (await sess()).stage === 'choose', 8000) }
    const c2 = await sess(); const t2 = c2.cur.team
    const dead = G.mazeDoors(c2.seed, c2.teamSeeds[t2], c2.cur.fork).find(x => x.kind === 'dead').digit
    await adm.locator(`[data-testid=maze-door][data-digit="${dead}"]`).click()
    const an2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 30000); if (!an2) fail('flow: второй ход не дошёл до ответа')
    if (an2) {
      await api.answers([{ team_id: t2, question_ref: `q-maze-${RN}-${an2.cur.turn}`, round_number: RN, answer_text: ANS[an2.cur.track], is_correct: null }])
      const v2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'verdict' ? d : null }, 15000)
      const mvv = v2 && v2.moves[v2.moves.length - 1]; console.log('  тупик: верный ответ →', mvv ? `${mvv.outcome}, ok=${mvv.ok}` : 'НЕТ'); if (!mvv || mvv.outcome !== 'dead') fail('flow: ждали dead (+0,5, позиция та же)')
      await adm.waitForSelector('[data-testid=maze-outcome][data-outcome=dead]', { timeout: 8000 }).catch(() => fail('flow: нет итога «Тупик»'))
      const card = await adm.locator(`.mza-card[data-team="${t2}"] .mza-pts`).textContent(); console.log('  очки второй команды на пульте:', card, '(старт', c2.startScores[t2], '+ 0,5)'); if (!new RegExp('^' + String(c2.startScores[t2] + 0.5).replace('.', ',') + ' б\\.').test(card.trim())) fail('flow: очки второй команды не ' + (c2.startScores[t2] + 0.5) + ': ' + card)
    }
    // ход 3: первая команда — снова на развилке 1: неверный ответ → автомат даёт miss → «Всё-таки верно»
    await click('maze-main', 'Дальше')
    const c3 = await waitFor(async () => { const d = await sess(); return d && (d.stage === 'choose') && d.cur.team === t1 ? d : null }, 12000); if (!c3) fail('flow: третий ход (первая команда, без показа карты) не открылся')
    else {
      const fw3 = G.mazeDoors(c3.seed, c3.teamSeeds[t1], c3.cur.fork).find(x => x.kind === 'forward').digit
      await adm.locator(`[data-testid=maze-door][data-digit="${fw3}"]`).click()
      const an3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 30000)
      if (!an3) fail('flow: третий ход не дошёл до ответа')
      else {
        await api.answers([{ team_id: t1, question_ref: `q-maze-${RN}-${an3.cur.turn}`, round_number: RN, answer_text: 'Совсем другая песня', is_correct: null }])
        const j3 = await waitFor(async () => { const d = await sess(); return d && d.cur && d.cur.judge ? d.cur.judge : null }, 12000); console.log('  ответ «Совсем другая песня» → автопроверка:', j3 ? j3.verdict : 'НЕТ'); if (!j3 || j3.verdict !== 'miss') fail('flow: вердикт не miss')
        const v3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'verdict' ? d : null }, 15000); console.log('  промах → ход ушёл сам → verdict', v3 ? v3.moves[v3.moves.length - 1].outcome : 'НЕТ'); if (!v3) fail('flow: ход не ушёл после промаха')
        await adm.waitForSelector('[data-testid=maze-override]', { timeout: 6000 }).catch(() => fail('flow: нет «Всё-таки верно»'))
        await adm.locator('[data-testid=maze-override] button').first().click()
        const o3 = await waitFor(async () => { const d = await sess(); const m = d && d.moves[d.moves.length - 1]; return m && m.turn === an3.cur.turn && m.ok ? d : null }, 8000)
        console.log('  «Всё-таки верно» →', o3 ? `${o3.moves[o3.moves.length - 1].outcome}, ходов ${o3.moves.length}` : 'НЕТ'); if (!o3) fail('flow: «Всё-таки верно» не пересчитало ход')
      }
    }
    // конец: «Завершить лабиринт» — два нажатия (первое объясняет)
    await click('maze-end'); await sleep(500)
    const endHint = await adm.locator('.ui-hint').textContent().catch(() => null); if (!endHint || !/ещё раз/.test(endHint)) fail('flow: «Завершить лабиринт» не попросила второго нажатия')
    if ((await sess()).stage === 'done') fail('flow: первое нажатие «Завершить» уже завершило')
    await click('maze-end')
    const dn = await waitFor(async () => { const d = await sess(); return d && d.stage === 'done' ? d : null }, 10000); console.log('  «Завершить лабиринт» ×2 →', dn ? 'done' : 'НЕТ'); if (!dn) fail('flow: done не наступил')
    if (dn) {
      // независимая формула: верные × 0,5 + таблица мест (5/3/2); места — по пройденным развилкам, при равенстве — раньше по очереди
      const expectRows = (placePts, d) => {
        const fw = t => d.moves.filter(m => m.team === t && m.outcome === 'forward').length
        const places = [...d.order].sort((x, y) => fw(y) - fw(x) || d.order.indexOf(x) - d.order.indexOf(y))
        return Object.fromEntries(d.order.map(t => [t, d.moves.filter(m => m.team === t && m.ok).length * 0.5 + (placePts[places.indexOf(t)] ?? 0)]))
      }
      const resRows = async () => (await rowsOf()).filter(r => r.question_ref === `q-maze-res-${RN}`)
      const want1 = expectRows([5, 3, 2], dn)
      const r1 = await waitFor(async () => { const r = await resRows(); return r.length === 2 && r.every(x => Number(x.stake) === want1[x.team_id]) ? r : null }, 12000)
      console.log('  итоги в done (проектор починил):', JSON.stringify(want1), '→', r1 ? 'совпали' : 'НЕТ: ' + JSON.stringify((await resRows()).map(x => [ti(x.team_id), x.stake]))); if (!r1) fail('flow: строки q-maze-res не совпали с формулой')
      await adm.waitForSelector('[data-testid=maze-main][data-kind=finish]', { timeout: 10000 }).catch(() => fail('flow: нет «Завершить раунд»'))
      if (await adm.locator('[data-testid=maze-end]').count()) fail('flow: в done осталась «Завершить лабиринт»')
      // смена очков за 1 место на пульте в done → итоги переписаны
      await click('maze-settings-toggle'); await adm.waitForSelector('[data-testid=maze-settings]', { timeout: 4000 }).catch(() => fail('flow: настройки не открылись в done'))
      await click('maze-set-place1-plus'); await click('maze-set-place1-plus')
      const ov = await waitFor(async () => { const d = await sess(); return d && d.over && d.over.placePoints && d.over.placePoints[0] === 7 ? d : null }, 10000); console.log('  очки за 1 место 5 → 7: в базе', JSON.stringify((await sess()).over && (await sess()).over.placePoints)); if (!ov) fail('flow: очки за место не записались')
      const want2 = expectRows([7, 3, 2], dn)
      const r2 = await waitFor(async () => { const r = await resRows(); return r.length === 2 && r.every(x => Number(x.stake) === want2[x.team_id]) ? r : null }, 12000)
      console.log('  итоги после смены очков:', JSON.stringify(want2), '→', r2 ? 'переписаны и совпали' : 'НЕТ: ' + JSON.stringify((await resRows()).map(x => [ti(x.team_id), x.stake]))); if (!r2) fail('flow: итоги не переписались при смене очков')
      await adm.screenshot({ path: path.join(OUT, `${THEME}-flow-done.png`), fullPage: true }).catch(() => {})
      await click('maze-main', 'Завершить раунд')
      const left = await waitFor(async () => { const s = await api.call('/api/session'); return s.phase !== 'question' || s.round_number !== RN ? s : null }, 12000); console.log('  «Завершить раунд» → phase', left ? left.phase : 'НЕТ'); if (!left) fail('flow: раунд не завершён')
    }
    void order
    if (errs.length) fail('flow: ошибки страницы ' + errs.join(' | ').slice(0, 300))
    await cp.close(); await ca.close()
  }
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
