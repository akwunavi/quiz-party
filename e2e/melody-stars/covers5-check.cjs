// ═══ «Книга», «Угадай мелодию»: доска на 5 темах (5 цветов обложек), 4–10 треков в теме, длинные названия, звёзды ═══
// usage: QP_BOOK_PORT=7422 QP_BOOK_SCRATCH=<dir> OUT=<dir> node e2e/melody-stars/covers5-check.cjs [--no-build] [--vp 1920x1080,1280x720]
// Критерии (числами): названия и плитки внутри своей обложки; плитки не пересекаются; цифры ≥ 14px на 1280; звёзды не закрывают
// цифры плиток и названия, не вылезают из окна; обложки не пересекаются и помещаются по ширине.
'use strict'
const { chromium } = require('/opt/node-tools/node_modules/playwright')
const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const VPS = opt('--vp', '1920x1080,1280x720').split(',').map(s => s.split('x').map(Number))
const OUT = path.resolve(process.env.OUT || 'covers5-out'); fs.mkdirSync(OUT, { recursive: true })
const NAMES = ['Песни из мультфильмов 90-х', 'Сверхъестественнопротиворечивая', 'Рок', 'Зарубежные хиты прошлых лет и не только', 'Новогодние']

const MEASURE = `(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, r: r.right, b: r.bottom, w: r.width, h: r.height } }
  const txt = e => { const g = document.createRange(); g.selectNodeContents(e); return R(g) }
  const hit = (a, o) => a.x < o.r - 0.5 && a.r > o.x + 0.5 && a.y < o.b - 0.5 && a.b > o.y + 0.5
  const covs = [...document.querySelectorAll('.bk-cov')].map(c => ({ c, r: R(c) }))
  const out = { n: covs.length, covW: Math.round(covs[0]?.r.w ?? 0), covOverlap: 0, outside: [], issues: [] }
  for (let i = 0; i < covs.length; i++) for (let j = i + 1; j < covs.length; j++) if (hit(covs[i].r, covs[j].r)) out.covOverlap++
  out.inWindow = covs.every(c => c.r.x >= 0 && c.r.r <= innerWidth + 1 && c.r.y >= 0 && c.r.b <= innerHeight + 1)
  const allLabels = []
  covs.forEach(({ c, r }, ci) => {
    const t = c.querySelector('.bk-cov-title span'), tb = c.querySelector('.bk-cov-title')
    const tr = txt(t), tbr = R(tb)
    const inCov = tr.x >= r.x - 1 && tr.r <= r.r + 1 && tr.y >= r.y - 1 && tr.b <= r.b + 1
    const inBox = tr.x >= tbr.x - 1.5 && tr.r <= tbr.r + 1.5 && tr.y >= tbr.y - 2 && tr.b <= tbr.b + 2
    const lines = Math.round(tr.h / parseFloat(getComputedStyle(t).lineHeight))
    const wordBroken = /­/.test(t.textContent)
    out.issues.push({ ci, name: t.textContent, titleFs: +parseFloat(getComputedStyle(t).fontSize).toFixed(1), lines, titleInCover: inCov, titleInBox: inBox, scrollOver: tb.scrollWidth > tb.clientWidth + 1 })
    const tiles = [...c.querySelectorAll('.bk-cov-tile')]
    const rects = tiles.map(x => R(x))
    tiles.forEach((x, i) => {
      const sp = x.querySelector(':scope > span'), lr = txt(sp)
      { const fs = parseFloat(getComputedStyle(sp).fontSize), cy = (lr.y + lr.b) / 2; allLabels.push({ ci, i, lr: { x: lr.x, r: lr.r, y: cy - 0.36 * fs, b: cy + 0.36 * fs }, tile: rects[i] }) }   // глифы цифр: высота ≈ 0.72 кегля (а не строка)
      if (!(rects[i].x >= r.x - 1 && rects[i].r <= r.r + 1 && rects[i].y >= r.y - 1 && rects[i].b <= r.b + 1)) out.outside.push(ci + ':' + i)
      { const cy = (lr.y + lr.b) / 2; if (!(lr.x >= rects[i].x - 1 && lr.r <= rects[i].r + 1 && cy >= rects[i].y && cy <= rects[i].b)) out.outside.push('label ' + ci + ':' + i) }   // строка текста выше глифа: проверяем по центру
    })
    out.issues[ci].digitFs = +parseFloat(getComputedStyle(tiles[0].querySelector('span')).fontSize).toFixed(1)
    out.issues[ci].tileH = Math.round(rects[0].h); out.issues[ci].tileW = Math.round(rects[0].w)
    let ov = 0; for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) if (hit(rects[i], rects[j])) ov++
    out.issues[ci].tileOverlap = ov
    // под названием: плитки не заходят на заголовок
    out.issues[ci].tilesUnderTitle = rects.filter(q => q.y < tr.b - 1).length
  })
  const stars = [...document.querySelectorAll('.bk-covs .mstar')]
  stars.forEach(s => { s.style.pointerEvents = 'auto' })
  const heads = [...document.querySelectorAll('.bk-cov-title span')].map(txt)
  out.stars = stars.map(s => {
    const sr = R(s), top = document.elementFromPoint(sr.x + sr.w / 2, sr.y + sr.h / 2), b = R(s.querySelector('b')), fs = parseFloat(getComputedStyle(s.querySelector('b')).fontSize)
    const own = s.closest('.bk-cov-starbox').previousElementSibling
    return { w: +sr.w.toFixed(1), fs: +fs.toFixed(1), textInside: b.x >= sr.x - 1 && b.r <= sr.r + 1 && b.y >= sr.y - 1 && b.b <= sr.b + 1, visible: !!top && !!top.closest('.mstar'),
      inWindow: sr.x >= 0 && sr.y >= 0 && sr.r <= innerWidth && sr.b <= innerHeight,
      coversLabel: allLabels.filter(l => hit(sr, l.lr)).length, coversTitle: heads.filter(h => hit(sr, h)).length,
      inCover: (() => { const cr = R(own.closest('.bk-cov')); return sr.x >= cr.x - 1 && sr.r <= cr.r + 1 })() }
  })
  return out
})()`

async function main() {
  const { startStand, ORIGIN, PIN } = await import('../book/stand.mjs'); const { makeApi, GAME } = await import('../book/scenes.mjs')
  const { PACK_ONLINE, buildPack } = await import('../book/make-pack.mjs')
  await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  // тот же пакет, но в мелодии (раунд 4) — 5 тем; для 10 треков — второй пакет
  const mk = async (id, per) => {
    const pack = buildPack({ audioExt: 'mp3', theme: 'ny_book' }); pack.id = id
    const r = pack.rounds[4]; r.pack_id = id
    r.settings = { ...r.settings, themes: NAMES.map((name, t) => ({ name, tracks: Array.from({ length: per }, (_, k) => ({ audio: `book/mel-${t}-${k}.mp3`, correct: `${name} ${k}` })) })) }
    r.questions = []
    await fetch(`${ORIGIN}/api/pack/${id}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-QP-PIN': PIN }, body: JSON.stringify(pack) }).then(x => { if (!x.ok) throw new Error('pack ' + x.status) })
  }
  await mk('mel5-4', 4); await mk('mel5-10', 10)
  const allKeys = per => NAMES.flatMap((_, t) => Array.from({ length: per }, (_, k) => `${t}-${k}`))
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] })
  let bad = 0; const fail = m => { bad++; console.log('  ✗', m) }
  const rows = []
  for (const [w, h] of VPS) for (const per of [4, 10]) for (const withStars of [false, true]) {
    await api.reset(); await api.teams(4)
    const keys = allKeys(per), st = withStars ? { round: 4, game: GAME, mult: 3, keys: keys.filter((_, i) => i % 3 === 1) } : undefined
    await api.session({ pack_id: `mel5-${per}`, phase: 'question', round_number: 4, question_index: 0, timer_started_at: null, reveal: false, melody: { stage: 'idle', played: ['0-0', '2-1'], ...(st ? { stars: st } : {}) } })
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); const page = await ctx.newPage(); const errs = []
    page.on('pageerror', e => { if (!/нужен PIN/.test(String(e.message || e))) errs.push(String(e.message || e)) })
    await page.goto(`${ORIGIN}/quiz-party/#/?room=stand`)
    await page.waitForSelector('.bk-covs .bk-cov-tile', { timeout: 25000 }).catch(() => fail('нет доски'))
    await page.evaluate(() => document.fonts.ready); await page.waitForFunction(() => [...document.querySelectorAll('.bk-cov')].every(c => getComputedStyle(c).backgroundImage !== 'none'), null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(2200)
    const m = await page.evaluate(MEASURE); const tag = `5covers-${per}tr${withStars ? '-stars' : ''}-${w}x${h}`
    await page.screenshot({ path: path.join(OUT, tag + '.png') }); rows.push({ tag, ...m })
    if (m.n !== 5) fail(`${tag}: обложек ${m.n}`)
    if (m.covOverlap) fail(`${tag}: обложки пересекаются`)
    if (!m.inWindow) fail(`${tag}: обложки вне окна`)
    if (m.outside.length) fail(`${tag}: вне обложки/плитки: ${m.outside.slice(0, 6).join(' ')}`)
    for (const c of m.issues) {
      if (!c.titleInCover || !c.titleInBox || c.scrollOver) fail(`${tag}: название «${c.name}» не влезает (cover:${c.titleInCover} box:${c.titleInBox} scroll:${c.scrollOver})`)
      if (c.titleFs < 11) fail(`${tag}: название «${c.name}» мельче 11px (${c.titleFs})`)
      if (c.digitFs < (w <= 1280 ? 14 : 14)) fail(`${tag}: цифра плитки ${c.digitFs}px < 14 (обложка ${c.ci})`)
      if (c.tileOverlap) fail(`${tag}: плитки пересекаются (обложка ${c.ci})`)
      if (c.tilesUnderTitle) fail(`${tag}: плитки заходят на название (обложка ${c.ci})`)
    }
    for (const s of m.stars) {
      if (!s.textInside || !s.visible || !s.inWindow || !s.inCover) fail(`${tag}: звезда ${JSON.stringify(s)}`)
      if (s.coversLabel) fail(`${tag}: звезда закрывает цифру плитки`)
      if (s.coversTitle) fail(`${tag}: звезда закрывает название`)
      if (s.fs < 10) fail(`${tag}: «×N» ${s.fs}px < 9`)
    }
    if (errs.length) fail(`${tag}: ${errs[0]}`)
    await ctx.close()
  }
  fs.writeFileSync(path.join(OUT, 'covers5-measure.json'), JSON.stringify(rows, null, 1))
  for (const r of rows) console.log(r.tag, JSON.stringify({ covW: r.covW, digits: r.issues.map(i => i.digitFs), titles: r.issues.map(i => i.titleFs + '/' + i.lines), tile: r.issues[0].tileW + 'x' + r.issues[0].tileH, stars: r.stars.length, starW: r.stars[0]?.w, starFs: r.stars[0]?.fs }))
  await b.close(); console.log(bad ? `ПРОВАЛЕНО: ${bad}` : 'ВСЁ ЗЕЛЁНОЕ'); process.exit(bad ? 1 : 0)
}
main().catch(e => { console.error(e); process.exit(2) })
