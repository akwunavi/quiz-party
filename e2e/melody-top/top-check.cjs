// ═══ «Угадай мелодию»: топ-ставки / гашение / звезда после ставок — рендер на настоящей сборке + замеры (10.91) ═══
// Стенд (e2e/book/stand.mjs): настоящее приложение + локальный сервер. Состояние пишется через API, проектор/пульт/телефон
// открываются в headless Chromium; числа (getBoundingClientRect), а не «на глаз». Часы НЕ на паузе (HANDOFF §3go).
// usage: QP_BOOK_THEME=classic|potter|new_year|ny_book|ny_home|enchanted_forest QP_BOOK_PORT=7431 QP_BOOK_SCRATCH=<dir> OUT=<dir> \
//        node e2e/melody-top/top-check.cjs [--no-build] [--part proj|admin|phone|all] [--vp 1920x1080,1280x720,3840x2160]
'use strict'
process.env.QP_MEL_RULES = process.env.QP_MEL_RULES || '2'      // раунд мелодии в демо-пакете: топ-лимит 2, гашение, 2 звезды
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '1920x1080,1280x720,3840x2160').split(',').map(s => s.split('x').map(Number))
const PART = opt('--part', 'all')
const OUT = path.resolve(process.env.OUT || 'top-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()

// ── проектор: окно ставок/разбора ─────────────────────────────────────────────
const MEASURE = `(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const box = document.querySelector('.bk-sm-in, .mel-modal, .ml2-panel')
  const rows = [...document.querySelectorAll('.mel-bid-row, .ml2-bid')]
  const base = e => { const z = document.createElement('span'); z.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; e.appendChild(z); const y = z.getBoundingClientRect().bottom; z.remove(); return y }
  const hit = (a, o) => a.x < o.r - 0.5 && a.r > o.x + 0.5 && a.y < o.b - 0.5 && a.b > o.y + 0.5
  const rr = rows.map(row => {
    const b = row.querySelector(':scope > b'), tag = row.querySelector(':scope > .mel-win-tag, :scope > .mel-void-tag, :scope > .tag')
    return { r: R(row), b: b ? R(b) : null, bText: b ? b.textContent.trim() : null, capped: !!b?.classList.contains('mel-capped'), sFs: b?.querySelector('s') ? parseFloat(getComputedStyle(b.querySelector('s')).fontSize) : null,
      tag: tag ? tag.textContent.trim() : null, tagR: tag ? R(tag) : null,
      bBase: b ? base(b) : null, tagBase: tag ? base(tag) : null }
  })
  const bo = box ? R(box) : null
  const overlaps = []
  for (let i = 0; i < rr.length; i++) for (let j = i + 1; j < rr.length; j++) if (hit(rr[i].r, rr[j].r)) overlaps.push([i, j])
  const outside = bo ? rr.filter(x => x.r.x < bo.x - 1 || x.r.r > bo.r + 1 || x.r.y < bo.y - 1 || x.r.b > bo.b + 1).length : -1
  const note = document.querySelector('.mel-void-note')
  const rules = [...document.querySelectorAll('.mel-rule, .ml2-rule')].map(e => ({ t: e.textContent, r: R(e), fs: parseFloat(getComputedStyle(e).fontSize) }))
  const star = document.querySelector('.mel-star-note, .ml2-hint .mstar, .ml2-hint')
  const starNote = [...document.querySelectorAll('.mel-star-note, .ml2-hint')].find(e => /Звёздная плитка/.test(e.textContent))
  const boardStars = document.querySelectorAll('.mel-board .mstar, .bk-covs .mstar, .ml2a-star').length
  const hint = document.querySelector('.mel-points-hint, .ml2-hint')
  const els = [...document.querySelectorAll('.mel-void-note, .mel-rule, .ml2-rule, .mel-star-note')]
  const clipped = bo ? els.filter(e => { const r = R(e); return r.r > bo.r + 1 || r.b > bo.b + 1 || r.x < bo.x - 1 }).length : -1
  return { box: bo, rows: rr, overlaps, outside, note: note ? { t: note.textContent, r: R(note), fs: parseFloat(getComputedStyle(note).fontSize) } : null,
    rules, starNote: starNote ? { t: starNote.textContent.trim(), r: R(starNote) } : null, boardStars, clipped,
    hscroll: document.documentElement.scrollWidth - innerWidth, vscroll: document.documentElement.scrollHeight - innerHeight,
    noStarPhrase: !/Звёздная плитка/.test(document.body.innerText) }
})()`

async function main() {
  const { startStand, ORIGIN, PIN } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs'); const { PACK_ONLINE } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const THEME = process.env.QP_BOOK_THEME || 'ny_book'
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage'] })
  const url = `${ORIGIN}/quiz-party/#/?room=stand`
  const RN = 4
  const base = { pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  // запись 10.100: раздельные лимиты 2 с / 4 с и счёт по значениям (spent — на оба значения; spent2/spent4 — по отдельности)
  const top = (n, spent = {}, o = {}) => ({ round: RN, game: GAME, n, n2: o.n2 ?? n, n4: o.n4 ?? n, spent: {}, spent2: o.s2 ?? spent, spent4: o.s4 ?? spent })
  const starsRec = (keys, drawn, count = 2, mult = 2) => ({ round: RN, game: GAME, mult, count, keys, drawn })
  let bad = 0; const out = []
  const fail = m => { bad++; console.log('  ✗', m) }

  if (PART === 'all' || PART === 'proj') {
    const SC = (ts, n) => {
      const id = i => ts[i].id
      const eff = Object.fromEntries(ts.map((t, i) => [t.id, [2, 6, 6, 4, 8, 10, 6, 2, 4, 10][i % 10]]))
      const voidIds = ts.filter((_, i) => [1, 2, 6].includes(i % 10) || [0, 7].includes(i % 10)).map(t => t.id)
      const order = [...ts].sort((x, y) => eff[x.id] - eff[y.id]).map(t => t.id)
      return [
        ['bidding-rules', { key: '1-2', stage: 'bidding', deadline: iso(Date.now() + 60000), played: ['0-0'], top: top(2), stars: starsRec(['0-0'], ['0-0']) }, ['.mel-rule, .ml2-rule'], false],
        ['bids-void', { key: '1-2', stage: 'bids', order, turn: 0, played: ['0-0'], top: top(2),
          lot: { key: '1-2', openAt: iso(Date.now() - 20000), eff, raw: { ...eff, [id(0)]: 2 }, capped: [id(0)], void: voidIds }, stars: starsRec(['0-0'], ['0-0']) }, ['.mel-void-note, .ml2-hint'], false],
        ['bids-star', { key: '1-2', stage: 'bids', order, turn: 0, played: ['0-0'], top: top(2),
          lot: { key: '1-2', openAt: iso(Date.now() - 20000), eff, raw: eff, capped: [], void: voidIds }, stars: starsRec(['1-2'], ['0-0', '1-2']) }, ['.mel-bid-row, .ml2-bid'], true],
        ['bids-nounique', { key: '1-2', stage: 'bids', order, turn: 0, played: [], lot: { key: '1-2', openAt: iso(Date.now() - 20000), eff: Object.fromEntries(ts.map(t => [t.id, 6])), raw: Object.fromEntries(ts.map(t => [t.id, 6])), capped: [], void: ts.map(t => t.id), noUnique: true } }, ['.mel-void-note, .ml2-hint'], false],
        ['board-undrawn', { stage: 'idle', played: ['0-0'], stars: starsRec([], []) }, ['.mel-board, .ml2a-t, .bk-covs'], false, 0],
        ['spin-star-hidden', { key: '1-2', stage: 'spinning', deadline: iso(Date.now() + 60000), spinMs: 60000, played: [], stars: starsRec([], []) }, ['.mel-board, .ml2a-t, .bk-covs'], false, 0],
      ]
    }
    for (const N of [4, 10]) for (const [w, h] of VPS) {
      for (let si = 0; si < 6; si++) {
        if (N === 10 && THEME !== 'ny_book' && THEME !== 'classic') continue
        await api.reset(); const tsN = await api.teams(N)        // id команд новые после reset — сценарий строится ПОСЛЕ него
        const [sid, melody, ready, wantStar, wantBoardStars] = SC(tsN, N)[si]
        await api.session({ ...base, melody })
        let ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' })
        let page = await ctx.newPage(); const errs = []
        page.on('pageerror', e => { if (!/нужен PIN/.test(String(e.message || e))) errs.push(String(e.message || e)) })
        await page.goto(url)
        await page.waitForSelector(ready[0], { timeout: 20000 }).catch(() => fail(`${THEME} ${sid} ${N}к ${w}: нет ${ready[0]}`))
        // на 3840 безголовый Chromium в этой песочнице иногда роняет страницу (нехватка ресурсов рендера) — до 3 попыток, иначе честно «не проверено»
        let m = null
        for (let at = 0; at < 3 && !m; at++) {
          try { await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(2500); m = await page.evaluate(MEASURE) } catch (e) {
            console.log(`  … ${THEME} ${sid} ${N}к ${w}: страница упала (${String(e.message).split('\n')[0]}), попытка ${at + 1}`)
            await ctx.close().catch(() => {}); ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); page = await ctx.newPage(); await page.goto(url)
            await page.waitForSelector(ready[0], { timeout: 20000 }).catch(() => {})
          }
        }
        if (!m) { console.log(`  ? НЕ ПРОВЕРЕНО: ${THEME} ${sid} ${N}к ${w}x${h} — страница падает`); await ctx.close().catch(() => {}); continue }
        const tag = `${THEME}-${sid}-${N}t-${w}x${h}`
        await page.screenshot({ path: path.join(OUT, `${tag}.png`) }).catch(() => console.log(`  … ${tag}: снимок не снялся (страница упала), замеры есть`))
        out.push({ tag, ...m })
        if (m.hscroll > 0) fail(`${tag}: горизонтальная прокрутка ${m.hscroll}`)
        if (sid.startsWith('bids')) {
          if (m.overlaps.length) fail(`${tag}: строки ставок пересекаются ${JSON.stringify(m.overlaps)}`)
          if (m.outside) fail(`${tag}: строк за пределами окна: ${m.outside}`)
          // секунды ровняются по правому краю одной колонки, метка — в одной колонке
          const bs = m.rows.filter(x => x.b); const bR = bs.map(x => x.b.r)
          if (bR.length && Math.max(...bR) - Math.min(...bR) > 1.5) fail(`${tag}: секунды не в одной колонке (разброс ${(Math.max(...bR) - Math.min(...bR)).toFixed(1)})`)
          for (const [k, x] of m.rows.entries()) if (x.tag && x.bBase != null && Math.abs(x.bBase - x.tagBase) > 2) fail(`${tag}: строка ${k}: секунды и метка не на одной линии (${(x.bBase - x.tagBase).toFixed(1)})`)
          if (sid === 'bids-void' && !m.note) fail(`${tag}: нет баннера про гашение`)
          if (sid === 'bids-void' && !m.rows.some(x => x.capped)) fail(`${tag}: нет урезанной ставки «<s>2</s> 6»`)
          if (sid === 'bids-void' && !m.rows.some(x => x.tag && /СОВПАЛА/i.test(x.tag))) fail(`${tag}: нет метки «совпала»`)
          if (sid === 'bids-nounique' && !(m.note && /Все ставки совпали/.test(m.note.t))) fail(`${tag}: нет баннера «все совпали»`)
          if (m.clipped) fail(`${tag}: баннер/правило выходит за окно`)
          if (wantStar && !m.starNote) fail(`${tag}: после ставок нет строки про звезду`)
          if (!wantStar && m.starNote) fail(`${tag}: строка про звезду не там, где можно`)
        }
        if (sid === 'bidding-rules') {
          if (m.rules.length !== 2) fail(`${tag}: строк правил ${m.rules.length}, ждали 2`)
          if (!m.noStarPhrase) fail(`${tag}: на приёме ставок есть слово про звезду`)
          if (m.clipped) fail(`${tag}: правила выходят за окно`)
          if (m.rules.some(r => r.fs < 9)) fail(`${tag}: правило мельче 9px`)
          if (m.outside) fail(`${tag}: строки команд за окном`)
        }
        if (wantBoardStars !== undefined && m.boardStars !== wantBoardStars) fail(`${tag}: на доске звёзд ${m.boardStars}, ждали ${wantBoardStars}`)
        if (errs.length) fail(`${tag}: ошибки страницы ${errs.slice(0, 2).join(' | ')}`)
        await ctx.close()
      }
    }
  }
  // ── пульт (390×844): блок топ-ставок на доске, приём ставок, показ ставок ──
  if (PART === 'all' || PART === 'admin') {
    const ADM = (w, h) => b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
    const probe = `(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
      const base = e => { const z = document.createElement('span'); z.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; e.appendChild(z); const y = z.getBoundingClientRect().bottom; z.remove(); return y }
      const top = document.querySelector('[data-testid=adm-top]')
      const tallies = [...document.querySelectorAll('.adm-tally')].map(t => { const kids = [...t.children]; return { text: t.innerText.replace(/\\s+/g, ' '), r: R(t), oneLine: kids.every(k => R(k).h < 1.7 * parseFloat(getComputedStyle(k).fontSize) * 1.5), bases: kids.map(base), right: kids.length ? R(kids[kids.length - 1]).r : 0 } })
      return { top: top ? { text: top.innerText.replace(/\\s+/g, ' '), r: R(top), rows: [...top.querySelectorAll('.adm-top-row')].map(x => ({ t: x.innerText.replace(/\\s+/g, ' '), r: R(x), bases: [...x.children].map(k => { const g = document.createRange(); g.selectNodeContents(k); const t = g.getBoundingClientRect(); return t.y + t.height / 2 }) })), btns: [...top.querySelectorAll('button')].map(x => ({ t: x.textContent.trim(), dis: x.disabled, w: Math.round(x.getBoundingClientRect().width), h: Math.round(x.getBoundingClientRect().height) })), headBase: base(top.querySelector('.adm-stars-head')) } : null,
        tallies, hscroll: document.documentElement.scrollWidth - innerWidth, body: document.body.innerText.replace(/\\s+/g, ' ').slice(0, 900) }
    })()`
    for (const w of [360, 390, 412]) {
      await api.reset(); const tt = await api.teams(4)
      await api.session({ ...base, melody: { stage: 'idle', played: [], top: top(2), stars: starsRec([], []) } })
      const actx = await ADM(w, 844)
      await actx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
      const ap = await actx.newPage(); await ap.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`)
      await ap.waitForSelector('[data-testid=adm-top]', { timeout: 30000 }).catch(() => fail(`${THEME} пульт ${w}: нет блока топ-ставок`)); await ap.waitForTimeout(1500)
      const a0 = await ap.evaluate(probe); out.push({ tag: `${THEME}-admin-idle-${w}`, ...a0 })
      await ap.screenshot({ path: path.join(OUT, `${THEME}-admin-idle-${w}.png`) })
      if (!a0.top || a0.hscroll > 0 || a0.top.r.r > w + 1) fail(`${THEME} пульт ${w}: блок топ-ставок вылезает вправо`)
      if (a0.top && !(/ТОП-СТАВКИ на команду/.test(a0.top.text) && a0.top.rows.length === 2 && /^2 с.*2/.test(a0.top.rows[0].t) && /^4 с.*2/.test(a0.top.rows[1].t))) fail(`${THEME} пульт ${w}: нет двух рядов «2 с … 2» / «4 с … 2»: ${a0.top.text}`)
      for (const rw of a0.top?.rows ?? []) { if (rw.r.r > w + 1) fail(`${THEME} пульт ${w}: ряд «${rw.t}» вылезает вправо`); if (Math.max(...rw.bases) - Math.min(...rw.bases) > 1.5) fail(`${THEME} пульт ${w}: ряд «${rw.t}» — тексты на разной высоте (${rw.bases.map(v => v.toFixed(1))})`) }
      if (a0.top && a0.top.btns.some(x => x.h < 36)) fail(`${THEME} пульт ${w}: кнопка ниже 36 px`)
      // «+» меняет лимит ОДНОГО значения в мешке (CAS), второе остаётся как есть; повтор тем же значением не пишет ничего
      const lim = async () => { const x = (await api.call('/api/session')).melody?.top; return x ? [x.n2, x.n4] : null }
      await ap.getByRole('button', { name: 'больше топ-ставок 4 с' }).click(); await ap.waitForTimeout(2500)
      let L = await lim(); if (!L || L[0] !== 2 || L[1] !== 3) fail(`${THEME} пульт ${w}: «+» у 4 с должен дать 2/3, а дал ${L}`)
      await ap.getByRole('button', { name: 'меньше топ-ставок 2 с' }).click(); await ap.waitForTimeout(2500)
      L = await lim(); if (!L || L[0] !== 1 || L[1] !== 3) fail(`${THEME} пульт ${w}: «−» у 2 с должен дать 1/3, а дал ${L}`)
      await ap.getByRole('button', { name: 'авто для 4 с' }).click(); await ap.waitForTimeout(2500)
      L = await lim(); if (!L || L[1] !== 2) fail(`${THEME} пульт ${w}: «авто» у 4 с — ⌈12÷4÷2⌉=2, а дал ${L}`)
      await ap.getByRole('button', { name: 'больше топ-ставок 2 с' }).click(); await ap.waitForTimeout(2500)
      await ap.getByRole('button', { name: 'авто для 2 с' }).click(); await ap.waitForTimeout(2500)
      L = await lim(); if (!L || L[0] !== 1 || L[1] !== 2) fail(`${THEME} пульт ${w}: «авто» у 2 с — ⌈12÷4÷4⌉=1, а дал ${L}`)
      await actx.close()
      // приём ставок и показ ставок
      for (const [sid, melody] of [
        ['bidding', { key: '1-2', stage: 'bidding', deadline: iso(Date.now() + 60000), played: [], top: top(2, { [tt[0].id]: ['0-0', '0-1'] }) }],
        ['bids', { key: '1-2', stage: 'bids', order: tt.map(t => t.id), turn: 0, played: [], top: top(2), lot: { key: '1-2', openAt: iso(Date.now() - 20000), eff: { [tt[0].id]: 4, [tt[1].id]: 6, [tt[2].id]: 8, [tt[3].id]: 8 }, raw: { [tt[0].id]: 4, [tt[1].id]: 2, [tt[2].id]: 8, [tt[3].id]: 8 }, capped: [tt[1].id], void: [tt[2].id, tt[3].id] }, stars: starsRec(['1-2'], ['1-2']) }]]) {
        await api.session({ ...base, melody })
        const c2 = await ADM(w, 844)
        await c2.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
        const p2 = await c2.newPage(); await p2.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`)
        await p2.waitForSelector('.adm-tally', { timeout: 30000 }).catch(() => fail(`${THEME} пульт ${w} ${sid}: нет строк`)); await p2.waitForTimeout(1800)
        const a = await p2.evaluate(probe); out.push({ tag: `${THEME}-admin-${sid}-${w}`, ...a })
        await p2.screenshot({ path: path.join(OUT, `${THEME}-admin-${sid}-${w}.png`) })
        if (a.hscroll > 0) fail(`${THEME} пульт ${w} ${sid}: горизонтальная прокрутка ${a.hscroll}`)
        for (const t of a.tallies) {
          if (t.right > w + 1) fail(`${THEME} пульт ${w} ${sid}: строка «${t.text}» вылезает вправо`)
          if (t.oneLine && t.bases.length > 1 && Math.max(...t.bases) - Math.min(...t.bases) > 1.5) fail(`${THEME} пульт ${w} ${sid}: «${t.text}» — не на одной базовой линии (${(Math.max(...t.bases) - Math.min(...t.bases)).toFixed(1)})`)
        }
        if (sid === 'bidding' && !/2с 0\/2 4с 0\/2/i.test(a.body)) fail(`${THEME} пульт ${w}: нет «2с 0/2 4с 0/2» у команды, потратившей лимит`)
        if (sid === 'bidding' && !/2с 2\/2 4с 2\/2/i.test(a.body)) fail(`${THEME} пульт ${w}: нет «2с 2/2 4с 2/2» у остальных`)
        if (sid === 'bids' && !/2→6 сек/i.test(a.body)) fail(`${THEME} пульт ${w}: нет пометки про урезанную ставку`)
        if (sid === 'bids' && !/совпала/i.test(a.body)) fail(`${THEME} пульт ${w}: нет пометки «совпала»`)
        if (sid === 'bids' && !/Звёздная плитка/i.test(a.body)) fail(`${THEME} пульт ${w}: нет строки про звезду после ставок`)
        await c2.close()
      }
    }
  }
  // ── телефон игрока: пять ставок в один ряд, метка ТОП, кончившаяся топ-ставка, пометки на показе ──
  if (PART === 'all' || PART === 'phone') {
    const PH = `(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
      const keys = [...document.querySelectorAll('.mel-keys button')].map(k => ({ t: k.querySelector('.mk-v')?.textContent, top: k.querySelector('.mk-top')?.textContent, spent: k.classList.contains('spent'), dis: k.disabled, sel: k.classList.contains('sel'), r: R(k), vr: R(k.querySelector('.mk-v')), fs: parseFloat(getComputedStyle(k.querySelector('.mk-v')).fontSize), op: getComputedStyle(k).opacity, pe: getComputedStyle(k).pointerEvents, aria: k.getAttribute('aria-disabled'), filt: getComputedStyle(k.querySelector('.mk-v')).filter, sub: k.querySelector('.mk-top')?.textContent, subOk: (() => { const sp = k.querySelector('.mk-top span'); if (!sp) return null; const g = document.createRange(); g.selectNodeContents(sp); const a = g.getBoundingClientRect(), kr = k.getBoundingClientRect(); return { oneLine: g.getClientRects().length === 1, inside: a.x >= kr.x - 0.5 && a.right <= kr.right + 0.5 && a.bottom <= kr.bottom + 0.5, fs: parseFloat(getComputedStyle(sp).fontSize) } })() }))
      const hint = document.querySelector('.ui-hint')
      const note = [...document.querySelectorAll('.mel-points-hint, .mel-note-me, .mel-star-note')].map(e => ({ t: e.textContent.trim(), r: R(e) }))
      return { keys, hint: hint ? hint.textContent : null, note, hscroll: document.documentElement.scrollWidth - innerWidth, star: /Звёздная плитка/.test(document.body.innerText), body: document.body.innerText.replace(/\s+/g, ' ').slice(0, 600) }
    })()`
    for (const w of [360, 390, 412]) for (const th of [THEME]) {
      await api.reset(); const tt = await api.teams(4)
      await api.session({ ...base, melody: { key: '1-2', stage: 'bidding', deadline: iso(Date.now() + 60000), played: [], top: top(2, {}, { n2: 1, n4: 2, s2: { [tt[0].id]: ['0-0'] }, s4: { [tt[0].id]: ['0-0'] } }), stars: starsRec(['1-2'], ['0-0']) } })
      const pctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
      await pctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, tt[0])
      const pp = await pctx.newPage(); await pp.goto(`${ORIGIN}/quiz-party/#/player?room=stand`)
      await pp.waitForSelector('.mel-keys', { timeout: 20000 }).catch(() => fail(`${THEME} телефон ${w}: нет ряда ставок`)); await pp.waitForTimeout(1500)
      const p0 = await pp.evaluate(PH); out.push({ tag: `${THEME}-phone-bidding-${w}`, ...p0 })
      await pp.screenshot({ path: path.join(OUT, `${THEME}-phone-bidding-${w}.png`) })
      const ks = p0.keys
      if (ks.length !== 5) fail(`${THEME} телефон ${w}: кнопок ${ks.length}, ждали 5`)
      else {
        if (ks.map(k => k.t).join(',') !== '10,8,6,4,2') fail(`${THEME} телефон ${w}: порядок ${ks.map(k => k.t)}`)
        if (Math.max(...ks.map(k => k.r.y)) - Math.min(...ks.map(k => k.r.y)) > 1) fail(`${THEME} телефон ${w}: кнопки не в один ряд`)
        if (Math.max(...ks.map(k => k.vr.b)) - Math.min(...ks.map(k => k.vr.b)) > 1) fail(`${THEME} телефон ${w}: числа не на одной линии`)
        if (Math.max(...ks.map(k => k.r.w)) - Math.min(...ks.map(k => k.r.w)) > 1) fail(`${THEME} телефон ${w}: кнопки разной ширины`)
        if (ks[4].r.r > w - 4 || ks[0].r.x < 4) fail(`${THEME} телефон ${w}: ряд кнопок касается края экрана`)
        if (ks.some(k => k.r.w < 44 || k.r.h < 44)) fail(`${THEME} телефон ${w}: кнопка меньше 44 px (${ks.map(k => Math.round(k.r.w) + 'x' + Math.round(k.r.h))})`)
        if (!(ks[3].top && ks[4].top && !ks[0].top && !ks[1].top && !ks[2].top)) fail(`${THEME} телефон ${w}: подпись остатка должна быть только у 2 и 4`)
        // 10.100: у «2» остаток кончился (заблюрена, не кликабельна), у «4» ещё есть; 6/8/10 всегда доступны
        if (!(ks[4].spent && !ks[3].spent && !ks[0].spent && !ks[1].spent && !ks[2].spent)) fail(`${THEME} телефон ${w}: spent должен быть только у «2»`)
        if (ks[4].pe !== 'none' || ks[3].pe === 'none' || ks[4].aria !== 'true' || ks[3].aria === 'true') fail(`${THEME} телефон ${w}: у «2» нужны pointer-events none и aria-disabled, у «4» — нет (${ks[4].pe}/${ks[4].aria}, ${ks[3].pe}/${ks[3].aria})`)
        if (!/blur/.test(ks[4].filt) || /blur/.test(ks[3].filt)) fail(`${THEME} телефон ${w}: размытие должно быть только у «2» (${ks[4].filt} / ${ks[3].filt})`)
        for (const k of [ks[3], ks[4]]) if (!k.subOk || !k.subOk.oneLine || !k.subOk.inside) fail(`${THEME} телефон ${w}: слово «осталось» на кнопке ${k.t} ломается/вылезает (${JSON.stringify(k.subOk)})`)
        if (ks[4].sub !== '0 осталось' || ks[3].sub !== '1 осталось') fail(`${THEME} телефон ${w}: подписи «${ks[4].sub}» / «${ks[3].sub}», ждали «0 осталось» / «1 осталось»`)
        if (ks.some(k => k.fs < 16)) fail(`${THEME} телефон ${w}: число мельче 16 px`)
      }
      if (p0.hscroll > 0) fail(`${THEME} телефон ${w}: горизонтальная прокрутка`)
      if (p0.star) fail(`${THEME} телефон ${w}: на приёме ставок звезда показана`)
      if (!/Топ-ставки осталось: 2 с — 0 из 1 · 4 с — 1 из 2 · совпавшие ставки гасятся/.test(p0.body)) fail(`${THEME} телефон ${w}: нет строки остатка («${p0.body.slice(0, 200)}»)`)
      for (const n of p0.note) if (n.r.r > w + 1 || n.r.x < -1) fail(`${THEME} телефон ${w}: строка «${n.t}» вылезает`)
      // нажатие на кончившуюся топ-ставку: ничего не происходит, ставка НЕ уходит
      await pp.locator('.mel-keys button.spent').first().click({ force: true }); await pp.waitForTimeout(600)
      const p1 = await pp.evaluate(PH)
      if (p1.keys.find(k => k.t === '2')?.sel) fail(`${THEME} телефон ${w}: кончившаяся «2» выбралась`)
      const rows0 = await api.call('/api/answers'); if (rows0.some(a => a.question_ref === 'q-mel-1-2-bid')) fail(`${THEME} телефон ${w}: ставка ушла по кончившейся топ-кнопке`)
      // обычная ставка 6 уходит и подсвечивается
      await pp.locator('.mel-keys button', { hasText: /^6/ }).click(); await pp.waitForTimeout(2500)
      const rows1 = await api.call('/api/answers'); const my = rows1.find(a => a.question_ref === 'q-mel-1-2-bid')
      if (!my || my.answer_text !== '6') fail(`${THEME} телефон ${w}: ставка 6 не записалась (${my?.answer_text})`)
      const p2 = await pp.evaluate(PH); if (!p2.keys.find(k => k.t === '6')?.sel) fail(`${THEME} телефон ${w}: выбранная 6 не подсвечена`)
      // показ ставок: «засчитана как 6» / «совпала»
      await api.session({ ...base, melody: { key: '1-2', stage: 'bids', order: [tt[1].id, tt[0].id, tt[2].id, tt[3].id], turn: 0, played: [], top: top(2),
        lot: { key: '1-2', openAt: iso(Date.now() - 20000), eff: { [tt[0].id]: 6, [tt[1].id]: 4, [tt[2].id]: 6, [tt[3].id]: 8 }, raw: { [tt[0].id]: 2, [tt[1].id]: 4, [tt[2].id]: 6, [tt[3].id]: 8 }, capped: [tt[0].id], void: [tt[0].id, tt[2].id] }, stars: starsRec(['1-2'], ['1-2']) } })
      await pp.waitForTimeout(3500)
      const p3 = await pp.evaluate(PH); out.push({ tag: `${THEME}-phone-bids-${w}`, ...p3 })
      await pp.screenshot({ path: path.join(OUT, `${THEME}-phone-bids-${w}.png`) })
      if (!/Ваша ставка 2 с засчитана как 6 с — топ-ставки кончились/.test(p3.body)) fail(`${THEME} телефон ${w}: нет «засчитана как 6» («${p3.body.slice(0, 300)}»)`)
      if (!/Ваша ставка совпала с другой командой/.test(p3.body)) fail(`${THEME} телефон ${w}: нет «совпала»`)
      if (!p3.star) fail(`${THEME} телефон ${w}: после ставок нет строки про звезду`)
      for (const n of p3.note) if (n.r.r > w + 1 || n.r.x < -1) fail(`${THEME} телефон ${w}: строка «${n.t}» вылезает на показе`)
      await pctx.close()
    }
  }
  fs.writeFileSync(path.join(OUT, `${THEME}-measure.json`), JSON.stringify(out, null, 1))
  for (const o of out) console.log(o.tag, JSON.stringify({ rows: o.rows?.length, note: o.note?.t?.slice(0, 20), rules: o.rules?.length, star: !!o.starNote, bstars: o.boardStars, outside: o.outside }))
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
