// ═══ «Дуэль мелодий»: проектор — рендер на настоящей сборке + замеры (10.127, HANDOFF §3hd) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер; QP_DUEL=1 добавляет раунд-дуэль (индекс 15 в обычном пакете).
// Состояние `melody.duel` пишется сценарием напрямую (проектор на стенде без PIN: его автопереходы получают 403 и ничего не меняют).
// Замеры в числах: карточки пары на одной оси с циферблатом (top/высота), нет пересечений, всё внутри сцены, тема влезает, ряд баннера и
// «шапки» на одной базовой линии, кнопки ведущего не заходят на шкалу, анимация монеты (разбор → счёт).
// usage: QP_BOOK_THEME=classic|potter|new_year QP_BOOK_PORT=7611 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/melody-duel/duel-check.cjs [--no-build] [--vp 1366x768,1920x1080,3840x2160] [--paper]
'use strict'
process.env.QP_DUEL = '1'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '1366x768,1920x1080,3840x2160').split(',').map(s => s.split('x').map(Number))
const PAPER = argv.includes('--paper')
const OUT = path.resolve(process.env.OUT || 'duel-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()
const NAMES = ['Мандарины и шампанское', 'Самая длинная команда вечера в баре', 'Снежный барс', 'Ёлочки']

const MEASURE = `(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)]
  const hit = (a, o) => a.x < o.r - 0.5 && a.r > o.x + 0.5 && a.y < o.b - 0.5 && a.b > o.y + 0.5
  const stage = q('.duel-stage'); if (!stage) return { noStage: true, text: document.body.innerText.slice(0, 80) }
  const S = R(stage), cs = e => getComputedStyle(e)
  const cards = qa('.dl-card'), dial = q('.dl-dial')
  const cr = cards.map(R), dr = R(dial)
  const O = e => ({ x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight })
  const co = cards.map(O), dof = O(dial)
  const trio = cards.length === 3
  const out = { n: cards.length, stage: S, vw: innerWidth, vh: innerHeight, hscroll: document.documentElement.scrollWidth - innerWidth }
  out.stageInside = S.x >= -1 && S.r <= innerWidth + 1 && S.y >= -1 && S.b <= innerHeight + 1
  out.screenPad = cs(q('.duel-screen')).padding
  // пара: обе карточки на одной оси с циферблатом (верх и высота), по бокам
  if (!trio && cards.length === 2) {
    out.axis = { dTop: Math.round(Math.abs(co[0].y - dof.y) * 10) / 10, dTop2: Math.round(Math.abs(co[1].y - dof.y) * 10) / 10, dH: Math.round(Math.abs(co[0].h - dof.h) * 10) / 10, dH2: Math.round(Math.abs(co[1].h - co[0].h) * 10) / 10,
      left: co[0].x + co[0].w <= dof.x + 0.5 && co[1].x >= dof.x + dof.w - 0.5, dialSquare: Math.abs(dof.w - dof.h) < 1 }
  }
  if (trio) out.axis = { sameTop: Math.abs(co[0].y - co[1].y) < 1 && Math.abs(co[1].y - co[2].y) < 1, sameH: Math.abs(co[0].h - co[2].h) < 1, belowDial: co.every(c => c.y >= dof.y + dof.h - 0.5) }
  // пересечения: карточки, циферблат, баннер, шкала, подписи
  const named = [['ban', q('.dl-ban')], ['dial', dial], ['strip', q('.dl-strip')], ['ticks', q('.dl-ticks')], ...(q('.dl-hand b') && cs(q('.dl-hand')).opacity !== '0' ? [['handlabel', q('.dl-hand b')]] : []), ...cards.map((c, i) => ['card' + i, c])]
  const over = []
  for (let i = 0; i < named.length; i++) for (let j = i + 1; j < named.length; j++) {
    const [na, a] = named[i], [nb, b] = named[j]
    if (cs(a).opacity === '0' || cs(b).opacity === '0') continue
    if ((na === 'strip' && nb === 'handlabel') || (na === 'handlabel' && nb === 'strip') || (na === 'handlabel' && nb === 'ticks')) continue
    if (hit(R(a), R(b))) over.push(na + '×' + nb)
  }
  const ph = q('.dl-ban').getAttribute('class').includes('off')
  out.over = over
  // всё внутри сцены
  const inside = e => { const r = R(e); return r.x >= S.x - 1 && r.r <= S.r + 1 && r.y >= S.y - 1 && r.b <= S.b + 1 }
  out.outside = qa('.dl-ban, .dl-card, .dl-dial, .dl-strip, .dl-ticks, .dl-rev, .dl-final, .dl-top')  .filter(e => cs(e).display !== 'none' && !inside(e)).map(e => e.className.split(' ')[0])
  // тема: влезает в коробку, кегль
  const th = q('.dl-theme'), thb = q('.dl-theme-box')
  out.theme = th && thb ? { fs: parseFloat(cs(th).fontSize), fits: th.scrollHeight <= thb.clientHeight + 1 && th.scrollWidth <= thb.clientWidth + 1, boxH: Math.round(thb.clientHeight), textH: Math.round(th.getBoundingClientRect().height), text: th.textContent.slice(0, 30) } : null
  // имена команд: влезают в свои коробки
  out.names = qa('.dl-card').map(c => { const n = c.querySelector('.dl-nm'), b = c.querySelector('.dl-nm-box'); return { fs: Math.round(parseFloat(cs(n).fontSize) * 10) / 10, fits: n.scrollHeight <= b.clientHeight + 1 && n.getBoundingClientRect().width <= b.clientWidth + 1 } })
  // содержимое карточки внутри неё
  out.cardInner = qa('.dl-card').map(c => { const r = R(c); return [...c.children].every(k => { const x = R(k); return x.x >= r.x - 1 && x.r <= r.r + 1 && x.y >= r.y - 1 && x.b <= r.b + 1 }) })
  // ряд «ставка + значок» по центру по вертикали
  out.brow = qa('.dl-brow').map(b => { const br = R(b); const k = [...b.children].map(R); return k.length ? Math.round(Math.max(...k.map(x => Math.abs((x.y + x.h / 2) - (br.y + br.h / 2)))) * 10) / 10 : 0 })
  // шапка: «Круг…» и «Угадай мелодию» на одной базовой линии (нижняя граница строки текста)
  const tops = cs(q('.dl-top')).display === 'none' ? [] : qa('.dl-top > span').map(sp => { const r = document.createRange(); r.selectNodeContents(sp); const rs = r.getClientRects(); return rs[rs.length - 1].bottom })
  out.topBaseline = tops.length === 2 ? Math.round(Math.abs(tops[0] - tops[1]) * 10) / 10 : null
  // кнопки ведущего не заходят на видимые элементы сцены
  const act = q('.host-actions'); out.actionsOver = []
  if (act) { const ar = R(act); for (const [n, e] of named) if (cs(e).opacity !== '0' && ar.b > 0 && hit(ar, R(e))) out.actionsOver.push(n); out.actions = [...act.children].map(b => b.textContent) }
  // метки шкалы: одна высота
  const tk = qa('.dl-ticks span').map(s => R(s).y); out.ticksSpread = tk.length ? Math.round((Math.max(...tk) - Math.min(...tk)) * 10) / 10 : 0
  // циферблат: число/секунды
  const num = q('.dl-num'); out.num = num ? num.textContent : null
  out.dialGone = dial.classList.contains('gone')
  out.chips = qa('.dl-chip').map(c => c.textContent.replace(/\\s+/g, ' ').trim())
  out.icons = qa('.dl-res').map(i => i.getAttribute('aria-label'))
  out.pts = qa('.dl-pts b').map(b => b.textContent)
  out.cardAnim = qa('.dl-card.wait').map(c => cs(c).animationName)
  out.banOff = ph
  out.revText = q('.dl-ans') ? q('.dl-ans').textContent : null
  const ans = q('.dl-ans'), ab = q('.dl-ans-box'); out.ansFits = ans && ab ? ans.scrollHeight <= ab.clientHeight + 1 && ans.scrollWidth <= ab.clientWidth + 1 : null
  out.ansFs = ans ? parseFloat(cs(ans).fontSize) : null
  return out
})()`

async function main() {
  const { startStand, ORIGIN, PIN, THEME } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE, PACK_PAPER } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const PACK = PAPER ? PACK_PAPER : PACK_ONLINE, RN = 15
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage', ...(process.env.QP_NOGPU ? ['--disable-gpu', '--use-gl=swiftshader'] : [])] })
  const urlP = `${ORIGIN}/quiz-party/#/?room=stand`
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const base = { pack_id: PACK, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const duel = (ids, over) => ({ round: RN, game: GAME, startScores: Object.fromEntries(ids.map((t, i) => [t, [14, 17, 11][i]])), pts: Object.fromEntries(ids.map(t => [t, 0])), circles: 2,
    schedule: [[{ teams: ids }]], circle: 0, match: 0, track: 0, stage: 'topic', bids: [], done: [], ...over })
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const sc = []
  const mk = (id, n, f) => sc.push({ id, n, f })
  const dl = s => iso(Date.now() + s * 1000)
  mk('topic', 2, ids => duel(ids, { stage: 'topic' }))
  mk('idle', 2, ids => duel(ids, { stage: 'idle', track: -1 }))
  mk('bid-q', 2, ids => duel(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 10 }, { team: ids[1], sec: 7 }, { team: ids[0], sec: 4 }] }))
  mk('bid-first', 2, ids => duel(ids, { stage: 'bidding', bids: [] }))
  mk('play', 2, ids => duel(ids, { stage: 'listen', turn: 0, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }))
  mk('answer', 2, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(14), bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }))
  mk('answer-low', 2, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(4), bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }))
  mk('play2', 2, ids => duel(ids, { stage: 'listen2', turn: 1, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }))
  mk('answer2', 2, ids => duel(ids, { stage: 'answering2', turn: 1, deadline: dl(12), bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5 }))
  const resRow = (ids, w) => ({ track: 0, circle: 0, order: ids, res: w == null ? ids.map(t => ({ team: t, pts: 0, correct: false })) : ids.map((t, i) => ({ team: t, pts: i === w ? (w === 0 ? 2 : 1) : 0, correct: i === w ? true : (w === 1 && i === 0 ? false : (w === 0 ? null : false)) })) })
  const result = (ids, w) => duel(ids, { stage: 'result', turn: w === 1 ? 1 : 0, bids: [{ team: ids[0], sec: 4 }, { team: ids[1], sec: null }], win: { team: ids[0], sec: 4 }, order: ids, startSec: 5,
    pts: Object.fromEntries(ids.map((t, i) => [t, w === i ? (w === 0 ? 2 : 1) : 0])), done: [resRow(ids, w)] })
  mk('result-win', 2, ids => result(ids, 0))
  mk('result-second', 2, ids => result(ids, 1))
  mk('result-none', 2, ids => result(ids, null))
  mk('done', 3, ids => duel(ids, { stage: 'done', circle: 2, pts: { [ids[0]]: 3, [ids[1]]: 1, [ids[2]]: 0 } }))
  mk('trio-bid', 3, ids => duel(ids, { stage: 'bidding', bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }] }))
  mk('trio-play', 3, ids => duel(ids, { stage: 'listen', turn: 0, bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }, { team: ids[2], sec: null }], win: { team: ids[1], sec: 6 }, order: [ids[1], ids[0], ids[2]], startSec: 3 }))
  mk('trio-answer', 3, ids => duel(ids, { stage: 'answering', turn: 0, deadline: dl(15), bids: [{ team: ids[0], sec: 8 }, { team: ids[1], sec: 6 }, { team: ids[2], sec: null }], win: { team: ids[1], sec: 6 }, order: [ids[1], ids[0], ids[2]], startSec: 3 }))
  mk('long-bid', 2, ids => duel(ids, { stage: 'bidding', track: 1, bids: [{ team: ids[0], sec: 10 }] }))
  mk('long-result', 2, ids => ({ ...result(ids, 0), track: 1, done: [{ ...resRow(ids, 0), track: 1 }] }))
  mk('short-result', 2, ids => ({ ...result(ids, 1), track: 2, done: [{ ...resRow(ids, 1), track: 2 }] }))
  const only = (process.env.ONLY || '').split(',').filter(Boolean)
  const part = opt('--part', 'all')
  if (part === 'all') for (const [w, h] of VPS) for (const s of sc) {
    if (only.length && !only.includes(s.id)) continue
    await api.reset(); const ts = await api.teams(s.n, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { duel: s.f(ids) } })
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => { if (!/нужен PIN/.test(String(e.message || e))) errs.push(String(e.message || e)) })
    await page.goto(urlP)
    await page.waitForSelector('.duel-stage', { timeout: 25000 }).catch(() => fail(`${s.id} ${w}: нет сцены дуэли`))
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(/^(play|trio-play)/.test(s.id) ? 1600 : 1200)
    let m = null
    try { m = await page.evaluate(MEASURE) } catch (e) { fail(`${s.id} ${w}: ${e.message}`); await ctx.close(); continue }
    const tag = `${THEME}${PAPER ? '-paper' : ''}-${s.id}-${w}x${h}`
    await page.screenshot({ path: path.join(OUT, `${tag}.png`) }).catch(() => {})
    if (m.noStage) { fail(`${tag}: ${JSON.stringify(m)}`); await ctx.close(); continue }
    fs.writeFileSync(path.join(OUT, `${tag}.json`), JSON.stringify(m, null, 1))
    const f = x => console.log(`  ${tag}: ${x}`)
    if (errs.length) fail(`${tag}: ошибки страницы ${errs.join(' | ').slice(0, 200)}`)
    if (!m.stageInside) fail(`${tag}: сцена не внутри окна ${JSON.stringify(m.stage)}`)
    if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
    if (m.screenPad !== '0px') fail(`${tag}: padding экрана ${m.screenPad}`)
    if (m.n === 2) { const a = m.axis; if (a.dTop > 1 || a.dTop2 > 1 || a.dH > 1 || a.dH2 > 1 || !a.left || !a.dialSquare) fail(`${tag}: ось карточек ${JSON.stringify(a)}`) }
    if (m.n === 3 && s.id !== 'done') { const a = m.axis; if (!a.sameTop || !a.sameH || !a.belowDial) fail(`${tag}: тройка ${JSON.stringify(a)}`) }
    if (m.over.length) fail(`${tag}: пересечения ${m.over.join(',')}`)
    if (m.outside.length) fail(`${tag}: вне сцены ${m.outside.join(',')}`)
    if (m.theme && !m.banOff && !m.theme.fits) fail(`${tag}: тема не влезла ${JSON.stringify(m.theme)}`)
    if (m.names.some(n => !n.fits)) fail(`${tag}: имя не влезло ${JSON.stringify(m.names)}`)
    if (m.cardInner.some(x => !x)) fail(`${tag}: содержимое выходит из карточки`)
    if (m.brow.some(x => x > 1.5)) fail(`${tag}: ставка/значок не по центру ${m.brow}`)
    if (m.topBaseline != null && m.topBaseline > 1) fail(`${tag}: шапка не на одной линии ${m.topBaseline}`)
    if (m.actionsOver.length) fail(`${tag}: кнопки ведущего на элементах ${m.actionsOver}`)
    if (m.ticksSpread > 1) fail(`${tag}: метки шкалы на разной высоте ${m.ticksSpread}`)
    if (m.ansFits === false) fail(`${tag}: ответ не влез`)
    f(`ось ${JSON.stringify(m.axis)} · тема ${m.theme ? m.theme.fs.toFixed(1) + 'px' : '—'} · имена ${m.names.map(n => n.fs)} · число ${m.num} · ставки ${m.chips.join('/')} · значки ${m.icons.join('/')} · очки ${m.pts}`)
    await ctx.close()
  }
  // ── анимация разбора: из «отвечают» в «победила» — монета долетает, счёт растёт, прыгает ──
  if (part === 'all' && (!only.length || only.includes('anim'))) for (const [w, h] of VPS.filter(v => v[0] === 1920)) {
    await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { duel: sc.find(x => x.id === 'answer').f(ids) } })
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); const page = await ctx.newPage()
    await page.goto(urlP); await page.waitForSelector('.duel-stage'); await page.waitForTimeout(1200)
    await api.session({ ...base, melody: { duel: sc.find(x => x.id === 'result-win').f(ids) } })
    const frames = []; const t0 = Date.now()
    for (let i = 0; i < 24; i++) {
      await page.waitForTimeout(250)
      frames.push(await page.evaluate(() => { const c = document.querySelector('.dl-coin'), d = document.querySelector('.dl-dial'), cr = c.getBoundingClientRect(), win = document.querySelector('.dl-card.on'); const wr = win && win.getBoundingClientRect()
        return { t: 0, coinOp: +getComputedStyle(c).opacity, coin: [Math.round(cr.x + cr.width / 2), Math.round(cr.y + cr.height / 2)], dialGone: d.classList.contains('gone'), dialOp: +getComputedStyle(d).opacity, pts: [...document.querySelectorAll('.dl-pts b')].map(b => b.textContent), winC: wr ? [Math.round(wr.x + wr.width / 2), Math.round(wr.y + wr.height / 2)] : null, pop: !!document.querySelector('.dl-pts.pop') }
      }).then(o => ({ ...o, t: Date.now() - t0 })))
      if (i === 3 || i === 8 || i === 11) await page.screenshot({ path: path.join(OUT, `${THEME}-anim-${i}-${w}.png`) })
    }
    fs.writeFileSync(path.join(OUT, `${THEME}-anim-${w}.json`), JSON.stringify(frames))
    const first = frames[0], last = frames[frames.length - 1]
    const flew = frames.some(x => x.coinOp > 0.9), moved = frames.filter(x => x.coinOp > 0.9)
    const arrive = frames.reduce((best, x) => { const dd = x.winC ? Math.hypot(x.coin[0] - x.winC[0], x.coin[1] - x.winC[1]) : 1e9; return !best || dd < best.dd ? { dd, at: x.coin } : best }, null)
    console.log(`  anim ${w}: монета показана=${flew}; счёт ${first.pts} → ${last.pts}; pop=${frames.some(x => x.pop)}; ближайший к карточке кадр монеты: ${arrive && Math.round(arrive.dd)}px; карточка ${last.winC}`)
    if (!flew) fail('анимация: монета не появилась')
    if (first.pts.join() === last.pts.join()) fail(`анимация: счёт не изменился ${first.pts} → ${last.pts}`)
    if (!frames.some(x => x.pop)) fail('анимация: нет «подпрыгивания» счёта')
    if (!arrive || arrive.dd > 6) fail(`анимация: монета не долетела до карточки (ближайший кадр ${arrive && arrive.dd}px)`)
    await ctx.close()
  }
  // ── «уменьшить движение»: глитч карточки и мигание выключены ──
  if (part === 'all' && !only.length) {
    await api.reset(); const ts = await api.teams(2, NAMES); const ids = ts.map(t => t.id)
    await api.session({ ...base, melody: { duel: sc.find(x => x.id === 'bid-q').f(ids) } })
    const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, serviceWorkers: 'block', reducedMotion: 'reduce' }); const page = await ctx.newPage()
    await page.goto(urlP); await page.waitForSelector('.duel-stage'); await page.waitForTimeout(800)
    const an = await page.evaluate(() => ({ card: getComputedStyle(document.querySelector('.dl-card.wait')).animationName, chip: getComputedStyle(document.querySelector('.dl-chip.q')).animationName, flag: getComputedStyle(document.querySelector('.dl-flag.q')).animationName }))
    console.log('  reduced-motion:', JSON.stringify(an)); if (an.card !== 'none' || an.chip !== 'none' || an.flag !== 'none') fail('reduced-motion: анимация не выключена ' + JSON.stringify(an))
    await ctx.close()
  }
  // ── сквозной сценарий с PIN (проектор пишет): сев состояния → «Стартуем» → тема → торг (запись голосом — пульт, этап 4) → отрывок → ответ → «Пас» по времени ──
  if (part === 'flow') {
    const sess = async () => (await api.call('/api/session')).melody?.duel
    const waitFor = async (fn, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await sleep(300) } return null }
    await api.reset(); const ts = await api.teams(3, NAMES)
    await api.session({ ...base, melody: {} })
    const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, serviceWorkers: 'block' }); await ctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
    const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e.message || e)))
    await page.goto(urlP)
    const seeded = await waitFor(sess, 15000); console.log('  сев:', seeded ? `stage=${seeded.stage} команды=${Object.keys(seeded.pts).length} круги=${seeded.circles} расписание=${JSON.stringify(seeded.schedule)}` : 'НЕТ')
    if (!seeded) fail('flow: состояние дуэли не создано'); else if (seeded.stage !== 'idle' || Object.keys(seeded.pts).length !== 3 || seeded.schedule[0][0].teams.length !== 3) fail('flow: неверное состояние после сева')
    await page.waitForSelector('.host-actions button'); await page.getByText('Стартуем!').click()
    const topic = await waitFor(async () => { const d = await sess(); return d && d.stage === 'topic' ? d : null }, 8000); console.log('  «Стартуем!» →', topic ? 'topic, track=' + topic.track : 'НЕТ'); if (!topic) fail('flow: topic не наступил')
    await page.getByText('К торгу →').click()
    const bid = await waitFor(async () => { const d = await sess(); return d && d.stage === 'bidding' ? d : null }, 8000); console.log('  «К торгу» →', bid ? 'bidding' : 'НЕТ'); if (!bid) fail('flow: bidding не наступил')
    // торг вслух вводит пульт (этап 4): здесь итог торга пишем напрямую, как сделал бы пульт
    const order = [ts[0].id, ts[1].id, ts[2].id].sort((a, c) => bid.schedule[0][0].teams.indexOf(a) - bid.schedule[0][0].teams.indexOf(c))
    const cur = await api.call('/api/session'); const d0 = cur.melody.duel
    await api.session({ melody: { ...cur.melody, duel: { ...d0, stage: 'listen', turn: 0, bids: [{ team: order[0], sec: 2 }], win: { team: order[0], sec: 2 }, order } } })
    const t0 = Date.now()
    const ans = await waitFor(async () => { const d = await sess(); return d && d.stage === 'answering' ? d : null }, 25000)
    console.log('  отрывок 2 с → answering через', ans ? Date.now() - t0 + ' мс' : 'НЕТ', ans ? `startSec=${ans.startSec} дедлайн через ${Math.round((new Date(ans.deadline) - Date.now()) / 1000)} с` : '')
    if (!ans) fail('flow: после отрывка не наступил answering'); else {
      if (ans.startSec == null) fail('flow: точка старта не записана')
      const left = (new Date(ans.deadline) - Date.now()) / 1000; if (left < 15 || left > 21) fail('flow: дедлайн ответа вне 15–21 с: ' + left)
      const l2 = await waitFor(async () => { const d = await sess(); return d && d.stage === 'listen2' ? d : null }, 40000)
      console.log('  время вышло, ответа нет → «Пас» → ', l2 ? `listen2 (turn=${l2.turn}, startSec=${l2.startSec})` : 'НЕТ'); if (!l2) fail('flow: «Пас» по времени не прошёл'); else if (l2.startSec !== ans.startSec) fail('flow: вторая команда с другой точки')
    }
    if (errs.length) fail('flow: ошибки страницы ' + errs.join(' | ').slice(0, 200))
    await ctx.close()
  }
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
