// ═══ Пульт ведущего на узком телефоне: наложения, горизонтальный скролл, вырез (10.91) ═══
// Настоящее приложение + локальный сервер бара (e2e/book/stand.mjs). Состояние пишется через API, пульт открывается с PIN
// в headless Chromium на 360×740 / 390×844 / 412×915 (isMobile). Замеры — getBoundingClientRect, а не «на глаз»:
//   hscroll          — documentElement.scrollWidth − ширина окна (должно быть 0; innerWidth НЕ берём: при переполнении мобильный Chromium
//                      растягивает layout-viewport и innerWidth сам становится шире — так баг «своя игра» прятался от замера);
//   out              — элементы, вылезшие за окно по ширине (если нет клипующего предка);
//   child>parent     — потомок вылез за рамку родителя с overflow:visible более чем на 1 px;
//   textOver         — строка текста шире своей рамки (Range против контента);
//   siblingOverlap   — пересечение рамок соседей в потоке (> 2×2 px), position:absolute/fixed не берём;
//   baseline         — разброс базовой линии у детей рядов .adm-tally/.adm-tile-row/.stk-pen-row (≤ 1 px, одна строка).
// usage: QP_BOOK_SCRATCH=<dir> QP_BOOK_PORT=<port> [QP_BOOK_THEME=classic|potter|new_year|ny_book] \
//        node e2e/admin-phone/check.mjs [--no-build] [--vp 360x740,390x844,412x915] [--shots <dir>] [--only <подстрока id>] [--long]
import { createRequire } from 'node:module'
import fs from 'node:fs'
const require = createRequire(import.meta.url)
let chromium
try { ({ chromium } = require('playwright')) } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')) }
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '360x740,390x844,412x915').split(',').map(s => s.split('x').map(Number))
const SHOTS = opt('--shots', ''); const ONLY = opt('--only', '')
const CSS_INSET = opt('--inset', '')   // «top,right,bottom,left» в px: подставить env(safe-area-*) вручную (эмуляция выреза)
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true })
const { startStand, ORIGIN, PIN } = await import('../book/stand.mjs')
const { makeApi, GAME } = await import('../book/scenes.mjs')
const { PACK_ONLINE, PACK_PAPER, PACK_ALL } = await import('../book/make-pack.mjs')
const stand = await startStand({ noBuild: argv.includes('--no-build') })
const api = makeApi(ORIGIN, PIN)
const iso = ms => new Date(ms).toISOString(); const now = () => Date.now()
const LONG = ['Гарри Поттер и Жопа с ручкой', 'Самая длинная команда вечера и ещё немножко сверху', 'Сто двадцать пять снеговиков ⛄', 'Дед Мороз и Снегурочка и Ко', 'Тридцать первое декабря', 'Ёлочки 🎄🎄']
const SHORT = ['Ёлка', 'Му', 'К3', 'Санки', 'Шубка', 'Иней']
const NAMES = argv.includes('--long') ? LONG : null

// ── сцены пульта ──
const S = []
const add = (id, title, setup, o = {}) => S.push({ id, title, setup, ...o })
const sess = (pack, round, extra = {}, qi = 0) => ({ pack_id: pack, phase: 'question', round_number: round, question_index: qi, timer_started_at: null, reveal: false, ...extra })
const melRound = 4
for (const n of [3, 6]) {
  const mel = (stage, extra = () => ({}), { bids = true, ans, cur = 0, turn = 0, round = melRound, pack = PACK_ONLINE, key = '1-2' } = {}) => async () => {
    const ts = await api.teams(n, NAMES ? NAMES.slice(0, n) : undefined)
    const rows = []
    if (bids) ts.slice(0, Math.max(2, Math.min(n, 5))).forEach((t, i) => rows.push({ team_id: t.id, question_ref: `q-mel-${key}-bid`, round_number: round, answer_text: String([5, 7, 9, 10, 3][i]) }))
    if (ans) rows.push({ team_id: ts[cur].id, question_ref: `q-mel-${key}`, round_number: round, answer_text: ans, is_correct: null })
    await api.answers(rows)
    await api.session(sess(pack, round, { melody: { key, stage, order: ts.slice(0, Math.min(n, 4)).map(t => t.id), turn, snippetSec: 5, startSec: 2, played: ['0-0'], ...extra(ts) } }))
  }
  const stars = (keys, mult = 2) => ({ round: melRound, game: GAME, mult, keys })
  add(`mel-idle-${n}`, `мелодия: доска, звёзды (${n} команд)`, async () => { await api.teams(n, NAMES ? NAMES.slice(0, n) : undefined)
    await api.session(sess(PACK_ONLINE, melRound, { melody: { stage: 'idle', played: [], stars: stars(['0-1', '1-2', '2-3']) } })) }, { ready: '[data-testid=adm-stars]' })
  add(`mel-idle-played-${n}`, `мелодия: доска, есть сыгранные (${n})`, async () => { await api.teams(n, NAMES ? NAMES.slice(0, n) : undefined)
    await api.session(sess(PACK_ONLINE, melRound, { melody: { stage: 'idle', played: ['0-0', '1-1'] } })) })
  add(`mel-idle-manual-${n}`, `мелодия: ручной выбор трека, 4×6 (${n})`, async () => { await api.teams(n, NAMES ? NAMES.slice(0, n) : undefined)
    await api.session(sess(PACK_ONLINE, 5, { melody: { stage: 'idle', played: ['0-0'] } })) }, { click: 'ВЫБРАТЬ ТРЕК ВРУЧНУЮ' })
  add(`mel-spin-${n}`, `мелодия: рулетка (${n})`, mel('spinning', () => ({ deadline: iso(now() + 60000), spinMs: 60000 }), { bids: false }))
  add(`mel-listen-${n}`, `мелодия: слушаем 1 секунду (${n})`, mel('listen', () => ({}), { bids: false }))
  add(`mel-bidding-${n}`, `мелодия: ставки идут (${n})`, mel('bidding', () => ({ deadline: iso(now() + 60000), stars: stars(['1-2'], 3) })))
  add(`mel-bids-${n}`, `мелодия: ставки собраны (${n})`, mel('bids'))
  // 10.91 (топ-ставки): «лот» с урезанной (было 2 → 6) и погашенными ставками — строка «<s>2</s>→6 сек · совпала» и баннер погашения
  add(`mel-bids-lot-${n}`, `мелодия: ставки с лотом, урезана и погашены (${n})`, mel('bids', ts => ({ lot: { key: '1-2', openAt: iso(now() - 20000),
    eff: Object.fromEntries(ts.slice(0, 4).map((t, i) => [t.id, [6, 4, 4, 10][i]])), raw: Object.fromEntries(ts.slice(0, 4).map((t, i) => [t.id, [2, 4, 4, 10][i]])),
    capped: [ts[0].id], void: [ts[1].id, ts[2].id], noUnique: false } })))
  add(`mel-snippet-${n}`, `мелодия: отрывок (${n})`, mel('snippet', () => ({ deadline: iso(now() + 60000) })))
  add(`mel-answering-wait-${n}`, `мелодия: ждём ответ (${n})`, mel('answering', () => ({ deadline: iso(now() + 60000) })))
  add(`mel-answering-star-${n}`, `мелодия: ответ + звезда ×3 (${n})`, mel('answering', () => ({ deadline: iso(now() + 60000), stars: stars(['1-2'], 3) }), { ans: 'Это же Фрэнк Синатра, песня Let It Snow, запись пятидесятых годов, точно помню, мы её дома слушали' }))
  add(`mel-passed-${n}`, `мелодия: ход передан (${n})`, mel('passed', () => ({ deadline: iso(now() + 60000) }), { turn: 1, cur: 1, ans: 'Муse' }))
  add(`mel-reveal-${n}`, `мелодия: итог трека (${n})`, mel('reveal', ts => ({ wonTeam: ts[1].id, wonPts: 2 })))
  add(`mel-reveal-none-${n}`, `мелодия: никто не угадал (${n})`, mel('reveal', () => ({ wonTeam: null, wonPts: 0 })))
}
// строки состояния звука/озвучки (длинные тексты + кнопка «повторить»), поверх разных стадий
for (const [nm, audio, voice] of [
  ['locked', { state: 'locked' }, null], ['loading', { state: 'loading', total: 24 }, { state: 'loading', done: 7, failed: 0, total: 30, by: 'x', at: iso(now() + 3600e3) }],
  ['error', { state: 'error', failed: 3, total: 24 }, { state: 'error', done: 20, failed: 10, total: 30, stalls: 4, maxStallSec: 12.5, by: 'x', at: iso(now() + 3600e3) }]]) {
  add(`mel-chips-${nm}-idle`, `мелодия: плашки звука ${nm}, доска`, async () => { await api.teams(6, NAMES ?? undefined)
    await api.session(sess(PACK_ONLINE, melRound, { melody: { stage: 'idle', played: ['0-0'], audio: { ...audio, at: iso(now() + 3600e3) }, ...(voice ? { voice } : {}) } })) })
  add(`mel-chips-${nm}-answering`, `мелодия: плашки звука ${nm}, ответ`, async () => { const ts = await api.teams(6, NAMES ?? undefined)
    await api.answers([{ team_id: ts[0].id, question_ref: 'q-mel-1-2', round_number: 4, answer_text: 'Coldplay', is_correct: null }, { team_id: ts[0].id, question_ref: 'q-mel-1-2-bid', round_number: 4, answer_text: '5' }])
    await api.session(sess(PACK_ONLINE, melRound, { melody: { key: '1-2', stage: 'answering', order: ts.slice(0, 4).map(t => t.id), turn: 0, played: ['0-0'], audio: { ...audio, at: iso(now() + 3600e3) }, ...(voice ? { voice } : {}) } })) })
}
add('mel-paper-idle', 'мелодия, бумага (0 команд)', async () => { await api.teams(0); await api.session(sess(PACK_PAPER, melRound, { melody: { stage: 'idle', played: ['0-0'] } })) })
add('mel-paper-bids', 'мелодия, бумага: ставки', async () => { const ts = await api.teams(4, NAMES ? NAMES.slice(0, 4) : undefined)
  await api.session(sess(PACK_PAPER, melRound, { melody: { key: '1-2', stage: 'bids', order: ts.map(t => t.id), turn: 0, played: ['0-0'] } })) })

// другие панели пульта
add('std-question', 'обычный вопрос', async () => { await api.teams(6, NAMES ?? undefined); await api.session({ ...sess(PACK_ONLINE, 0), timer_started_at: iso(now() - 8000) }) })
add('std-show-answers', 'разбор ответов', async () => { const ts = await api.teams(6, NAMES ?? undefined)
  await api.answers(ts.map((t, i) => ({ team_id: t.id, question_ref: `q-${PACK_ONLINE}-r0-q0`, round_number: 0, answer_text: ['Гирлянды', 'электрические гирлянды и ещё очень длинный ответ команды, который не влезает', 'Лампочки', 'не знаем', 'свечи', 'Светодиоды'][i], is_correct: i === 0 ? true : null })))
  await api.session({ ...sess(PACK_ONLINE, 0), phase: 'show_answers' }) })
add('std-paper-question', 'обычный вопрос, бумага', async () => { await api.teams(0); await api.session(sess(PACK_PAPER, 0)) })
add('blitz', 'блиц', async () => { const ts = await api.teams(5, NAMES ?? undefined); const qid = (r, i) => `${PACK_ALL}-r${r}-q${i}`
  const st = { order: ts.map(t => t.id), turn: 1, left: Object.fromEntries(ts.map((t, i) => [t.id, 60000 - i * 9000])), correct: Object.fromEntries(ts.map((t, i) => [t.id, 3 - (i % 3)])), missed: Object.fromEntries(ts.map((t, i) => [t.id, i % 2])), used: [qid(11, 0)], current: { questionId: qid(11, 1), attempts: 1, shownAt: now() - 6000 }, finished: false }
  await api.call('/api/blitz?round=11', 'PUT', st); await api.session(sess(PACK_ALL, 11)) })
add('jp-board', 'своя игра: доска', async () => { await api.teams(6, NAMES ?? undefined); await api.session(sess(PACK_ALL, 10, { melody: { jp: { tile: null } } })) })
add('jp-tile', 'своя игра: плитка', async () => { const ts = await api.teams(6, NAMES ?? undefined)
  await api.answers(ts.map((t, i) => ({ team_id: t.id, question_ref: 'q-t10-5', round_number: 10, answer_text: ['Coldplay', 'Queen', 'ABBA — Happy New Year и ещё длинное дополнение ответа команды', 'не знаем', 'Muse', 'Мадонна'][i], is_correct: null })))
  await api.session(sess(PACK_ALL, 10, { melody: { jp: { tile: 5, answer: true, replay: 1 } } })) })
add('reveal-3', '3 попытки', async () => { const ts = await api.teams(6, NAMES ?? undefined)
  await api.session(sess(PACK_ALL, 13, { melody: { rv: { qid: `${PACK_ALL}-r13-q0`, phase: 1, startedAt: iso(now()), phaseSec: 20 } } })); void ts })
add('anagram', 'скрэмбл', async () => { const ts = await api.teams(6, NAMES ?? undefined)
  await api.answers(ts.slice(0, 4).map((t, i) => ({ team_id: t.id, question_ref: `q-${PACK_ALL}-r14-q0`, round_number: 14, answer_text: ['Снегурочка', 'Снегурачка', 'Снегурочка!!', 'ничего не знаем, пишем что попало'][i], is_correct: null })))
  await api.session({ ...sess(PACK_ALL, 14), timer_started_at: iso(now() - 45000), reveal: true }) })
add('race-bet', 'скачки: ставки', async () => { await api.teams(6, NAMES ?? undefined); await api.session(sess(PACK_ALL, 12, { melody: { race: { stage: 'betting', round: 12, game: GAME } } })) })
add('sprint', '120 секунд', async () => { await api.teams(6, NAMES ?? undefined); await api.session({ ...sess(PACK_ALL, 9), timer_started_at: iso(now() - 8000) }) })
for (const [nm, btn] of [['teams', 'команды'], ['service', 'служебное']]) {
  add(`overlay-${nm}`, `шторка «${btn}»`, async () => { const ts = await api.teams(6, NAMES ?? undefined)
    await api.answers(ts.flatMap((t, i) => Array.from({ length: 3 }, (_, r) => ({ team_id: t.id, question_ref: `q-paper-${r}`, round_number: r, answer_text: '', stake: 2 + i - r * 0.5 }))))
    await api.session({ ...sess(PACK_ONLINE, 0), timer_started_at: iso(now() - 8000) }) }, { click: btn })
}
add('lobby', 'лобби', async () => { await api.teams(6, NAMES ?? undefined); await api.session({ pack_id: PACK_ONLINE, phase: 'lobby', round_number: 0, question_index: 0, timer_started_at: null, reveal: false }) })
add('scoreboard', 'табло', async () => { await api.teams(6, NAMES ?? undefined); await api.session({ pack_id: PACK_ONLINE, phase: 'scoreboard', round_number: 3, question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [0, 1, 2, 3] }) })
add('break', 'перерыв', async () => { await api.teams(6, NAMES ?? undefined); await api.session({ pack_id: PACK_ONLINE, phase: 'break', round_number: 3, question_index: 0, timer_started_at: iso(now() - 30000), reveal: false }) })
add('counting', 'подсчёт', async () => { await api.teams(6, NAMES ?? undefined); await api.session({ pack_id: PACK_ONLINE, phase: 'counting', round_number: 7, question_index: 0, timer_started_at: null, reveal: false }) })
add('finale', 'финал', async () => { const ts = await api.teams(6, NAMES ?? undefined)
  await api.answers(ts.flatMap((t, i) => Array.from({ length: 4 }, (_, r) => ({ team_id: t.id, question_ref: `q-paper-${r}`, round_number: r, answer_text: '', stake: 3 + i - r * 0.5 }))))
  await api.session({ pack_id: PACK_ONLINE, phase: 'finale', round_number: 7, question_index: 0, timer_started_at: null, reveal: false, completed_rounds: [0, 1, 2, 3, 4, 5, 6, 7] }) })

// ── замер в странице ──
const MEASURE = W => `(() => {
  const out = { hscroll: document.documentElement.scrollWidth - ${W}, out: [], over: [], textOver: [], sib: [], base: [], fixedHit: [] }
  const root = document.querySelector('.adm-root'); if (!root) return { err: 'нет .adm-root' }
  const vis = e => { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
  const name = e => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\\s+/).join('.') : '') + ' «' + (e.textContent || '').trim().slice(0, 28) + '»')
  const all = [...root.querySelectorAll('*')].filter(vis)
  const clipped = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.overflowX !== 'visible' || cs.overflow !== 'visible') { const r = a.getBoundingClientRect(); if (r.right <= ${W} + 1 && r.left >= -1) return true } } return false }
  for (const e of all) {
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e)
    if ((r.right > ${W} + 1 || r.left < -1) && !clipped(e) && cs.position !== 'fixed') out.out.push(name(e) + ' L' + r.left.toFixed(0) + ' R' + r.right.toFixed(0))
    const p = e.parentElement
    if (p && p !== document.body && cs.position !== 'absolute' && cs.position !== 'fixed') {
      const pr = p.getBoundingClientRect(), pc = getComputedStyle(p)
      if (pc.overflow === 'visible' && pc.display !== 'inline' && (r.right > pr.right + 1.5 || r.left < pr.left - 1.5)) out.over.push(name(e) + ' ⊄ ' + name(p).slice(0, 40) + ' Δ' + Math.max(r.right - pr.right, pr.left - r.left).toFixed(0))
    }
    // строка текста шире своей рамки
    if (cs.display !== 'inline' && cs.overflow === 'visible') {
      for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) {
        const g = document.createRange(); g.selectNodeContents(n); const t = g.getBoundingClientRect()
        const pl = parseFloat(cs.paddingLeft) || 0, pr2 = parseFloat(cs.paddingRight) || 0
        if (t.width && (t.right > r.right - pr2 + 1.5 || t.left < r.left + pl - 1.5)) out.textOver.push(name(e) + ' Δ' + Math.max(t.right - (r.right - pr2), (r.left + pl) - t.left).toFixed(0))
      }
    }
  }
  // соседи в потоке
  const inFlow = c => { const cs = getComputedStyle(c); return vis(c) && cs.position !== 'absolute' && cs.position !== 'fixed' }
  for (const p of [root, ...all]) {
    const kids = [...p.children].filter(inFlow)
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
      const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect()
      const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left), oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
      if (ow > 2 && oh > 2) out.sib.push(name(kids[i]) + ' × ' + name(kids[j]) + ' ' + ow.toFixed(0) + '×' + oh.toFixed(0))
    }
  }
  // базовая линия рядов
  const baseOf = e => { const z = document.createElement('span'); z.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; e.insertBefore(z, e.firstChild); const y = z.getBoundingClientRect().bottom; z.remove(); return y }
  for (const row of root.querySelectorAll('.adm-tally, .adm-tile-row, .stk-pen-row')) {
    const kids = [...row.children].filter(vis).filter(k => !k.matches('button'))
    if (kids.length < 2) continue
    const tops = kids.map(k => k.getBoundingClientRect().top)
    if (Math.max(...tops) - Math.min(...tops) > 6) continue   // ряд перенёсся на две строки — не «одна линия»
    const ys = kids.map(baseOf); const sp = Math.max(...ys) - Math.min(...ys)
    if (sp > 1) out.base.push(name(row).slice(0, 50) + ' Δ' + sp.toFixed(1))
  }
  // плавающие элементы против потока
  for (const f of document.querySelectorAll('.audio-gate, .ui-hint')) if (vis(f)) {
    const fr = f.getBoundingClientRect()
    for (const e of all) { if (e === f || f.contains(e) || e.contains(f)) continue; const r = e.getBoundingClientRect()
      if (e.children.length === 0 && r.left < fr.right && r.right > fr.left && r.top < fr.bottom && r.bottom > fr.top) out.fixedHit.push(name(f) + ' ⨯ ' + name(e)) }
  }
  out.docH = document.documentElement.scrollHeight
  return out
})()`

let browser = await chromium.launch()
const results = []; const errors = []
const mkCtx = async (w, h) => {
  const c = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: true, hasTouch: true, deviceScaleFactor: Number(opt('--dpr', '1')) })
  await c.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
  return c
}
for (const [w, h] of VPS) {
  let ctx = await mkCtx(w, h)
  for (const sc of S) {
    if (ONLY && !sc.id.includes(ONLY)) continue
    await api.reset(); await sc.setup()
    let done = false
    for (let attempt = 0; attempt < 3 && !done; attempt++) {
      let p = null
      try {
        p = await ctx.newPage(); p.on('pageerror', e => errors.push(`${sc.id} ${w}: ${e.message}`))
        if (CSS_INSET) {   // эмуляция выреза: env(safe-area-inset-X) в собранном CSS → var(--sai-X), значения — из --inset
          const [t, r, bt, l] = CSS_INSET.split(',').map(Number)
          await p.route(/\.css(\?.*)?$/, async route => { const resp = await route.fetch(); let body = await resp.text()
            body = body.replace(/env\(\s*safe-area-inset-(top|right|bottom|left)\s*(?:,[^)]*)?\)/g, 'var(--sai-$1,0px)')
            await route.fulfill({ response: resp, body }) })
          await p.addInitScript(([t, r, bt, l]) => { const set = () => { const s = document.createElement('style'); s.textContent = `:root{--sai-top:${t}px;--sai-right:${r}px;--sai-bottom:${bt}px;--sai-left:${l}px}`; document.head.append(s) }
            if (document.head) set(); else document.addEventListener('DOMContentLoaded', set) }, [t, r, bt, l])
        }
        if (argv.includes('--old-css')) {   // «до»: вернуть правила 10.90 поверх сборки (для кадров до/после)
          await p.addInitScript(() => { const add = () => { const st = document.createElement('style'); st.textContent = '.adm-footer > .adm-blitz,.adm-footer > .adm-an{flex-wrap:wrap!important}.adm-tile-row{flex-wrap:nowrap!important;align-items:center!important}.adm-tile-team{flex:none!important;min-width:auto!important}.adm-tile-ans{order:0!important;flex:1 1 auto!important;white-space:nowrap!important;overflow:hidden!important}.adm-header{flex-wrap:nowrap!important}.adm-link{white-space:normal!important}'; document.head.append(st) }
            if (document.head) add(); else document.addEventListener('DOMContentLoaded', add) })
        }
        await p.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`)
        await p.waitForSelector(sc.ready ?? '.adm-status', { timeout: 30000 }).catch(() => {})
        await p.waitForTimeout(2200)
        if (sc.click) { await p.getByRole('button', { name: sc.click }).click().catch(() => {}); await p.waitForTimeout(500) }
        const m = await p.evaluate(MEASURE(w))
        const bad = m.err ? 1 : m.hscroll > 0 || m.out.length || m.over.length || m.textOver.length || m.sib.length || m.base.length || m.fixedHit.length
        results.push({ id: sc.id, vp: `${w}x${h}`, bad: !!bad, m })
        if (SHOTS && (bad || argv.includes('--all-shots'))) await p.screenshot({ path: `${SHOTS}/${sc.id}-${w}.png`, fullPage: true })
        done = true
      } catch (e) { errors.push(`${sc.id} ${w}: ${String(e.message).slice(0, 80)} (попытка ${attempt + 1})`) }
      try { await p?.close() } catch { /* страница уже упала */ }
      if (!done && !browser.isConnected()) { browser = await chromium.launch(); ctx = await mkCtx(w, h) }   // в песочнице браузер иногда падает целиком (нехватка ресурсов)
    }
    if (!done) results.push({ id: sc.id, vp: `${w}x${h}`, bad: true, m: { err: 'страница не отрисовалась (3 попытки)' } })
  }
  await ctx.close()
}
await browser.close(); await stand.close?.()
let nBad = 0
for (const r of results) {
  if (!r.bad) continue; nBad++
  const m = r.m
  console.log(`✗ ${r.id} @${r.vp}` + (m.err ? ' ' + m.err : ` hscroll=${m.hscroll}`))
  for (const k of ['out', 'over', 'textOver', 'sib', 'base', 'fixedHit']) for (const x of (m[k] || []).slice(0, 6)) console.log(`    ${k}: ${x}`)
}
console.log(`\nсцен×ширин: ${results.length}, с замечаниями: ${nBad}, ошибок страницы: ${errors.length}`)
for (const e of errors.slice(0, 5)) console.log('  pageerror', e)
process.exit(0)
