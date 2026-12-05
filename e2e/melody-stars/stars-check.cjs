// ═══ «Угадай мелодию», звёздные плитки: рендер на настоящей сборке + замеры (10.88) ═══
// Стенд «Книги» (e2e/book/stand.mjs): настоящее приложение + локальный сервер. Состояние пишется через API,
// проектор/пульт/телефон открываются в headless Chromium; снимки + числа (getBoundingClientRect), а не «на глаз».
// usage: QP_BOOK_THEME=classic|potter|new_year|ny_book QP_BOOK_PORT=7421 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/melody-stars/stars-check.cjs [--no-build] [--vp 1920x1080,1280x720,3840x2160]
'use strict'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '1920x1080,1280x720,3840x2160').split(',').map(s => s.split('x').map(Number))
const OUT = path.resolve(process.env.OUT || 'stars-out'); fs.mkdirSync(OUT, { recursive: true })
const iso = ms => new Date(ms).toISOString()

const MEASURE = `(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const txt = e => { const g = document.createRange(); g.selectNodeContents(e); return R(g) }
  const hit = (a, o) => a.x < o.r - 0.5 && a.r > o.x + 0.5 && a.y < o.b - 0.5 && a.b > o.y + 0.5
  const stars = [...document.querySelectorAll('.mel-board .mstar, .bk-covs .mstar')]
  stars.forEach(s => { s.style.pointerEvents = 'auto' })   // elementFromPoint не видит pointer-events:none — на время замера включаем
  const tileOf = s => (s.closest('.bk-cov-starbox')?.previousElementSibling ?? s.closest('.mel-tile'))
  const labelOf = t => t.matches('.mel-tile') ? t.querySelector('.qt-front') : t.querySelector(':scope > span')
  const glyph = (e, r) => { const fs = parseFloat(getComputedStyle(e).fontSize), cy = (r.y + r.b) / 2; return { x: r.x, r: r.r, w: r.w, y: cy - 0.36 * fs, b: cy + 0.36 * fs } }
  const labels = [...document.querySelectorAll('.mel-tile:not(.done), .bk-cov-tile:not(.is-used)')].map(t => ({ t, r: labelOf(t) && glyph(labelOf(t), txt(labelOf(t))) })).filter(x => x.r && x.r.w)
  const heads = [...document.querySelectorAll('.mel-theme, .bk-cov-title')].map(h => txt(h))
  const rows = stars.map(s => {
    const sr = R(s), t = tileOf(s), tr = R(t.matches('.mel-tile') ? t.querySelector('.qt-flip') : t)
    const b = s.querySelector('b'), br = R(b), cs = getComputedStyle(b)
    const cx = sr.x + sr.w / 2, cy = sr.y + sr.h / 2
    const top = document.elementFromPoint(cx, cy)
    const own = labels.find(l => l.t === t)
    return {
      mult: b.textContent, w: +sr.w.toFixed(1), h: +sr.h.toFixed(1), fs: +parseFloat(cs.fontSize).toFixed(1),
      centerDx: +((sr.x + sr.w / 2) - (tr.x + tr.w / 2)).toFixed(1),
      overlapTilePct: +(Math.max(0, Math.min(sr.b, tr.b) - Math.max(sr.y, tr.y)) / sr.h * 100).toFixed(0),
      textInside: br.x >= sr.x - 1 && br.r <= sr.r + 1 && br.y >= sr.y - 1 && br.b <= sr.b + 1,
      visible: !!top && !!top.closest('.mstar'),
      inViewport: sr.x >= 0 && sr.y >= 0 && sr.r <= innerWidth && sr.b <= innerHeight,
      coversOwnLabel: own ? hit(sr, own.r) : false,
      coversOtherLabel: labels.filter(l => l.t !== t && hit(sr, l.r)).length,
      coversHeadText: heads.filter(h => hit(sr, h)).length,
      rect: sr,
    }
  })
  let starOverlap = 0
  for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) if (hit(rows[i].rect, rows[j].rect)) starOverlap++
  const halos = document.querySelectorAll('.mel-board .mstar-halo, .bk-covs .mstar-halo').length
  const tiles = document.querySelectorAll('.mel-tile:not(.done), .bk-cov-tile:not(.is-used)').length
  return { nStars: rows.length, halos, tiles, starOverlap, hscroll: document.documentElement.scrollWidth - innerWidth,
    anim: stars[0] ? getComputedStyle(stars[0]).animationName : null, rows: rows.map(({ rect, ...r }) => r) }
})()`

async function main() {
  const { startStand, ORIGIN, PIN } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs'); const { PACK_ONLINE } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const THEME = process.env.QP_BOOK_THEME || 'ny_book'
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] })
  const url = `${ORIGIN}/quiz-party/#/?room=stand`
  const RN = 4                              // раунд мелодии в демо-пакете: 3 темы × 4 трека
  const stars = (keys, mult = 2) => ({ round: RN, game: GAME, mult, keys })
  const base = { pack_id: PACK_ONLINE, phase: 'question', round_number: RN, question_index: 0, timer_started_at: null, reveal: false }
  const ts = await (async () => { await api.reset(); return api.teams(4) })()
  const SC = [
    ['board-x2', { stage: 'idle', played: ['0-0'], stars: stars(['0-1', '1-2', '2-3']) }, '.mel-board'],
    ['board-x3-many', { stage: 'idle', played: ['0-0'], stars: stars(['0-1', '0-2', '1-0', '1-2', '2-1', '2-3', '2-0'], 3) }, '.mel-board'],
    ['spin-on-star', { key: '1-2', stage: 'spinning', deadline: iso(Date.now() + 60000), spinMs: 60000, played: ['0-0'], stars: stars(['0-1', '1-2', '2-3']) }, '.mel-board'],
    ['bidding-star', { key: '1-2', stage: 'bidding', deadline: iso(Date.now() + 60000), played: ['0-0'], stars: stars(['0-1', '1-2', '2-3']) }, '.mel-modal, .bk-scroll, .mel-overlay'],
  ]
  const out = []; let bad = 0
  const fail = (m) => { bad++; console.log('  ✗', m) }
  for (const [w, h] of VPS) for (const [id, melody, ready] of SC) {
    await api.reset(); await api.teams(4)
    await api.session({ ...base, melody })
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' })
    const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => { if (!/нужен PIN/.test(String(e.message || e))) errs.push(String(e.message || e)) })
    await page.goto(url)
    await page.waitForSelector(ready, { timeout: 20000 }).catch(() => fail(`${THEME} ${id} ${w}: нет ${ready}`))
    await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1800)
    const m = await page.evaluate(MEASURE)
    const tag = `${THEME}-${id}-${w}x${h}`
    await page.screenshot({ path: path.join(OUT, `${tag}.png`) })
    out.push({ tag, ...m })
    const board = id.startsWith('board') || id.startsWith('spin')
    if (board) {
      const want = id === 'board-x3-many' ? 7 : 3
      const wantNow = id === 'board-x3-many' ? 7 : 3
      if (m.nStars !== wantNow) fail(`${tag}: звёзд ${m.nStars}, ждали ${want}`)
      if (m.halos !== m.nStars) fail(`${tag}: ореолов ${m.halos} ≠ звёзд ${m.nStars}`)
      for (const r of m.rows) {
        if (!r.textInside) fail(`${tag}: «×N» вылезает из звезды`)
        if (!r.visible) fail(`${tag}: звезду что-то перекрывает`)
        if (!r.inViewport) fail(`${tag}: звезда вне окна`)
        if (r.coversOwnLabel) fail(`${tag}: звезда закрывает номер своей плитки`)
        if (r.coversOtherLabel) fail(`${tag}: звезда закрывает номер чужой плитки`)
        if (r.coversHeadText) fail(`${tag}: звезда закрывает название темы`)
        if (THEME !== 'ny_book' && Math.abs(r.centerDx) > 2) fail(`${tag}: звезда не по центру плитки (${r.centerDx})`)
        if (r.fs < 10) fail(`${tag}: «×N» мельче 10px (${r.fs})`)
      }
      if (m.starOverlap) fail(`${tag}: звёзды пересекаются друг с другом`)
    } else {
      const note = await page.evaluate(() => { const n = document.querySelector('.mel-star-note'); if (!n) return null; const r = n.getBoundingClientRect(); const s = n.querySelector('.mstar'); const sr = s.getBoundingClientRect(); const o = document.querySelector('.mel-modal, .bk-sm-in, .bk-scroll')?.getBoundingClientRect(); return { text: n.textContent, h: r.height, starH: sr.height, inside: o ? r.left >= o.left - 1 && r.right <= o.right + 1 && r.top >= o.top - 1 && r.bottom <= o.bottom + 1 : null, baselineGap: (() => { const z = document.createElement('span'); z.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; n.appendChild(z); const y = z.getBoundingClientRect().bottom; z.remove(); return +(y - r.top).toFixed(1) })() } })
      if (!note) fail(`${tag}: нет «Звёздная плитка: все баллы ×N»`)
      else { out[out.length - 1].note = note; if (note.inside === false) fail(`${tag}: подсказка про звезду вне окна ставок`) }
    }
    if (errs.length) fail(`${tag}: ошибки страницы ${errs.slice(0, 2).join(' | ')}`)
    await ctx.close()
  }
  // ── пульт (390×844): блок звёзд на свободной доске, стадия ответа с ×N ──
  {
    await api.reset(); await api.teams(4); await api.session({ ...base, melody: { stage: 'idle', stars: stars(['0-1', '1-2', '2-3']) } })
    const actx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
    await actx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
    const ap = await actx.newPage(); await ap.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`)
    await ap.waitForSelector('[data-testid=adm-stars]', { timeout: 30000 }).catch(() => fail(`${THEME}: нет блока звёзд на пульте`)); await ap.waitForTimeout(1500)
    const q = () => ap.evaluate(() => { const e = document.querySelector('[data-testid=adm-stars]'); if (!e) return null; const r = e.getBoundingClientRect(); return { text: e.innerText.replace(/\s+/g, ' '), r: r.right, w: r.width, hscroll: document.documentElement.scrollWidth - innerWidth, manual: /ВЫБРАТЬ ТРЕК ВРУЧНУЮ/.test(document.body.innerText), btns: [...e.querySelectorAll('button')].map(x => ({ t: x.textContent.trim(), dis: x.disabled, w: Math.round(x.getBoundingClientRect().width), h: Math.round(x.getBoundingClientRect().height) })) } })
    const a0 = await q(); console.log('  пульт до:', JSON.stringify(a0))
    if (!a0 || a0.hscroll > 0 || a0.r > 391) fail(`${THEME} пульт: блок звёзд вылезает вправо`)
    if (a0?.manual) fail(`${THEME} пульт: ручной выбор плитки остался в раунде со звёздами`)
    await ap.screenshot({ path: path.join(OUT, `${THEME}-admin-390.png`) })
    await ap.getByRole('button', { name: 'больше звёздных плиток' }).click(); await ap.waitForTimeout(2500)
    const s1 = await api.call('/api/session'); console.log('  после «+»: звёзд', s1.melody?.stars?.keys?.length, 'множитель', s1.melody?.stars?.mult)
    if (s1.melody?.stars?.keys?.length !== 4) fail(`${THEME} пульт: «+» не добавил звезду`)
    await ap.getByRole('button', { name: '×3' }).click(); await ap.waitForTimeout(2500)
    const s2 = await api.call('/api/session'); if (s2.melody?.stars?.mult !== 3) fail(`${THEME} пульт: ×3 не записалось`)
    await actx.close()
    // оценка «Верно» на звёздной плитке: stake в базе = 2 × 2
    await api.reset(); const tt = await api.teams(2)
    await api.answers([{ team_id: tt[0].id, question_ref: 'q-mel-0-1', round_number: RN, answer_text: 'Мелодия', stake: null, is_correct: null }, { team_id: tt[0].id, question_ref: 'q-mel-0-1-bid', round_number: RN, answer_text: '3', stake: null, is_correct: null }])
    await api.session({ ...base, melody: { key: '0-1', stage: 'answering', order: [tt[0].id, tt[1].id], turn: 0, snippetSec: 3, startSec: 0, played: [], stars: stars(['0-1']) } })
    const gctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
    await gctx.addInitScript(p => { try { localStorage.setItem('qp-local-pin', p) } catch { /* */ } }, PIN)
    const gp = await gctx.newPage(); await gp.goto(`${ORIGIN}/quiz-party/#/admin?room=stand`)
    await gp.getByRole('button', { name: /ВЕРНО/ }).first().waitFor({ timeout: 30000 }); await gp.waitForTimeout(1200)
    const hint = await gp.evaluate(() => document.querySelector('.adm-tally .adm-dim')?.textContent)
    console.log('  пульт, подсказка очков:', hint); if (!/4 балла/.test(hint || '') || !/×2/.test(hint || '')) fail(`${THEME} пульт: нет «4 балла ★ ×2»`)
    await gp.getByRole('button', { name: /ВЕРНО/ }).first().click(); await gp.waitForTimeout(2500)
    const rows = await api.call('/api/answers'); const mine = rows.find(a => a.question_ref === 'q-mel-0-1')
    console.log('  запись ответа:', JSON.stringify({ stake: mine?.stake, ok: mine?.is_correct })); if (mine?.stake !== 4 || mine?.is_correct !== true) fail(`${THEME}: stake в базе ${mine?.stake}, ждали 4`)
    const st = await api.call('/api/session'); if (st.melody?.wonPts !== 4) fail(`${THEME}: wonPts ${st.melody?.wonPts}`)
    await gctx.close()
  }
  // ── телефон игрока: ставка на звёздной плитке ──
  {
    await api.reset(); const tt = await api.teams(2)
    await api.session({ ...base, melody: { key: '1-2', stage: 'bidding', deadline: iso(Date.now() + 60000), played: [], stars: stars(['1-2'], 3) } })
    const pctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', isMobile: true, hasTouch: true })
    await pctx.addInitScript(t => { try { localStorage.setItem('qp-team', JSON.stringify(t)) } catch { /* */ } }, tt[0])
    const pp = await pctx.newPage(); await pp.goto(`${ORIGIN}/quiz-party/#/player?room=stand`)
    await pp.waitForSelector('.mel-keys', { timeout: 20000 }).catch(() => fail(`${THEME} телефон: нет ряда ставок`)); await pp.waitForTimeout(1200)
    const ph = await pp.evaluate(() => { const n = document.querySelector('.mel-star-note'); if (!n) return null; const r = n.getBoundingClientRect(); return { text: n.textContent, l: r.left, r: r.right, hscroll: document.documentElement.scrollWidth - innerWidth } })
    console.log('  телефон:', JSON.stringify(ph)); if (!ph || ph.r > 391 || ph.l < 0 || ph.hscroll > 0) fail(`${THEME} телефон: подсказка про звезду не помещается`)
    await pp.screenshot({ path: path.join(OUT, `${THEME}-player-390.png`) })
    await pctx.close()
  }
  fs.writeFileSync(path.join(OUT, `${THEME}-measure.json`), JSON.stringify(out, null, 1))
  for (const o of out) console.log(o.tag, JSON.stringify({ stars: o.nStars, tiles: o.tiles, w: o.rows?.[0]?.w, fs: o.rows?.[0]?.fs, overlapPct: o.rows?.[0]?.overlapTilePct, anim: o.anim, note: o.note?.text }))
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
