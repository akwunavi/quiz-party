// ═══ «Лабиринт» на БУМАГЕ (этап 7, HANDOFF §3he): проектор + пульт, всё вслух, ✓/✗ ведущего, «всё-таки верно» без строки ответа ═══
// Стенд (e2e/book/stand.mjs, paper-пакет `stand-book-paper`): QP_MAZE=1 добавляет раунд-лабиринт (индекс 15).
// part=shots: состояния на готовом `melody.maze` — ПУЛЬТ 360/390/1366 и ПРОЕКТОР 1366/1920 (тема — QP_BOOK_THEME). Числа: горизонтальная прокрутка против
//   ЗАДАННОЙ ширины, ничего за окном, нет переключателя «с телефонов», нет текста ответа с телефона / подписи «виден только вам», на проекторе нет
//   «•••» с курсором (`.mz-mans`) и полей ввода, в ответе стоит значок микрофона (`.mz-mic`), модалка внутри окна, карточки на одной оси.
// part=flow: сквозной сценарий — проектор (1280×720, PIN) и пульт (390×844, PIN); всё кликами по пульту: «Старт» → показ карты → «Пропустить» →
//   время на ответ 10 с → дверь ВСЛУХ → пауза → отрывок (играет проектор) → ответ: дедлайн + 6,5 с — стадия ВСЁ ЕЩЁ `answering` (автопаса нет) →
//   ✓ вслух (строка «(вслух)» после CAS) → вторая команда → ТУПИК → «Нет» (строки не создаёт) → «Всё-таки верно» без строки (создаётся «(вслух)») →
//   «Завершить лабиринт» ×2 → done → `q-maze-res-15` равны независимой формуле.
// part=net: обрыв сети на записи проектора (page.route abort) — запись повторяется, стадия всё равно меняется.
// usage: QP_BOOK_THEME=classic QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/maze/maze-paper-check.cjs [--no-build] [--part shots|flow|net|all]
'use strict'
process.env.QP_MAZE = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const PART = opt('--part', 'all')
const OUT = path.resolve(process.env.OUT || 'maze-paper-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const NAMES = ['Мандарины и шампанское', 'Снежный барс', 'Ёлочки']
const ROOT = path.resolve(__dirname, '..', '..')
const GEN = path.join(OUT, 'mazeGen.cjs')
execFileSync('npx', ['esbuild', path.join(ROOT, 'src/lib/mazeGen.ts'), '--bundle', '--platform=node', '--format=cjs', `--outfile=${GEN}`, '--log-level=error'], { cwd: ROOT })
const G = require(GEN)
const SEED = 424242
const RN = 15

async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_PAPER } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const urlA = `${ORIGIN}/quiz-party/#/admin?room=stand`, urlP = `${ORIGIN}/quiz-party/#/?room=stand&lite=0`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const waitFor = async (fn, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(300) } return null }
  const sess = async () => (await api.call('/api/session')).melody?.maze
  const rowsOf = async () => (await api.call('/api/answers?game=' + GAME).catch(() => null)) || []
  const pin = p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }
  const dl = s => iso(Date.now() + s * 1000)
  const tseed = i => 1000 + i * 977
  const doorOf = (ti, fork, kind) => G.mazeDoors(SEED, tseed(ti), fork).find(d => d.kind === kind).digit
  const mv = (ids, ti, turn, fork, outcome) => ({ turn, team: ids[ti], fork, door: doorOf(ti, fork, outcome === 'dead' ? 'dead' : 'forward'), track: turn % 14, ok: outcome !== 'miss', outcome, by: 'host' })
  const mz = (ids, o) => ({ round: RN, game: GAME, seed: SEED, teamSeeds: Object.fromEntries(ids.map((t, i) => [t, tseed(i)])), order: ids,
    startScores: Object.fromEntries(ids.map((t, i) => [t, [14, 17, 11][i]])), turn: 0, stage: 'choose', moves: [], guessed: [], ...o })
  const cur = (ids, ti, turn, fork, extra) => ({ team: ids[ti], turn, fork, ...extra })
  const sc = []; const mk = (id, f) => sc.push({ id, f })
  const door0 = ids => ({ door: doorOf(0, 0, 'forward'), track: 3 })
  mk('idle', ids => mz(ids, { stage: 'idle' }))
  mk('choose', ids => mz(ids, { stage: 'choose', cur: cur(ids, 0, 0, 0) }))
  mk('pause', ids => mz(ids, { stage: 'pause', cur: cur(ids, 0, 0, 0, { ...door0(ids), pauseUntil: dl(300) }) }))
  mk('listen', ids => mz(ids, { stage: 'listen', cur: cur(ids, 0, 0, 0, { ...door0(ids), startSec: 2, listenSec: 300 }) }))
  mk('answer', ids => mz(ids, { stage: 'answering', cur: cur(ids, 0, 0, 0, { ...door0(ids), startSec: 2, listenSec: 10, deadline: dl(14) }) }))
  mk('answer-late', ids => mz(ids, { stage: 'answering', cur: cur(ids, 0, 0, 0, { ...door0(ids), startSec: 2, listenSec: 10, deadline: dl(-40) }) }))
  mk('verdict-ok', ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, 0, 'forward')], guessed: [3], cur: cur(ids, 0, 0, 0, { ...door0(ids), nextAt: dl(300) }) }))
  mk('verdict-miss', ids => mz(ids, { stage: 'verdict', moves: [mv(ids, 0, 0, 0, 'miss')], cur: cur(ids, 0, 0, 0, { ...door0(ids), nextAt: dl(300) }) }))
  mk('done', ids => mz(ids, { stage: 'done', turn: 4, moves: [mv(ids, 0, 0, 0, 'forward'), mv(ids, 1, 1, 0, 'dead')], guessed: [0, 1], cur: undefined }))

  if (PART === 'shots' || PART === 'all') {
    // ── пульт ──
    const MEAS_A = W => `(() => {
      const root = document.querySelector('.adm-maze'); if (!root) return { err: 'нет .adm-maze' }
      const vis = e => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
      const out = { hscroll: document.documentElement.scrollWidth - ${W}, outside: [], tiny: [] }
      for (const e of root.querySelectorAll('*')) if (vis(e)) { const r = e.getBoundingClientRect(); if (r.right > ${W} + 1 || r.x < -1) out.outside.push(e.className + '') }
      for (const e of root.querySelectorAll('button')) if (vis(e) && e.getBoundingClientRect().height < 40) out.tiny.push(e.textContent.trim().slice(0, 20))
      out.phoneAnswerText = !!root.querySelector('.mza-ans-t')
      out.modePhones = !!root.querySelector('[data-testid=maze-mode-phones]')
      const a = root.querySelector('[data-testid=maze-answer] .mza-cap'); out.cap = a ? a.textContent : null
      out.override = !!root.querySelector('[data-testid=maze-override] button')
      return out })()`
    for (const [w, h] of [[360, 740], [390, 844], [1366, 768]]) {
      const mobile = w < 800
      const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: mobile, hasTouch: mobile }); await ctx.addInitScript(pin, PIN)
      const page = await ctx.newPage(); let errs = []; page.on('pageerror', e => errs.push(String(e.message || e)))
      for (const s of sc) {
        errs = []
        await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
        await api.session({ pack_id: PACK_PAPER, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false, melody: { maze: s.f(ids) } })
        await page.goto(urlA); await page.reload()
        if (!(await page.waitForSelector('.adm-maze[data-stage]', { timeout: 25000 }).then(() => true).catch(() => false))) { fail(`пульт ${s.id} ${w}: нет пульта лабиринта`); continue }
        await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(900)
        await page.locator('[data-testid=maze-settings-toggle]').click().catch(() => {}); await page.waitForTimeout(200)
        const m = await page.evaluate(MEAS_A(w)); const tag = `${THEME}-paper-adm-${s.id}-${w}`
        await page.screenshot({ path: path.join(OUT, `${tag}.png`), fullPage: true }).catch(() => {})
        if (m.err) { fail(`${tag}: ${m.err}`); continue }
        if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
        if (m.outside.length) fail(`${tag}: за окном ${m.outside.slice(0, 3)}`)
        if (m.tiny.length) fail(`${tag}: кнопки ниже 40 px ${m.tiny}`)
        if (m.phoneAnswerText) fail(`${tag}: показан текст ответа с телефона`)
        if (m.modePhones) fail(`${tag}: есть переключатель «с телефонов»`)
        if (s.id === 'answer' && (!/вслух/.test(m.cap || '') || /виден только вам/.test(m.cap || ''))) fail(`${tag}: подпись панели ответа «${m.cap}»`)
        if (s.id === 'verdict-miss' && !m.override) fail(`${tag}: нет «Всё-таки верно» без строки ответа`)
        if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
      }
      await ctx.close(); console.log(`  пульт ${w}×${h}: ${sc.length} состояний`)
    }
    // ── проектор ──
    const MEAS_P = W => `(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
      const stage = document.querySelector('.mz-stage'); if (!stage) return { err: 'нет .mz-stage' }
      const out = { hscroll: document.documentElement.scrollWidth - ${W}, vw: innerWidth, vh: innerHeight }
      out.mans = document.querySelectorAll('.mz-mans, .mz-cur').length
      out.mic = document.querySelectorAll('.mz-mic').length
      out.inputs = document.querySelectorAll('input, textarea').length
      const m = document.querySelector('.mz-modal'); if (m) { const r = R(m); out.modal = { inside: r.x >= -1 && r.y >= -1 && r.r <= innerWidth + 1 && r.b <= innerHeight + 1, cx: Math.round(r.x + r.w / 2), w: Math.round(r.w) } }
      const mic = document.querySelector('.mz-mic'); if (mic) { const r = R(mic); out.micBox = { w: Math.round(r.w), h: Math.round(r.h) } }
      const ys = [...document.querySelectorAll('.mz-teams .mz-tcard, .mz-teams > *')].map(e => R(e).y); out.cardSpread = ys.length ? Math.round((Math.max(...ys) - Math.min(...ys)) * 10) / 10 : 0
      const ha = document.querySelector('.host-actions button'); if (ha) { const r = R(ha), el = document.elementFromPoint(r.x + r.w / 2, r.y + r.h / 2); out.actionsOnTop = !!el && (el === ha || ha.contains(el)) }
      return out })()`
    for (const [w, h] of [[1366, 768], [1920, 1080]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' })      // без PIN: автопереходы проектора получают 403 и ничего не меняют
      const page = await ctx.newPage(); let errs = []; page.on('pageerror', e => errs.push(String(e.message || e)))
      for (const s of sc) {
        errs = []
        await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
        await api.session({ pack_id: PACK_PAPER, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false, melody: { maze: s.f(ids) } })
        await page.goto(urlP); await page.reload()
        if (!(await page.waitForSelector('.mz-stage', { timeout: 25000 }).then(() => true).catch(() => false))) { fail(`проектор ${s.id} ${w}: нет сцены`); continue }
        await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1800)
        const m = await page.evaluate(MEAS_P(w)); const tag = `${THEME}-paper-proj-${s.id}-${w}`
        await page.screenshot({ path: path.join(OUT, `${tag}.png`) }).catch(() => {})
        if (m.err) { fail(`${tag}: ${m.err}`); continue }
        if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
        if (m.mans) fail(`${tag}: на экране «•••»/курсор ответа (${m.mans})`)
        if (m.inputs) fail(`${tag}: на экране поля ввода (${m.inputs})`)
        if (s.id.startsWith('answer') && m.mic !== 1) fail(`${tag}: значков микрофона ${m.mic}`)
        if (s.id.startsWith('answer') && m.micBox && (m.micBox.w < 30 || Math.abs(m.micBox.w - m.micBox.h) > 1)) fail(`${tag}: размер значка ${JSON.stringify(m.micBox)}`)
        if (m.modal && !m.modal.inside) fail(`${tag}: модалка за окном`)
        if (m.cardSpread > 1) fail(`${tag}: карточки команд не на одной оси: ${m.cardSpread}`)
        if (m.actionsOnTop === false) fail(`${tag}: кнопки ведущего перекрыты`)
        if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
        if (s.id === 'answer') console.log(`  проектор ${w}: модалка ${JSON.stringify(m.modal)}, значок ${JSON.stringify(m.micBox)}`)
      }
      await ctx.close()
    }
  }

  if (PART === 'flow' || PART === 'all') {
    await api.reset(); const ts = await api.teams(2, NAMES); const tid = ts.map(t => t.id)
    await api.session({ pack_id: PACK_PAPER, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false, melody: {} })
    const cp = await b.newContext({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' }); await cp.addInitScript(pin, PIN)
    const proj = await cp.newPage(); const errs = []; proj.on('pageerror', e => errs.push('проектор: ' + String(e.message || e))); await proj.goto(urlP)
    const ca = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true }); await ca.addInitScript(pin, PIN)
    const adm = await ca.newPage(); adm.on('pageerror', e => errs.push('пульт: ' + String(e.message || e))); await adm.goto(urlA)
    const click = async (testid, label) => { await adm.locator(`[data-testid=${testid}]`).first().click({ timeout: 8000 }).catch(e => fail(`flow: не нажать ${label || testid}: ${e.message.split('\n')[0]}`)) }
    const stage = (s, ms = 30000) => waitFor(async () => { const d = await sess(); return d && d.stage === s ? d : null }, ms)
    const seeded = await waitFor(sess, 25000); console.log('  сев:', seeded ? `stage=${seeded.stage}` : 'НЕТ'); if (!seeded) { fail('flow: состояние не создано'); await b.close(); process.exit(1) }
    await adm.waitForSelector('[data-testid=maze-main][data-kind=start]', { timeout: 15000 }).catch(() => fail('flow: нет «Старт»'))
    // настройки: в paper нет переключателя режима, 10 строк
    await click('maze-settings-toggle'); await adm.waitForSelector('[data-testid=maze-settings]', { timeout: 4000 }).catch(() => fail('flow: настройки не открылись'))
    const rows = await adm.locator('[data-testid=maze-settings] .mza-srow').count(); console.log('  строк настроек в paper:', rows); if (rows !== 10) fail('flow: строк настроек ' + rows + ' (ждали 10)')
    if (await adm.locator('[data-testid=maze-mode-phones]').count()) fail('flow: в paper есть переключатель «с телефонов»')
    await click('maze-set-answerSec-minus')      // 15 → 10 с: короче ждать проверку «без автопаса»
    await waitFor(async () => { const d = await sess(); return d.over && d.over.answerSec === 10 }, 8000) || fail('flow: время на ответ 10 с не записалось')
    await click('maze-settings-toggle')
    await click('maze-main', 'Старт'); const pv = await stage('preview', 10000); console.log('  «Старт» →', pv ? `показ карты ${Math.round((new Date(pv.cur.previewUntil) - Date.now()) / 1000)} с` : 'НЕТ'); if (!pv) fail('flow: показ карты не начался в paper')
    await click('maze-main', 'Пропустить'); const ch = await stage('choose', 10000); if (!ch) fail('flow: choose не наступил')
    const t1 = ch.cur.team, ti = id => tid.indexOf(id)
    // выбор двери ВСЛУХ: цифру нажимает ведущий
    const fwd = G.mazeDoors(ch.seed, ch.teamSeeds[t1], ch.cur.fork).find(x => x.kind === 'forward').digit
    await adm.locator(`[data-testid=maze-door][data-digit="${fwd}"]`).click()
    const pz = await stage('pause', 8000); console.log('  дверь вслух', fwd, '→', pz ? `pause, трек ${pz.cur.track}` : 'НЕТ'); if (!pz) fail('flow: pause не наступил')
    const an1 = await stage('answering', 40000)
    if (!an1) fail('flow: answering не наступил')
    else {
      console.log('  отрывок сыграл проектор → answering, дедлайн через', Math.round((new Date(an1.cur.deadline) - Date.now()) / 1000), 'с')
      const panel = await adm.locator('[data-testid=maze-answer]').textContent(); if (/виден только вам|«/.test(panel) || !/вслух/.test(panel)) fail('flow: панель ответа paper: ' + panel)
      if (await adm.locator('.mza-ans-t').count()) fail('flow: на пульте текст ответа с телефона')
      await proj.waitForSelector('.mz-mic', { timeout: 8000 }).catch(() => {})
      const pm = await proj.evaluate(() => ({ mans: document.querySelectorAll('.mz-mans').length, mic: document.querySelectorAll('.mz-mic').length })); console.log('  проектор на ответе:', JSON.stringify(pm)); if (pm.mans || pm.mic !== 1) fail('flow: проектор на ответе: ' + JSON.stringify(pm))
      await adm.screenshot({ path: path.join(OUT, `${THEME}-paper-flow-answer-adm.png`), fullPage: true }).catch(() => {})
      await proj.screenshot({ path: path.join(OUT, `${THEME}-paper-flow-answer-proj.png`) }).catch(() => {})
      // время вышло — автопаса на бумаге быть не должно
      await sleep(Math.max(0, new Date(an1.cur.deadline) - Date.now()) + 6500)
      const still = await sess(); console.log('  дедлайн + 6,5 с: стадия', still.stage); if (still.stage !== 'answering') fail('flow: paper: автопас закрыл ход, стадия ' + still.stage)
      if ((await rowsOf()).filter(r => r.question_ref.startsWith(`q-maze-${RN}-`)).length) fail('flow: до решения ведущего уже есть строки ответа')
      await click('maze-yes', '✓ Верно')
      const v1 = await stage('verdict', 8000); console.log('  ✓ вслух →', v1 ? v1.moves[v1.moves.length - 1].outcome : 'НЕТ'); if (!v1 || v1.moves[0].outcome !== 'forward') fail('flow: ✓ вслух не дал forward')
      const r1 = await waitFor(async () => (await rowsOf()).find(r => r.question_ref === `q-maze-${RN}-${an1.cur.turn}`), 6000)
      console.log('  строка ответа:', JSON.stringify(r1 && [r1.answer_text, r1.is_correct, r1.stake])); if (!r1 || r1.answer_text !== '(вслух)' || r1.is_correct !== true) fail('flow: строка «(вслух)» не создана')
    }
    // вторая команда: показ карты → пропустить → ТУПИК → ✓ вслух
    await adm.waitForSelector('[data-testid=maze-main][data-kind=next]', { timeout: 8000 }).catch(() => fail('flow: нет «Дальше»'))
    await click('maze-main', 'Дальше')
    const p2 = await waitFor(async () => { const d = await sess(); return d && (d.stage === 'preview' || d.stage === 'choose') && d.cur.team !== t1 ? d : null }, 10000); if (!p2) fail('flow: ход второй команды не открылся')
    if (p2 && p2.stage === 'preview') { await click('maze-main', 'Пропустить'); await stage('choose', 8000) }
    const c2 = await sess(); const t2 = c2.cur.team
    const dead = G.mazeDoors(c2.seed, c2.teamSeeds[t2], c2.cur.fork).find(x => x.kind === 'dead').digit
    await adm.locator(`[data-testid=maze-door][data-digit="${dead}"]`).click()
    const an2 = await stage('answering', 40000); if (!an2) fail('flow: второй ход не дошёл до ответа')
    else {
      await click('maze-yes', '✓ Верно'); const v2 = await stage('verdict', 8000); const m2 = v2 && v2.moves[v2.moves.length - 1]
      console.log('  тупик, ✓ вслух →', m2 ? `${m2.outcome}, ok=${m2.ok}` : 'НЕТ'); if (!m2 || m2.outcome !== 'dead') fail('flow: ждали dead')
    }
    // первая команда: «Нет» вслух → промах, строки нет → «Всё-таки верно» создаёт её после CAS
    await adm.waitForSelector('[data-testid=maze-main][data-kind=next]', { timeout: 8000 }).catch(() => fail('flow: нет «Дальше» №2'))
    await click('maze-main', 'Дальше')
    const c3 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'choose' && d.cur.team === t1 ? d : null }, 12000); if (!c3) fail('flow: третий ход не открылся')
    else {
      const fw3 = G.mazeDoors(c3.seed, c3.teamSeeds[t1], c3.cur.fork).find(x => x.kind === 'forward').digit
      await adm.locator(`[data-testid=maze-door][data-digit="${fw3}"]`).click()
      const an3 = await stage('answering', 40000)
      if (!an3) fail('flow: третий ход не дошёл до ответа')
      else {
        await click('maze-no', '✗ Нет'); const v3 = await stage('verdict', 8000); console.log('  «Нет» вслух →', v3 ? v3.moves[v3.moves.length - 1].outcome : 'НЕТ'); if (!v3 || v3.moves[v3.moves.length - 1].outcome !== 'miss') fail('flow: ждали miss')
        const ref3 = `q-maze-${RN}-${an3.cur.turn}`
        if ((await rowsOf()).some(r => r.question_ref === ref3)) fail('flow: ✗ вслух создал строку ответа')
        await adm.waitForSelector('[data-testid=maze-override]', { timeout: 6000 }).catch(() => fail('flow: нет «Всё-таки верно» без строки ответа'))
        await adm.screenshot({ path: path.join(OUT, `${THEME}-paper-flow-override-adm.png`), fullPage: true }).catch(() => {})
        await adm.locator('[data-testid=maze-override] button').first().click()
        const o3 = await waitFor(async () => { const d = await sess(); const m = d && d.moves[d.moves.length - 1]; return m && m.turn === an3.cur.turn && m.ok ? d : null }, 8000)
        console.log('  «Всё-таки верно» →', o3 ? o3.moves[o3.moves.length - 1].outcome : 'НЕТ'); if (!o3) fail('flow: «Всё-таки верно» не пересчитало ход')
        const r3 = await waitFor(async () => (await rowsOf()).find(r => r.question_ref === ref3), 6000)
        console.log('  строка после «всё-таки верно»:', JSON.stringify(r3 && [r3.answer_text, r3.is_correct])); if (!r3 || r3.answer_text !== '(вслух)' || r3.is_correct !== true) fail('flow: строка «(вслух)» не создана «всё-таки верно»')
        if (await adm.locator('[data-testid=maze-override] button').count()) fail('flow: после «всё-таки верно» кнопка осталась')
      }
    }
    // конец
    await click('maze-end'); await sleep(400); await click('maze-end')
    const dn = await stage('done', 10000); console.log('  «Завершить лабиринт» ×2 →', dn ? 'done' : 'НЕТ'); if (!dn) fail('flow: done не наступил')
    if (dn) {
      const fw = t => dn.moves.filter(m => m.team === t && m.outcome === 'forward').length
      const places = [...dn.order].sort((x, y) => fw(y) - fw(x) || dn.order.indexOf(x) - dn.order.indexOf(y))
      const want = Object.fromEntries(dn.order.map(t => [t, dn.moves.filter(m => m.team === t && m.ok).length * 0.5 + ([5, 3, 2][places.indexOf(t)] ?? 0)]))
      const got = await waitFor(async () => { const r = (await rowsOf()).filter(x => x.question_ref === `q-maze-res-${RN}`); return r.length === 2 && r.every(x => Number(x.stake) === want[x.team_id]) ? r : null }, 12000)
      console.log('  итоги q-maze-res-15:', JSON.stringify(Object.fromEntries(Object.entries(want).map(([k, v]) => [ti(k), v]))), '→', got ? 'совпали с формулой' : 'НЕТ'); if (!got) fail('flow: итоги не совпали с формулой')
      await adm.screenshot({ path: path.join(OUT, `${THEME}-paper-flow-done-adm.png`), fullPage: true }).catch(() => {})
    }
    if (errs.length) fail('flow: ошибки страницы ' + errs.join(' | ').slice(0, 300))
    await cp.close(); await ca.close()
  }

  if (PART === 'net' || PART === 'all') {
    await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
    await api.session({ pack_id: PACK_PAPER, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false,
      melody: { maze: mz(ids, { stage: 'pause', cur: cur(ids, 0, 0, 0, { ...door0(ids), pauseUntil: dl(2) }) }) } })
    const c2 = await b.newContext({ serviceWorkers: 'block', viewport: { width: 1280, height: 720 } }); await c2.addInitScript(pin, PIN)
    let dropped = 0
    await c2.route('**/api/session**', r => { const m = r.request().method(); if (m !== 'GET' && dropped < 2) { dropped++; return r.abort('failed') } return r.continue() })
    const p2 = await c2.newPage(); await p2.goto(urlP)
    const a2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 40000)
    console.log('  обрыв сети: сброшено запросов', dropped, '→', a2 ? 'answering' : 'ЗАВИСЛО'); if (!a2) fail('net: запись не повторилась после сбоя'); if (dropped < 1) fail('net: сбой не сымитирован')
    await c2.close()
  }
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
