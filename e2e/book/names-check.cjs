// ═══ «Книга»: длинные названия команд — везде, где команда показана текстом (10.87, HANDOFF §3go) ═══
// Настоящий проектор на стенде (stand.mjs), сцены из scenes.mjs, но имена команд подменены на трудные (api.namesOverride):
//   «Гарри Поттер и Жопа с ручкой» (28), «Сверхъестественнопротиворечивая» (одно слово, 31), строка ~50 знаков, «Дед Мороз и Снегурочка и Ко» (2 строки), «Ёлка».
// Замеры ЧИСЛАМИ по каждому месту, где найден текст с названием команды (самый глубокий элемент, чей текст содержит имя):
//   • текст не шире/не выше своей коробки (parent) и не обрезан предком с overflow≠visible;
//   • внутри безопасной области книги (в пикселях макета 1920×1080: x 250…1670, y 134…944);
//   • не под кнопками .host-actions, имена не налезают друг на друга;
//   • слово не разорвано посреди; число строк; кегль имени (px) — на 1280 цель ≥ 14.
// usage: QP_BOOK_SCRATCH=… QP_BOOK_PORT=… node e2e/book/names-check.cjs [--no-build] [--only 01-lobby,09-] [--teams 4,6,10] [--vp 1920x1080,1280x720] [--out dir] [--set hard|plain] [--strict]
'use strict'
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path')
const argv = process.argv.slice(2); const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const OUT = path.resolve(opt('--out', 'names-check')), ONLY = opt('--only', '').split(',').filter(Boolean), STRICT = argv.includes('--strict')
const TEAMS = opt('--teams', '4,6,10').split(',').map(Number)
const VPS = opt('--vp', '1920x1080,1280x720').split(',').map(s => s.split('x').map(Number))
const SET = opt('--set', 'hard')
const HARD = ['Гарри Поттер и Жопа с ручкой', 'Сверхъестественнопротиворечивая', 'Тридцать три богатыря и дядька Черномор с дружиной', 'Дед Мороз и Снегурочка и Ко', 'Ёлка',
  'Самая длинная команда вечера из третьего Б', 'Эй!', 'Непобедимые защитники новогоднего салата', 'Электрификация', 'Команда №7']
// сцены, где число команд задаёт цикл (4/6/10), и сцены с фиксированным числом (проверяются один раз)
const SCALE = ['01-lobby-8', '01-lobby-8-groups', '09-answer-time', '11-revealed-plain', '11b-revealed-choices', '32-scoreboard', '34-counting', '64-reveal-16', '68-rand-8', '15-finale-8', '10-recall-A']
const FIXED = ['01-lobby-16', '01-lobby-24', '01-lobby-names', '09p-answer-time-paper', '12-revealed-answer-media', '16-award-1', '40-blitz-dice', '41-blitz-turn', '42-blitz-verdict', '43-race-betting', '44-race-running', '45-fp-1', '48-fp-review', '49-anagram', '50-anagram-reveal',
  '53-mel-bidding', '54-mel-bids', '55-mel-answering', '56-mel-passed', '57-mel-reveal', '58-mel-listen', '14-melody-snippet', '74-anagram-race-t16', '74-anagram-race-long', '65-reveal-short', '67-rand-2', '35-sprint', '38-jp-tile', '39-jp-answer', '37-jp-board', '52-crossword-q', '51-order', '33-break', '10b-recap']

const MEASURE = `(({ names, W, H }) => {
  const norm = s => s.replace(/[\\u00AD\\u200B]/g, '').replace(/\\s+/g, ' ').trim()
  const nn = names.map(norm)
  const u = Math.min(W / 1920, H / 1080), ox = Math.max(0, (W - 1920 * u) / 2), oy = Math.max(0, (H - 1080 * u) / 2)
  const X = x => (x - ox) / u, Y = y => (y - oy) / u
  const SAFE = { x0: 250, x1: 1670, y0: 134, y1: 944 }
  const vis = el => { const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') return false; for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e); if (c.display === 'none' || parseFloat(c.opacity) === 0 || e.classList.contains('is-veiled')) return false } const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
  const all = [...document.querySelectorAll('body *')].filter(e => !['SCRIPT', 'STYLE', 'CANVAS', 'svg', 'path'].includes(e.tagName) && !e.closest('svg'))
  const has = e => { const t = norm(e.textContent || ''); return nn.some(n => t.includes(n)) }
  const hits = []
  // закрыт ли элемент слоем сверху (модалка поверх лобби): в точке центра самый верхний элемент — не он, не его предок и не потомок
  const covered = el => { const q = el.getBoundingClientRect(), cx = Math.min(W - 1, Math.max(0, q.left + q.width / 2)), cy = Math.min(H - 1, Math.max(0, q.top + q.height / 2)); const t = document.elementFromPoint(cx, cy); if (!t || el.contains(t) || t.contains(el)) return false
    // закрыт только слоем модалки/оверлея (свиток, ScrollModal), а не соседним декором сцены
    const lay = x => x.closest('.bk-scroll, .bk-sm-in, [class*="modal"], [class*="overlay"]'); const lt = lay(t); return !!lt && lt !== lay(el) }
  for (const e of all) { if (!has(e)) continue; if ([...e.children].some(c => has(c))) continue; if (vis(e) && !covered(e)) hits.push(e) }
  // имя: текстовые узлы внутри
  const rectOf = e => { const g = document.createRange(); g.selectNodeContents(e); return g }
  const acts = [...document.querySelectorAll('.host-actions button')].map(b => b.getBoundingClientRect())
  const out = []
  for (const e of hits) {
    const g = rectOf(e), tr = g.getBoundingClientRect(), cs = getComputedStyle(e)
    const rects = [...g.getClientRects()].filter(q => q.width > 0.5)
    const lines = new Set(rects.map(q => Math.round(q.top / 4))).size
    const errs = []
    const par = e.parentElement.getBoundingClientRect(), fsPx = parseFloat(cs.fontSize), tol = 1.5 + W / 1920, vtol = tol + 0.14 * fsPx   // Range-прямоугольник строки выше/ниже глифов на ~0.12 кегля (line-height) — не переполнение
    // коробка: сам элемент (если блок) и родитель
    const eb = e.getBoundingClientRect()
    if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0 && cs.display !== 'inline') errs.push('scrollWidth ' + e.scrollWidth + ' > clientWidth ' + e.clientWidth)
    if (cs.display !== 'inline' && e.clientHeight > 0 && e.scrollHeight > e.clientHeight + 0.14 * fsPx + 1) errs.push('scrollHeight ' + e.scrollHeight + ' > clientHeight ' + e.clientHeight)
    if (tr.right > par.right + tol || tr.left < par.left - tol) errs.push('шире родителя ' + tr.left.toFixed(0) + '..' + tr.right.toFixed(0) + ' / ' + par.left.toFixed(0) + '..' + par.right.toFixed(0))
    if (tr.bottom > par.bottom + vtol || tr.top < par.top - vtol) errs.push('выше/ниже родителя ' + tr.top.toFixed(0) + '..' + tr.bottom.toFixed(0) + ' / ' + par.top.toFixed(0) + '..' + par.bottom.toFixed(0))
    // обрезка предком
    for (let a = e; a && a !== document.body; a = a.parentElement) {
      const c = getComputedStyle(a); if (c.overflowX === 'visible' && c.overflowY === 'visible') continue
      const ab = a.getBoundingClientRect(); if (a === document.documentElement) break
      if (tr.right > ab.right + tol || tr.left < ab.left - tol || tr.bottom > ab.bottom + vtol || tr.top < ab.top - vtol) errs.push('обрезан предком .' + String(a.className).split(' ')[0] + ' (' + tr.left.toFixed(0) + '..' + tr.right.toFixed(0) + ',' + tr.top.toFixed(0) + '..' + tr.bottom.toFixed(0) + ' / ' + ab.left.toFixed(0) + '..' + ab.right.toFixed(0) + ',' + ab.top.toFixed(0) + '..' + ab.bottom.toFixed(0) + ')')
    }
    // безопасная область
    const l = X(tr.left), r = X(tr.right), t = Y(tr.top), b = Y(tr.bottom)
    if (l < SAFE.x0 - 2 || r > SAFE.x1 + 2) errs.push('вне безопасной по x ' + l.toFixed(0) + '..' + r.toFixed(0))
    if (b > SAFE.y1 + 4 || t < SAFE.y0 - 8) errs.push('вне безопасной по y ' + t.toFixed(0) + '..' + b.toFixed(0))
    if (tr.right > W + 1 || tr.bottom > H + 1 || tr.left < -1) errs.push('за краем окна')
    if (acts.some(a => a.left < tr.right && a.right > tr.left && a.top < tr.bottom && a.bottom > tr.top)) errs.push('под кнопкой .host-actions')
    // слово разорвано
    const tn = []; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) tn.push(n)
    for (const node of tn) { const txt = node.textContent; let off = 0
      for (const wd of txt.split(/(\\s+)/)) { if (wd.trim() && wd.length > 1) { const q = document.createRange(); q.setStart(node, off); q.setEnd(node, off + wd.length); if ([...q.getClientRects()].filter(x => x.width > 0.5).length > 1 && !/\\u00AD/.test(wd)) errs.push('слово «' + wd + '» разорвано') } off += wd.length } }
    out.push({ fit: (e.dataset.bkFit || '-') + (e.dataset.bkSize ? ' ' + e.dataset.bkSize : '') + ' box ' + e.parentElement.clientWidth + 'x' + e.parentElement.clientHeight + ' sw ' + e.scrollWidth, cls: String(e.className).split(' ').slice(0, 2).join('.') || e.tagName, text: norm(e.textContent).slice(0, 40), fs: +parseFloat(cs.fontSize).toFixed(1), fsU: +(parseFloat(cs.fontSize) / u).toFixed(1), lines, rect: [tr.left, tr.top, tr.right, tr.bottom].map(Math.round), errs })
  }
  // наложения имён друг на друга
  const nameRects = out.map((o, i) => ({ i, r: o.rect }))
  for (let i = 0; i < nameRects.length; i++) for (let j = i + 1; j < nameRects.length; j++) {
    const a = nameRects[i].r, c = nameRects[j].r; if (hits[i].contains(hits[j]) || hits[j].contains(hits[i])) continue
    const dx = Math.min(a[2], c[2]) - Math.max(a[0], c[0]), dy = Math.min(a[3], c[3]) - Math.max(a[1], c[1])
    if (dx > 2 && dy > 0.5 * Math.min(a[3] - a[1], c[3] - c[1])) { out[i].errs.push('налезает на «' + out[j].text.slice(0, 16) + '»'); }
  }
  // наложение на ЛЮБОЙ другой видимый текст (счёт, значок-«✓», соседние подписи), кроме предков/потомков
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() && n.parentElement && !['SCRIPT', 'STYLE'].includes(n.parentElement.tagName) ? 1 : 3 })
  const texts = []; let tn2; while ((tn2 = tw.nextNode())) { const p = tn2.parentElement; if (!vis(p) || p.closest('svg,.sr-only') || covered(p)) continue; const g = document.createRange(); g.selectNodeContents(tn2); const q = g.getBoundingClientRect(); if (q.width > 1) texts.push({ p, q, t: tn2.nodeValue.trim().slice(0, 20) }) }
  hits.forEach((e, i) => { const a = out[i].rect; const g = rectOf(e).getBoundingClientRect()
    for (const o of texts) { if (e.contains(o.p) || o.p.contains(e)) continue
      const dx = Math.min(g.right, o.q.right) - Math.max(g.left, o.q.left), dy = Math.min(g.bottom, o.q.bottom) - Math.max(g.top, o.q.top)
      if (dx > 2 && dy > 0.5 * Math.min(g.height, o.q.height)) out[i].errs.push('налезает на текст «' + o.t + '»') } })
  return { n: out.length, items: out, hscroll: document.documentElement.scrollWidth > W + 1 }
})`

async function main() {
  const { startStand, ORIGIN, PIN } = await import('./stand.mjs'); const { SCENES, makeApi } = await import('./scenes.mjs')
  fs.mkdirSync(OUT, { recursive: true })
  const stand = await startStand({ noBuild: argv.includes('--no-build') }); const api = makeApi(ORIGIN, PIN)
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] })
  const byId = Object.fromEntries(SCENES.map(s => [s.id, s]))
  const runs = []
  for (const id of SCALE) if (byId[id] && (!ONLY.length || ONLY.some(o => id.startsWith(o)))) for (const n of TEAMS) runs.push({ sc: byId[id], n })
  for (const id of FIXED) if (byId[id] && (!ONLY.length || ONLY.some(o => id.startsWith(o)))) runs.push({ sc: byId[id], n: null })
  const report = []; let bad = 0
  const names = SET === 'hard' ? HARD : null
  for (const { sc, n } of runs) for (const [w, h] of VPS) {
    api.teamsOverride = n; api.namesOverride = names
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block' })
    const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(String(e.message || e)))
    await sc.setup(api)
    await page.clock.install()
    await page.goto(`${ORIGIN}/quiz-party/#/?room=stand${sc.query ? '&' + sc.query : ''}`)
    let ok = true, why = ''
    try {
      await page.waitForSelector(sc.ready, { timeout: 15000 }); await page.evaluate(() => document.fonts.ready)
      await page.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 8000 }).catch(() => {})
      await page.waitForTimeout(sc.settle ?? 2000)
      // часы НЕ останавливаем (pauseAt глушит requestAnimationFrame, а подбор кегля и ResizeObserver работают через него — замер брал бы устаревший кегль);
      // таймеры сцены (каскады, ступени разбора) — runFor (в отличие от fastForward выполняет КАЖДЫЙ тик интервала), затем реальное время, чтобы rAF отработал
      if (sc.runFor) { await page.clock.runFor(sc.runFor); await page.waitForTimeout(1200) }
      await page.evaluate(() => document.getAnimations().forEach(a => { const it = a.effect?.getComputedTiming?.().iterations; if (Number.isFinite(it) && a.playState !== 'finished') { try { a.finish() } catch { /* */ } } }))
      await page.waitForTimeout(250)
    } catch (e) { ok = false; why = String(e.message).split('\n')[0] }
    const tag = `${sc.id}${n ? '-n' + n : ''}-${w}x${h}`
    let m = { n: 0, items: [], hscroll: false }
    if (ok) m = await page.evaluate(`(${MEASURE})(${JSON.stringify({ names: SET === 'hard' ? HARD : [], W: w, H: h })})`)
    if (SET === 'hard') await page.screenshot({ path: path.join(OUT, tag + '.png') })
    const errs = m.items.flatMap(i => i.errs.map(e => `«${i.text}» (.${i.cls}, ${i.fs}px, ${i.lines} стр., fit ${i.fit}): ${e}`))
    const real = errors.filter(e => !/нужен PIN/.test(e))
    if (!ok || errs.length || m.hscroll || real.length || !m.n) bad++
    const fsMin = m.items.length ? Math.min(...m.items.map(i => i.fs)) : 0
    console.log(`${!ok || errs.length || real.length ? '✗' : m.n ? '✓' : '?'} ${tag}: мест ${m.n}, мин. кегль ${fsMin}px${why ? ' — ' + why : ''}${m.hscroll ? ' ГОРИЗ.ПРОКРУТКА' : ''}${real.length ? ' pageerror ' + real[0].slice(0, 100) : ''}${errs.length ? '\n    ' + [...new Set(errs)].slice(0, 10).join('\n    ') : ''}`)
    report.push({ tag, ok, why, n: m.n, fsMin, errs, items: m.items.map(i => ({ cls: i.cls, fs: i.fs, lines: i.lines })) })
    await ctx.close()
  }
  await browser.close(); await stand.close()
  fs.writeFileSync(path.join(OUT, 'names-check.json'), JSON.stringify(report, null, 1))
  console.log(`\nитого: ${report.length} прогонов, с нарушениями/пустых ${bad}`)
  if (STRICT && bad) process.exit(1)
}
main().catch(e => { console.error(e); process.exit(1) })
