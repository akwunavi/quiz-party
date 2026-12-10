// ═══ «Лабиринт»: проектор — рендер на настоящей сборке + замеры (10.136, HANDOFF §3he, этап 3) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер; QP_MAZE=1 добавляет раунд-лабиринт (индекс 15 в обычном пакете).
// Состояние `melody.maze` пишется сценарием напрямую (проектор на стенде без PIN: его автопереходы получают 403 и ничего не меняют).
// Лабиринт команды считается ТЕМ ЖЕ кодом, что в приложении (`src/lib/mazeGen.ts`, собирается esbuild во временный файл).
// Замеры числом: маяки над своими дверями, маяки не налезают друг на друга, карточки на одной оси, «имя · очки» на одной базовой линии,
// всё внутри сцены, модалка по центру и кнопки ведущего поверх оверлея, рост модалки из маяка (центр в 0-м кадре), reduced-motion,
// принудительная классика в других темах.
// usage: QP_BOOK_THEME=classic|potter|new_year QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/maze/maze-check.cjs [--no-build]
//        [--vp 1366x768,1920x1080,3840x2160] [--part all|live|perf] ; ONLY=choose,pause — только эти сцены
'use strict'
process.env.QP_MAZE = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '1366x768,1920x1080,3840x2160').split(',').map(s => s.split('x').map(Number))
const OUT = path.resolve(process.env.OUT || 'maze-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const NAMES = ['Мандарины и шампанское', 'Самая длинная команда вечера в баре', 'Снежный барс']
const ROOT = path.resolve(__dirname, '..', '..')

// лабиринт — тем же кодом, что в приложении
const GEN = path.join(OUT, 'mazeGen.cjs')
execFileSync('npx', ['esbuild', path.join(ROOT, 'src/lib/mazeGen.ts'), '--bundle', '--platform=node', '--format=cjs', `--outfile=${GEN}`, '--log-level=error'], { cwd: ROOT })
const G = require(GEN)
const SEED = 424242, PATH_LEN = 4

const MEASURE = `(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)]
  const cs = e => getComputedStyle(e)
  const hit = (a, o) => a.x < o.r - 0.5 && a.r > o.x + 0.5 && a.y < o.b - 0.5 && a.b > o.y + 0.5
  const stage = q('.mz-stage'); if (!stage) return { noStage: true, text: document.body.innerText.slice(0, 80) }
  const S = R(stage)
  const out = { vw: innerWidth, vh: innerHeight, stage: S, hscroll: document.documentElement.scrollWidth - innerWidth, lite: stage.dataset.lite }
  out.stageInside = S.x >= -1 && S.r <= innerWidth + 1 && S.y >= -1 && S.b <= innerHeight + 1
  out.screenPad = cs(q('.mz-screen')).padding
  out.boardBg = cs(q('.mz-board')).backgroundColor
  out.boardMinH = cs(q('.mz-board')).minHeight
  // карточки
  const cards = qa('.mz-tc'); out.n = cards.length
  const off = cards.map(c => ({ y: c.offsetTop, h: c.offsetHeight }))
  out.cardsAxis = off.length ? Math.round((Math.max(...off.map(o => o.y)) - Math.min(...off.map(o => o.y))) * 10) / 10 : 0
  out.cardsH = off.length ? Math.round((Math.max(...off.map(o => o.h)) - Math.min(...off.map(o => o.h))) * 10) / 10 : 0
  const base = e => { const p = document.createElement('span'); p.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; e.insertBefore(p, e.firstChild); const y = p.getBoundingClientRect().bottom; p.remove(); return y }   // настоящая базовая линия первой строки
  out.two = cards.map(c => c.querySelector('.mz-tc-line').dataset.two)
  out.baseline = cards.map(c => { const a = c.querySelector('.mz-nm'), p = c.querySelector('.mz-pts b'), two = c.querySelector('.mz-tc-line').dataset.two === '1'
    if (two) { const x = R(a), y = R(p); return Math.round(Math.abs(x.y + x.h / 2 - (y.y + y.h / 2)) * 10) / 10 }   // две строки имени: по центру
    return Math.round(Math.abs(base(a) - base(p)) * 10) / 10 })
  out.names = cards.map(c => { const n = c.querySelector('.mz-nm'), b = c.querySelector('.mz-nm-box'); return { fs: Math.round(parseFloat(cs(n).fontSize) * 10) / 10, fits: n.scrollWidth <= b.clientWidth + 1 && n.offsetHeight <= b.clientHeight + 1 } })
  out.cardInner = cards.map(c => { const r = R(c); return [...c.children].filter(k => !k.classList.contains('mz-medal')).every(k => { const x = R(k); return x.x >= r.x - 1 && x.r <= r.r + 1 && x.y >= r.y - 1 && x.b <= r.b + 1 }) })
  out.pts = qa('.mz-pts b').map(b => b.textContent)
  out.won = qa('.mz-tc.won').length
  out.cardsInside = cards.every(c => { const r = R(c); return r.x >= S.x - 1 && r.r <= S.r + 1 && r.y >= S.y - 1 && r.b <= S.b + 1 })
  // маяки: ножка стоит на своей двери; монеты не налезают друг на друга
  const bc = qa('.mz-beacon'); out.beacons = bc.length
  out.beaconErr = bc.map(b => { const d = b.dataset.digit; const st = R(b.querySelector('.mz-stem')), pin = q('.mz-pin[data-pin="' + d + '"]'); if (!pin) return null; const p = R(pin)
    return { d, dx: Math.round((st.x + st.w / 2 - (p.x + p.w / 2)) * 10) / 10, dy: Math.round((st.b - (p.y + p.h / 2)) * 10) / 10 } })
  const coinRect = b => { const r = R(b), c = b.querySelector('.mz-coin').offsetHeight; return { x: r.x, y: r.y, r: r.right, b: r.y + c, w: r.w, h: c } }
  const cr = bc.map(coinRect); out.coinsOver = []
  for (let i = 0; i < cr.length; i++) for (let j = i + 1; j < cr.length; j++) if (hit(cr[i], cr[j])) out.coinsOver.push(bc[i].dataset.digit + '×' + bc[j].dataset.digit)
  out.beaconsInside = bc.every(b => { const r = R(b); return r.x >= S.x - 1 && r.r <= S.r + 1 && r.y >= S.y - 1 })
  out.beaconsOverCards = bc.some(b => { const r = coinRect(b); return cards.some(c => hit(r, R(c))) })
  out.beaconState = bc.map(b => b.dataset.digit + ':' + (b.classList.contains('sel') ? 's' : '') + (b.classList.contains('dim') ? 'd' : '') + (b.classList.contains('hid') ? 'h' : ''))
  // модалка и кнопки ведущего
  const m = q('.mz-modal'); const act = q('.host-actions')
  out.modal = !!m
  if (act) { const ar = R(act); out.actions = [...act.children].map(b => b.textContent); out.actionsPos = { right: Math.round(innerWidth - ar.r), bottom: Math.round(innerHeight - ar.b), z: cs(act).zIndex, pos: cs(act).position } }
  if (m) {
    const mr = R(m), ov = q('.mz-overlay')
    out.modalCenter = { dx: Math.round((mr.x + mr.w / 2 - innerWidth / 2) * 10) / 10, dy: Math.round((mr.y + mr.h / 2 - innerHeight / 2) * 10) / 10, dxStage: Math.round((mr.x + mr.w / 2 - (S.x + S.w / 2)) * 10) / 10, dyStage: Math.round((mr.y + mr.h / 2 - (S.y + S.h / 2)) * 10) / 10, w: Math.round(mr.w), h: Math.round(mr.h) }
    out.overlay = { z: cs(ov).zIndex, pe: cs(ov).pointerEvents, bg: cs(ov).backgroundColor, theme: ov.className }
    out.modalInsideStage = mr.x >= S.x - 1 && mr.r <= S.r + 1 && mr.y >= S.y - 1 && mr.b <= S.b + 1
    out.modalOverActions = act ? hit(mr, R(act)) : false
    // кто на самом деле верхний над кнопкой, если оверлей ЛОВИТ нажатия (худший случай)
    if (act && act.children.length) {
      const b = R(act.children[0]), cx = b.x + b.w / 2, cy = b.y + b.h / 2
      const pe = [ov, m].map(e => [e, e.style.pointerEvents]); ov.style.pointerEvents = 'auto'; m.style.pointerEvents = 'auto'
      const top = document.elementFromPoint(cx, cy); out.buttonOnTop = !!top && (top === act.children[0] || act.contains(top))
      pe.forEach(([e, v]) => { e.style.pointerEvents = v })
    }
    out.modalText = m.innerText.replace(/\\s+/g, ' ').trim().slice(0, 40)
    const ans = m.querySelector('.mz-ans'), box = m.querySelector('.mz-ans-box'); out.ansFits = ans && box ? ans.scrollWidth <= box.clientWidth + 1 && ans.scrollHeight <= box.clientHeight + 1 : null
  }
  out.table = { mode: q('.mz-table').dataset.mode, tilt: cs(q('.mz-tilt')).transform.slice(0, 40) }
  out.prev = !!q('.mz-prev')
  out.canvas = q('.mz-view') ? { w: q('.mz-view').width, h: q('.mz-view').height } : null
  out.stageTheme = { cls: q('.mz-board').className, accent: cs(q('.mz-board')).getPropertyValue('--accent').trim(), accent2: cs(q('.mz-board')).getPropertyValue('--accent2').trim() }
  return out
})()`

async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const RN = 15
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage', ...(process.env.QP_NOGPU ? ['--disable-gpu', '--use-gl=swiftshader'] : [])] })
  const urlP = `${ORIGIN}/quiz-party/#/?room=stand&lite=0`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const base = { pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const dl = s => iso(Date.now() + s * 1000)
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const tseed = i => 1000 + i * 977
  const fwdDigit = (ids, ti, fork) => G.mazeDoors(SEED, tseed(ti), fork).find(d => d.kind === 'forward').digit
  const deadDigit = (ids, ti, fork) => G.mazeDoors(SEED, tseed(ti), fork).find(d => d.kind === 'dead').digit
  const mv = (ids, ti, turn, fork, outcome, door) => ({ turn, team: ids[ti], fork, door: door ?? (outcome === 'dead' ? deadDigit(ids, ti, fork) : fwdDigit(ids, ti, fork)), track: turn % 14, ok: outcome !== 'miss', outcome, by: 'auto' })
  const mz = (ids, o) => ({ round: RN, game: GAME, seed: SEED, teamSeeds: Object.fromEntries(ids.map((t, i) => [t, tseed(i)])), order: ids,
    startScores: Object.fromEntries(ids.map((t, i) => [t, [14, 17, 11][i]])), turn: 0, stage: 'choose', moves: [], guessed: [], ...o })
  const n = ids => ids.length
  const sc = []; const mk = (id, nt, f) => sc.push({ id, n: nt, f })
  const deep = ids => [mv(ids, 0, 0, 0, 'forward'), mv(ids, 1, 1, 0, 'dead'), mv(ids, 0, 2, 1, 'forward'), mv(ids, 1, 3, 0, 'forward'), mv(ids, 0, 4, 2, 'dead'), mv(ids, 0, 6, 2, 'miss')]
  const deepMoves = ids => [mv(ids, 0, 0, 0, 'forward'), mv(ids, 1, 1, 0, 'dead'), mv(ids, 0, 2, 1, 'forward'), mv(ids, 1, 3, 0, 'forward'), mv(ids, 0, 4, 2, 'dead')]
  void deep
  const cur = (ids, ti, turn, fork, extra) => ({ team: ids[ti], turn, fork, ...extra })
  for (const nt of [2, 3]) {
    mk(`idle-${nt}`, nt, ids => mz(ids, { stage: 'idle' }))
    mk(`preview-${nt}`, nt, ids => mz(ids, { stage: 'preview', cur: cur(ids, 0, 0, 0, { previewUntil: dl(300) }) }))
    mk(`choose-${nt}`, nt, ids => mz(ids, { stage: 'choose', turn: 0, cur: cur(ids, 0, 0, 0) }))
    mk(`choose-deep-${nt}`, nt, ids => mz(ids, { stage: 'choose', turn: 5, moves: deepMoves(ids), guessed: [0, 1, 2], cur: cur(ids, 0, 5, 2) }))
    mk(`pause-${nt}`, nt, ids => mz(ids, { stage: 'pause', cur: cur(ids, 0, 0, 0, { door: fwdDigit(ids, 0, 0), track: 3, pauseUntil: dl(300) }) }))
    mk(`listen-${nt}`, nt, ids => mz(ids, { stage: 'listen', cur: cur(ids, 0, 0, 0, { door: fwdDigit(ids, 0, 0), track: 3, startSec: 2, listenSec: 300 }) }))
    mk(`answering-${nt}`, nt, ids => mz(ids, { stage: 'answering', cur: cur(ids, 0, 0, 0, { door: fwdDigit(ids, 0, 0), track: 3, startSec: 2, listenSec: 10, deadline: dl(11) }) }))
    mk(`verdict-ok-${nt}`, nt, ids => mz(ids, { stage: 'verdict', turn: 0, moves: [mv(ids, 0, 0, 0, 'forward')], guessed: [3], cur: cur(ids, 0, 0, 0, { door: fwdDigit(ids, 0, 0), track: 3, nextAt: dl(300) }) }))
    mk(`verdict-dead-${nt}`, nt, ids => mz(ids, { stage: 'verdict', turn: 0, moves: [mv(ids, 0, 0, 0, 'dead')], guessed: [3], cur: cur(ids, 0, 0, 0, { door: deadDigit(ids, 0, 0), track: 3, nextAt: dl(300) }) }))
    mk(`verdict-miss-${nt}`, nt, ids => mz(ids, { stage: 'verdict', turn: 0, moves: [mv(ids, 0, 0, 0, 'miss')], cur: cur(ids, 0, 0, 0, { door: fwdDigit(ids, 0, 0), track: 3, nextAt: dl(300) }) }))
    mk(`exit-${nt}`, nt, ids => {
      const mvs = Array.from({ length: PATH_LEN }, (_, f) => mv(ids, 0, f * nt, f, 'forward'))
      return mz(ids, { stage: 'verdict', turn: (PATH_LEN - 1) * nt, moves: mvs, exits: { [ids[0]]: (PATH_LEN - 1) * nt }, lastTurn: (PATH_LEN - 1) * nt + nt - 1, guessed: [0, 1, 2, 3],
        cur: cur(ids, 0, (PATH_LEN - 1) * nt, PATH_LEN - 1, { door: fwdDigit(ids, 0, PATH_LEN - 1), track: 5, nextAt: dl(300) }) })
    })
    mk(`done-${nt}`, nt, ids => {
      const mvs = Array.from({ length: PATH_LEN }, (_, f) => mv(ids, 0, f * nt, f, 'forward'))
      return mz(ids, { stage: 'done', turn: 12, moves: mvs, exits: { [ids[0]]: (PATH_LEN - 1) * nt }, lastTurn: 12, guessed: [0, 1, 2, 3] })
    })
  }
  const only = (process.env.ONLY || '').split(',').filter(Boolean)
  const part = opt('--part', 'all')
  const launchPage = async (w, h, extra = {}) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', ...extra }); const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => { if (!/нужен PIN/.test(String(e.message || e))) errs.push(String(e.message || e)) }); return { ctx, page, errs } }

  if (part === 'all') for (const [w, h] of VPS) for (const s of sc) {
    if (only.length && !only.some(o => s.id.startsWith(o))) continue
    await api.reset(); const ts = await api.teams(s.n, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { maze: s.f(ids) } })
    const { ctx, page, errs } = await launchPage(w, h); await page.goto(urlP)
    await page.waitForSelector('.mz-stage', { timeout: 25000 }).catch(() => fail(`${s.id} ${w}: нет сцены лабиринта`))
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(/preview/.test(s.id) ? 1800 : 1500)
    let m = null
    try { m = await page.evaluate(MEASURE) } catch (e) { fail(`${s.id} ${w}: ${e.message}`); await ctx.close(); continue }
    const tag = `${THEME}-${s.id}-${w}x${h}`
    await page.screenshot({ path: path.join(OUT, `${tag}.png`) }).catch(() => {})
    if (m.noStage) { fail(`${tag}: ${JSON.stringify(m)}`); await ctx.close(); continue }
    fs.writeFileSync(path.join(OUT, `${tag}.json`), JSON.stringify(m, null, 1))
    if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
    if (!m.stageInside) fail(`${tag}: сцена не внутри окна ${JSON.stringify(m.stage)}`)
    if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
    if (m.screenPad !== '0px') fail(`${tag}: padding экрана ${m.screenPad}`)
    if (m.boardMinH !== '0px' || m.boardBg !== 'rgba(0, 0, 0, 0)') fail(`${tag}: .theme-classic на доске красит фон/растягивает ${m.boardBg} ${m.boardMinH}`)
    if (m.n !== s.n) fail(`${tag}: карточек ${m.n}, ждали ${s.n}`)
    if (m.cardsAxis > 1 || m.cardsH > 1) fail(`${tag}: карточки не на одной оси ${m.cardsAxis}/${m.cardsH}`)
    if (m.baseline.some((x, i) => x > (m.two[i] === '1' ? 2 : 1))) fail(`${tag}: «имя · очки» не на одной линии ${m.baseline}`)
    if (m.names.some(x => !x.fits)) fail(`${tag}: имя не влезло ${JSON.stringify(m.names)}`)
    if (m.cardInner.some(x => !x)) fail(`${tag}: содержимое выходит из карточки`)
    if (!m.cardsInside || !m.beaconsInside) fail(`${tag}: элементы вне сцены (карточки ${m.cardsInside}, маяки ${m.beaconsInside})`)
    if (m.beaconErr.some(e => e && (Math.abs(e.dx) > 2 || Math.abs(e.dy) > 2))) fail(`${tag}: маяк не над своей дверью ${JSON.stringify(m.beaconErr)}`)
    if (m.beaconErr.some(e => e == null)) fail(`${tag}: у маяка нет метки двери`)
    if (m.coinsOver.length) fail(`${tag}: монеты налезают ${m.coinsOver}`)
    if (m.beaconsOverCards) fail(`${tag}: монета над карточкой команды`)
    if (/^(choose|pause|listen|answering)/.test(s.id) && m.beacons < 2) fail(`${tag}: маяков ${m.beacons}, ждали ≥2`)
    if (/^(pause|listen|answering)/.test(s.id) && !m.modal) fail(`${tag}: модалки нет`)
    if (/^(idle|preview|choose|verdict|exit|done)/.test(s.id) && m.modal) fail(`${tag}: модалка не к месту`)
    if (m.modal) {
      if (Math.abs(m.modalCenter.dx) > 2 || Math.abs(m.modalCenter.dy) > 0.04 * h) fail(`${tag}: модалка не по центру ${JSON.stringify(m.modalCenter)}`)
      if (Math.abs(m.modalCenter.dxStage) > 2 || Math.abs(m.modalCenter.dyStage) > 0.03 * h) fail(`${tag}: модалка не по центру сцены ${JSON.stringify(m.modalCenter)}`)
      if (m.modalOverActions) fail(`${tag}: модалка заходит на кнопки ведущего`)
      if (m.buttonOnTop === false) fail(`${tag}: кнопка ведущего под оверлеем (z-index)`)
      if (!m.modalInsideStage) fail(`${tag}: модалка вне сцены`)
      if (!/theme-classic/.test(m.overlay.theme)) fail(`${tag}: оверлей без theme-classic ${m.overlay.theme}`)
      if (m.ansFits === false) fail(`${tag}: ответ не влез`)
    }
    if (m.actions && /^(idle|done)/.test(s.id) && m.actions.length !== 1) fail(`${tag}: кнопки ведущего ${m.actions}`)
    if (m.actionsPos && (m.actionsPos.right !== 28 || m.actionsPos.bottom !== 24 || m.actionsPos.pos !== 'fixed')) fail(`${tag}: .host-actions уехали ${JSON.stringify(m.actionsPos)}`)
    if (m.stageTheme.accent2 !== '#22d3ee' || m.stageTheme.accent !== '#ea580c') fail(`${tag}: на сцене не палитра классики ${JSON.stringify(m.stageTheme)}`)
    if (/^preview/.test(s.id) && (!m.prev || m.table.mode !== 'preview')) fail(`${tag}: показ карты не включился`)
    if (/^done/.test(s.id) && m.won < 1) fail(`${tag}: нет медали победителя`)
    if (/^exit/.test(s.id) && m.won < 1) fail(`${tag}: нет медали вышедшей команды`)
    console.log(`  ${tag}: карточки ось ${m.cardsAxis}/${m.cardsH} · линия ${m.baseline} (две строки: ${m.two}) · имена ${m.names.map(x => x.fs)} · очки ${m.pts} · маяки ${m.beaconState} ошибка ${m.beaconErr.map(e => e && Math.max(Math.abs(e.dx), Math.abs(e.dy)))}${m.modal ? ` · модалка ${JSON.stringify(m.modalCenter)} z=${m.overlay.z}/${m.actionsPos && m.actionsPos.z}` : ''}${m.lite === '1' ? ' · LITE' : ''}`)
    await ctx.close()
  }

  // ── живые переходы: рост модалки из маяка (центр в 0-м кадре), сворачивание, «+0,5», reduced-motion ──
  if (part === 'live' || part === 'all') for (const [w, h] of VPS.filter(v => v[0] !== 3840 || part === 'live')) {
    await api.reset(); const ts = await api.teams(3, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { maze: sc.find(x => x.id === 'choose-3').f(ids) } })
    const { ctx, page, errs } = await launchPage(w, h); await page.goto(urlP); await page.waitForSelector('.mz-beacon'); await page.waitForTimeout(1500)
    // в странице: ловим появление модалки, ставим её анимацию на 0-й кадр и меряем центр относительно центра маяка «в покое»
    await page.evaluate(() => { window.__grow = new Promise(res => { const mo = new MutationObserver(() => {
      const m = document.querySelector('.mz-modal.qt-grow'); if (!m) return; mo.disconnect()
      const bc = document.querySelector('.mz-beacon.sel'); const br = bc.getBoundingClientRect(), coin = bc.querySelector('.mz-coin')
      const origin = { x: br.left + br.width / 2, y: br.top + coin.offsetHeight / 2 }
      const an = document.getAnimations().filter(a => a.effect && a.effect.target === m)
      an.forEach(a => { a.pause(); a.currentTime = 0 })
      const r = m.getBoundingClientRect(); const c = getComputedStyle(m)
      res({ origin, center: { x: r.left + r.width / 2, y: r.top + r.height / 2 }, op: +c.opacity, anim: c.animationName, scale: r.width / m.offsetWidth })
      an.forEach(a => { a.currentTime = 0; a.play() })
    }); mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }) }) })
    const dig = fwdDigit(ids, 0, 0)
    await api.session({ melody: { maze: mz(ids, { stage: 'pause', cur: cur(ids, 0, 0, 0, { door: dig, track: 3, pauseUntil: dl(300) }) }) } })
    const g = await Promise.race([page.evaluate(() => window.__grow), sleep(9000).then(() => null)])
    const tag = `${THEME}-grow-${w}`
    if (!g) fail(`${tag}: модалка не выросла (нет .qt-grow за 9 с)`)
    else {
      const dx = g.center.x - g.origin.x, dy = g.center.y - g.origin.y
      console.log(`  ${tag}: 0-й кадр: центр модалки−центр маяка = ${dx.toFixed(1)}, ${dy.toFixed(1)} px; scale ${g.scale.toFixed(2)}; opacity ${g.op}; анимация ${g.anim}`)
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) fail(`${tag}: центр в первом кадре ≠ центр маяка (${dx.toFixed(1)}, ${dy.toFixed(1)})`)
    }
    await page.waitForTimeout(900); await page.screenshot({ path: path.join(OUT, `${tag}-open.png`) })
    // стадии одна за другой → вердикт «верно» → сворачивание → дорога открывается
    await api.session({ melody: { maze: mz(ids, { stage: 'answering', cur: cur(ids, 0, 0, 0, { door: dig, track: 3, startSec: 2, listenSec: 10, deadline: dl(14) }) }) } })
    await page.waitForTimeout(2600)
    const mA = await page.evaluate(MEASURE); if (mA.modalText !== '♪ 14' && !/•••/.test(await page.evaluate(() => document.querySelector('.mz-modal').innerText))) fail(`${tag}: в ответе нет «•••»`)
    await api.session({ melody: { maze: mz(ids, { stage: 'verdict', turn: 0, moves: [mv(ids, 0, 0, 0, 'forward')], guessed: [3], cur: cur(ids, 0, 0, 0, { door: dig, track: 3, nextAt: dl(300) }) }) } })
    // опрос пульта раз в 2 с: ловим модалку вердикта частыми замерами, а не одним «через N секунд»
    let v1 = { modal: false, text: '', ptsBefore: [] }
    for (let i = 0; i < 30 && !(v1.modal && v1.text && !/•••/.test(v1.text)); i++) {
      await page.waitForTimeout(200)
      v1 = await page.evaluate(() => ({ modal: !!document.querySelector('.mz-modal'), text: document.querySelector('.mz-modal')?.innerText, ptsBefore: [...document.querySelectorAll('.mz-pts b')].map(b => b.textContent) }))
    }
    await page.screenshot({ path: path.join(OUT, `${tag}-verdict.png`) })
    await page.waitForTimeout(3600)
    const v2 = await page.evaluate(() => ({ modal: !!document.querySelector('.mz-modal'), beacons: document.querySelectorAll('.mz-beacon').length, pts: [...document.querySelectorAll('.mz-pts b')].map(b => b.textContent), th: document.querySelectorAll('.mz-th').length }))
    await page.screenshot({ path: path.join(OUT, `${tag}-result.png`) })
    console.log(`  ${tag}: вердикт: модалка ${v1.modal} «${(v1.text || '').replace(/\s+/g, ' ')}», очки до ${v1.ptsBefore}; позже: модалка ${v2.modal}, маяков ${v2.beacons}, очки ${v2.pts}`)
    if (!v1.modal) fail(`${tag}: на вердикте модалки нет`)
    if (v2.modal) fail(`${tag}: модалка не свернулась`)
    if (v1.ptsBefore[0] !== '14' || v2.pts[0] !== '14,5') fail(`${tag}: очки не удержаны/не начислены (${v1.ptsBefore} → ${v2.pts})`)
    if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
    await ctx.close()
  }

  // ── reduced-motion: анимация выключена тем же селектором ──
  if (part === 'all' && !only.length) {
    await api.reset(); const ts = await api.teams(3, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { maze: sc.find(x => x.id === 'pause-3').f(ids) } })
    const { ctx, page } = await launchPage(1920, 1080, { reducedMotion: 'reduce' }); await page.goto(urlP); await page.waitForSelector('.mz-modal'); await page.waitForTimeout(800)
    const an = await page.evaluate(() => { const g = s => { const e = document.querySelector(s); return e ? getComputedStyle(e).animationName : 'нет' }
      return { coin: g('.mz-beacon .mz-coin'), bob: g('.mz-beacon .mz-bob'), head: g('.mz-head b'), ring: g('.mz-ring'), grow: g('.mz-modal'), overlay: g('.mz-overlay') } })
    console.log('  reduced-motion:', JSON.stringify(an)); if (Object.values(an).some(v => v !== 'none' && v !== 'нет')) fail('reduced-motion: анимация не выключена ' + JSON.stringify(an))
    await ctx.close()
  }

  // ── производительность: 3840×2160, CPU ×4: кадр при раскрытии карты, переезде камеры и модалке ──
  if (part === 'perf') {
    await api.reset(); const ts = await api.teams(3, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { maze: sc.find(x => x.id === 'choose-3').f(ids) } })
    const { ctx, page } = await launchPage(3840, 2160); await page.goto(urlP); await page.waitForSelector('.mz-beacon'); await page.waitForTimeout(2500)
    const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    const sample = async (label, ms) => page.evaluate(([label, ms]) => new Promise(res => { const dts = []; let last = performance.now(); const t0 = last
      const f = now => { dts.push(now - last); last = now; if (now - t0 < ms) requestAnimationFrame(f); else { dts.sort((a, b) => a - b); res({ label, n: dts.length, p50: dts[dts.length >> 1], p95: dts[Math.floor(dts.length * 0.95)], max: dts[dts.length - 1], over33: dts.filter(x => x > 33.5).length }) } }
      requestAnimationFrame(f) }), [label, ms])
    const dig = fwdDigit(ids, 0, 0)
    const res = []
    res.push(await sample('покой (маяки крутятся)', 2500))
    const p1 = sample('модалка растёт + пауза/отрывок', 3000)
    await api.session({ melody: { maze: mz(ids, { stage: 'pause', cur: cur(ids, 0, 0, 0, { door: dig, track: 3, pauseUntil: dl(300) }) }) } })
    res.push(await p1)
    await api.session({ melody: { maze: mz(ids, { stage: 'verdict', turn: 0, moves: [mv(ids, 0, 0, 0, 'forward')], guessed: [3], cur: cur(ids, 0, 0, 0, { door: dig, track: 3, nextAt: dl(300) }) }) } })
    res.push(await sample('вердикт → сворачивание → раскрытие тумана и камера', 6500))
    for (const r of res) { console.log(`  perf 3840 ×4: ${r.label}: кадров ${r.n}, p50 ${r.p50.toFixed(1)} мс, p95 ${r.p95.toFixed(1)} мс, max ${r.max.toFixed(1)} мс, > 33 мс: ${r.over33}`) }
    fs.writeFileSync(path.join(OUT, `${THEME}-perf.json`), JSON.stringify(res, null, 1))
    await ctx.close()
  }
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
